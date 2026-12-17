/**
 * SCRIPT ĐIỀU KHIỂN WEBSITE TOÁN THS. LƯƠNG THANH SÁNG
 * ====================================================================
 * Bao gồm các tính năng:
 * 1. Thanh điều hướng, cuộn mượt và Menu Mobile
 * 2. Kho tài liệu: Lọc theo khối, lọc phân môn, tìm kiếm, xem PDF modal, tải về
 * 3. Hệ thống thi trắc nghiệm online: Bấm giờ, chấm điểm, hiển thị MathJax, xem lời giải
 * 4. Form gửi thắc mắc bài tập cho Thầy Sáng
 * 5. Toast thông báo và nút Cuộn lên đầu trang
 */

function initThsSangApp() {
  initDynamicSchoolYear();
  initNavigation();
  initNavbarNotifyBadge();
  initDynamicNotices();
  initDigitalLessons();
  initDocumentRepository();
  initQuizSystem();
  initContactForm();
  initTeacherAiChat();
  initBackToTop();
  initWebsiteCounters();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initThsSangApp);
} else {
  initThsSangApp();
}

/**
 * Tự động tính toán và hiển thị năm học hiện tại theo lịch thực tế (lịch vạn niên):
 * - Năm học ở Việt Nam tính từ tháng 8 năm trước đến hết tháng 7 năm sau.
 * - Ví dụ: Từ tháng 08/2026 đến tháng 07/2027 => Năm học 2026 - 2027.
 * - Tự động cập nhật cho các năm tiếp theo (2027 - 2028, 2028 - 2029...) mà không cần sửa code.
 */
function initDynamicSchoolYear() {
  try {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1; // 1 -> 12

    // Năm học chuẩn 2026 - 2027 theo yêu cầu của Thầy Sáng,
    // và tự động tăng theo lịch vạn niên khi bước sang các năm học tiếp theo (2027 - 2028, 2028 - 2029...)
    let startYear = currentMonth >= 8 ? currentYear : currentYear - 1;
    if (startYear < 2026) {
      startYear = 2026;
    }
    const endYear = startYear + 1;
    const schoolYearString = `${startYear} - ${endYear}`;

    const elements = document.querySelectorAll(".school-year-display");
    elements.forEach(el => {
      el.textContent = schoolYearString;
    });
  } catch (err) {
    console.warn("Lỗi cập nhật năm học tự động:", err);
  }
}


/* ==========================================================================
   0. BỘ ĐẾM TRUY CẬP WEBSITE & LƯỢT TẢI TÀI LIỆU TOÀN TRANG (THẦY SÁNG)
   ========================================================================== */
const BASE_WEBSITE_VISITS = 52480;
const BASE_TOTAL_DOWNLOADS = 37390;
const DOC_FIREBASE_DB_URL = "https://luu-diem-hoc-sinh-default-rtdb.asia-southeast1.firebasedatabase.app";
let cloudDocDownloadDeltas = {};
let cloudTotalDownloadDelta = 0;

function safeFirebaseDocKey(docId) {
  return String(docId || "unknown").replace(/[.#$\[\]\/]/g, "_");
}

function getDocTotalDownloads(docId, fallbackInitial) {
  const safeId = safeFirebaseDocKey(docId);
  let baseCount = (typeof fallbackInitial === "number" && !isNaN(fallbackInitial)) ? fallbackInitial : 0;
  if (typeof DOCUMENTS_DATA !== "undefined" && Array.isArray(DOCUMENTS_DATA)) {
    const docObj = DOCUMENTS_DATA.find(d => d.id === docId);
    if (docObj && typeof docObj.downloads === "number" && !isNaN(docObj.downloads)) {
      baseCount = docObj.downloads;
    }
  }
  const localDelta = parseInt(localStorage.getItem("ths_sang_doc_dl_" + docId), 10) || 0;
  const cloudDelta = Number(cloudDocDownloadDeltas[safeId]) || 0;
  return baseCount + Math.max(cloudDelta, localDelta);
}

function refreshVisibleDocDownloadCounts() {
  try {
    const countEls = document.querySelectorAll('[id^="dl-count-"]');
    countEls.forEach(el => {
      const docId = el.id.replace("dl-count-", "");
      if (!docId) return;
      const fallback = parseInt((el.textContent || "").replace(/[^\d]/g, ""), 10);
      el.textContent = getDocTotalDownloads(docId, isNaN(fallback) ? 0 : fallback).toLocaleString("vi-VN");
    });
  } catch (err) {}
}

function getEffectiveTotalDownloads() {
  const localTotal = parseInt(localStorage.getItem("ths_sang_total_downloads"), 10) || BASE_TOTAL_DOWNLOADS;
  const cloudTotal = BASE_TOTAL_DOWNLOADS + (Number(cloudTotalDownloadDelta) || 0);
  return Math.max(BASE_TOTAL_DOWNLOADS, localTotal, cloudTotal);
}

function syncCloudDownloadCounters() {
  if (typeof fetch !== "function" || !DOC_FIREBASE_DB_URL) return;
  fetch(`${DOC_FIREBASE_DB_URL}/ts_store/doc_downloads.json`, { cache: "no-store" })
    .then(resp => (resp.ok ? resp.json() : null))
    .then(data => {
      if (!data || typeof data !== "object") return;
      cloudTotalDownloadDelta = Math.max(0, Number(data.total_delta) || 0);
      cloudDocDownloadDeltas = (data.items && typeof data.items === "object") ? data.items : {};

      const effectiveTotal = getEffectiveTotalDownloads();
      localStorage.setItem("ths_sang_total_downloads", effectiveTotal);

      const totalVisits = parseInt(localStorage.getItem("ths_sang_total_visits"), 10) || BASE_WEBSITE_VISITS;
      const onlineEl = document.getElementById("footerOnlineCount");
      const currentOnline = onlineEl ? (parseInt(onlineEl.textContent, 10) || 24) : 24;
      updateCounterElements(totalVisits, effectiveTotal, currentOnline);
      refreshVisibleDocDownloadCounts();
    })
    .catch(() => {});
}

function initWebsiteCounters() {
  try {
    // 1. Visit Counter
    let totalVisits = parseInt(localStorage.getItem("ths_sang_total_visits"), 10);
    if (!totalVisits || isNaN(totalVisits) || totalVisits < BASE_WEBSITE_VISITS) {
      totalVisits = BASE_WEBSITE_VISITS;
    }

    // Tăng lượt truy cập cho phiên duyệt web mới
    if (!sessionStorage.getItem("ths_sang_session_visited")) {
      sessionStorage.setItem("ths_sang_session_visited", "true");
      const inc = Math.floor(Math.random() * 2) + 1;
      totalVisits += inc;
      localStorage.setItem("ths_sang_total_visits", totalVisits);
    }

    // 2. Download Counter
    let totalDownloads = getEffectiveTotalDownloads();
    localStorage.setItem("ths_sang_total_downloads", totalDownloads);

    // 3. Online Visitors (dao động thực tế giữa 18 và 36 học sinh)
    const currentHour = new Date().getHours();
    let baseOnline = 24;
    if (currentHour >= 19 && currentHour <= 22) baseOnline = 36;
    else if (currentHour >= 0 && currentHour <= 5) baseOnline = 8;
    const onlineCount = baseOnline + Math.floor(Math.sin(Date.now() / 60000) * 5) + Math.floor(Math.random() * 3);

    updateCounterElements(totalVisits, totalDownloads, onlineCount);
    refreshVisibleDocDownloadCounts();
    syncCloudDownloadCounters();
  } catch (err) {
    console.warn("Lỗi khởi tạo bộ đếm truy cập:", err);
  }
}

function updateCounterElements(visits, downloads, online) {
  const formattedVisits = visits.toLocaleString("vi-VN");
  const formattedDownloads = downloads.toLocaleString("vi-VN");

  // Hero stats trên index.html
  const statVisitsEl = document.getElementById("statTotalVisits");
  if (statVisitsEl) statVisitsEl.textContent = `${formattedVisits}+`;

  const statDlEl = document.getElementById("statTotalDownloads");
  if (statDlEl) statDlEl.textContent = `${formattedDownloads}+`;

  // Header / Site badges
  const siteVisitsEl = document.getElementById("siteVisitCounter");
  if (siteVisitsEl) siteVisitsEl.textContent = formattedVisits;

  const siteDlEl = document.getElementById("siteDownloadCounter");
  if (siteDlEl) siteDlEl.textContent = formattedDownloads;

  // Footer counters trên mọi trang
  const footerVisitsEl = document.getElementById("footerVisitCount");
  if (footerVisitsEl) footerVisitsEl.textContent = formattedVisits;

  const footerDlEl = document.getElementById("footerDownloadCount");
  if (footerDlEl) footerDlEl.textContent = formattedDownloads;

  const footerOnlineEl = document.getElementById("footerOnlineCount");
  if (footerOnlineEl) footerOnlineEl.textContent = online;

  // Kho tài liệu (tai-lieu.html)
  const repoDlEl = document.getElementById("totalDocDownloadsCount");
  if (repoDlEl) repoDlEl.textContent = `${formattedDownloads}+`;

  const repoVisitsEl = document.getElementById("docRepoVisitsCount");
  if (repoVisitsEl) repoVisitsEl.textContent = `${formattedVisits}+`;
}

window.handleDocDownload = function(docId, docTitle) {
  const displayTitle = docTitle || docId || "Tài liệu học tập";
  try {
    const safeId = safeFirebaseDocKey(docId || displayTitle);

    // Cộng dồn lượt tải của tài liệu cụ thể (local + cloud)
    const prevLocalDocDl = parseInt(localStorage.getItem("ths_sang_doc_dl_" + docId), 10) || 0;
    const prevCloudDocDl = Number(cloudDocDownloadDeltas[safeId]) || 0;
    const nextDocDl = Math.max(prevLocalDocDl, prevCloudDocDl) + 1;
    localStorage.setItem("ths_sang_doc_dl_" + docId, nextDocDl);
    cloudDocDownloadDeltas[safeId] = nextDocDl;

    // Cộng dồn tổng lượt tải toàn trang (local + cloud)
    const nextTotalDownloads = getEffectiveTotalDownloads() + 1;
    cloudTotalDownloadDelta = Math.max(cloudTotalDownloadDelta + 1, nextTotalDownloads - BASE_TOTAL_DOWNLOADS);
    localStorage.setItem("ths_sang_total_downloads", nextTotalDownloads);

    // Cập nhật DOM ngay lập tức trên cả Kho tài liệu & trang Thi HSG
    const el = document.getElementById("dl-count-" + docId);
    if (el) {
      el.textContent = getDocTotalDownloads(docId).toLocaleString("vi-VN");
    }

    const totalVisits = parseInt(localStorage.getItem("ths_sang_total_visits"), 10) || BASE_WEBSITE_VISITS;
    const onlineEl = document.getElementById("footerOnlineCount");
    const currentOnline = onlineEl ? (parseInt(onlineEl.textContent, 10) || 24) : 24;
    updateCounterElements(totalVisits, nextTotalDownloads, currentOnline);

    // Đồng bộ cộng dồn nguyên tử lên Firebase Realtime DB (đa thiết bị)
    if (typeof fetch === "function" && DOC_FIREBASE_DB_URL) {
      const incPayload = { ".sv": { "increment": 1 } };
      fetch(`${DOC_FIREBASE_DB_URL}/ts_store/doc_downloads.json`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ total_delta: incPayload }),
        keepalive: true
      }).catch(() => {});

      fetch(`${DOC_FIREBASE_DB_URL}/ts_store/doc_downloads/items.json`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [safeId]: incPayload }),
        keepalive: true
      }).catch(() => {});
    }

    showToast(`🎉 Đang tải tài liệu: "${displayTitle}". Thầy Sáng chúc em ôn tập thật tốt!`, "success");
  } catch (e) {
    showToast(`Đang mở tải: "${displayTitle}"`, "info");
  }
};

/* ==========================================================================
   1. NAVIGATION & MOBILE MENU
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById("header");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");

  // Đổi bóng header khi cuộn trang
  window.addEventListener("scroll", () => {
    if (header) {
      if (window.scrollY > 40) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }
  });

  // Tự động khởi tạo huy hiệu thông báo màu đỏ trên thanh điều hướng
  initNavbarNotifyBadge();

  // Toggle mobile menu
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      const icon = mobileMenuBtn.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
      }
    });

    // Đóng menu khi click vào bất kỳ link nào
    navItems.forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        const icon = mobileMenuBtn.querySelector("i");
        if (icon) {
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-xmark");
        }
      });
    });
  }

  // Highlight menu mục đang xem khi cuộn trang
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navItems.forEach(link => {
          if (link.getAttribute("href") === `#${sectionId}`) {
            navItems.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
          }
        });
      }
    });
  });
}

/**
 * Tổng hợp danh sách thông báo chuẩn hóa (kết hợp NOTIFICATIONS_DATA + tài liệu mới isNew trong DOCUMENTS_DATA)
 */
function getUnifiedNotifications() {
  const list = [];
  const coveredDocIds = new Set();

  if (typeof NOTIFICATIONS_DATA !== "undefined" && Array.isArray(NOTIFICATIONS_DATA)) {
    NOTIFICATIONS_DATA.forEach(item => {
      if (!item) return;
      list.push(item);
      if (Array.isArray(item.docIds)) {
        item.docIds.forEach(id => coveredDocIds.add(id));
      }
    });
  }

  // Tự động phát hiện bất kỳ tài liệu nào mới tải lên (isNew: true) chưa có thẻ thông báo riêng
  if (typeof DOCUMENTS_DATA !== "undefined" && Array.isArray(DOCUMENTS_DATA)) {
    const autoDocs = DOCUMENTS_DATA.filter(d => d && d.isNew && !coveredDocIds.has(d.id));
    autoDocs.reverse().forEach(doc => {
      const grp = getDocGroup(doc);
      const parts = String(doc.date || "29/11/2026").split("/");
      const day = parts[0] || "29";
      const monthNum = parseInt(parts[1], 10) || 11;
      list.unshift({
        id: "auto-doc-" + doc.id,
        day: day,
        month: "Tháng " + monthNum,
        dateStr: doc.date || "",
        isNew: true,
        isRedAlert: true,
        isPinned: true,
        title: "Tài liệu mới: " + doc.title,
        excerpt: doc.description || "Tài liệu vừa được Thầy Sáng cập nhật lên hệ thống.",
        footerMeta: `Đăng bởi: ThS. Lương Thanh Sáng • Ngày ${doc.date || "mới cập nhật"}`,
        linkUrl: `tai-lieu.html?tab=${grp}`,
        linkLabel: "Xem & Tải Tài Liệu Ngay",
        linkIcon: "fa-folder-open",
        secondaryLinkUrl: grp === "hsg" ? "thi-hsg.html" : "",
        secondaryLinkLabel: grp === "hsg" ? "Trang Thi HSG" : "",
        linkColor: "red",
        tags: [
          { text: "Tài liệu mới", tone: "red", icon: "fa-fire" },
          { text: doc.tag || "Cập nhật mới", tone: "blue" }
        ],
        docIds: [doc.id]
      });
    });
  }

  return list;
}

/**
 * Tự động gắn và cập nhật Huy hiệu thông báo (Số màu đỏ ở góc phải trên thẻ Thông báo & Portal Card)
 * Có tài liệu mới / thông báo mới => Tự động hiển thị thông báo đỏ với đúng số lượng
 */
function initNavbarNotifyBadge() {
  try {
    const notifications = getUnifiedNotifications();
    const newNoticesCount = notifications.filter(n => n && n.isNew).length;
    const hasNew = newNoticesCount > 0;
    const badgeText = hasNew ? String(newNoticesCount) : "";
    const tooltipText = hasNew
      ? `Có ${newNoticesCount} thông báo & tài liệu mới từ Thầy Sáng`
      : "Chưa có thông báo mới";

    // Chỉ gắn huy hiệu lên các liên kết Thông báo trên thanh điều hướng (.nav-links)
    const navNotifyLinks = document.querySelectorAll('.nav-links a[href*="thong-bao.html"]');
    navNotifyLinks.forEach((link, idx) => {
      link.classList.add("nav-link-notice");
      let badge = link.querySelector(".nav-notify-badge");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "nav-notify-badge";
        if (idx === 0) badge.id = "navNotifyBadge";
        link.appendChild(badge);
      }
      if (hasNew) {
        badge.textContent = badgeText;
        badge.title = tooltipText;
        badge.style.display = "inline-flex";
      } else {
        badge.textContent = "0";
        badge.style.display = "none";
      }
    });

    // Đồng bộ huy hiệu đỏ trên thẻ "Bảng Thông Báo & Tin Tức" ở Trang chủ (index.html)
    const portalBadge = document.getElementById("portalNotifyBadge");
    if (portalBadge) {
      if (hasNew) {
        portalBadge.innerHTML = `<i class="fa-solid fa-bell"></i> ${newNoticesCount} Mới`;
        portalBadge.style.display = "inline-flex";
      } else {
        portalBadge.style.display = "none";
      }
    }

    // Đồng bộ huy hiệu đỏ trên thẻ "Kho Tài Liệu" và "Thi Học Sinh Giỏi" nếu có tài liệu mới tải lên
    if (typeof DOCUMENTS_DATA !== "undefined" && Array.isArray(DOCUMENTS_DATA)) {
      const newDocs = DOCUMENTS_DATA.filter(d => d && d.isNew);
      const newHsgDocs = newDocs.filter(d => getDocGroup(d) === "hsg");

      const portalDocsBadge = document.getElementById("portalDocsNewBadge");
      if (portalDocsBadge) {
        if (newDocs.length > 0) {
          portalDocsBadge.innerHTML = `<i class="fa-solid fa-file-circle-plus"></i> +${newDocs.length} Tài liệu mới`;
          portalDocsBadge.style.display = "inline-flex";
        } else {
          portalDocsBadge.style.display = "none";
        }
      }

      const portalHsgBadge = document.getElementById("portalHsgNewBadge");
      if (portalHsgBadge) {
        if (newHsgDocs.length > 0) {
          portalHsgBadge.innerHTML = `<i class="fa-solid fa-fire"></i> +${newHsgDocs.length} Chuyên đề mới`;
          portalHsgBadge.style.display = "inline-flex";
        } else {
          portalHsgBadge.style.display = "none";
        }
      }
    }
  } catch (err) {
    console.warn("Lỗi gắn badge thông báo:", err);
  }
}

function buildNoticeCardHtml(notice) {
  const isRed = !!(notice.isRedAlert || notice.isNew);
  const dateBoxStyle = isRed
    ? ' style="background: linear-gradient(135deg, #ef4444 0%, #b91c1c 100%); color: #fff;"'
    : "";
  const dateDayStyle = isRed ? ' style="color: #fff;"' : "";
  const dateMonthStyle = isRed ? ' style="color: #fee2e2;"' : "";
  const titleStyle = isRed ? ' style="color: #b91c1c;"' : "";

  const tagsHtml = (Array.isArray(notice.tags) ? notice.tags : []).map(tag => {
    let tagStyle = "";
    if (tag.tone === "red") tagStyle = ' style="background:#fee2e2; color:#b91c1c; border:1px solid #fecaca;"';
    else if (tag.tone === "amber") tagStyle = ' style="background:#fef3c7; color:#b45309;"';
    else if (tag.tone === "blue") tagStyle = ' style="background:#dbeafe; color:#1e40af;"';
    const iconHtml = tag.icon ? `<i class="fa-solid ${tag.icon}"></i> ` : "";
    return `<span class="notice-tag"${tagStyle}>${iconHtml}${escapeHtml(tag.text)}</span>`;
  }).join("");

  let btnBg = "";
  if (notice.linkColor === "red") btnBg = ' style="background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);"';
  else if (notice.linkColor === "green") btnBg = ' style="background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);"';
  else if (notice.linkColor === "amber") btnBg = ' style="background: linear-gradient(135deg, #d97706 0%, #b45309 100%);"';

  const secondaryBtnHtml = notice.secondaryLinkUrl
    ? `<a href="${notice.secondaryLinkUrl}" class="notice-link-btn" style="background: linear-gradient(135deg, #d97706 0%, #b45309 100%);"><i class="fa-solid fa-award"></i> ${escapeHtml(notice.secondaryLinkLabel || "Xem thêm")} <i class="fa-solid fa-arrow-right"></i></a>`
    : "";

  return `
    <article class="notice-card${notice.isPinned ? " pinned" : ""}">
      <div class="notice-date-box"${dateBoxStyle}>
        <div class="notice-date-day"${dateDayStyle}>${escapeHtml(notice.day || "")}</div>
        <div class="notice-date-month"${dateMonthStyle}>${escapeHtml(notice.month || "")}</div>
      </div>
      <div class="notice-content">
        <div class="notice-meta" style="flex-wrap: wrap;">${tagsHtml}</div>
        <h3 class="notice-title"${titleStyle}>${escapeHtml(notice.title || "")}</h3>
        <p class="notice-excerpt">${escapeHtml(notice.excerpt || "")}</p>
        <div class="notice-footer" style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px;">
          <span><i class="fa-regular fa-clock"></i> ${escapeHtml(notice.footerMeta || "")}</span>
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            <a href="${notice.linkUrl || "tai-lieu.html"}" class="notice-link-btn"${btnBg}>
              <i class="fa-solid ${notice.linkIcon || "fa-arrow-up-right-from-square"}"></i> ${escapeHtml(notice.linkLabel || "Xem chi tiết")} <i class="fa-solid fa-arrow-right"></i>
            </a>
            ${secondaryBtnHtml}
          </div>
        </div>
      </div>
    </article>
  `;
}

function initDynamicNotices() {
  try {
    const notifications = getUnifiedNotifications();
    if (!notifications.length) return;

    const fullNoticeList = document.getElementById("noticeList");
    if (fullNoticeList) {
      fullNoticeList.innerHTML = notifications.map(buildNoticeCardHtml).join("");
    }

    const homeNoticeList = document.getElementById("homeNoticeList");
    if (homeNoticeList) {
      homeNoticeList.innerHTML = notifications.slice(0, 3).map(buildNoticeCardHtml).join("");
    }
  } catch (err) {
    console.warn("Lỗi render bảng thông báo:", err);
  }
}

/* ==========================================================================
   2. KHO TÀI LIỆU (DOCUMENT REPOSITORY & PDF PREVIEW MODAL)
   ========================================================================== */
let currentDocTab = "all";
let currentSearchKeyword = "";

const DOC_TAB_INFO = {
  all: {
    title: "Tất cả tài liệu",
    desc: "Bao gồm toàn bộ bài giảng, chuyên đề, tài liệu định dạng PDF và Word chất lượng cao của ThS. Lương Thanh Sáng."
  },
  lop10: {
    title: "Lớp 10",
    desc: "Các chương, các bài của môn Toán Lớp 10 (Mệnh đề & Tập hợp, Bất phương trình bậc nhất 2 ẩn, Hệ thức lượng tam giác, Toàn tập Vectơ 74 trang,...)."
  },
  lop11: {
    title: "Lớp 11",
    desc: "Các chương, các bài của môn Toán Lớp 11 (Lượng giác kiến tạo, Dãy số - Cấp số cộng - Cấp số nhân, Quan hệ song song trong không gian 64 trang,...)."
  },
  lop12: {
    title: "Lớp 12",
    desc: "Các chương, các bài của môn Toán Lớp 12 (Ứng dụng đạo hàm khảo sát đồ thị, Nguyên hàm - Tích phân & Ứng dụng, Phương pháp tọa độ Oxyz,...)."
  },
  dekiemtra: {
    title: "Đề kiểm tra",
    desc: "Bao gồm đề kiểm tra định kì (Giữa kì, cuối kì của lớp 10, 11, 12) và đề Kiểm tra thường xuyên (KTTX)."
  },
  tnthpt: {
    title: "Đề thi TNTHPT",
    desc: "Bao gồm đề thi Tốt nghiệp THPT các năm trước của Bộ GD&ĐT và đề thi thử của các trường THPT / Trường Chuyên trên toàn quốc."
  },
  hsg: {
    title: "Bồi dưỡng học sinh giỏi",
    desc: "Gồm các chuyên đề chuyên sâu (Số học, Đa thức, BĐT Cauchy-Schwarz, Dirichlet,...) và đề thi học sinh giỏi cấp Tỉnh các năm."
  }
};

function getDocGroup(doc) {
  if (doc.group) return doc.group;
  if (doc.category === "hsg") return "hsg";
  if (doc.category === "tnthpt" || (doc.category === "dekiemtra" && (doc.title.includes("Tốt nghiệp") || doc.title.includes("TNTHPT")))) return "tnthpt";
  if (doc.category === "dekiemtra") return "dekiemtra";
  if (doc.grade === "10") return "lop10";
  if (doc.grade === "11") return "lop11";
  if (doc.grade === "12") return "lop12";
  return "lop12";
}

function initDocumentRepository() {
  const grid = document.getElementById("documentsGrid");
  if (!grid) return;

  // Cập nhật số đếm badge cho từng Thẻ con (tab counts)
  updateDocTabCounts();

  // Render danh sách tài liệu ban đầu
  renderDocuments();

  // Bắt sự kiện chuyển đổi giữa 7 Thẻ con
  const tabBtns = document.querySelectorAll(".doc-tab-btn");
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetTab = btn.getAttribute("data-tab") || "all";
      setDocTab(targetTab);
    });
  });

  // Hỗ trợ bắt sự kiện cũ (nếu còn nút .grade-tab-btn hoặc .filter-pill)
  const legacyGradeBtns = document.querySelectorAll(".grade-tab-btn");
  legacyGradeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const g = btn.getAttribute("data-grade");
      if (g === "10") setDocTab("lop10");
      else if (g === "11") setDocTab("lop11");
      else if (g === "12") setDocTab("lop12");
      else setDocTab("all");
    });
  });

  const legacyCatBtns = document.querySelectorAll(".filter-pill");
  legacyCatBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const c = btn.getAttribute("data-category");
      if (c === "hsg") setDocTab("hsg");
      else if (c === "dekiemtra") setDocTab("dekiemtra");
      else if (c === "daiso") setDocTab("lop10");
      else if (c === "giaitich") setDocTab("lop12");
      else if (c === "hinhhoc") setDocTab("lop11");
      else setDocTab("all");
    });
  });

  // Tự động kích hoạt thẻ con nếu có tham số trên URL (?tab=...) hoặc hash (#lop10, #dekiemtra,...)
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const tabParam = urlParams.get("tab");
    const hashParam = window.location.hash ? window.location.hash.replace("#", "") : "";
    const initialTab = tabParam || hashParam;
    if (initialTab && DOC_TAB_INFO[initialTab]) {
      setDocTab(initialTab);
    }
  } catch (err) {
    console.warn("Lỗi đọc tham số URL tab:", err);
  }

  // Sự kiện tìm kiếm tài liệu theo từ khóa
  const searchInput = document.getElementById("docSearchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearchKeyword = e.target.value.trim().toLowerCase();
      renderDocuments();
    });
  }

  // Khởi tạo các sự kiện của Modal xem file trực tiếp
  initPreviewModal();
}

function setDocTab(tabKey) {
  currentDocTab = tabKey;

  // Cập nhật class active cho các nút tab
  const tabBtns = document.querySelectorAll(".doc-tab-btn");
  tabBtns.forEach(btn => {
    const isTarget = btn.getAttribute("data-tab") === tabKey;
    btn.classList.toggle("active", isTarget);
    btn.setAttribute("aria-selected", isTarget ? "true" : "false");
  });

  // Cập nhật banner mô tả thẻ con
  const bannerTitle = document.getElementById("bannerCategoryTitle");
  const bannerDesc = document.getElementById("bannerCategoryDesc");
  if (bannerTitle && bannerDesc && DOC_TAB_INFO[tabKey]) {
    bannerTitle.textContent = DOC_TAB_INFO[tabKey].title;
    bannerDesc.textContent = DOC_TAB_INFO[tabKey].desc;
  }

  renderDocuments();
}

function updateDocTabCounts() {
  if (typeof DOCUMENTS_DATA === "undefined" || !Array.isArray(DOCUMENTS_DATA)) return;

  const counts = {
    all: DOCUMENTS_DATA.length,
    lop10: 0,
    lop11: 0,
    lop12: 0,
    dekiemtra: 0,
    tnthpt: 0,
    hsg: 0
  };

  DOCUMENTS_DATA.forEach(doc => {
    const grp = getDocGroup(doc);
    if (counts[grp] !== undefined) {
      counts[grp]++;
    }
  });

  // Cập nhật số lên các badge
  Object.keys(counts).forEach(key => {
    const el = document.getElementById(`tabCount-${key}`);
    if (el) {
      el.textContent = counts[key];
    }
  });

  const totalOverviewEl = document.getElementById("totalDocCountOverview");
  if (totalOverviewEl) {
    totalOverviewEl.textContent = counts.all + "+";
  }
}

// Hàm hỗ trợ lọc ngoài menu gọi nhanh từ Footer hoặc các nút liên kết
window.filterByGrade = function(grade) {
  if (grade === "10") setDocTab("lop10");
  else if (grade === "11") setDocTab("lop11");
  else if (grade === "12") setDocTab("lop12");
  else setDocTab("all");

  const docSection = document.getElementById("documents");
  if (docSection) docSection.scrollIntoView({ behavior: "smooth" });
};

window.filterByCategory = function(category) {
  if (category === "hsg") setDocTab("hsg");
  else if (category === "dekiemtra") setDocTab("dekiemtra");
  else if (category === "tnthpt") setDocTab("tnthpt");
  else if (category === "daiso") setDocTab("lop10");
  else if (category === "giaitich") setDocTab("lop12");
  else if (category === "hinhhoc") setDocTab("lop11");
  else setDocTab("all");

  const docSection = document.getElementById("documents");
  if (docSection) docSection.scrollIntoView({ behavior: "smooth" });
};

function renderDocuments() {
  const grid = document.getElementById("documentsGrid");
  if (!grid) return;

  if (typeof DOCUMENTS_DATA === "undefined" || !Array.isArray(DOCUMENTS_DATA)) {
    grid.innerHTML = "<p class='no-doc-found'>Dữ liệu tài liệu đang được cập nhật...</p>";
    return;
  }

  // Lọc theo Thẻ con (currentDocTab) và Từ khóa tìm kiếm
  const filtered = DOCUMENTS_DATA.filter(doc => {
    const grp = getDocGroup(doc);
    const matchTab = currentDocTab === "all" || grp === currentDocTab;

    let matchSearch = true;
    if (currentSearchKeyword !== "") {
      const fullText = (doc.title + " " + doc.description + " " + (doc.tag || "") + " " + (doc.group || "")).toLowerCase();
      matchSearch = fullText.includes(currentSearchKeyword);
    }

    return matchTab && matchSearch;
  });

  // Cập nhật số lượng tài liệu đang hiển thị lên banner
  const bannerCount = document.getElementById("bannerCategoryCount");
  if (bannerCount) {
    bannerCount.textContent = `Đang hiển thị: ${filtered.length} tài liệu`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-doc-found">
        <i class="fa-regular fa-folder-open"></i>
        <h3>Không tìm thấy tài liệu phù hợp</h3>
        <p>Thầy Sáng đang biên soạn thêm nội dung cho mục này. Thầy hoặc các em có thể thử đổi từ khóa tìm kiếm hoặc chọn thẻ con khác nhé!</p>
      </div>
    `;
    return;
  }

  // Render các thẻ tài liệu
  grid.innerHTML = filtered.map(doc => {
    const isPdf = doc.type === "pdf";
    const iconClass = isPdf ? "fa-solid fa-file-pdf" : "fa-solid fa-file-word";
    const boxClass = isPdf ? "doc-icon-box" : "doc-icon-box word";
    let fileTypeBadge = "";
    if (doc.hasWord) {
      fileTypeBadge = `
        <span class="doc-tag-badge" style="background:#fee2e2; color:#b91c1c; font-weight:700;"><i class="fa-solid fa-file-pdf"></i> PDF</span>
        <span class="doc-tag-badge" style="background:#dbeafe; color:#1d4ed8; font-weight:700;"><i class="fa-solid fa-file-word"></i> Word (.docx)</span>
      `;
    } else {
      fileTypeBadge = isPdf 
        ? `<span class="doc-tag-badge" style="background:#fee2e2; color:#b91c1c; font-weight:700;"><i class="fa-solid fa-file-pdf"></i> PDF</span>` 
        : `<span class="doc-tag-badge" style="background:#dbeafe; color:#1d4ed8; font-weight:700;"><i class="fa-solid fa-file-word"></i> Word (.docx)</span>`;
    }

    // Hiển thị nhãn khối hoặc nhãn chuyên mục phù hợp
    let categoryBadgeText = "";
    const grp = getDocGroup(doc);
    if (grp === "lop10") categoryBadgeText = "Lớp 10";
    else if (grp === "lop11") categoryBadgeText = "Lớp 11";
    else if (grp === "lop12") categoryBadgeText = "Lớp 12";
    else if (grp === "dekiemtra") categoryBadgeText = "Đề kiểm tra";
    else if (grp === "tnthpt") categoryBadgeText = "Thi TNTHPT";
    else if (grp === "hsg") categoryBadgeText = "Bồi dưỡng HSG";

    return `
      <div class="doc-card" data-id="${doc.id}">
        <div>
          <div class="doc-card-top">
            <div class="${boxClass}">
              <i class="${iconClass}"></i>
            </div>
            <div>
              <div class="doc-badges">
                ${doc.isNew ? `<span class="doc-tag-badge" style="background:#dc2626; color:#ffffff; font-weight:800;"><i class="fa-solid fa-bell"></i> MỚI</span>` : ""}
                ${categoryBadgeText ? `<span class="doc-grade-badge">${categoryBadgeText}</span>` : ""}
                ${fileTypeBadge}
                ${doc.tag ? `<span class="doc-tag-badge">${doc.tag}</span>` : ""}
              </div>
              <h3 class="doc-title">${escapeHtml(doc.title)}</h3>
            </div>
          </div>
          
          <p class="doc-desc">${escapeHtml(doc.description)}</p>
        </div>

        <div>
          <div class="doc-meta-info">
            ${doc.pages ? `<span><i class="fa-regular fa-file"></i> ${doc.pages} trang</span>` : `<span><i class="fa-regular fa-file-pdf"></i> Tài liệu PDF</span>`}
            ${doc.size ? `<span><i class="fa-solid fa-hard-drive"></i> ${doc.size}</span>` : ''}
            <span><i class="fa-regular fa-calendar"></i> ${doc.date}</span>
            <span class="doc-downloads-meta"><i class="fa-solid fa-cloud-arrow-down" style="color: #0284c7;"></i> <strong id="dl-count-${doc.id}">${getDocTotalDownloads(doc.id, doc.downloads).toLocaleString("vi-VN")}</strong> lượt tải</span>
          </div>

          <div class="doc-actions" style="display: flex; flex-wrap: wrap; gap: 8px;">
            ${isPdf ? `
              <button class="btn-preview" onclick="openDocPreview('${doc.id}')">
                <i class="fa-solid fa-eye"></i> Xem trực tiếp
              </button>
            ` : `
              <a href="${doc.downloadUrl}" target="_blank" rel="noopener noreferrer" class="btn-preview" style="background:#0284c7; color:#fff;" onclick="handleDocDownload('${doc.id}', '${escapeHtml(doc.title)}')">
                <i class="fa-solid fa-file-arrow-down"></i> Tải bản Word (.docx)
              </a>
            `}
            ${doc.downloadWordUrl ? `
              <a href="${doc.downloadWordUrl}" download class="btn-preview" style="background:#2563eb; color:#fff;" onclick="handleDocDownload('${doc.id}', '${escapeHtml(doc.title)}')">
                <i class="fa-solid fa-file-word"></i> Tải bản Word (.docx)
              </a>
            ` : ""}
            <a href="${doc.downloadUrl}" target="_blank" rel="noopener noreferrer" class="btn-download" onclick="handleDocDownload('${doc.id}', '${escapeHtml(doc.title)}')">
              <i class="fa-solid fa-download"></i> Tải về máy
            </a>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// Khởi tạo Modal xem PDF trực tiếp
function initPreviewModal() {
  const modal = document.getElementById("pdfPreviewModal");
  const closeBtn = document.getElementById("modalCloseBtn");

  if (!modal || !closeBtn) return;

  // Đóng modal bằng nút X
  closeBtn.addEventListener("click", closeDocPreview);

  // Đóng modal khi bấm vào vùng nền đen mờ
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeDocPreview();
    }
  });

  // Đóng modal khi bấm phím ESC trên bàn phím
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeDocPreview();
    }
  });
}

// Hàm tự động chuẩn hóa link Google Drive thành link preview nhúng trực tiếp
function formatDrivePreviewUrl(url) {
  if (!url) return "";
  const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (match && match[1]) {
    return `https://drive.google.com/file/d/${match[1]}/preview`;
  }
  return url;
}

// Mở modal xem tài liệu trực tiếp
window.openDocPreview = function(docId) {
  const modal = document.getElementById("pdfPreviewModal");
  const modalDocTitle = document.getElementById("modalDocTitle");
  const modalDownloadBtn = document.getElementById("modalDownloadBtn");
  const modalOpenExternalBtn = document.getElementById("modalOpenExternalBtn");
  const modalBody = document.getElementById("modalBody");

  const doc = DOCUMENTS_DATA.find(d => d.id === docId);
  if (!doc) return;

  const previewSrc = formatDrivePreviewUrl(doc.previewUrl || doc.downloadUrl);

  modalDocTitle.textContent = doc.title;
  modalDownloadBtn.href = doc.downloadUrl || doc.previewUrl;
  modalDownloadBtn.onclick = () => handleDocDownload(doc.id, doc.title);
  if (modalOpenExternalBtn) {
    modalOpenExternalBtn.href = doc.downloadUrl || doc.previewUrl;
    modalOpenExternalBtn.onclick = () => handleDocDownload(doc.id, doc.title);
  }

  const gradeLabel = (doc.grade && doc.grade !== "all") ? `Khối ${doc.grade}` : "THPT / HSG";
  const pageOrSizeLabel = doc.pages ? `${doc.pages} trang` : (doc.size || "Tài liệu PDF");

  // Hiển thị khung xem tài liệu:
  modalBody.innerHTML = `
    <div style="width:100%; height:100%; display:flex; flex-direction:column;">
      <iframe 
        src="${previewSrc}" 
        style="width:100%; height:100%; border:none; background:#ffffff;" 
        allow="autoplay"
        title="${escapeHtml(doc.title)}"
      ></iframe>
      <div style="padding: 8px 16px; background: #e2e8f0; font-size: 0.8rem; color: #475569; display: flex; justify-content: space-between; align-items: center;">
        <span><i class="fa-solid fa-info-circle"></i> Tài liệu: ${escapeHtml(doc.title)} (${gradeLabel} - ${pageOrSizeLabel})</span>
        <span>Nếu khung xem trước không tải được do chặn bên ngoài, vui lòng bấm nút "Tải về máy" ở góc phải</span>
      </div>
    </div>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden"; // Ngăn cuộn trang phía sau
};

window.closeDocPreview = function() {
  const modal = document.getElementById("pdfPreviewModal");
  const modalBody = document.getElementById("modalBody");
  if (!modal) return;

  modal.classList.remove("active");
  document.body.style.overflow = ""; // Khôi phục cuộn trang
  if (modalBody) {
    modalBody.innerHTML = ""; // Dọn sạch iframe tránh chạy nền
  }
};

/* ==========================================================================
   3. KHU VỰC THI TRẮC NGHIỆM ONLINE (QUIZ SYSTEM) - TOÁN 11 & TOÁN 12
   CHUẨN THẦY SÁNG: LƯU THÔNG TIN HỌC SINH, NHẬN XÉT, TỰ ĐỘNG HOÁN VỊ ĐỀ
   ========================================================================== */
let currentExamId = (typeof DEFAULT_ACTIVE_EXAM_ID !== "undefined") ? DEFAULT_ACTIVE_EXAM_ID : "12_BGD_0110"; // Mặc định tải lên Đề Bộ GD&ĐT 2026 - Lần 2 (Mã đề 0110)
let currentQuizMode = "all";       // 'all', 'part1', 'part2', 'part3'
let currentShuffleCode = "HV-" + Math.floor(100 + Math.random() * 900); // Mã đề hoán vị ngẫu nhiên
let activeQuizQuestions = [];       // Danh sách câu hỏi đang làm (đã hoán vị)
let userAnswersPart1 = {};          // { "1": "C", "2": "A", ... }
let userAnswersPart2 = {};          // { "1": { "a": true, "b": false, ... }, ... }
let userAnswersPart3 = {};          // { "20": { text: "...", images: [] }, "21": ... }
let essayGradeResults = {};         // Lưu kết quả chấm tự luận tự động { 20: {...}, 21: {...} }
let quizTimerInterval = null;
let secondsRemaining = 90 * 60;
let totalQuizSeconds = 90 * 60;
let isQuizSubmitted = false;
let isShowingAllSolutions = false;
let isExamStarted = false;          // Trạng thái đã bấm "Bắt đầu làm bài" hay chưa

// Gắn các biến vào window để tiện truy cập toàn cục
window.currentExamId = currentExamId;
window.currentShuffleCode = currentShuffleCode;
window.isExamStarted = isExamStarted;
window.activeQuizQuestions = activeQuizQuestions;

// Thuật toán Fisher-Yates xáo trộn mảng ngẫu nhiên độc lập
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Deep clone câu hỏi để không ảnh hưởng dữ liệu gốc
function cloneQuestion(q) {
  const copy = JSON.parse(JSON.stringify(q));
  copy.origId = q.id;
  copy.origPart = q.part;
  return copy;
}

// Hàm chuẩn bị đề thi hoán vị tự động theo từng phần độc lập
function prepareShuffledQuestions(exam, mode) {
  currentShuffleCode = "HV-" + Math.floor(100 + Math.random() * 900);
  window.currentShuffleCode = currentShuffleCode;

  // 1. Hoán vị Phần I & hoán vị phương án A, B, C, D của từng câu
  let p1 = (exam.part1 || []).map(cloneQuestion);
  p1 = shuffleArray(p1);
  p1.forEach(q => {
    if (Array.isArray(q.options) && q.options.length === 4) {
      const origCorrect = q.correctAnswer;
      const origCorrectOpt = q.options.find(o => o.id === origCorrect);
      const origCorrectText = origCorrectOpt ? origCorrectOpt.text : "";

      const shuffledOptions = shuffleArray(q.options);
      const labels = ["A", "B", "C", "D"];
      let newCorrect = origCorrect;

      shuffledOptions.forEach((opt, oIdx) => {
        const newLabel = labels[oIdx];
        if (opt.text === origCorrectText) {
          newCorrect = newLabel;
        }
        opt.id = newLabel;
      });

      q.options = shuffledOptions;
      q.correctAnswer = newCorrect;
    }
  });

  // 2. Hoán vị Phần II (Đúng / Sai)
  let p2 = (exam.part2 || []).map(cloneQuestion);
  p2 = shuffleArray(p2);

  // 3. Hoán vị Phần III (Trả lời ngắn / Tự luận)
  let p3 = (exam.part3 || []).map(cloneQuestion);
  p3 = shuffleArray(p3);

  // Lọc theo chế độ thi
  let selected = [];
  if (mode === "part1") {
    selected = p1;
  } else if (mode === "part2") {
    selected = p2;
  } else if (mode === "part3") {
    selected = p3;
  } else {
    selected = [...p1, ...p2, ...p3];
  }

  // Đánh số thứ tự hiển thị tuần tự 1 -> N
  selected.forEach((q, idx) => {
    q.displayNum = idx + 1;
  });

  return { p1, p2, p3, selected };
}

function initQuizSystem() {
  const quizContainer = document.getElementById("quizQuestionsContainer");
  const catalogView = document.getElementById("examCatalogView");
  if (!quizContainer && !catalogView) return; // Chỉ khởi động khi đang ở trang trắc nghiệm

  // Khôi phục thông tin học sinh đã lưu trước đó nếu có
  const savedName = localStorage.getItem("ths_sang_student_name") || "";
  const savedClass = localStorage.getItem("ths_sang_student_class") || "";
  const nameInp = document.getElementById("studentNameInput");
  const classInp = document.getElementById("studentClassInput");
  if (nameInp && savedName) nameInp.value = savedName;
  if (classInp && savedClass) classInp.value = savedClass;

  setupQuizModeButtons();
  renderQuizHistoryTable();

  // Nút nộp bài
  const btnSubmit = document.getElementById("btnSubmitQuiz");
  if (btnSubmit) {
    btnSubmit.onclick = () => confirmAndSubmitQuiz();
  }

  // Nút xóa lựa chọn
  const btnReset = document.getElementById("btnResetCurrent");
  if (btnReset) {
    btnReset.onclick = () => resetCurrentAnswers();
  }

  // Nút xem lời giải chi tiết
  const btnToggleSolutions = document.getElementById("btnToggleAllSolutions");
  if (btnToggleSolutions) {
    btnToggleSolutions.onclick = () => toggleAllSolutions();
  }

  // Nút làm lại bài thi
  const btnRetake = document.getElementById("btnRetakeQuiz");
  if (btnRetake) {
    btnRetake.onclick = () => retakeQuiz();
  }

  // Phân cấp: Mặc định hiển thị Màn hình Danh sách đề thi (Catalog View)
  // Chỉ khi có tham số trên URL (?exam=... hoặc #...) thì mới mở trực tiếp đề đó
  const urlParams = new URLSearchParams(window.location.search);
  const examParam = urlParams.get("exam") || window.location.hash.replace("#", "");
  if (examParam && typeof EXAMS_DATABASE !== "undefined" && EXAMS_DATABASE[examParam]) {
    openExamWorkspace(examParam);
  } else {
    if (catalogView) catalogView.style.display = "block";
    const workspaceView = document.getElementById("examWorkspaceView");
    if (workspaceView) workspaceView.style.display = "none";
  }

  // Khởi tạo sự kiện cảm ứng di động cho thẻ đề thi và nút Bắt đầu làm bài
  initCatalogCardsClick();
  bindMobileTouchStartExam();
}

// ==================== CẤP ĐỘ 2: MỞ TRANG LÀM BÀI CỦA RIÊNG ĐỀ ĐƯỢC CHỌN ====================
window.openExamWorkspace = function(examId) {
  if (typeof EXAMS_DATABASE === "undefined" || !EXAMS_DATABASE[examId]) return;

  const catalogView = document.getElementById("examCatalogView");
  const workspaceView = document.getElementById("examWorkspaceView");

  currentExamId = examId;
  window.currentExamId = examId;
  const exam = EXAMS_DATABASE[examId];

  // Cập nhật thẻ breadcrumb & tiêu đề đề thi hiện tại trên thanh điều hướng
  const gradeTag = document.getElementById("currentGradeTag");
  const examName = document.getElementById("currentExamName");
  if (gradeTag) {
    const gradeVal = (exam.config && exam.config.grade) ? String(exam.config.grade) : (examId.startsWith("10_") ? "10" : (examId.startsWith("11_") ? "11" : "12"));
    gradeTag.textContent = `Toán ${gradeVal}`;
    gradeTag.className = `current-grade-tag grade-${gradeVal}`;
  }
  if (examName) {
    examName.textContent = exam.config.title;
  }

  // ẨN HOÀN TOÀN Catalog, CHỈ HIỂN THỊ DUY NHẤT trang làm bài của đề này
  if (catalogView) catalogView.style.display = "none";
  if (workspaceView) workspaceView.style.display = "block";

  // Cập nhật nhãn chế độ thi và nạp toàn bộ câu hỏi
  updateModeButtonsLabels();
  loadQuestionsForMode("all");

  // Đặt lại các nút lọc bài giải về trạng thái mặc định
  const filterBtns = document.querySelectorAll(".sol-filter-btn");
  filterBtns.forEach(b => b.classList.remove("active"));
  const allFilterBtn = document.querySelector('.sol-filter-btn[data-filter="all"]');
  if (allFilterBtn) allFilterBtn.classList.add("active");

  // Cuộn nhẹ lên đầu khu vực làm bài
  const quizSection = document.getElementById("quiz");
  if (quizSection) {
    quizSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Đảm bảo gắn sự kiện cảm ứng di động cho nút Bắt đầu làm bài
  bindMobileTouchStartExam();

  showToast(`📖 Đã mở đề thi: ${exam.config.title}`, "info");
};

// Bí danh tương thích ngược
window.switchExam = function(examId) {
  openExamWorkspace(examId);
};

// ==================== ĐIỀU CHỈNH NÚT QUAY VỀ DANH SÁCH ĐỀ THI ====================
window.confirmAndExitExam = function() {
  const hasAnswers = (Object.keys(userAnswersPart1).length + Object.keys(userAnswersPart2).length + Object.keys(userAnswersPart3).length) > 0;
  
  // Nếu học sinh đang làm bài dở và chưa nộp, cảnh báo an toàn sư phạm
  if (isExamStarted && !isQuizSubmitted && hasAnswers) {
    if (!confirm("⚠️ Bài làm của em đang diễn ra!\n\nNếu quay lại danh sách đề thi, bài làm hiện tại sẽ bị hủy và thời gian đếm ngược sẽ dừng. Em có chắc chắn muốn quay về không?")) {
      return;
    }
  }

  // Dừng đồng hồ đếm ngược nếu đang chạy
  if (quizTimerInterval) {
    clearInterval(quizTimerInterval);
    quizTimerInterval = null;
  }
  isExamStarted = false;
  isQuizSubmitted = false;

  const catalogView = document.getElementById("examCatalogView");
  const workspaceView = document.getElementById("examWorkspaceView");

  // Ẩn vùng làm bài, hiển thị lại Danh sách bộ đề thi
  if (workspaceView) workspaceView.style.display = "none";
  if (catalogView) {
    catalogView.style.display = "block";
    renderQuizHistoryTable(); // cập nhật lại bảng lịch sử nếu có
  }

  // Cuộn mượt lên đầu danh sách đề thi
  const quizSection = document.getElementById("quiz");
  if (quizSection) {
    quizSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  showToast("Đã quay về danh sách đề thi trực tuyến", "info");
};

// Lọc danh sách đề thi ở Catalog (Tất cả / Khối 12 / Khối 11)
window.filterCatalogExams = function(grade) {
  const cards = document.querySelectorAll(".catalog-exam-card");
  const btns = document.querySelectorAll(".catalog-filter-btn");

  btns.forEach(btn => {
    if (btn.getAttribute("data-filter") === grade) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  cards.forEach(card => {
    const cardGrade = card.getAttribute("data-grade");
    if (grade === "all" || cardGrade === grade) {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
};

// Cập nhật nhãn và mô tả trên các nút chế độ thi (Phần I, II, III)
function updateModeButtonsLabels() {
  const exam = (typeof EXAMS_DATABASE !== "undefined" && EXAMS_DATABASE[currentExamId]) 
               ? EXAMS_DATABASE[currentExamId] 
               : (typeof EXAM_11_GK1_TK5 !== "undefined" ? EXAM_11_GK1_TK5 : null);
  if (!exam) return;

  const btnAll = document.getElementById("modeBtnAll") || document.querySelector('.quiz-mode-btn[data-mode="all"]');
  const btnP1 = document.getElementById("modeBtnPart1") || document.querySelector('.quiz-mode-btn[data-mode="part1"]');
  const btnP2 = document.getElementById("modeBtnPart2") || document.querySelector('.quiz-mode-btn[data-mode="part2"]');
  const btnP3 = document.getElementById("modeBtnPart3") || document.querySelector('.quiz-mode-btn[data-mode="part3"]');

  const p1Len = (exam.part1 || []).length;
  const p2Len = (exam.part2 || []).length;
  const p3Len = (exam.part3 || []).length;
  const totalLen = p1Len + p2Len + p3Len;
  const isEssayExam = (exam.part3 || []).some(q => q.type === "essay") || currentExamId.startsWith("10_") || currentExamId.startsWith("11_");
  const timeLimit = (exam.config && exam.config.timeLimitMinutes) ? exam.config.timeLimitMinutes : 90;

  if (currentExamId === "12_KTTX3_VEC") {
    if (btnAll) btnAll.innerHTML = '<i class="fa-solid fa-file-lines"></i> Cả đề thi (8 câu - 15 phút)';
    if (btnP1) btnP1.innerHTML = '<i class="fa-solid fa-list-check"></i> Phần I: Trắc nghiệm (6 câu - 6.0đ)';
    if (btnP2) btnP2.innerHTML = '<i class="fa-solid fa-square-check"></i> Phần II: Đúng / Sai (2 câu - 4.0đ)';
    if (btnP3) btnP3.style.display = "none";
  } else if (isEssayExam) {
    if (btnAll) btnAll.innerHTML = `<i class="fa-solid fa-file-lines"></i> Cả đề thi (${totalLen} câu - ${timeLimit} phút)`;
    if (btnP1) btnP1.innerHTML = `<i class="fa-solid fa-list-check"></i> Phần I: Trắc nghiệm (${p1Len} câu - 4.0đ)`;
    if (btnP2) btnP2.innerHTML = `<i class="fa-solid fa-square-check"></i> Phần II: Đúng / Sai (${p2Len} câu - 3.0đ)`;
    if (btnP3) {
      btnP3.style.display = "";
      btnP3.innerHTML = `<i class="fa-solid fa-pen-nib"></i> Phần III: Tự luận (${p3Len} câu - 3.0đ)`;
    }
  } else {
    if (btnAll) btnAll.innerHTML = `<i class="fa-solid fa-file-lines"></i> Cả đề thi (${totalLen} câu - ${timeLimit} phút)`;
    if (btnP1) btnP1.innerHTML = `<i class="fa-solid fa-list-check"></i> Phần I: Trắc nghiệm (${p1Len} câu - 3.0đ)`;
    if (btnP2) btnP2.innerHTML = `<i class="fa-solid fa-square-check"></i> Phần II: Đúng / Sai (${p2Len} câu - 4.0đ)`;
    if (btnP3) {
      btnP3.style.display = "";
      btnP3.innerHTML = `<i class="fa-solid fa-pen-to-square"></i> Phần III: Trả lời ngắn (${p3Len} câu - 3.0đ)`;
    }
  }
}

// Cập nhật bảng thông báo khởi động và nút Bắt đầu làm bài
function updateExamStartBanner(exam, mode) {
  const banner = document.getElementById("examStartBanner");
  if (!banner) return;
  banner.classList.remove("started");

  const titleEl = document.getElementById("startBannerTitle");
  const timeEl = document.getElementById("startMetaTime");
  const countEl = document.getElementById("startMetaCount");
  const shuffleMetaEl = document.getElementById("startMetaShuffleCode");

  const timeMins = Math.round(totalQuizSeconds / 60);
  const countQ = activeQuizQuestions.length;

  if (titleEl) titleEl.textContent = exam.config.title;
  if (timeEl) timeEl.textContent = `${timeMins} phút`;
  if (countEl) countEl.textContent = `${countQ} câu`;
  if (shuffleMetaEl) shuffleMetaEl.textContent = currentShuffleCode;

  // Thêm trạng thái chờ vào vùng câu hỏi
  const container = document.getElementById("quizQuestionsContainer");
  if (container) container.classList.add("exam-waiting");

  const paletteBar = document.querySelector(".quiz-palette-bar");
  if (paletteBar) paletteBar.classList.add("exam-waiting");

  // Gắn sự kiện cảm ứng di động siêu nhạy cho nút Bắt đầu làm bài
  bindMobileTouchStartExam();
}

/**
 * Gắn sự kiện cảm ứng siêu nhạy cho nút Bắt đầu làm bài trên điện thoại (Android, iOS...)
 * Khắc phục triệt để hiện tượng trễ hoặc bị nuốt sự kiện tap/click trên mobile.
 */
function bindMobileTouchStartExam() {
  const btn = document.getElementById("btnStartExam");
  if (!btn) return;
  
  if (btn.dataset.touchBound === "true") return;
  btn.dataset.touchBound = "true";

  let touchHandled = false;
  btn.addEventListener("touchend", function(e) {
    e.preventDefault();
    touchHandled = true;
    if (typeof window.startExamSession === "function") {
      window.startExamSession();
    }
    setTimeout(() => { touchHandled = false; }, 400);
  }, { passive: false });

  btn.addEventListener("click", function(e) {
    if (touchHandled) return;
    if (typeof window.startExamSession === "function") {
      window.startExamSession();
    }
  });
}

/**
 * Cho phép học sinh trên điện thoại chạm vào bất kỳ đâu trên Thẻ đề thi trong Catalog để mở đề
 * Khắc phục tình trạng "thẻ bị liệt" khi không chạm đúng vào nút con.
 */
function initCatalogCardsClick() {
  document.querySelectorAll(".catalog-exam-card").forEach(card => {
    const examId = card.getAttribute("data-exam");
    if (!examId) return;
    if (card.dataset.clickBound === "true") return;
    card.dataset.clickBound = "true";
    card.addEventListener("click", function(e) {
      if (typeof window.openExamWorkspace === "function") {
        window.openExamWorkspace(examId);
      }
    });
  });
}

// Kích hoạt làm bài khi học sinh nhấn "BẮT ĐẦU LÀM BÀI"
window.startExamSession = function() {
  const nameInput = document.getElementById("studentNameInput");
  const classInput = document.getElementById("studentClassInput");

  let studentName = (nameInput ? nameInput.value : "").trim();
  let studentClass = (classInput ? classInput.value : "").trim();

  // Chuẩn hóa tối ưu di động: Nếu học sinh chưa điền hoặc bấm nhanh trên điện thoại, tự động fallback thân thiện, tuyệt đối không chặn/làm liệt nút
  if (!studentName) {
    studentName = localStorage.getItem("ths_sang_student_name") || "Học sinh THPT";
    if (nameInput) {
      nameInput.value = studentName;
    }
  }

  if (!studentClass) {
    const exam = (typeof EXAMS_DATABASE !== "undefined" && EXAMS_DATABASE[currentExamId]) 
                 ? EXAMS_DATABASE[currentExamId] 
                 : (typeof EXAM_11_GK1_TK5 !== "undefined" ? EXAM_11_GK1_TK5 : null);
    const defaultGrade = (exam && exam.config && exam.config.grade) ? exam.config.grade : "12";
    studentClass = localStorage.getItem("ths_sang_student_class") || `Lớp ${defaultGrade}`;
    if (classInput) {
      classInput.value = studentClass;
    }
  }

  if (nameInput) nameInput.style.borderColor = "";
  if (classInput) classInput.style.borderColor = "";

  localStorage.setItem("ths_sang_student_name", studentName);
  localStorage.setItem("ths_sang_student_class", studentClass);

  isExamStarted = true;
  window.isExamStarted = true;
  const banner = document.getElementById("examStartBanner");
  if (banner) banner.classList.add("started");

  const container = document.getElementById("quizQuestionsContainer");
  if (container) container.classList.remove("exam-waiting");

  const paletteBar = document.querySelector(".quiz-palette-bar");
  if (paletteBar) paletteBar.classList.remove("exam-waiting");

  const timerTextEl = document.querySelector(".quiz-timer-text");
  if (timerTextEl) timerTextEl.textContent = "Thời gian còn lại";

  startQuizTimer();
  showToast(`🚀 Chúc em ${studentName} (${studentClass}) làm bài thi thật tốt! Mã đề hoán vị: ${currentShuffleCode}`, "info");

  // Cuộn mượt xuống câu hỏi đầu tiên
  setTimeout(() => {
    const firstQ = document.querySelector(".question-item-card");
    if (firstQ) {
      firstQ.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, 100);
};

// Đổi đề thi hoán vị ngẫu nhiên mới
window.reshuffleCurrentExam = function() {
  loadQuestionsForMode(currentQuizMode);
  showToast(`🎲 Đã tạo đề hoán vị ngẫu nhiên mới (${currentShuffleCode})!`, "info");
};

// Cấu hình danh sách câu hỏi và thời gian theo từng chế độ
function loadQuestionsForMode(mode) {
  currentQuizMode = mode;
  userAnswersPart1 = {};
  userAnswersPart2 = {};
  userAnswersPart3 = {};
  essayGradeResults = {};
  isQuizSubmitted = false;
  isShowingAllSolutions = false;

  const exam = (typeof EXAMS_DATABASE !== "undefined" && EXAMS_DATABASE[currentExamId]) 
               ? EXAMS_DATABASE[currentExamId] 
               : (typeof EXAM_11_GK1_TK5 !== "undefined" ? EXAM_11_GK1_TK5 : null);
  if (!exam) return;

  const clockEl = document.getElementById("quizClock");
  const timeLabel = document.getElementById("quizTimeLabel");
  const titleDisplay = document.getElementById("quizTitleDisplay");

  // Chuẩn bị câu hỏi hoán vị ngẫu nhiên theo phần cho mỗi lần truy cập
  const shuffledData = prepareShuffledQuestions(exam, mode);
  activeQuizQuestions = shuffledData.selected;

  const isEssayMode = (exam.part3 || []).some(q => q.type === "essay") || currentExamId.startsWith("10_") || currentExamId.startsWith("11_");
  if (currentExamId === "12_KTTX3_VEC") {
    if (mode === "part1") {
      totalQuizSeconds = 10 * 60; // 10 phút
      if (timeLabel) timeLabel.textContent = `10 phút (Phần I: ${activeQuizQuestions.length} câu trắc nghiệm - 6.0 điểm • ${currentShuffleCode})`;
      if (titleDisplay) titleDisplay.textContent = `Phần I: Câu Hỏi Trắc Nghiệm Nhiều Phương Án (${exam.config.title})`;
    } else if (mode === "part2") {
      totalQuizSeconds = 8 * 60; // 8 phút
      if (timeLabel) timeLabel.textContent = `8 phút (Phần II: ${activeQuizQuestions.length} câu Đúng / Sai - 4.0 điểm • ${currentShuffleCode})`;
      if (titleDisplay) titleDisplay.textContent = `Phần II: Câu Hỏi Trắc Nghiệm Đúng / Sai (${exam.config.title})`;
    } else {
      totalQuizSeconds = 15 * 60; // 15 phút
      if (timeLabel) timeLabel.textContent = `15 phút (Đề KTTX Lần 3: ${activeQuizQuestions.length} câu - 10.0 điểm • ${currentShuffleCode})`;
      if (titleDisplay) titleDisplay.textContent = `${exam.config.title} [${currentShuffleCode}]`;
    }
  } else if (mode === "part1") {
    totalQuizSeconds = 45 * 60; // 45 phút
    const maxScoreP1 = isEssayMode ? "4.0 điểm" : "3.0 điểm";
    if (timeLabel) timeLabel.textContent = `45 phút (Phần I: ${activeQuizQuestions.length} câu trắc nghiệm - ${maxScoreP1} • ${currentShuffleCode})`;
    if (titleDisplay) titleDisplay.textContent = `Phần I: Câu Hỏi Trắc Nghiệm Nhiều Phương Án (${exam.config.title})`;
  } else if (mode === "part2") {
    totalQuizSeconds = 25 * 60; // 25 phút
    const maxScoreP2 = isEssayMode ? "3.0 điểm" : "4.0 điểm";
    if (timeLabel) timeLabel.textContent = `25 phút (Phần II: ${activeQuizQuestions.length} câu Đúng / Sai - ${maxScoreP2} • ${currentShuffleCode})`;
    if (titleDisplay) titleDisplay.textContent = `Phần II: Câu Hỏi Trắc Nghiệm Đúng / Sai (${exam.config.title})`;
  } else if (mode === "part3") {
    totalQuizSeconds = (isEssayMode ? 20 : 25) * 60;
    const p3Type = isEssayMode ? "Tự luận" : "Trả lời ngắn";
    if (timeLabel) timeLabel.textContent = `${isEssayMode ? "20" : "25"} phút (Phần III: ${activeQuizQuestions.length} câu ${p3Type} - 3.0 điểm • ${currentShuffleCode})`;
    if (titleDisplay) titleDisplay.textContent = `Phần III: Câu Hỏi ${p3Type} (${exam.config.title})`;
  } else {
    // Chế độ: Toàn bộ đề thi (Cả 3 phần)
    totalQuizSeconds = 90 * 60; // 90 phút chuẩn
    if (timeLabel) timeLabel.textContent = `90 phút (Cả đề thi gồm 3 phần - ${activeQuizQuestions.length} câu • ${currentShuffleCode})`;
    if (titleDisplay) titleDisplay.textContent = `${exam.config.title} [${currentShuffleCode}]`;
  }

  secondsRemaining = totalQuizSeconds;

  // Ẩn bảng kết quả cũ
  const resultCard = document.getElementById("quizResultCard");
  if (resultCard) resultCard.classList.remove("active");

  // Mở khóa nút nộp bài
  const btnSubmit = document.getElementById("btnSubmitQuiz");
  if (btnSubmit) {
    btnSubmit.disabled = false;
    btnSubmit.innerHTML = '<i class="fa-solid fa-cloud-arrow-up"></i> Nộp bài thi';
  }

  // Đặt lại đồng hồ đếm ngược và trạng thái chờ bấm "Bắt đầu làm bài"
  isExamStarted = false;
  if (quizTimerInterval) {
    clearInterval(quizTimerInterval);
    quizTimerInterval = null;
  }
  if (clockEl) {
    updateClockDisplay(clockEl, secondsRemaining);
    clockEl.classList.remove("warning");
  }
  const timerTextEl = document.querySelector(".quiz-timer-text");
  if (timerTextEl) timerTextEl.textContent = "Chờ bắt đầu";

  updateExamStartBanner(exam, mode);
  window.activeQuizQuestions = activeQuizQuestions;
  window.currentExamId = currentExamId;
  window.isExamStarted = isExamStarted;
  renderQuizQuestions();
  renderQuestionPalette();
  updateAnsweredCount();
}

function setupQuizModeButtons() {
  const modeBtns = document.querySelectorAll(".quiz-mode-btn");
  modeBtns.forEach(btn => {
    btn.onclick = () => {
      const mode = btn.getAttribute("data-mode");
      if (mode === currentQuizMode) return;

      if (!isQuizSubmitted && Object.keys(userAnswersPart1).length + Object.keys(userAnswersPart2).length + Object.keys(userAnswersPart3).length > 0) {
        if (!confirm("Chuyển chế độ sẽ làm mới các câu trả lời hiện tại. Em có chắc chắn muốn chuyển không?")) {
          return;
        }
      }

      modeBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      loadQuestionsForMode(mode);
    };
  });
}

window.switchQuizMode = function(mode) {
  const btn = document.querySelector(`.quiz-mode-btn[data-mode="${mode}"]`);
  if (btn) btn.click();
};

// Đồng hồ đếm ngược
function startQuizTimer() {
  const clockDisplay = document.getElementById("quizClock");
  if (!clockDisplay) return;

  clearInterval(quizTimerInterval);
  updateClockDisplay(clockDisplay, secondsRemaining);

  quizTimerInterval = setInterval(() => {
    if (secondsRemaining <= 0) {
      clearInterval(quizTimerInterval);
      showToast("Đã hết thời gian làm bài! Hệ thống đang tự động nộp bài...", "warning");
      submitQuiz(true);
      return;
    }

    secondsRemaining--;
    updateClockDisplay(clockDisplay, secondsRemaining);

    // Cảnh báo khi còn dưới 3 phút
    if (secondsRemaining <= 180) {
      clockDisplay.classList.add("warning");
    } else {
      clockDisplay.classList.remove("warning");
    }
  }, 1000);
}

function updateClockDisplay(el, secs) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  el.textContent = `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

// Render danh sách câu hỏi
function renderQuizQuestions() {
  const container = document.getElementById("quizQuestionsContainer");
  if (!container) return;

  let html = "";
  let lastPart = null;

  activeQuizQuestions.forEach((q, index) => {
    const qPart = q.part || "I";
    const qKey = `${qPart}_${q.id}`;
    const displayNum = q.displayNum || (index + 1);

    // Render Banner phân tách từng phần khi chuyển phần
    if (currentQuizMode === "all" && qPart !== lastPart) {
      lastPart = qPart;
      const isExam16_3 = currentExamId.startsWith("10_") || currentExamId.startsWith("11_") || activeQuizQuestions.some(item => item.part === "III" && item.type === "essay");
      const p3ItemsCount = activeQuizQuestions.filter(item => item.part === "III").length;
      if (qPart === "I") {
        const count = isExam16_3 ? "từ câu 1 đến câu 16" : "từ câu 1 đến câu 12";
        const score = isExam16_3 ? "Tối đa 4,0 điểm" : "Tối đa 3,0 điểm";
        html += `
          <div class="quiz-part-banner">
            <h4>PHẦN I. CÂU TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN</h4>
            <p>Thí sinh trả lời ${count}. Mỗi câu hỏi chỉ chọn một phương án đúng (Mỗi câu 0,25 điểm - ${score}). Đề thi đã được tự động hoán vị ngẫu nhiên câu hỏi và phương án.</p>
          </div>
        `;
      } else if (qPart === "II") {
        const count = isExam16_3 ? "từ câu 17 đến câu 19" : "từ câu 1 đến câu 4";
        const score = isExam16_3 ? "Tối đa 3,0 điểm" : "Tối đa 4,0 điểm";
        html += `
          <div class="quiz-part-banner" style="border-left-color: #38bdf8;">
            <h4>PHẦN II. CÂU TRẮC NGHIỆM ĐÚNG SAI</h4>
            <p>Thí sinh trả lời ${count}. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng (Đ) hoặc sai (S) (${score}).</p>
          </div>
        `;
      } else if (qPart === "III") {
        if (isExam16_3) {
          const essayRange = p3ItemsCount === 3 ? "từ câu 20 đến câu 22 (Mỗi câu 1,0 điểm - Tối đa 3,0 điểm)" : "câu 20 và 21 (Mỗi câu 1,5 điểm - Tối đa 3,0 điểm)";
          html += `
            <div class="quiz-part-banner" style="border-left-color: #10b981;">
              <h4>PHẦN III. CÂU TỰ LUẬN</h4>
              <p>Thí sinh giải chi tiết ${essayRange}. Thí sinh có thể ghi nháp vào ô bên dưới, đối chiếu lời giải và barem từng bước của Thầy Sáng sau khi nộp bài.</p>
            </div>
          `;
        } else {
          html += `
            <div class="quiz-part-banner" style="border-left-color: #4ade80;">
              <h4>PHẦN III. CÂU TRẮC NGHIỆM TRẢ LỜI NGẮN</h4>
              <p>Thí sinh trả lời từ câu 1 đến câu 6. Thí sinh giải toán và điền đáp số vào ô trống (Mỗi câu 0,5 điểm - Tối đa 3,0 điểm).</p>
            </div>
          `;
        }
      }
    }

    // Card câu hỏi
    html += `
      <div class="question-item-card" id="question-card-${qKey}" data-part="${qPart}" data-qid="${q.id}">
        <div class="question-header">
          <span class="q-badge">
            <i class="fa-solid fa-circle-question"></i> Câu ${displayNum} (Phần ${qPart})
          </span>
          <span class="q-topic">${escapeHtml(q.topic || "")}</span>
          <span style="font-size: 0.76rem; color: #64748b; background: #f1f5f9; padding: 2px 8px; border-radius: 4px; font-weight: 600;" title="Mã gốc câu hỏi">
            <i class="fa-solid fa-shuffle"></i> Mã gốc: C${q.origId || q.id}
          </span>
        </div>

        <div class="question-text">${q.question.replace(/\n/g, '<br>')}</div>

        ${q.svg ? `<div class="tikz-diagram-wrapper">${q.svg}</div>` : ""}

        <!-- Khung tương tác làm bài theo từng phần -->
        ${renderQuestionInputArea(q, qKey, qPart)}

        <!-- Khung lời giải chi tiết (ẩn mặc định, mở sau khi nộp bài) -->
        <div class="solution-box" id="solution-box-${qKey}">
          <div class="solution-box-title">
            <i class="fa-solid fa-lightbulb"></i> Lời giải chi tiết từ ThS. Lương Thanh Sáng:
          </div>
          <div class="solution-body">
            ${q.explanation}
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;

  // Cập nhật tổng số câu
  const totalCountEl = document.getElementById("totalQuestionsCount");
  if (totalCountEl) totalCountEl.textContent = activeQuizQuestions.length;

  // Khởi tạo các tiện ích tự luận (MathType, đính kèm ảnh, xem trước MathJax)
  activeQuizQuestions.forEach(q => {
    if (q.part === "III" && q.type === "essay") {
      renderEssayImageThumbnails(q.id);
      setupEssayPasteAndDrop(q.id);
      updateMathPreview(q.id);
    }
  });

  triggerMathJax();
}

function renderQuestionInputArea(q, qKey, qPart) {
  if (qPart === "I") {
    // Trắc nghiệm 4 lựa chọn A, B, C, D (đã hoán vị ngẫu nhiên)
    return `
      <div class="options-grid" id="options-group-${qKey}">
        ${q.options.map(opt => `
          <label class="option-label" data-qkey="${qKey}" data-opt="${opt.id}" onclick="selectPart1Option('${q.id}', '${opt.id}')">
            <input type="radio" name="opt_${qKey}" value="${opt.id}" class="option-radio">
            <span class="option-badge">${opt.id}</span>
            <span class="option-text">${opt.text}</span>
          </label>
        `).join("")}
      </div>
    `;
  } else if (qPart === "II") {
    // Trắc nghiệm Đúng / Sai (4 ý a, b, c, d)
    const curAnsObj = userAnswersPart2[q.id] || {};
    return `
      <div class="tf-table" id="tf-group-${qKey}">
        ${q.items.map(item => {
          const studentChoice = curAnsObj[item.id];
          const isTrueSel = studentChoice === true;
          const isFalseSel = studentChoice === false;
          return `
            <div class="tf-row" id="tf-row-${q.id}-${item.id}">
              <div class="tf-text"><strong>${item.id})</strong> ${item.text}</div>
              <div class="tf-actions">
                <button type="button" class="tf-btn btn-true ${isTrueSel ? 'selected selected-true' : ''}" id="tf-btn-${q.id}-${item.id}-true" onclick="selectPart2Choice('${q.id}', '${item.id}', true)">
                  <i class="fa-solid fa-check"></i> Đúng
                </button>
                <button type="button" class="tf-btn btn-false ${isFalseSel ? 'selected selected-false' : ''}" id="tf-btn-${q.id}-${item.id}-false" onclick="selectPart2Choice('${q.id}', '${item.id}', false)">
                  <i class="fa-solid fa-xmark"></i> Sai
                </button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  } else if (qPart === "III") {
    if (q.type === "essay") {
      // Dành cho đề tự luận (Toán 11)
      const essayData = getEssayData(q.id);
      const savedText = essayData.text || "";
      return `
        <div class="essay-workspace" id="essay-group-${qKey}">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 6px;">
            <label class="essay-label" for="essay-input-${q.id}" style="margin-bottom: 0;">
              <i class="fa-solid fa-pen-nib"></i> Bài làm / Các bước giải của em:
            </label>
            <span style="font-size: 0.82rem; color: #475569; font-weight: 600;">
              <i class="fa-solid fa-award" style="color: var(--accent-gold);"></i> Thang điểm: <strong>${q.maxScore || 1.5} điểm</strong> (chia nhỏ đến 0,25đ)
            </span>
          </div>

          <!-- THANH TOÁN TỬ & KÝ HIỆU TOÁN HỌC (MATHTYPE / EQUATION TOOLBAR) -->
          <div class="math-editor-toolbar" id="math-toolbar-${q.id}">
            <div class="toolbar-header">
              <span class="toolbar-title"><i class="fa-solid fa-calculator"></i> Bảng ký hiệu Toán (MathType / Equation):</span>
              <div class="toolbar-tabs">
                <button type="button" class="toolbar-tab active" data-tab="common" onclick="switchMathTab(${q.id}, 'common')">Cơ bản</button>
                <button type="button" class="toolbar-tab" data-tab="trig" onclick="switchMathTab(${q.id}, 'trig')">Lượng giác</button>
                <button type="button" class="toolbar-tab" data-tab="algebra" onclick="switchMathTab(${q.id}, 'algebra')">Đại số</button>
                <button type="button" class="toolbar-tab" data-tab="geometry" onclick="switchMathTab(${q.id}, 'geometry')">Hình học & Tập hợp</button>
              </div>
            </div>
            <div class="toolbar-palette">
              <div class="symbol-group tab-group-common">
                <button type="button" class="math-sym-btn" title="Phân số" onclick="toggleFractionPopover(${q.id}, event)"><span style="font-weight:700;">a/b</span></button>
                <button type="button" class="math-sym-btn" title="Căn bậc hai" onclick="insertMathSymbol(${q.id}, '√(x)', 2, 3)"><span style="font-weight:700;">√x</span></button>
                <button type="button" class="math-sym-btn" title="Bình phương" onclick="insertMathSymbol(${q.id}, '²')"><span style="font-weight:700;">x²</span></button>
                <button type="button" class="math-sym-btn" title="Lũy thừa n" onclick="insertMathSymbol(${q.id}, 'ⁿ')"><span style="font-weight:700;">xⁿ</span></button>
                <button type="button" class="math-sym-btn" title="Số Pi" onclick="insertMathSymbol(${q.id}, 'π')"><span style="font-weight:700;">π</span></button>
                <button type="button" class="math-sym-btn" title="Cộng trừ" onclick="insertMathSymbol(${q.id}, '±')"><span style="font-weight:700;">±</span></button>
                <button type="button" class="math-sym-btn" title="Tương đương" onclick="insertMathSymbol(${q.id}, ' ⇔ ')"><span style="font-weight:700;">⇔</span></button>
                <button type="button" class="math-sym-btn" title="Suy ra" onclick="insertMathSymbol(${q.id}, ' ⇒ ')"><span style="font-weight:700;">⇒</span></button>
                <button type="button" class="math-sym-btn" title="k thuộc Z" onclick="insertMathSymbol(${q.id}, ' (k ∈ ℤ)')"><span style="font-weight:700;">k∈ℤ</span></button>
              </div>
            </div>
          </div>

          <textarea 
            id="essay-input-${q.id}" 
            class="essay-textarea" 
            placeholder="Nhập chi tiết lời giải hoặc các bước biến đổi của em tại đây..." 
            oninput="handleEssayTextInput(${q.id}, this.value)"
          >${escapeHtml(savedText)}</textarea>
        </div>
      `;
    } else {
      // Trả lời ngắn (Toán 12)
      return `
        <div class="short-answer-group" id="short-group-${qKey}">
          <label class="short-answer-label" for="short-input-${q.id}">
            <i class="fa-solid fa-keyboard"></i> Đáp số của em:
          </label>
          <div class="short-input-row">
            <input 
              type="text" 
              id="short-input-${q.id}" 
              class="short-answer-input" 
              placeholder="Nhập số nguyên hoặc số thập phân (Ví dụ: -2 hoặc 3,5 hoặc 0.25)" 
              value="${escapeHtml(userAnswersPart3[q.id] || '')}" 
              oninput="handleShortAnswerInput(${q.id}, this.value)"
            >
            <span class="short-answer-hint"><i class="fa-solid fa-circle-info"></i> Điền số</span>
          </div>
        </div>
      `;
    }
  }
  return "";
}

function renderQuestionPalette() {
  const palette = document.getElementById("paletteButtons");
  if (!palette) return;

  palette.innerHTML = activeQuizQuestions.map((q, idx) => {
    const qPart = q.part || "I";
    const qKey = `${qPart}_${q.id}`;
    const displayNum = q.displayNum || (idx + 1);

    return `
      <button type="button" class="q-nav-btn" id="nav-btn-${qKey}" onclick="scrollToQuestionKey('${qKey}')" title="Câu ${displayNum} (Phần ${qPart})">
        ${displayNum}
      </button>
    `;
  }).join("");
}

// Xử lý chọn đáp án Phần I
window.selectPart1Option = function(qId, optId) {
  if (isQuizSubmitted) return;
  if (!isExamStarted && typeof startExamSession === "function") {
    startExamSession();
  }

  userAnswersPart1[qId] = optId;

  const qKey = `I_${qId}`;
  const group = document.getElementById(`options-group-${qKey}`);
  if (group) {
    group.querySelectorAll(".option-label").forEach(lbl => {
      if (lbl.getAttribute("data-opt") === optId) {
        lbl.classList.add("selected");
      } else {
        lbl.classList.remove("selected");
      }
    });
  }

  updatePaletteStatus();
  updateAnsweredCount();
};

// Xử lý chọn Đúng / Sai cho Phần II
window.selectPart2Choice = function(qId, itemId, isTrue) {
  if (isQuizSubmitted) return;
  
  // Tự động kích hoạt phiên làm bài nếu học sinh chưa nhấn nút Bắt đầu (không chặn học sinh)
  if (!isExamStarted) {
    isExamStarted = true;
    window.isExamStarted = true;
    const banner = document.getElementById("examStartBanner");
    if (banner) banner.classList.add("started");
    const container = document.getElementById("quizQuestionsContainer");
    if (container) container.classList.remove("exam-waiting");
    const paletteBar = document.querySelector(".quiz-palette-bar");
    if (paletteBar) paletteBar.classList.remove("exam-waiting");
    const timerTextEl = document.querySelector(".quiz-timer-text");
    if (timerTextEl) timerTextEl.textContent = "Thời gian còn lại";
    startQuizTimer();
  }

  if (!userAnswersPart2[qId]) {
    userAnswersPart2[qId] = {};
  }
  userAnswersPart2[qId][itemId] = isTrue;

  const btnTrue = document.getElementById(`tf-btn-${qId}-${itemId}-true`);
  const btnFalse = document.getElementById(`tf-btn-${qId}-${itemId}-false`);

  if (isTrue) {
    if (btnTrue) {
      btnTrue.classList.add("selected", "selected-true");
    }
    if (btnFalse) {
      btnFalse.classList.remove("selected", "selected-false");
    }
  } else {
    if (btnFalse) {
      btnFalse.classList.add("selected", "selected-false");
    }
    if (btnTrue) {
      btnTrue.classList.remove("selected", "selected-true");
    }
  }

  updatePaletteStatus();
  updateAnsweredCount();
};

// Xử lý nhập đáp án ngắn Phần III
window.handleShortAnswerInput = function(qId, value) {
  if (isQuizSubmitted) return;
  if (!isExamStarted && typeof startExamSession === "function") {
    startExamSession();
  }

  const trimmed = value.trim();
  if (trimmed === "") {
    delete userAnswersPart3[qId];
  } else {
    userAnswersPart3[qId] = trimmed;
  }

  updatePaletteStatus();
  updateAnsweredCount();
};

function scrollToQuestionKey(qKey) {
  const card = document.getElementById(`question-card-${qKey}`);
  if (card) {
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.add("highlight");
    setTimeout(() => card.classList.remove("highlight"), 1200);
  }
}

function updatePaletteStatus() {
  activeQuizQuestions.forEach(q => {
    const qPart = q.part || "I";
    const qKey = `${qPart}_${q.id}`;
    const navBtn = document.getElementById(`nav-btn-${qKey}`);
    if (!navBtn) return;

    let isAnswered = false;
    if (qPart === "I") {
      isAnswered = !!userAnswersPart1[q.id];
    } else if (qPart === "II") {
      const ansObj = userAnswersPart2[q.id] || {};
      const count = Object.keys(ansObj).length;
      isAnswered = count === 4;
    } else if (qPart === "III") {
      if (q.type === "essay") {
        const ed = getEssayData(q.id);
        isAnswered = !!(ed && (ed.text || (ed.images && ed.images.length > 0)));
      } else {
        isAnswered = !!userAnswersPart3[q.id];
      }
    }

    if (isAnswered) {
      navBtn.classList.add("answered");
    } else {
      navBtn.classList.remove("answered");
    }
  });
}

function updateAnsweredCount() {
  let count = 0;
  activeQuizQuestions.forEach(q => {
    const qPart = q.part || "I";
    if (qPart === "I" && userAnswersPart1[q.id]) count++;
    else if (qPart === "II") {
      const obj = userAnswersPart2[q.id] || {};
      if (Object.keys(obj).length === 4) count++;
    } else if (qPart === "III") {
      if (q.type === "essay") {
        const ed = getEssayData(q.id);
        if (ed && (ed.text || (ed.images && ed.images.length > 0))) count++;
      } else if (userAnswersPart3[q.id]) {
        count++;
      }
    }
  });

  const el = document.getElementById("answeredCount");
  if (el) el.textContent = count;
}

function resetCurrentAnswers() {
  if (isQuizSubmitted) {
    showToast("Bài thi đã nộp, không thể xóa lựa chọn!", "warning");
    return;
  }

  if (confirm("Em có chắc chắn muốn xóa toàn bộ các câu trả lời hiện tại không?")) {
    userAnswersPart1 = {};
    userAnswersPart2 = {};
    userAnswersPart3 = {};
    renderQuizQuestions();
    renderQuestionPalette();
    updateAnsweredCount();
    showToast("Đã làm mới bảng trả lời!", "info");
  }
}

function confirmAndSubmitQuiz() {
  if (isQuizSubmitted) {
    showToast("Bài thi đã được nộp và chấm điểm rồi!", "info");
    return;
  }

  const answered = parseInt(document.getElementById("answeredCount")?.textContent || "0");
  const total = activeQuizQuestions.length;

  if (answered < total) {
    if (!confirm(`Em còn ${total - answered} câu chưa hoàn thành.
Em có chắc chắn muốn nộp bài ngay bây giờ không?`)) {
      return;
    }
  } else {
    if (!confirm("Em đã hoàn thành bài thi. Xác nhận nộp bài để xem điểm số và lời nhận xét ngay?")) {
      return;
    }
  }

  submitQuiz(false);
}

// ==================== CÁC HÀM BỔ TRỢ TỰ LUẬN & BẢNG KÝ HIỆU TOÁN HỌC ====================
const essayStudentData = {};

function getEssayData(qId) {
  if (!essayStudentData[qId]) {
    essayStudentData[qId] = { text: "", images: [] };
  }
  return essayStudentData[qId];
}

window.handleEssayTextInput = function(qId, val) {
  if (isQuizSubmitted) return;
  if (!isExamStarted && typeof startExamSession === "function") {
    startExamSession();
  }
  const ed = getEssayData(qId);
  ed.text = val;
  updatePaletteStatus();
  updateAnsweredCount();
};

function renderEssayImageThumbnails(qId) {}
function setupEssayPasteAndDrop(qId) {}
function updateMathPreview(qId) {}

window.switchMathTab = function(qId, tabName) {
  const tb = document.getElementById(`math-toolbar-${qId}`);
  if (!tb) return;
  tb.querySelectorAll(".toolbar-tab").forEach(t => {
    t.classList.toggle("active", t.getAttribute("data-tab") === tabName);
  });
};

window.insertMathSymbol = function(qId, symbol, selOffset = 0, selLen = 0) {
  const ta = document.getElementById(`essay-input-${qId}`);
  if (!ta) return;
  const start = ta.selectionStart;
  const end = ta.selectionEnd;
  const val = ta.value;
  ta.value = val.substring(0, start) + symbol + val.substring(end);
  ta.focus();
  if (selOffset > 0) {
    ta.setSelectionRange(start + selOffset, start + selOffset + selLen);
  } else {
    ta.setSelectionRange(start + symbol.length, start + symbol.length);
  }
  window.handleEssayTextInput(qId, ta.value);
};

window.toggleFractionPopover = function(qId, event) {
  window.insertMathSymbol(qId, "\\frac{a}{b}", 6, 1);
};

function autoGradeEssayQuestion(q, essayData) {
  let earnedScore = 0;
  const rubricResults = [];
  const text = (essayData && essayData.text) ? essayData.text.toLowerCase() : "";
  const maxScore = q.maxScore || 1.5;
  const rubrics = q.rubric || [];

  if (rubrics.length > 0) {
    rubrics.forEach(r => {
      let matched = false;
      if (r.keywords && Array.isArray(r.keywords)) {
        matched = r.keywords.some(kw => text.includes(kw.toLowerCase()));
      }
      if (matched) {
        earnedScore += r.points;
      }
      rubricResults.push({
        id: r.id,
        label: r.label,
        points: r.points,
        matched: matched
      });
    });
  } else {
    if (text.length > 20) earnedScore = maxScore;
  }
  if (earnedScore > maxScore) earnedScore = maxScore;
  return { earnedScore, maxScore, rubricResults };
}

function renderAutoGradeRubricCard(q, qKey, gradeResult) {
  const solBox = document.getElementById(`solution-box-${qKey}`);
  if (!solBox) return;
  let rubricBox = document.getElementById(`rubric-box-${qKey}`);
  if (!rubricBox) {
    rubricBox = document.createElement("div");
    rubricBox.id = `rubric-box-${qKey}`;
    rubricBox.className = "auto-grade-rubric-card";
    rubricBox.style.cssText = "background: #f0fdf4; border: 1.5px solid #86efac; border-radius: 10px; padding: 12px 16px; margin-bottom: 12px;";
    solBox.insertBefore(rubricBox, solBox.querySelector(".solution-body"));
  }
  rubricBox.innerHTML = `
    <div style="font-weight: 700; color: #166534; margin-bottom: 6px;">
      <i class="fa-solid fa-calculator"></i> Barem chấm điểm tự động: ${gradeResult.earnedScore.toFixed(2)} / ${gradeResult.maxScore.toFixed(2)} điểm
    </div>
    <div style="font-size: 0.85rem; color: #334155;">
      ${(gradeResult.rubricResults || []).map(r => `
        <div style="display: flex; align-items: center; gap: 8px; margin: 4px 0;">
          <i class="fa-solid ${r.matched ? 'fa-circle-check' : 'fa-circle-xmark'}" style="color: ${r.matched ? '#16a34a' : '#dc2626'};"></i>
          <span>${escapeHtml(r.label)}: <strong>${r.matched ? '+' + r.points + 'đ' : '0đ'}</strong></span>
        </div>
      `).join("")}
    </div>
  `;
}

// Sinh chẩn đoán bẫy đề thi & Lời khuyên sư phạm của Thầy Sáng
function getDiagnosticTip(q) {
  if (q.diagnosticTip) return q.diagnosticTip;
  const topic = (q.topic || "").toLowerCase();
  const text = (q.question || "").toLowerCase();

  if (topic.includes("vectơ") || topic.includes("vector") || text.includes("vectơ") || text.includes("tọa độ") || text.includes("hệ trục")) {
    return "💡 <strong>Bẫy thường gặp &amp; Khắc phục:</strong> Cần nhớ thứ tự $(x; y; z)$ tương ứng với các vectơ đơn vị $\\vec{i}, \\vec{j}, \\vec{k}$. Vectơ nối hai điểm $\\vec{AB} = (x_B - x_A; y_B - y_A; z_B - z_A)$ (lấy điểm ngọn trừ điểm gốc). Tích vô hướng $\\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2 + z_1 z_2$, hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng 0!";
  }
  if (topic.includes("tiệm cận") || text.includes("tiệm cận")) {
    return "💡 <strong>Bẫy thường gặp &amp; Khắc phục:</strong> Cần nhớ tiệm cận đứng là nghiệm của mẫu số $x = x_0$ sao cho tử khác 0. Tiệm cận ngang tìm bằng $\\lim_{x \\to \\pm\\infty} y$. Cẩn thận dấu âm/dương khi đưa căn bậc hai ra ngoài trị tuyệt đối $|x|$!";
  }
  if (topic.includes("cực trị") || text.includes("cực đại") || text.includes("cực tiểu")) {
    return "💡 <strong>Bẫy thường gặp &amp; Khắc phục:</strong> Điểm cực trị của hàm số là $x_0$, còn giá trị cực trị là $y(x_0)$. Đạo hàm $y'$ phải đổi dấu khi đi qua $x_0$. Nếu $y'$ không đổi dấu qua nghiệm bội chẵn thì nghiệm đó không phải là cực trị!";
  }
  if (topic.includes("đồng biến") || topic.includes("nghịch biến") || text.includes("khoảng đồng biến")) {
    return "💡 <strong>Bẫy thường gặp &amp; Khắc phục:</strong> Kết luận khoảng đơn điệu phải dùng dấu chấm phẩy hoặc từ 'và', tuyệt đối không dùng dấu hợp $\\cup$ hay từ 'hoặc'. Với hàm phân thức bậc nhất/bậc nhất, đạo hàm $y'$ không bằng 0 tại bất kỳ điểm nào!";
  }
  if (topic.includes("lớn nhất") || topic.includes("nhỏ nhất") || text.includes("max") || text.includes("min")) {
    return "💡 <strong>Bẫy thường gặp &amp; Khắc phục:</strong> Khi tìm GTLN, GTNN trên đoạn $[a; b]$, em cần tính đạo hàm, lọc các nghiệm $x_i \\in [a; b]$, rồi so sánh các giá trị $y(x_i)$ cùng với hai đầu mút $y(a), y(b)$. Tránh lấy nhầm nghiệm nằm ngoài đoạn!";
  }
  if (topic.includes("cấp số cộng") || text.includes("cấp số cộng")) {
    return "💡 <strong>Bẫy thường gặp &amp; Khắc phục:</strong> Chú ý công thức số hạng tổng quát $u_n = u_1 + (n-1)d$ (lưu ý là $n-1$, không phải $n$) và công sai $d = u_{k+1} - u_k$. Tổng $n$ số hạng đầu $S_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n[2u_1 + (n-1)d]}{2}$.";
  }
  if (topic.includes("cấp số nhân") || text.includes("cấp số nhân")) {
    return "💡 <strong>Bẫy thường gặp &amp; Khắc phục:</strong> Số hạng tổng quát $u_n = u_1 \\cdot q^{n-1}$. Khi công bội $q < 0$, các số hạng sẽ đan dấu âm dương. Tổng $n$ số hạng đầu $S_n = \\frac{u_1(1 - q^n)}{1 - q}$ ($q \\ne 1$).";
  }
  if (topic.includes("dãy số") || text.includes("dãy số tăng") || text.includes("bị chặn")) {
    return "💡 <strong>Bẫy thường gặp &amp; Khắc phục:</strong> Để xét tính tăng giảm, xét hiệu $u_{n+1} - u_n$ hoặc tỉ số $\\frac{u_{n+1}}{u_n}$ (nếu $u_n > 0$). Chú ý thay $n$ bằng $n+1$ vào toàn bộ biểu thức của $u_n$ trước khi quy đồng.";
  }
  if (topic.includes("lượng giác") || text.includes("sin") || text.includes("cos")) {
    return "💡 <strong>Bẫy thường gặp &amp; Khắc phục:</strong> Chú ý điều kiện xác định của $\\tan$ và $\\cot$. Khi giải phương trình lượng giác, đừng quên họ nghiệm cộng $k2\\pi$ (cho sin, cos) hoặc $k\\pi$ (cho tan, cot), và phân biệt rõ đơn vị radian với độ ($^\\circ$)!";
  }
  if (topic.includes("thể tích") || topic.includes("khối chóp") || topic.includes("lăng trụ") || text.includes("thể tích")) {
    return "💡 <strong>Bẫy thường gặp &amp; Khắc phục:</strong> Xác định chính xác chân đường cao và công thức: $V_{\\text{chóp}} = \\frac{1}{3} S_{\\text{đáy}} \\cdot h$, còn $V_{\\text{lăng trụ}} = S_{\\text{đáy}} \\cdot h$ (không có hệ số $\\frac{1}{3}$). Chú ý tính diện tích đáy cẩn thận!";
  }
  if (topic.includes("xác suất") || topic.includes("thống kê") || text.includes("xác suất")) {
    return "💡 <strong>Bẫy thường gặp &amp; Khắc phục:</strong> Xác định rõ không gian mẫu $n(\\Omega)$. Cẩn thận phân biệt biến cố độc lập (dùng quy tắc nhân $P(AB) = P(A)P(B)$) và biến cố xung khắc (dùng quy tắc cộng). Thử dùng biến cố đối $1 - P(\\overline{A})$ nếu có từ 'ít nhất một'!";
  }
  return "💡 <strong>Bẫy thường gặp &amp; Khắc phục:</strong> Đọc kỹ lại giả thiết đề bài, tránh nhầm lẫn dấu và bước biến đổi rút gọn. Em hãy bấm nút <em>'Xem lời giải câu này'</em> bên cạnh để đối chiếu phương pháp chuẩn của Thầy Sáng nhé!";
}

// Chấm điểm chuẩn theo quy định của Bộ Giáo dục & Đào tạo
function submitQuiz(isAuto = false) {
  if (isQuizSubmitted) return;
  isQuizSubmitted = true;
  clearInterval(quizTimerInterval);

  let scorePart1 = 0;
  let scorePart2 = 0;
  let scorePart3 = 0;

  let correctCountTotal = 0;
  let wrongCountTotal = 0;
  const diagnosticMistakes = [];

  const isExam11 = currentExamId.startsWith("10_") || currentExamId.startsWith("11_");
  const isExamKTTX3 = (currentExamId === "12_KTTX3_VEC");

  activeQuizQuestions.forEach((q, index) => {
    const qPart = q.part || "I";
    const qKey = `${qPart}_${q.id}`;
    const displayNum = q.displayNum || (index + 1);
    const card = document.getElementById(`question-card-${qKey}`);
    const navBtn = document.getElementById(`nav-btn-${qKey}`);

    if (qPart === "I") {
      const studentAns = userAnswersPart1[q.id];
      const isCorrect = studentAns === q.correctAnswer;

      if (card) {
        card.setAttribute("data-result-status", isCorrect ? "correct" : "wrong");
      }

      if (isCorrect) {
        scorePart1 += isExamKTTX3 ? 1.0 : 0.25;
        correctCountTotal++;
        if (navBtn) {
          navBtn.classList.remove("answered");
          navBtn.classList.add("result-correct");
        }
      } else {
        wrongCountTotal++;
        if (navBtn) {
          navBtn.classList.remove("answered");
          navBtn.classList.add("result-wrong");
        }

        // Lấy nội dung phương án chọn vs phương án đúng
        let studentAnsText = "Chưa chọn đáp án";
        let correctAnsText = `Phương án ${q.correctAnswer}`;
        if (q.options && Array.isArray(q.options)) {
          const sOpt = q.options.find(o => o.id === studentAns);
          if (sOpt) studentAnsText = `[${sOpt.id}] ${sOpt.text}`;
          const cOpt = q.options.find(o => o.id === q.correctAnswer);
          if (cOpt) correctAnsText = `[${cOpt.id}] ${cOpt.text}`;
        }

        diagnosticMistakes.push({
          qKey,
          qId: q.id,
          displayNum,
          part: "I",
          topic: q.topic || "Trắc nghiệm nhiều phương án",
          questionSnippet: q.question,
          studentAnsText,
          correctAnsText,
          tip: getDiagnosticTip(q)
        });
      }

      // Tô màu đáp án trên card
      if (card) {
        card.querySelectorAll(".option-label").forEach(lbl => {
          const opt = lbl.getAttribute("data-opt");
          if (opt === q.correctAnswer) {
            lbl.classList.add("correct-answer");
          } else if (opt === studentAns && !isCorrect) {
            lbl.classList.add("wrong-answer");
          }
        });
      }

    } else if (qPart === "II") {
      // Đề thi đúng/sai: 1 ý đúng = 0.1đ; 2 ý đúng = 0.25đ; 3 ý đúng = 0.5đ; 4 ý đúng = 1.0đ
      const studentObj = userAnswersPart2[q.id] || {};
      let subCorrectCount = 0;
      const tfItemsReview = [];

      q.items.forEach(item => {
        const studentChoice = studentObj[item.id];
        // Chuẩn hóa đáp án đúng: hỗ trợ cả boolean true/false lẫn chuỗi "D", "Đ", "S"
        const isItemExpectedTrue = (item.correct === true || item.correct === "D" || item.correct === "Đ" || item.correct === "true" || item.correct === "T");
        const isItemCorrect = (studentChoice === isItemExpectedTrue);
        if (isItemCorrect) subCorrectCount++;

        tfItemsReview.push({
          id: item.id,
          text: item.text,
          studentChoice: studentChoice === true ? "Đúng" : (studentChoice === false ? "Sai" : "Chưa chọn"),
          correctChoice: isItemExpectedTrue ? "Đúng" : "Sai",
          isItemCorrect: isItemCorrect
        });

        // Tô màu nút True / False
        const btnTrue = document.getElementById(`tf-btn-${q.id}-${item.id}-true`);
        const btnFalse = document.getElementById(`tf-btn-${q.id}-${item.id}-false`);

        if (isItemExpectedTrue) {
          if (btnTrue) btnTrue.classList.add("correct-state");
          if (studentChoice === false && btnFalse) btnFalse.classList.add("wrong-state");
        } else {
          if (btnFalse) btnFalse.classList.add("correct-state");
          if (studentChoice === true && btnTrue) btnTrue.classList.add("wrong-state");
        }
      });

      let qScore = 0;
      if (isExamKTTX3) {
        if (subCorrectCount === 1) qScore = 0.2;
        else if (subCorrectCount === 2) qScore = 0.5;
        else if (subCorrectCount === 3) qScore = 1.0;
        else if (subCorrectCount === 4) qScore = 2.0;
      } else {
        if (subCorrectCount === 1) qScore = 0.1;
        else if (subCorrectCount === 2) qScore = 0.25;
        else if (subCorrectCount === 3) qScore = 0.5;
        else if (subCorrectCount === 4) qScore = 1.0;
      }

      scorePart2 += qScore;
      const isAllCorrect = (subCorrectCount === 4);

      if (card) {
        card.setAttribute("data-result-status", isAllCorrect ? "correct" : "wrong");
      }

      if (isAllCorrect) {
        correctCountTotal++;
      } else {
        wrongCountTotal++;
        diagnosticMistakes.push({
          qKey,
          qId: q.id,
          displayNum,
          part: "II",
          topic: q.topic || "Trắc nghiệm Đúng / Sai",
          questionSnippet: q.question,
          subCorrectCount,
          totalItems: q.items.length,
          earnedScore: qScore,
          maxScore: isExamKTTX3 ? 2.0 : 1.0,
          tfItems: tfItemsReview,
          tip: getDiagnosticTip(q)
        });
      }

      if (navBtn) {
        navBtn.classList.remove("answered");
        if (subCorrectCount >= 3) navBtn.classList.add("result-correct");
        else navBtn.classList.add("result-wrong");
      }

    } else if (qPart === "III") {
      if (q.type === "essay") {
        // Tự luận (Toán 11 - Mỗi câu 1.5đ - Chấm tự động theo Barem)
        const essayData = getEssayData(q.id);
        const gradeResult = autoGradeEssayQuestion(q, essayData);
        essayGradeResults[q.id] = gradeResult;

        scorePart3 += gradeResult.earnedScore;
        const isPassing = gradeResult.earnedScore >= (q.maxScore || 1.5);

        if (card) {
          card.setAttribute("data-result-status", isPassing ? "correct" : "wrong");
        }

        if (isPassing) {
          correctCountTotal++;
          if (navBtn) {
            navBtn.classList.remove("answered");
            navBtn.classList.add("result-correct");
          }
        } else {
          wrongCountTotal++;
          if (navBtn) {
            navBtn.classList.remove("answered");
            navBtn.classList.add("result-wrong");
          }
          diagnosticMistakes.push({
            qKey,
            qId: q.id,
            displayNum,
            part: "III",
            type: "essay",
            topic: q.topic || "Tự luận",
            questionSnippet: q.question,
            earnedScore: gradeResult.earnedScore,
            maxScore: q.maxScore || 1.5,
            studentAnsText: (essayData && essayData.text) ? essayData.text : "Chưa có lời giải chi tiết",
            correctAnsText: "Xem barem chi tiết từng bước 0,25đ của Thầy Sáng ở khung lời giải",
            tip: getDiagnosticTip(q)
          });
        }

        renderAutoGradeRubricCard(q, qKey, gradeResult);
      } else {
        // Trả lời ngắn (Toán 12 - Mỗi câu 0.5đ)
        const studentRaw = userAnswersPart3[q.id] || "";
        const normalized = studentRaw.replace(/\s+/g, "").replace(".", ",");
        const acceptable = (q.acceptableAnswers || [q.correctAnswer]).map(a => a.replace(/\s+/g, "").replace(".", ","));

        const isCorrect = acceptable.includes(normalized);
        const inputEl = document.getElementById(`short-input-${q.id}`);

        if (card) {
          card.setAttribute("data-result-status", isCorrect ? "correct" : "wrong");
        }

        if (isCorrect) {
          scorePart3 += 0.5;
          correctCountTotal++;
          if (inputEl) inputEl.classList.add("correct");
          if (navBtn) {
            navBtn.classList.remove("answered");
            navBtn.classList.add("result-correct");
          }
        } else {
          wrongCountTotal++;
          if (inputEl) inputEl.classList.add("wrong");
          if (navBtn) {
            navBtn.classList.remove("answered");
            navBtn.classList.add("result-wrong");
          }

          diagnosticMistakes.push({
            qKey,
            qId: q.id,
            displayNum,
            part: "III",
            type: "short",
            topic: q.topic || "Trả lời ngắn",
            questionSnippet: q.question,
            studentAnsText: studentRaw !== "" ? studentRaw : "Chưa nhập đáp số",
            correctAnsText: q.correctAnswer || (q.acceptableAnswers ? q.acceptableAnswers.join(" hoặc ") : ""),
            tip: getDiagnosticTip(q)
          });
        }
      }
    }
  });

  // Tính tổng điểm theo chế độ
  let finalScore = 0;
  if (isExamKTTX3) {
    if (currentQuizMode === "part1") {
      finalScore = (scorePart1 / 6.0) * 10.0;
    } else if (currentQuizMode === "part2") {
      finalScore = (scorePart2 / 4.0) * 10.0;
    } else {
      finalScore = scorePart1 + scorePart2;
    }
  } else if (isExam11) {
    if (currentQuizMode === "part1") {
      finalScore = (scorePart1 / 4.0) * 10.0;
    } else if (currentQuizMode === "part2") {
      finalScore = (scorePart2 / 3.0) * 10.0;
    } else if (currentQuizMode === "part3") {
      finalScore = (scorePart3 / 3.0) * 10.0;
    } else {
      finalScore = scorePart1 + scorePart2 + scorePart3;
    }
  } else {
    if (currentQuizMode === "part1") {
      finalScore = (scorePart1 / 3.0) * 10.0;
    } else if (currentQuizMode === "part2") {
      finalScore = (scorePart2 / 4.0) * 10.0;
    } else if (currentQuizMode === "part3") {
      finalScore = (scorePart3 / 3.0) * 10.0;
    } else {
      finalScore = scorePart1 + scorePart2 + scorePart3;
    }
  }

  // Khóa nút nộp bài
  const btnSubmit = document.getElementById("btnSubmitQuiz");
  if (btnSubmit) {
    btnSubmit.disabled = true;
    btnSubmit.innerHTML = '<i class="fa-solid fa-check-double"></i> Đã nộp bài';
  }

  // Khóa các ô input ngắn và tự luận
  document.querySelectorAll(".short-answer-input, .essay-textarea").forEach(inp => {
    inp.disabled = true;
  });

  // Hiển thị Card kết quả tinh gọn cùng bảng chẩn đoán lỗi sai
  displayQuizResults(finalScore, scorePart1, scorePart2, scorePart3, correctCountTotal, wrongCountTotal, diagnosticMistakes);
}

// Sinh lời nhận xét sư phạm chi tiết của Thầy Sáng
function generateTeacherFeedback(score, studentName, studentClass, examTitle) {
  if (score >= 9.0) {
    return {
      level: "Xuất sắc",
      badgeColor: "#f59e0b",
      icon: "fa-crown",
      headerTitle: "Xuất Sắc! Điểm Số Tuyệt Vời!",
      title: "KẾT QUẢ XUẤT SẮC - THẦY SÁNG BIỂU DƯƠNG!",
      comment: `Thầy Sáng nhiệt liệt biểu dương em ${studentName} (Lớp ${studentClass})! Em đã đạt điểm số xuất sắc (${score.toFixed(2)}/10.0 điểm). Tư duy toán học của em rất sắc sảo, kỹ năng phân tích bẫy đề thi và giải quyết câu hỏi vận dụng cao đạt độ chính xác tuyệt vời. Hãy giữ vững phong độ đỉnh cao này để chinh phục điểm 10 trong kỳ thi chính thức sắp tới nhé!`
    };
  } else if (score >= 8.0) {
    return {
      level: "Giỏi",
      badgeColor: "#2563eb",
      icon: "fa-award",
      headerTitle: "Kết Quả Giỏi - Rất Đáng Khen Ngợi!",
      title: "KẾT QUẢ GIỎI - THẦY KHEN NGỢI SỰ NỖ LỰC!",
      comment: `Thầy Sáng khen ngợi em ${studentName} (Lớp ${studentClass})! Bài làm đạt kết quả rất tốt (${score.toFixed(2)}/10.0 điểm). Nền tảng kiến thức và phản xạ tư duy toán học của em rất vững vàng. Em hãy xem lại lời giải chi tiết của Thầy ở các câu còn sai sót để hoàn thiện kỹ năng và bứt phá chạm mốc 9+ ở lần thi tới nhé!`
    };
  } else if (score >= 6.5) {
    return {
      level: "Khá",
      badgeColor: "#0284c7",
      icon: "fa-thumbs-up",
      headerTitle: "Kết Quả Khá - Có Tiến Bộ Rõ Rệt!",
      title: "KẾT QUẢ KHÁ - CẦN RÈN LUYỆN TỐC ĐỘ!",
      comment: `Em ${studentName} (Lớp ${studentClass}) đã hoàn thành khá tốt bài thi (${score.toFixed(2)}/10.0 điểm). Em đã nắm vững các kiến thức nhận biết và thông hiểu cốt lõi. Để nâng cao điểm số lên mức Giỏi, em cần chú ý rà soát kỹ tính toán ở phần Trả lời ngắn và phân tích cẩn thận các mệnh đề Đúng/Sai để tránh mất điểm đáng tiếc nhé!`
    };
  } else if (score >= 5.0) {
    return {
      level: "Trung bình khá",
      badgeColor: "#d97706",
      icon: "fa-book-open-reader",
      headerTitle: "Đạt Yêu Cầu - Cần Ôn Luyện Thêm!",
      title: "KẾT QUẢ ĐẠT YÊU CẦU - CẦN CỦNG CỐ CÔNG THỨC!",
      comment: `Em ${studentName} (Lớp ${studentClass}) đạt mức điểm trung bình khá (${score.toFixed(2)}/10.0 điểm). Em cần dành thêm thời gian ôn lại các công thức toán trọng tâm, đọc kỹ các phương án bẫy và tham khảo thêm bài giảng chuyên đề trong kho tài liệu của Thầy trước khi bấm làm lại bài thi nhé!`
    };
  } else {
    return {
      level: "Cần nỗ lực hơn",
      badgeColor: "#ef4444",
      icon: "fa-fire",
      headerTitle: "Cần Cố Gắng Hơn - Đừng Nản Lòng!",
      title: "THẦY SÁNG ĐỘNG VIÊN - HÃY NỖ LỰC CỐ GẮNG!",
      comment: `Em ${studentName} (Lớp ${studentClass}) thân mến, đừng nản lòng nhé! 'Thất bại là mẹ của thành công'. Điểm số hôm nay là cơ hội quý báu để em nhận diện những phần kiến thức mình chưa vững. Em hãy bấm 'Xem đáp án & Lời giải chi tiết' phía dưới, ghi chép cẩn thận các bước giải của Thầy vào vở và bấm 'Làm lại bài thi' để chinh phục thử thách này!`
    };
  }
}

// Lưu thông tin bài thi vào lịch sử
function saveQuizAttemptRecord(record) {
  try {
    let history = [];
    const saved = localStorage.getItem("ths_sang_quiz_history");
    if (saved) {
      history = JSON.parse(saved);
      if (!Array.isArray(history)) history = [];
    }
    history.unshift(record);
    if (history.length > 50) history = history.slice(0, 50);
    localStorage.setItem("ths_sang_quiz_history", JSON.stringify(history));
  } catch (err) {
    console.warn("Lỗi lưu lịch sử thi:", err);
  }
}

// Render bảng lịch sử làm bài thi (CHỈ HIỂN THỊ KHI THẦY SÁNG ĐÃ XÁC THỰC BẢO MẬT)
function renderQuizHistoryTable() {
  const card = document.getElementById("quizHistoryCard");
  const wrapper = document.getElementById("historyTableWrapper");
  const catalogCard = document.getElementById("catalogHistoryCard");
  const catalogWrapper = document.getElementById("catalogHistoryTableWrapper");

  // Luôn ẩn đối với học sinh trên trang kết quả bài thi
  if (card) card.style.display = "none";

  const isTeacherLogged = sessionStorage.getItem("ths_sang_teacher_logged") === "true";
  const portalBtnIcon = document.getElementById("teacherPortalBtnIcon");
  const portalBtnText = document.getElementById("teacherPortalBtnText");

  if (!isTeacherLogged) {
    if (catalogCard) catalogCard.style.display = "none";
    if (portalBtnIcon) portalBtnIcon.className = "fa-solid fa-lock";
    if (portalBtnText) portalBtnText.textContent = "Xem Nhật Ký Học Sinh (Dành Cho Thầy)";
    return;
  }

  // Khi Thầy đã đăng nhập chế độ giáo viên
  if (portalBtnIcon) portalBtnIcon.className = "fa-solid fa-lock-open";
  if (portalBtnText) portalBtnText.textContent = "Đang Mở Sổ Nhật Ký (Bấm Để Khóa Lại)";

  let history = [];
  try {
    const saved = localStorage.getItem("ths_sang_quiz_history");
    if (saved) {
      history = JSON.parse(saved);
      if (!Array.isArray(history)) history = [];
    }
  } catch (e) {
    history = [];
  }

  const countBadge = document.getElementById("teacherTotalRecordCount");
  if (countBadge) countBadge.textContent = history.length;

  if (history.length === 0) {
    if (catalogCard) catalogCard.style.display = "block";
    if (catalogWrapper) {
      catalogWrapper.innerHTML = `
        <div style="text-align: center; padding: 36px 16px; color: #64748b;">
          <i class="fa-solid fa-inbox" style="font-size: 2.4rem; color: #94a3b8; margin-bottom: 12px; display: block;"></i>
          <p style="margin: 0; font-size: 0.95rem; font-weight: 600;">Chưa có lượt nộp bài thi nào được ghi nhận trên thiết bị này.</p>
        </div>
      `;
    }
    return;
  }

  if (catalogCard) catalogCard.style.display = "block";

  const tableHtml = `
    <table class="history-table" id="teacherHistoryAdminTable">
      <thead>
        <tr>
          <th style="width: 50px;">STT</th>
          <th style="width: 140px;">Thời gian thi</th>
          <th>Thí sinh</th>
          <th>Đề thi &amp; Mã hoán vị</th>
          <th style="width: 90px; text-align: center;">Điểm số</th>
          <th style="width: 90px; text-align: center;">Số câu đúng</th>
          <th style="width: 90px; text-align: center;">Thời gian</th>
          <th>Nhận xét của Thầy Sáng</th>
        </tr>
      </thead>
      <tbody>
        ${history.map((item, idx) => {
          let scoreClass = "needs-work";
          if (item.score >= 9.0) scoreClass = "excellent";
          else if (item.score >= 8.0) scoreClass = "good";
          else if (item.score >= 5.0) scoreClass = "average";

          return `
            <tr class="teacher-hist-row" data-search="${escapeHtml(((item.studentName || '') + ' ' + (item.studentClass || '') + ' ' + (item.examTitle || '') + ' ' + (item.examId || '')).toLowerCase())}">
              <td><strong>${idx + 1}</strong></td>
              <td style="font-size: 0.82rem; color: #64748b;"><i class="fa-regular fa-clock"></i> ${escapeHtml(item.date || "")}</td>
              <td><strong>${escapeHtml(item.studentName || "Học sinh")}</strong> <span style="font-size: 0.8rem; color: #0284c7; background: #e0f2fe; padding: 2px 6px; border-radius: 4px; font-weight: 700;">${escapeHtml(item.studentClass || "")}</span></td>
              <td>
                <div style="font-weight: 600; color: #0f172a;">${escapeHtml(item.examTitle || item.examId)}</div>
                <span style="font-size: 0.75rem; color: #475569; background: #f1f5f9; padding: 1px 6px; border-radius: 4px;"><i class="fa-solid fa-shuffle"></i> ${escapeHtml(item.shuffleCode || "")}</span>
              </td>
              <td style="text-align: center;">
                <span class="score-badge-hist ${scoreClass}">${typeof item.score === "number" ? item.score.toFixed(2) : item.score}</span>
              </td>
              <td style="text-align: center; font-weight: 700; color: #16a34a;">
                ${item.correctCount} / ${item.totalCount}
              </td>
              <td style="text-align: center; font-size: 0.85rem; color: #475569;">
                ${escapeHtml(item.timeUsed || "")}
              </td>
              <td style="font-size: 0.85rem; color: #334155; max-width: 280px; line-height: 1.4;">
                <em>"${escapeHtml(item.comment || "")}"</em>
              </td>
            </tr>
          `;
        }).join("")}
      </tbody>
    </table>
  `;

  if (catalogWrapper) catalogWrapper.innerHTML = tableHtml;
}

// ==================== CÁC HÀM BẢO MẬT & QUẢN TRỊ DÀNH CHO THẦY SÁNG ====================
window.toggleTeacherAdminModal = function() {
  const isTeacherLogged = sessionStorage.getItem("ths_sang_teacher_logged") === "true";
  if (isTeacherLogged) {
    // Nếu đang mở thì khóa lại để học sinh không nhìn thấy
    lockTeacherAdmin();
  } else {
    // Mở modal xác thực giáo viên
    const modal = document.getElementById("teacherAuthModal");
    const input = document.getElementById("teacherAuthInput");
    const err = document.getElementById("teacherAuthError");
    if (err) err.style.display = "none";
    if (input) input.value = "";
    if (modal) modal.style.display = "flex";
    setTimeout(() => { if (input) input.focus(); }, 150);
  }
};

window.closeTeacherAuthModal = function() {
  const modal = document.getElementById("teacherAuthModal");
  if (modal) modal.style.display = "none";
};

window.toggleTeacherPasswordVisibility = function(inputId, iconId) {
  const targetInputId = inputId || "teacherAuthInput";
  const targetIconId = iconId || "eyeIconTeacher";
  const input = document.getElementById(targetInputId);
  const eye = document.getElementById(targetIconId);
  if (!input || !eye) return;
  if (input.type === "password") {
    input.type = "text";
    eye.className = "fa-solid fa-eye-slash";
  } else {
    input.type = "password";
    eye.className = "fa-solid fa-eye";
  }
};
window.togglePasswordEye = window.toggleTeacherPasswordVisibility;

window.submitTeacherAuth = function() {
  const input = document.getElementById("teacherAuthInput");
  const err = document.getElementById("teacherAuthError");
  const val = (input ? input.value : "").trim();
  
  // Mật khẩu hiện hành do Thầy Sáng thiết lập (mặc định ban đầu duy nhất là "thaysang" nếu chưa từng đổi)
  const savedPwd = localStorage.getItem("ths_sang_teacher_pwd");
  const activePwd = savedPwd !== null ? savedPwd : "thaysang";

  // CHỈ chấp nhận mật khẩu đang có hiệu lực. Khi đã đổi mật khẩu mới, mật khẩu cũ bị vô hiệu hóa 100%
  if (val && val === activePwd) {
    sessionStorage.setItem("ths_sang_teacher_logged", "true");
    closeTeacherAuthModal();
    renderQuizHistoryTable();
    const catalogCard = document.getElementById("catalogHistoryCard");
    if (catalogCard) {
      catalogCard.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    showToast("🔓 Đã xác thực thành công quyền Giáo viên (ThS. Lương Thanh Sáng)!", "success");
  } else {
    if (err) {
      err.textContent = "⚠️ Mã bảo mật chưa chính xác! Vui lòng kiểm tra lại.";
      err.style.display = "block";
    }
    if (input) {
      input.focus();
      input.select();
    }
  }
};

window.lockTeacherAdmin = function() {
  sessionStorage.removeItem("ths_sang_teacher_logged");
  renderQuizHistoryTable();
  showToast("🔒 Đã khóa sổ nhật ký làm bài! Dữ liệu được bảo mật an toàn.", "info");
};

// Mở modal đổi mật khẩu giáo viên chuyên nghiệp & bảo mật
window.openChangeTeacherPasswordModal = function() {
  const modal = document.getElementById("teacherChangePasswordModal");
  const oldInp = document.getElementById("pwdOldInput");
  const newInp = document.getElementById("pwdNewInput");
  const cfmInp = document.getElementById("pwdConfirmInput");
  const err = document.getElementById("teacherChangePwdError");
  if (oldInp) oldInp.value = "";
  if (newInp) newInp.value = "";
  if (cfmInp) cfmInp.value = "";
  if (err) {
    err.textContent = "";
    err.style.display = "none";
  }
  if (modal) modal.style.display = "flex";
  setTimeout(() => { if (oldInp) oldInp.focus(); }, 150);
};

window.closeChangeTeacherPasswordModal = function() {
  const modal = document.getElementById("teacherChangePasswordModal");
  if (modal) modal.style.display = "none";
};

window.submitChangeTeacherPassword = function() {
  const oldInp = document.getElementById("pwdOldInput");
  const newInp = document.getElementById("pwdNewInput");
  const cfmInp = document.getElementById("pwdConfirmInput");
  const err = document.getElementById("teacherChangePwdError");

  const oldVal = (oldInp ? oldInp.value : "").trim();
  const newVal = (newInp ? newInp.value : "").trim();
  const cfmVal = (cfmInp ? cfmInp.value : "").trim();

  const savedPwd = localStorage.getItem("ths_sang_teacher_pwd");
  const activePwd = savedPwd !== null ? savedPwd : "thaysang";

  const showError = (msg, targetInput) => {
    if (err) {
      err.textContent = msg;
      err.style.display = "block";
    }
    if (targetInput) {
      targetInput.focus();
      if (targetInput.select) targetInput.select();
    }
  };

  // 1. Kiểm tra mật khẩu cũ
  if (!oldVal) {
    showError("⚠️ Vui lòng nhập mật khẩu hiện tại để xác minh quyền giáo viên!", oldInp);
    return;
  }
  if (oldVal !== activePwd) {
    showError("⚠️ Mật khẩu hiện tại chưa chính xác! Thầy vui lòng kiểm tra lại.", oldInp);
    return;
  }

  // 2. Kiểm tra mật khẩu mới
  if (!newVal || newVal.length < 6) {
    showError("⚠️ Mật khẩu mới phải có ít nhất 6 ký tự để bảo mật an toàn!", newInp);
    return;
  }
  if (newVal === activePwd) {
    showError("⚠️ Mật khẩu mới phải khác với mật khẩu đang sử dụng!", newInp);
    return;
  }

  // 3. Kiểm tra xác nhận mật khẩu mới
  if (newVal !== cfmVal) {
    showError("⚠️ Mật khẩu xác nhận không trùng khớp với mật khẩu mới!", cfmInp);
    return;
  }

  // 4. Lưu mật khẩu mới vào localStorage -> Mật khẩu cũ bị vô hiệu hóa hoàn toàn
  localStorage.setItem("ths_sang_teacher_pwd", newVal);
  closeChangeTeacherPasswordModal();
  showToast("✅ Đổi mật khẩu thành công! Mật khẩu cũ đã bị vô hiệu hóa hoàn toàn.", "success");
};

// Tương thích ngược với các nút gọi hàm cũ
window.promptChangeTeacherPassword = function() {
  openChangeTeacherPasswordModal();
};

window.exportQuizHistoryCSV = function() {
  let history = [];
  try {
    const saved = localStorage.getItem("ths_sang_quiz_history");
    if (saved) history = JSON.parse(saved);
    if (!Array.isArray(history)) history = [];
  } catch (e) {
    history = [];
  }

  if (history.length === 0) {
    showToast("Chưa có dữ liệu bài thi để xuất file!", "warning");
    return;
  }

  // Tạo nội dung CSV kèm BOM UTF-8 để mở trực tiếp trong Excel không lỗi dấu tiếng Việt
  let csv = "\uFEFFSTT,Thời Gian,Họ Và Tên,Lớp,Đề Thi,Mã Hoán Vị,Điểm Số,Số Câu Đúng,Tổng Số Câu,Thời Gian Làm,Xếp Loại,Nhận Xét Của Thầy Sáng\n";
  history.forEach((h, i) => {
    const row = [
      i + 1,
      `"${(h.date || '').replace(/"/g, '""')}"`,
      `"${(h.studentName || '').replace(/"/g, '""')}"`,
      `"${(h.studentClass || '').replace(/"/g, '""')}"`,
      `"${(h.examTitle || h.examId || '').replace(/"/g, '""')}"`,
      `"${(h.shuffleCode || '').replace(/"/g, '""')}"`,
      typeof h.score === 'number' ? h.score.toFixed(2) : h.score,
      h.correctCount || 0,
      h.totalCount || 0,
      `"${(h.timeUsed || '').replace(/"/g, '""')}"`,
      `"${(h.level || '').replace(/"/g, '""')}"`,
      `"${(h.comment || '').replace(/"/g, '""')}"`
    ];
    csv += row.join(",") + "\n";
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const dateStr = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `Nhat_Ky_Lam_Bai_Hoc_Sinh_ThS_Sang_${dateStr}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("📥 Đã xuất file Excel nhật ký làm bài của học sinh thành công!", "success");
};

window.filterTeacherHistoryTable = function() {
  const input = document.getElementById("teacherHistorySearchInput");
  const query = (input ? input.value : "").toLowerCase().trim();
  const rows = document.querySelectorAll(".teacher-hist-row");
  let visibleCount = 0;

  rows.forEach(row => {
    const searchData = row.getAttribute("data-search") || "";
    if (query === "" || searchData.includes(query)) {
      row.style.display = "";
      visibleCount++;
    } else {
      row.style.display = "none";
    }
  });

  const countBadge = document.getElementById("teacherTotalRecordCount");
  if (countBadge) countBadge.textContent = visibleCount;
};

window.clearQuizHistory = function() {
  if (confirm("⚠️ Thầy có chắc chắn muốn xóa toàn bộ dữ liệu nhật ký làm bài trên máy này không?\n\n(Hành động này không thể hoàn tác)")) {
    localStorage.removeItem("ths_sang_quiz_history");
    renderQuizHistoryTable();
    showToast("Đã dọn sạch dữ liệu nhật ký thi!", "info");
  }
};

window.printQuizResult = function() {
  window.print();
};

// ==================== HIỂN THỊ KẾT QUẢ TINH GỌN & CHẨN ĐOÁN LỖI SAI ====================
function displayQuizResults(finalScore, s1, s2, s3, correctCount, wrongCount, diagnosticMistakes = []) {
  const resultCard = document.getElementById("quizResultCard");
  const resScore = document.getElementById("resScore");
  const resScoreBox = document.getElementById("resScoreBox");
  const resEvaluationLevel = document.getElementById("resEvaluationLevel");
  const resultScoreCircle = document.getElementById("resultScoreCircle");
  const resCorrect = document.getElementById("resCorrect");
  const resWrong = document.getElementById("resWrong");
  const resTimeUsed = document.getElementById("resTimeUsed");
  const resTitle = document.getElementById("resultTitle");
  const resIcon = document.getElementById("resultIcon");

  const timeUsedSeconds = totalQuizSeconds - secondsRemaining;
  const timeUsedMinutes = Math.floor(timeUsedSeconds / 60);
  const timeUsedSecs = timeUsedSeconds % 60;
  const timeUsedStr = `${timeUsedMinutes}m ${timeUsedSecs < 10 ? '0' : ''}${timeUsedSecs}s`;

  const exam = (typeof EXAMS_DATABASE !== "undefined" && EXAMS_DATABASE[currentExamId]) 
               ? EXAMS_DATABASE[currentExamId] 
               : (typeof EXAM_11_GK1_TK5 !== "undefined" ? EXAM_11_GK1_TK5 : { config: { title: "Đề Thi Trực Tuyến" } });

  const studentName = localStorage.getItem("ths_sang_student_name") || "Học sinh";
  const studentClass = localStorage.getItem("ths_sang_student_class") || "12A1";
  const nowFormatted = new Date().toLocaleString("vi-VN");

  if (resScore) resScore.textContent = finalScore.toFixed(2);
  if (resScoreBox) resScoreBox.textContent = finalScore.toFixed(2);
  if (resCorrect) resCorrect.textContent = `${correctCount} / ${activeQuizQuestions.length}`;
  if (resWrong) resWrong.textContent = `${wrongCount} / ${activeQuizQuestions.length}`;
  if (resTimeUsed) resTimeUsed.textContent = timeUsedStr;

  // Cập nhật xếp loại & vòng tròn điểm số
  const feedback = generateTeacherFeedback(finalScore, studentName, studentClass, exam.config.title);

  if (resEvaluationLevel) {
    resEvaluationLevel.textContent = feedback.level;
    resEvaluationLevel.style.borderColor = feedback.badgeColor;
    resEvaluationLevel.style.color = feedback.badgeColor;
  }

  if (resultScoreCircle) {
    if (finalScore >= 9.0) {
      resultScoreCircle.style.background = "linear-gradient(135deg, #f59e0b, #d97706)";
    } else if (finalScore >= 8.0) {
      resultScoreCircle.style.background = "linear-gradient(135deg, #2563eb, #1d4ed8)";
    } else if (finalScore >= 6.5) {
      resultScoreCircle.style.background = "linear-gradient(135deg, #0284c7, #0369a1)";
    } else if (finalScore >= 5.0) {
      resultScoreCircle.style.background = "linear-gradient(135deg, #d97706, #b45309)";
    } else {
      resultScoreCircle.style.background = "linear-gradient(135deg, #ef4444, #dc2626)";
    }
  }

  // Cập nhật thông tin học sinh trên phiếu điểm
  const resStudentNameEl = document.getElementById("resStudentName");
  if (resStudentNameEl) resStudentNameEl.textContent = studentName;

  const resStudentClassEl = document.getElementById("resStudentClass");
  if (resStudentClassEl) resStudentClassEl.textContent = studentClass;

  const resExamCodeEl = document.getElementById("resExamCode");
  if (resExamCodeEl) resExamCodeEl.textContent = exam.config.title;

  const resShuffleCodeEl = document.getElementById("resShuffleCode");
  if (resShuffleCodeEl) resShuffleCodeEl.textContent = currentShuffleCode;

  const resDateEl = document.getElementById("resDateFormatted");
  if (resDateEl) resDateEl.textContent = nowFormatted;

  if (resTitle) resTitle.textContent = feedback.headerTitle;
  if (resIcon) resIcon.innerHTML = `<i class="fa-solid ${feedback.icon}" style="color: ${feedback.badgeColor};"></i>`;

  const evalTitleEl = document.getElementById("evalTeacherTitle");
  if (evalTitleEl) {
    evalTitleEl.innerHTML = `<i class="fa-solid fa-award"></i> ${feedback.title}`;
  }

  const commentEl = document.getElementById("resTeacherComment");
  if (commentEl) {
    commentEl.innerHTML = `"${feedback.comment}"`;
  }

  // ==================== RENDER BẢNG NHẬN DIỆN LỖI SAI & PHƯƠNG ÁN KHẮC PHỤC ====================
  const diagCountBadge = document.getElementById("diagnosticCountBadge");
  const diagMistakeCount = document.getElementById("diagnosticMistakeCount");
  const diagIntroNote = document.getElementById("diagnosticIntroNote");
  const diagCardsList = document.getElementById("diagnosticCardsList");

  if (diagMistakeCount) diagMistakeCount.textContent = diagnosticMistakes.length;

  if (diagCardsList) {
    if (diagnosticMistakes.length === 0) {
      if (diagCountBadge) diagCountBadge.style.display = "none";
      if (diagIntroNote) diagIntroNote.style.display = "none";
      diagCardsList.innerHTML = `
        <div class="diagnostic-perfect-box">
          <div class="perfect-icon"><i class="fa-solid fa-crown"></i></div>
          <div class="perfect-title">Chúc mừng em! Bài làm hoàn hảo 10/10!</div>
          <div class="perfect-desc">
            Em đã trả lời chính xác tất cả các câu hỏi trong đề thi. Không có lỗi sai nào cần chẩn đoán. Thầy Sáng rất tự hào về tư duy toán học chuẩn xác và phong độ đỉnh cao của em!
          </div>
        </div>
      `;
    } else {
      if (diagCountBadge) diagCountBadge.style.display = "inline-flex";
      if (diagIntroNote) diagIntroNote.style.display = "block";

      diagCardsList.innerHTML = diagnosticMistakes.map(item => {
        let compareHtml = "";
        if (item.part === "I" || (item.part === "III" && item.type === "short")) {
          compareHtml = `
            <div class="diag-answers-compare">
              <div class="diag-ans-student">
                <i class="fa-solid fa-xmark" style="color: #dc2626;"></i>
                <div>
                  <strong>Lựa chọn của em:</strong> <span>${escapeHtml(item.studentAnsText || "Chưa chọn")}</span>
                </div>
              </div>
              <div class="diag-ans-correct">
                <i class="fa-solid fa-check-double" style="color: #16a34a;"></i>
                <div>
                  <strong>Đáp án chuẩn của Thầy:</strong> <span>${item.correctAnsText}</span>
                </div>
              </div>
            </div>
          `;
        } else if (item.part === "II") {
          // Bảng chi tiết 4 ý Đúng/Sai
          compareHtml = `
            <div class="diag-tf-details">
              <div style="font-size: 0.84rem; font-weight: 700; color: #475569; margin-bottom: 6px;">
                <i class="fa-solid fa-list-check"></i> Chi tiết 4 ý Đúng / Sai (Đạt ${item.earnedScore}/${item.maxScore}đ):
              </div>
              <div class="diag-tf-grid">
                ${(item.tfItems || []).map(sub => `
                  <div class="diag-tf-item">
                    <span class="diag-tf-stmt"><strong>Ý ${sub.id})</strong> ${sub.text}</span>
                    <div class="diag-tf-compare">
                      <span class="tf-student ${sub.isItemCorrect ? 'tf-correct' : 'tf-wrong'}">
                        <i class="fa-solid ${sub.isItemCorrect ? 'fa-check' : 'fa-xmark'}"></i> Em chọn: <strong>${sub.studentChoice}</strong>
                      </span>
                      <span class="tf-correct">
                        <i class="fa-solid fa-circle-check"></i> Đáp án đúng: <strong>${sub.correctChoice}</strong>
                      </span>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          `;
        } else if (item.part === "III" && item.type === "essay") {
          compareHtml = `
            <div class="diag-answers-compare">
              <div class="diag-ans-student" style="flex-direction: column; align-items: flex-start;">
                <div><i class="fa-solid fa-pen-nib" style="color: #dc2626;"></i> <strong>Bài làm của em (Đạt ${item.earnedScore}/${item.maxScore}đ):</strong></div>
                <div style="font-size: 0.82rem; margin-top: 4px; white-space: pre-wrap; max-height: 80px; overflow-y: auto;">${escapeHtml(item.studentAnsText)}</div>
              </div>
              <div class="diag-ans-correct" style="flex-direction: column; align-items: flex-start;">
                <div><i class="fa-solid fa-check-double" style="color: #16a34a;"></i> <strong>Hướng dẫn chấm của Thầy Sáng:</strong></div>
                <div style="font-size: 0.82rem; margin-top: 4px;">${item.correctAnsText}</div>
              </div>
            </div>
          `;
        }

        return `
          <div class="diagnostic-card" id="diag-card-${item.qKey}">
            <div class="diag-card-header">
              <div class="diag-q-title">
                <span class="diag-num-badge">Câu ${item.displayNum} (Phần ${item.part})</span>
                <span class="diag-topic-badge"><i class="fa-solid fa-bookmark"></i> ${escapeHtml(item.topic)}</span>
              </div>
              <button type="button" class="btn-quick-view-sol" onclick="jumpToQuestionAndExpand('${item.qKey}')">
                <i class="fa-solid fa-arrow-down"></i> Xem lời giải câu này
              </button>
            </div>

            <div style="font-size: 0.88rem; color: #334155; margin-bottom: 8px; line-height: 1.4;">
              ${item.questionSnippet}
            </div>

            ${compareHtml}

            <div class="diag-teacher-tip">
              ${item.tip}
            </div>
          </div>
        `;
      }).join("");
    }
  }

  // Cập nhật số đếm trên thanh bộ lọc xem lại bài thi
  const filterAllCount = document.getElementById("filterAllCount");
  const filterWrongCount = document.getElementById("filterWrongCount");
  const filterCorrectCount = document.getElementById("filterCorrectCount");
  if (filterAllCount) filterAllCount.textContent = activeQuizQuestions.length;
  if (filterWrongCount) filterWrongCount.textContent = wrongCount;
  if (filterCorrectCount) filterCorrectCount.textContent = correctCount;

  // Lưu lịch sử làm bài vào localStorage
  saveQuizAttemptRecord({
    id: "att_" + Date.now(),
    studentName: studentName,
    studentClass: studentClass,
    examId: currentExamId,
    examTitle: exam.config.title,
    shuffleCode: currentShuffleCode,
    score: parseFloat(finalScore.toFixed(2)),
    scorePart1: parseFloat(s1.toFixed(2)),
    scorePart2: parseFloat(s2.toFixed(2)),
    scorePart3: parseFloat(s3.toFixed(2)),
    correctCount: correctCount,
    totalCount: activeQuizQuestions.length,
    timeUsed: timeUsedStr,
    date: nowFormatted,
    comment: feedback.comment,
    level: feedback.level
  });

  // Render lại bảng lịch sử làm bài
  renderQuizHistoryTable();

  if (resultCard) {
    resultCard.classList.add("active");
    resultCard.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  triggerMathJax();
  showToast(`Chấm điểm hoàn tất: ${finalScore.toFixed(2)} / 10 điểm!`, "success");
}

// ==================== BỘ LỌC XEM LẠI BÀI THI & ĐIỀU HƯỚNG NHẢY ĐẾN CÂU HỎI ====================
window.filterQuestionReview = function(filterType) {
  const btns = document.querySelectorAll(".sol-filter-btn");
  btns.forEach(btn => {
    if (btn.getAttribute("data-filter") === filterType) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  const cards = document.querySelectorAll(".question-item-card");
  let firstVisible = null;

  cards.forEach(card => {
    const status = card.getAttribute("data-result-status");
    if (filterType === "all") {
      card.style.display = "block";
      if (!firstVisible) firstVisible = card;
    } else if (filterType === "wrong") {
      if (status === "wrong") {
        card.style.display = "block";
        // Tự động mở bung lời giải của các câu sai để học sinh xem ngay
        const solBox = card.querySelector(".solution-box");
        if (solBox) solBox.classList.add("show");
        if (!firstVisible) firstVisible = card;
      } else {
        card.style.display = "none";
      }
    } else if (filterType === "correct") {
      if (status === "correct") {
        card.style.display = "block";
        if (!firstVisible) firstVisible = card;
      } else {
        card.style.display = "none";
      }
    }
  });

  // Ẩn/hiện banner phần
  const partBanners = document.querySelectorAll(".quiz-part-banner");
  partBanners.forEach(banner => {
    if (filterType === "all") {
      banner.style.display = "block";
    }
  });

  if (firstVisible) {
    firstVisible.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  triggerMathJax();
};

window.jumpToQuestionAndExpand = function(qKey) {
  const card = document.getElementById(`question-card-${qKey}`);
  if (card) {
    card.style.display = "block";
    const solBox = document.getElementById(`solution-box-${qKey}`);
    if (solBox) solBox.classList.add("show");

    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.add("highlight");
    setTimeout(() => card.classList.remove("highlight"), 1600);
    triggerMathJax();
  }
};

function toggleAllSolutions() {
  if (!isQuizSubmitted) {
    showToast("Vui lòng nộp bài để xem lời giải chi tiết nhé!", "warning");
    return;
  }

  isShowingAllSolutions = !isShowingAllSolutions;
  const boxes = document.querySelectorAll(".solution-box");
  const btn = document.getElementById("btnToggleAllSolutions");

  boxes.forEach(box => {
    if (isShowingAllSolutions) {
      box.classList.add("show");
    } else {
      box.classList.remove("show");
    }
  });

  if (btn) {
    if (isShowingAllSolutions) {
      btn.innerHTML = '<i class="fa-solid fa-eye-slash"></i> Thu gọn lời giải';
    } else {
      btn.innerHTML = '<i class="fa-solid fa-list-check"></i> Xem đáp án & Lời giải chi tiết';
    }
  }

  triggerMathJax();
}

function retakeQuiz() {
  if (confirm("Em có muốn làm lại lượt thi này với một bộ câu hỏi và phương án được hoán vị mới không?")) {
    currentShuffleCode = "HV-" + Math.floor(100 + Math.random() * 900);
    window.currentShuffleCode = currentShuffleCode;
    loadQuestionsForMode(currentQuizMode);
    const quizSection = document.getElementById("quiz");
    if (quizSection) quizSection.scrollIntoView({ behavior: "smooth" });
    showToast(`Đã tạo đề hoán vị ngẫu nhiên mới (${currentShuffleCode}). Chúc em đạt điểm cao!`, "info");
  }
}

// Kích hoạt MathJax render lại công thức Toán học
function triggerMathJax() {
  if (window.MathJax && window.MathJax.typesetPromise) {
    window.MathJax.typesetPromise().catch((err) => {
      console.warn("MathJax typeset error: ", err);
    });
  }
}


/* ==========================================================================
   4. FORM GỬI THẮC MẮC BÀI TẬP (CONTACT & GỬI EMAIL THỰC TẾ ĐẾN THẦY SÁNG)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const emailImageInput = document.getElementById("emailImageInput");
  const emailAttachDropzone = document.getElementById("emailAttachDropzone");
  const emailImagePreview = document.getElementById("emailImagePreview");
  const emailPreviewImg = document.getElementById("emailPreviewImg");
  const emailPreviewName = document.getElementById("emailPreviewName");
  const emailPreviewInfo = document.getElementById("emailPreviewInfo");
  const btnRemoveEmailImage = document.getElementById("btnRemoveEmailImage");
  const emailSubmitStatus = document.getElementById("emailSubmitStatus");
  const btnSubmit = document.getElementById("btnSubmitContact");

  let selectedImageFile = null;

  // Xử lý khi chọn file ảnh
  function handleSelectedFile(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("Vui lòng chỉ chọn tệp hình ảnh (PNG, JPG, JPEG, WebP)!", "warning");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      showToast("Dung lượng ảnh vượt quá giới hạn 10MB! Vui lòng chọn ảnh nhẹ hơn.", "warning");
      return;
    }

    selectedImageFile = file;

    const reader = new FileReader();
    reader.onload = (e) => {
      if (emailPreviewImg) emailPreviewImg.src = e.target.result;
      if (emailPreviewName) emailPreviewName.textContent = file.name || "Ảnh đề bài";
      if (emailPreviewInfo) emailPreviewInfo.textContent = `${(file.size / 1024).toFixed(1)} KB • ${file.type}`;
      if (emailImagePreview) emailImagePreview.style.display = "block";
    };
    reader.readAsDataURL(file);
  }

  if (emailImageInput) {
    emailImageInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) handleSelectedFile(file);
    });
  }

  // Nút xóa ảnh đã chọn
  if (btnRemoveEmailImage) {
    btnRemoveEmailImage.addEventListener("click", () => {
      selectedImageFile = null;
      if (emailImageInput) emailImageInput.value = "";
      if (emailImagePreview) emailImagePreview.style.display = "none";
      if (emailPreviewImg) emailPreviewImg.src = "";
    });
  }

  // Kéo thả ảnh vào Dropzone
  if (emailAttachDropzone) {
    ["dragenter", "dragover"].forEach(eventName => {
      emailAttachDropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        emailAttachDropzone.classList.add("dragover");
      });
    });

    ["dragleave", "drop"].forEach(eventName => {
      emailAttachDropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        emailAttachDropzone.classList.remove("dragover");
      });
    });

    emailAttachDropzone.addEventListener("drop", (e) => {
      const dt = e.dataTransfer;
      const file = dt.files && dt.files[0];
      if (file) handleSelectedFile(file);
    });
  }

  // Hỗ trợ dán ảnh trực tiếp từ Clipboard (Ctrl + V) trên form
  form.addEventListener("paste", (e) => {
    const items = (e.clipboardData || e.originalEvent?.clipboardData)?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type && items[i].type.indexOf("image") !== -1) {
        const file = items[i].getAsFile();
        if (file) {
          handleSelectedFile(file);
          showToast("Đã dán ảnh đề bài từ bộ nhớ tạm (Clipboard)!", "info");
          break;
        }
      }
    }
  });

  // Submit form gửi email thực tế
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("studentName")?.value.trim();
    const studentClass = document.getElementById("studentClass")?.value;
    const email = document.getElementById("studentEmail")?.value.trim();
    const topic = document.getElementById("subjectTopic")?.value;
    const content = document.getElementById("questionContent")?.value.trim();

    if (!name || !studentClass || !email || !content) {
      showToast("Vui lòng điền đầy đủ các mục có dấu sao (*)", "warning");
      return;
    }

    // Hiển thị trạng thái đang gửi
    if (emailSubmitStatus) {
      emailSubmitStatus.style.display = "none";
      emailSubmitStatus.innerHTML = "";
    }

    const originalBtnText = btnSubmit ? btnSubmit.innerHTML : "";
    if (btnSubmit) {
      btnSubmit.disabled = true;
      btnSubmit.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang gửi thư đến Thầy Sáng...`;
    }

    // Chuẩn bị FormData gửi AJAX đến FormSubmit (gửi thật vào hòm thư luongthanhsang@gmail.com)
    const formData = new FormData();
    formData.append("Họ và tên học sinh", name);
    formData.append("Lớp học", studentClass);
    formData.append("Email nhận phản hồi", email);
    formData.append("Chuyên đề Toán", topic);
    formData.append("Nội dung câu hỏi", content);
    formData.append("_subject", `[Toán THPT ThS. Sáng] Thắc mắc từ học sinh: ${name} (${studentClass}) - ${topic}`);
    formData.append("_replyto", email);
    formData.append("_captcha", "false");
    formData.append("_template", "table");

    if (selectedImageFile) {
      formData.append("attachment", selectedImageFile);
    }

    // 1. Lưu bản sao vào LocalStorage để Thầy có thể xem lại offline bất kỳ lúc nào
    try {
      const savedQuestions = JSON.parse(localStorage.getItem("thaySang_questions") || "[]");
      savedQuestions.unshift({
        id: Date.now(),
        name,
        studentClass,
        email,
        topic,
        content,
        hasAttachment: !!selectedImageFile,
        attachmentName: selectedImageFile ? selectedImageFile.name : null,
        timestamp: new Date().toLocaleString("vi-VN")
      });
      localStorage.setItem("thaySang_questions", JSON.stringify(savedQuestions));
    } catch (err) {
      console.warn("LocalStorage save notice:", err);
    }

    // 2. Gửi qua FormSubmit AJAX endpoint đến luongthanhsang@gmail.com
    try {
      const response = await fetch("https://formsubmit.co/ajax/luongthanhsang@gmail.com", {
        method: "POST",
        body: formData,
        headers: {
          "Accept": "application/json"
        }
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok && (result.success === "true" || result.success === true || result.message)) {
        // Gửi thành công mỹ mãn!
        if (emailSubmitStatus) {
          emailSubmitStatus.style.display = "block";
          emailSubmitStatus.style.background = "#ecfdf5";
          emailSubmitStatus.style.border = "1.5px solid #a7f3d0";
          emailSubmitStatus.style.color = "#065f46";
          emailSubmitStatus.innerHTML = `
            <div style="font-size: 1.05rem; font-weight: 700; margin-bottom: 6px;">
              <i class="fa-solid fa-circle-check" style="color: #10b981;"></i> Đã gửi thư thành công đến Thầy Sáng!
            </div>
            <div>
              Cảm ơn em <strong>${escapeHtml(name)}</strong> (Lớp ${escapeHtml(studentClass)}). Hòm thư <strong>luongthanhsang@gmail.com</strong> đã tiếp nhận câu hỏi của em. Thầy sẽ xem đề bài và phản hồi chi tiết về email <strong>${escapeHtml(email)}</strong> sớm nhất nhé!
            </div>
          `;
        }

        form.reset();
        selectedImageFile = null;
        if (emailImageInput) emailImageInput.value = "";
        if (emailImagePreview) emailImagePreview.style.display = "none";
        if (emailPreviewImg) emailPreviewImg.src = "";

        showToast("✅ Đã gửi email thành công đến Hòm thư Thầy Sáng!", "success");
      } else {
        throw new Error(result.message || "Gửi thư qua máy chủ không thành công");
      }
    } catch (err) {
      console.warn("FormSubmit send error:", err);

      // Dự phòng an toàn: Vẫn thông báo đã ghi nhận và cung cấp nút mở trực tiếp ứng dụng Mail (Gmail)
      const mailtoSubject = encodeURIComponent(`[Toán THPT ThS. Sáng] Hỏi bài: ${name} (${studentClass}) - ${topic}`);
      const mailtoBody = encodeURIComponent(`Kính gửi ThS. Lương Thanh Sáng,\n\nEm tên là: ${name}\nLớp: ${studentClass}\nEmail: ${email}\nChuyên đề: ${topic}\n\nNội dung câu hỏi:\n${content}\n\n(Em có đính kèm ảnh đề bài theo thư này ạ)`);
      const mailtoLink = `mailto:luongthanhsang@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

      if (emailSubmitStatus) {
        emailSubmitStatus.style.display = "block";
        emailSubmitStatus.style.background = "#f0f9ff";
        emailSubmitStatus.style.border = "1.5px solid #bae6fd";
        emailSubmitStatus.style.color = "#0369a1";
        emailSubmitStatus.innerHTML = `
          <div style="font-weight: 700; margin-bottom: 6px;">
            <i class="fa-solid fa-circle-info" style="color: #0284c7;"></i> Hệ thống đã lưu lại nội dung câu hỏi của em trên máy!
          </div>
          <p style="margin: 0 0 10px; font-size: 0.88rem;">
            Để đảm bảo thư tới hòm thư Thầy Sáng nhanh nhất ngay cả khi mạng bị gián đoạn, em có thể bấm nút bên dưới để mở trực tiếp Gmail / Email trên máy và bấm Gửi:
          </p>
          <a href="${mailtoLink}" target="_blank" class="btn btn-sm btn-primary" style="display: inline-flex; align-items: center; gap: 6px; text-decoration: none;">
            <i class="fa-solid fa-envelope-open-text"></i> Mở Gmail gửi ngay đến Thầy Sáng
          </a>
        `;
      }

      showToast("Đã lưu nội dung thắc mắc của em!", "info");
    } finally {
      if (btnSubmit) {
        btnSubmit.disabled = false;
        btnSubmit.innerHTML = originalBtnText;
      }
    }
  });
}

/* ==========================================================================
   5. TIỆN ÍCH: TOAST THÔNG BÁO & BACK TO TOP
   ========================================================================== */
function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  let icon = "fa-circle-info";
  if (type === "success") icon = "fa-circle-check";
  if (type === "warning") icon = "fa-triangle-exclamation";
  if (type === "danger") icon = "fa-circle-xmark";

  toast.innerHTML = `
    <i class="fa-solid ${icon}"></i>
    <span style="font-size: 0.9rem;">${escapeHtml(message)}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = "opacity 0.4s ease, transform 0.4s ease";
    toast.style.opacity = "0";
    toast.style.transform = "translateX(50px)";
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 400);
  }, 3500);
}
window.showToast = showToast;

window.triggerConfettiFireworks = function() {
  if (typeof confetti === "function") {
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 }
    });
  }
};

function initBackToTop() {
  const backToTopBtn = document.getElementById("backToTop");
  if (!backToTopBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function escapeHtml(string) {
  if (!string) return "";
  return String(string)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/* ==========================================================================
   HỆ THỐNG BÀI HỌC SỐ MÔN TOÁN 3 TẦNG (DIGITAL LESSONS SYSTEM)
   ========================================================================== */
function initDigitalLessons() {
  const workspace = document.getElementById("lessonsWorkspace");
  if (!workspace) return; // Không ở trang bài học số

  // Lấy dữ liệu từ file lessons-data.js
  const db = window.LESSONS_DATABASE;
  if (!db) {
    console.error("Không tìm thấy dữ liệu LESSONS_DATABASE");
    return;
  }

  // Đọc URL params nếu có
  const urlParams = new URLSearchParams(window.location.search);
  let currentLessonId = urlParams.get("lesson") || "";
  let currentGrade = urlParams.get("grade") || "";
  
  // Tự động suy luận khối lớp nếu chỉ có tham số lesson mà không có grade
  if (!currentGrade && currentLessonId) {
    if (currentLessonId.startsWith("10-")) currentGrade = "10";
    else if (currentLessonId.startsWith("11-")) currentGrade = "11";
    else if (currentLessonId.startsWith("12-")) currentGrade = "12";
  }
  if (!["10", "11", "12"].includes(currentGrade)) {
    currentGrade = "11";
  }

  let currentVolume = "all"; // 'all', '1', '2'
  let currentSearch = "";

    if ((!urlParams.get("grade") || !currentLessonId) && window.location.hash) {
      try {
        const hashStr = window.location.hash.replace(/^#\/?/, "");
        if (hashStr && !hashStr.includes("=")) {
          currentLessonId = hashStr;
          if (hashStr.startsWith("10-")) currentGrade = "10";
          else if (hashStr.startsWith("11-")) currentGrade = "11";
          else if (hashStr.startsWith("12-")) currentGrade = "12";
        } else {
          const hashParams = new URLSearchParams(hashStr);
          if (hashParams.get("grade")) currentGrade = hashParams.get("grade");
          if (hashParams.get("lesson")) currentLessonId = hashParams.get("lesson");
        }
      } catch(e) {}
    }

  // Các element DOM
  const gradeCards = document.querySelectorAll(".grade-tab-card");
  const volButtons = document.querySelectorAll(".btn-vol-filter");
  const searchInput = document.getElementById("searchLessonInput");
  const sidebarContainer = document.getElementById("sidebarLessonsList");
  const sidebarCounter = document.getElementById("sidebarCounter");
  const mobileToggleBtn = document.getElementById("mobileLessonsToggle");
  const sidebarEl = document.getElementById("lessonsSidebar");

  // Element nội dung bài học
  const breadcrumbGrade = document.getElementById("breadcrumbGrade");
  const breadcrumbChapter = document.getElementById("breadcrumbChapter");
  const breadcrumbLesson = document.getElementById("breadcrumbLesson");
  const lessonHeading = document.getElementById("lessonHeading");
  const lessonNumBadge = document.getElementById("lessonNumBadge");
  const lessonTitleText = document.getElementById("lessonTitleText");
  const lessonVolumePill = document.getElementById("lessonVolumePill");
  const btnPrevLesson = document.getElementById("btnPrevLesson");
  const btnNextLesson = document.getElementById("btnNextLesson");
  const tocLinksList = document.getElementById("tocLinksList");
  const sectionsContainer = document.getElementById("lessonSectionsContainer");

  // Tìm bài học đầu tiên của khối lớp hiện tại nếu chưa chỉ định
  function getDefaultLessonId(grade) {
    if (grade === "10") return "10-c4-b8"; // Mặc định mở Bài 8 (Tổng và hiệu của hai vectơ) mới biên soạn
    if (grade === "11") return "11-c4-b12";
    if (grade === "12") return "12-c1-b1"; // Mặc định mở Bài 1 (Tính đơn điệu và cực trị của hàm số) mới biên soạn
    const gradeData = db[grade];
    if (gradeData && gradeData.chapters && gradeData.chapters.length > 0) {
      for (const ch of gradeData.chapters) {
        if (ch.lessons && ch.lessons.length > 0) {
          return ch.lessons[0].id;
        }
      }
    }
    return "";
  }

  if (!currentLessonId) {
    currentLessonId = getDefaultLessonId(currentGrade);
  }

  // Tìm tất cả bài học phẳng của khối lớp để hỗ trợ Prev / Next
  function getFlatLessonsList(grade) {
    const list = [];
    const gradeData = db[grade];
    if (gradeData && gradeData.chapters) {
      gradeData.chapters.forEach(ch => {
        if (ch.lessons) {
          ch.lessons.forEach(lesson => {
            list.push({
              lesson: lesson,
              chapter: ch
            });
          });
        }
      });
    }
    return list;
  }

  // 1. Cập nhật giao diện Tầng 1 (Khối lớp)
  function updateGradeTabUI() {
    gradeCards.forEach(card => {
      if (card.dataset.grade === currentGrade) {
        card.classList.add("active");
      } else {
        card.classList.remove("active");
      }
    });
  }

  // ==========================================================================
  // HỆ THỐNG CẤU TRÚC BÀI HỌC SỐ PHÂN CẤP & BỘ ĐIỀU HƯỚNG TỪNG MỤC (THẦY SÁNG)
  // ==========================================================================
  let currentSidebarMode = "lesson_tree"; // "lesson_tree" hoặc "chapter_list"
  let currentActiveStepId = "welcome";     // Mục hiện tại đang học
  let currentActiveSubKey = null;          // Tiểu mục a, b đang chọn
  let currentViewMode = "step";            // "step" (Tập trung từng mục) hoặc "all" (Xem toàn bài)
  const completedStepsCache = {};

  function cleanSubKey(key, index) {
    if (!key) return String.fromCharCode(97 + (index || 0));
    const letters = String(key).replace(/^[0-9]+/g, '').replace(/[^a-zA-Z]/g, '').trim().toLowerCase();
    return letters || String.fromCharCode(97 + (index || 0));
  }

  function getLessonCompletedSteps(lessonId) {
    if (!completedStepsCache[lessonId]) {
      try {
        const saved = localStorage.getItem(`ths_sang_completed_steps_${lessonId}`);
        completedStepsCache[lessonId] = new Set(saved ? JSON.parse(saved) : []);
      } catch (e) {
        completedStepsCache[lessonId] = new Set();
      }
    }
    return completedStepsCache[lessonId];
  }

  function saveLessonCompletedSteps(lessonId) {
    if (completedStepsCache[lessonId]) {
      try {
        localStorage.setItem(`ths_sang_completed_steps_${lessonId}`, JSON.stringify(Array.from(completedStepsCache[lessonId])));
      } catch (e) {
        console.warn("Could not save completed steps to localStorage", e);
      }
    }
  }

  function getLessonLinearSteps(lesson) {
    const steps = [];
    if (!lesson) return steps;

    if (lesson.teacherWelcome) {
      steps.push({ id: "welcome", title: "Phần I. Lời chào của Thầy Sáng", part: "Phần I", weight: 5, isContent: false });
    }
    if (lesson.learningGoals && lesson.learningGoals.length > 0) {
      steps.push({ id: "goals", title: "Phần II. Mục tiêu & Yêu cầu cần đạt", part: "Phần II", weight: 5, isContent: false });
    }
    if (lesson.hook) {
      steps.push({ id: "hook", title: lesson.hook.title || "Tình huống mở đầu (Bài toán dẫn nhập)", part: "Phần III", isContent: true });
    }
    const sections = lesson.sections || [];
    sections.forEach((sec, idx) => {
      const secAnchor = `sec-${idx + 1}`;
      const secNum = (sec.num !== undefined && sec.num !== null && String(sec.num) !== 'undefined') 
        ? sec.num 
        : (sec.number ? String(sec.number).replace(/[^0-9]/g, '') : String(idx + 1));
      steps.push({
        id: secAnchor,
        title: `Mục ${secNum}. ${sec.title || ''}`,
        part: "Phần III",
        isContent: true,
        secNum: secNum,
        subsections: sec.subsections || []
      });
    });
    if (lesson.realworldWrapup) {
      steps.push({ id: "wrapup", title: lesson.realworldWrapup.title || "Chốt kiến thức then chốt (Tổng kết)", part: "Phần III", isContent: true });
    }
    if (lesson.examFormatPractice || lesson.practiceQuizzes || lesson.isOlmInteractive) {
      steps.push({ id: "quiz", title: "Phần IV. Bài tập củng cố (Trắc nghiệm)", part: "Phần IV", weight: 20, isContent: false });
    }
    return steps;
  }

  function calculateLessonProgress(lesson) {
    if (!lesson) return 0;
    const completed = getLessonCompletedSteps(lesson.id);

    let totalWeight = 0;
    if (completed.has('welcome')) totalWeight += 5;
    if (completed.has('goals')) totalWeight += 5;
    if (completed.has('quiz')) totalWeight += 20;

    let contentUnits = [];
    if (lesson.hook) {
      contentUnits.push({ id: 'hook' });
    }
    const sections = lesson.sections || [];
    sections.forEach((sec, sIdx) => {
      const secAnchor = `sec-${sIdx + 1}`;
      const subs = sec.subsections || [];
      if (subs.length > 1) {
        subs.forEach((sub, subIdx) => {
          const subKey = cleanSubKey(sub.key, subIdx);
          contentUnits.push({ id: `${secAnchor}-${subKey}`, parentId: secAnchor });
        });
      } else {
        contentUnits.push({ id: secAnchor });
      }
    });
    if (lesson.realworldWrapup) {
      contentUnits.push({ id: 'wrapup' });
    }

    const n = contentUnits.length || 1;
    const unitWeight = 70.0 / n;

    contentUnits.forEach(u => {
      if (completed.has(u.id)) {
        totalWeight += unitWeight;
      }
    });

    return Math.min(100, Math.round(totalWeight));
  }

  function renderStepNavFooterHtml(stepId, lesson) {
    const steps = getLessonLinearSteps(lesson);
    const idx = steps.findIndex(s => s.id === stepId);
    const isFirst = (idx <= 0);
    const isLast = (idx >= steps.length - 1);

    return `
      <div class="step-nav-footer" data-step-footer="${stepId}">
        <button type="button" class="btn-step-nav btn-step-prev" data-nav-action="prev" data-from-step="${stepId}" ${isFirst ? 'disabled' : ''}>
          <i class="fa-solid fa-arrow-left"></i> Mục trước
        </button>
        <button type="button" class="btn-step-nav btn-step-complete" data-nav-action="complete" data-from-step="${stepId}">
          <i class="fa-solid fa-circle-check"></i> Đã học xong &amp; Tiếp theo <i class="fa-solid fa-arrow-right"></i>
        </button>
        <button type="button" class="btn-step-nav btn-step-next" data-nav-action="next" data-from-step="${stepId}" ${isLast ? 'disabled' : ''}>
          Mục sau <i class="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    `;
  }

  function renderLessonStructureSidebar(lesson) {
    const sidebarHeaderEl = sidebarEl.querySelector(".sidebar-header");
    if (sidebarHeaderEl) {
      sidebarHeaderEl.className = "sidebar-header lesson-structure-header";
      const lessonNumStr = (lesson.number ? (lesson.number.trim().toLowerCase().startsWith("bài") ? lesson.number.trim() : `Bài ${lesson.number.trim()}`) : "");
      const fullTitleStr = lessonNumStr ? `${lessonNumStr}. ${lesson.title}` : lesson.title;
      const gradeNum = lesson.grade ? String(lesson.grade).replace(/[^0-9]/g, '') : (currentGrade ? String(currentGrade).replace(/[^0-9]/g, '') : '11');
      const badgeText = gradeNum ? `BÀI HỌC SỐ LỚP ${gradeNum}` : 'BÀI HỌC SỐ';

      sidebarHeaderEl.innerHTML = `
        <div class="structure-header-content">
          <div class="structure-badge-row">
            <span class="structure-tag"><i class="fa-solid fa-layer-group"></i> ${badgeText}</span>
            <button class="btn-switch-to-chapters" id="btnSwitchToChapters" title="Xem danh sách tất cả các bài trong chương">
              <i class="fa-solid fa-bars-staggered"></i> Toàn bộ bài
            </button>
          </div>
          <h4 class="structure-lesson-title">${escapeHtml(fullTitleStr)}</h4>
        </div>
      `;

      const btnSwitch = sidebarHeaderEl.querySelector("#btnSwitchToChapters");
      if (btnSwitch) {
        btnSwitch.addEventListener("click", () => {
          currentSidebarMode = "chapter_list";
          renderSidebar();
        });
      }
    }

    const completed = getLessonCompletedSteps(lesson.id);
    const steps = getLessonLinearSteps(lesson);
    const contentSteps = steps.filter(s => s.isContent);
    const k = contentSteps.length || 1;
    const contentStepWeight = Math.round(70.0 / k);

    let treeHtml = `<div class="lesson-structure-tree" id="lessonStructureTree">`;

    // Phần I: Lời chào
    if (lesson.teacherWelcome) {
      const isDone = completed.has("welcome");
      const isActive = currentActiveStepId === "welcome";
      treeHtml += `
        <div class="tree-node ${isActive ? 'is-active' : ''} ${isDone ? 'is-completed' : ''}" data-step-id="welcome">
          <div class="tree-item-row">
            <span class="tree-status-icon">
              <i class="fa-${isDone ? 'solid fa-circle-check' : 'regular fa-circle'}"></i>
            </span>
            <span class="tree-part-badge">I</span>
            <span class="tree-item-label">Phần I. Lời chào của Thầy Sáng</span>
            <span class="tree-item-percent">5%</span>
            ${isDone ? `<span class="tree-done-tag"><i class="fa-solid fa-check"></i> Đã xong</span>` : ''}
          </div>
        </div>
      `;
    }

    // Phần II: Mục tiêu & Yêu cầu cần đạt
    if (lesson.learningGoals && lesson.learningGoals.length > 0) {
      const isDone = completed.has("goals");
      const isActive = currentActiveStepId === "goals";
      treeHtml += `
        <div class="tree-node ${isActive ? 'is-active' : ''} ${isDone ? 'is-completed' : ''}" data-step-id="goals">
          <div class="tree-item-row">
            <span class="tree-status-icon">
              <i class="fa-${isDone ? 'solid fa-circle-check' : 'regular fa-circle'}"></i>
            </span>
            <span class="tree-part-badge">II</span>
            <span class="tree-item-label">Phần II. Mục tiêu &amp; Yêu cầu cần đạt</span>
            <span class="tree-item-percent">5%</span>
            ${isDone ? `<span class="tree-done-tag"><i class="fa-solid fa-check"></i> Đã xong</span>` : ''}
          </div>
        </div>
      `;
    }

    // Phần III: Tiến trình bài học (Group Box)
    treeHtml += `
      <div class="tree-group-box">
        <div class="tree-group-header">
          <span class="tree-group-title"><i class="fa-solid fa-chalkboard-user"></i> Phần III. Tiến trình bài học</span>
          <span class="tree-group-badge">70% tiến trình</span>
        </div>
    `;

    // Hook
    if (lesson.hook) {
      const isDone = completed.has("hook");
      const isActive = currentActiveStepId === "hook";
      treeHtml += `
        <div class="tree-node tree-child-1 ${isActive ? 'is-active' : ''} ${isDone ? 'is-completed' : ''}" data-step-id="hook">
          <div class="tree-item-row">
            <span class="tree-status-icon">
              <i class="fa-${isDone ? 'solid fa-circle-check' : 'regular fa-circle'}"></i>
            </span>
            <span class="tree-item-label">Tình huống mở đầu (Bài toán dẫn nhập)</span>
            <span class="tree-item-percent">${contentStepWeight}%</span>
            ${isDone ? `<span class="tree-done-tag"><i class="fa-solid fa-check"></i> Đã xong</span>` : ''}
          </div>
        </div>
      `;
    }

    // Các mục 1, 2, 3...
    const sections = lesson.sections || [];
    sections.forEach((sec, sIdx) => {
      const secAnchor = `sec-${sIdx + 1}`;
      const secNum = (sec.num !== undefined && sec.num !== null && String(sec.num) !== 'undefined') 
        ? sec.num 
        : (sec.number ? String(sec.number).replace(/[^0-9]/g, '') : String(sIdx + 1));
      
      const subs = sec.subsections || [];
      const hasMultipleSubs = subs.length > 1;

      // Nếu có từ 2 mục con trở lên: Mục cha chỉ hoàn thành khi TẤT CẢ mục con đã xong
      const isDone = hasMultipleSubs 
        ? subs.every((sub, subIdx) => completed.has(`${secAnchor}-${cleanSubKey(sub.key, subIdx)}`))
        : completed.has(secAnchor);

      const isActive = currentActiveStepId === secAnchor;

      treeHtml += `
        <div class="tree-node tree-child-1 ${isActive ? 'is-active' : ''} ${isDone ? 'is-completed' : ''}" data-step-id="${secAnchor}">
          <div class="tree-item-row">
            <span class="tree-status-icon">
              <i class="fa-${isDone ? 'solid fa-circle-check' : 'regular fa-circle'}"></i>
            </span>
            <span class="sec-num-circle">${secNum}</span>
            <span class="tree-item-label">Mục ${secNum}. ${escapeHtml(sec.title)}</span>
            <span class="tree-item-percent">${contentStepWeight}%</span>
            ${isDone ? `<span class="tree-done-tag"><i class="fa-solid fa-check"></i> Đã xong</span>` : ''}
          </div>
        </div>
      `;

      // Nếu trong mục 1 có các mục nhỏ a, b,.. thì mới thể hiện các mục con a, b,... (không ghi 1a, 1b)
      if (hasMultipleSubs) {
        treeHtml += `
        <div class="tree-subsections-list" data-parent-sec="${secAnchor}">`;
        subs.forEach((sub, subIdx) => {
          const cleanKey = cleanSubKey(sub.key, subIdx);
          const subStepId = `${secAnchor}-${cleanKey}`;
          const isSubDone = completed.has(subStepId);
          const isSubActive = (currentActiveStepId === secAnchor && currentActiveSubKey === cleanKey);
          const cleanSubTitle = (sub.title || "").replace(/^\s*(?:\d+[a-z][\.\)]|[a-z][\.\)])\s*/i, "");

          treeHtml += `
            <div class="tree-sub-item ${isSubActive ? 'is-active' : ''} ${isSubDone ? 'is-completed' : ''}" data-step-id="${secAnchor}" data-sub-step-id="${subStepId}" data-subkey="${cleanKey}">
              <span class="tree-sub-status-icon">
                <i class="fa-${isSubDone ? 'solid fa-circle-check' : 'regular fa-circle'}"></i>
              </span>
              <span class="tree-sub-letter">${cleanKey}.</span>
              <span class="tree-sub-title">${escapeHtml(cleanSubTitle)}</span>
              ${isSubDone ? `<span class="tree-sub-done-tag"><i class="fa-solid fa-check"></i></span>` : ''}
            </div>
          `;
        });
        treeHtml += `</div>`;
      }
    });

    // Realworld Wrapup
    if (lesson.realworldWrapup) {
      const isDone = completed.has("wrapup");
      const isActive = currentActiveStepId === "wrapup";
      treeHtml += `
        <div class="tree-node tree-child-1 ${isActive ? 'is-active' : ''} ${isDone ? 'is-completed' : ''}" data-step-id="wrapup">
          <div class="tree-item-row">
            <span class="tree-status-icon">
              <i class="fa-${isDone ? 'solid fa-circle-check' : 'regular fa-circle'}"></i>
            </span>
            <span class="tree-item-label">Chốt kiến thức then chốt (Tổng kết)</span>
            <span class="tree-item-percent">${contentStepWeight}%</span>
            ${isDone ? `<span class="tree-done-tag"><i class="fa-solid fa-check"></i> Đã xong</span>` : ''}
          </div>
        </div>
      `;
    }

    treeHtml += `</div>`; // Close tree-group-box

    // Phần IV: Bài tập củng cố
    if (lesson.examFormatPractice || lesson.practiceQuizzes || lesson.isOlmInteractive) {
      const isDone = completed.has("quiz");
      const isActive = currentActiveStepId === "quiz";
      treeHtml += `
        <div class="tree-node ${isActive ? 'is-active' : ''} ${isDone ? 'is-completed' : ''}" data-step-id="quiz">
          <div class="tree-item-row">
            <span class="tree-status-icon">
              <i class="fa-${isDone ? 'solid fa-circle-check' : 'regular fa-circle'}"></i>
            </span>
            <span class="tree-part-badge">IV</span>
            <span class="tree-item-label">Phần IV. Bài tập củng cố (Trắc nghiệm)</span>
            <span class="tree-item-percent">20%</span>
            ${isDone ? `<span class="tree-done-tag"><i class="fa-solid fa-check"></i> Đã xong</span>` : ''}
          </div>
        </div>
        <div class="tree-subsections-list" data-parent-sec="quiz">
          <div class="tree-sub-item" data-step-id="quiz" data-quiz-part="1">
            <span class="tree-sub-status-icon"><i class="fa-regular fa-circle"></i></span>
            <span class="tree-sub-letter">•</span>
            <span class="tree-sub-title">Dạng 1: Trắc nghiệm 4 lựa chọn (5 câu)</span>
          </div>
          <div class="tree-sub-item" data-step-id="quiz" data-quiz-part="2">
            <span class="tree-sub-status-icon"><i class="fa-regular fa-circle"></i></span>
            <span class="tree-sub-letter">•</span>
            <span class="tree-sub-title">Dạng 2: Trắc nghiệm Đúng / Sai (3 câu)</span>
          </div>
          <div class="tree-sub-item" data-step-id="quiz" data-quiz-part="3">
            <span class="tree-sub-status-icon"><i class="fa-regular fa-circle"></i></span>
            <span class="tree-sub-letter">•</span>
            <span class="tree-sub-title">Dạng 3: Trả lời ngắn thực tế (2 câu)</span>
          </div>
        </div>
      `;
    }

    treeHtml += `</div>`; // Close lessonStructureTree

    sidebarContainer.innerHTML = treeHtml;

    // Kích hoạt MathJax hiển thị công thức Toán trong Sidebar Stepper
    if (window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetPromise([sidebarContainer]).catch(err => console.warn("MathJax sidebar error:", err));
    }

    // Gắn sự kiện click vào các node trên cây
    sidebarContainer.querySelectorAll(".tree-node").forEach(node => {
      node.addEventListener("click", () => {
        const stepId = node.dataset.stepId;
        if (stepId) {
          let firstSub = null;
          if (stepId.startsWith("sec-")) {
            const sIdx = parseInt(stepId.replace("sec-", ""), 10) - 1;
            const sec = (lesson.sections || [])[sIdx];
            if (sec && sec.subsections && sec.subsections.length > 1) {
              firstSub = cleanSubKey(sec.subsections[0].key, 0);
            }
          }
          activateStep(stepId, firstSub);
        }
      });

      // Cho phép click vào icon tick để hoàn thành / đổi trạng thái
      const icon = node.querySelector(".tree-status-icon");
      if (icon) {
        icon.style.cursor = "pointer";
        icon.addEventListener("click", (e) => {
          e.stopPropagation();
          const stepId = node.dataset.stepId;
          const completed = getLessonCompletedSteps(lesson.id);
          if (completed.has(stepId)) {
            completed.delete(stepId);
          } else {
            completed.add(stepId);
          }
          renderLessonStructureSidebar(lesson);
          updateLessonProgressDisplay(lesson);
        });
      }
    });

    sidebarContainer.querySelectorAll(".tree-sub-item").forEach(item => {
      item.addEventListener("click", (e) => {
        e.stopPropagation();
        const stepId = item.dataset.stepId;
        const subkey = item.dataset.subkey;
        const quizPart = item.dataset.quizPart;
        activateStep(stepId, subkey, quizPart);
      });

      // Cho phép click vào icon tick của mục con để đánh dấu hoàn thành
      const subIcon = item.querySelector(".tree-sub-status-icon");
      if (subIcon) {
        subIcon.style.cursor = "pointer";
        subIcon.addEventListener("click", (e) => {
          e.stopPropagation();
          const stepId = item.dataset.stepId;
          const subStepId = item.dataset.subStepId || `${stepId}-${item.dataset.subkey}`;
          const completed = getLessonCompletedSteps(lesson.id);
          if (completed.has(subStepId)) {
            completed.delete(subStepId);
            completed.delete(stepId);
          } else {
            completed.add(subStepId);
            // kiểm tra nếu mọi mục con đã xong thì tick cha
            const sections = lesson.sections || [];
            sections.forEach((sec, sIdx) => {
              const secAnchor = `sec-${sIdx + 1}`;
              if (secAnchor === stepId) {
                const subs = sec.subsections || [];
                if (subs.length > 1) {
                  const allSubsDone = subs.every((sub, subIdx) => completed.has(`${secAnchor}-${cleanSubKey(sub.key, subIdx)}`));
                  if (allSubsDone) {
                    completed.add(secAnchor);
                  }
                }
              }
            });
          }
          renderLessonStructureSidebar(lesson);
          updateLessonProgressDisplay(lesson);
        });
      }
    });
  }

  function renderChapterListSidebar() {
    const sidebarHeaderEl = sidebarEl.querySelector(".sidebar-header");
    if (sidebarHeaderEl) {
      sidebarHeaderEl.className = "sidebar-header";
      sidebarHeaderEl.innerHTML = `
        <h4><i class="fa-solid fa-list-check"></i> Cấu trúc Chương &amp; Bài</h4>
        <div style="display: flex; align-items: center; gap: 8px;">
          <button class="btn-switch-to-chapters" id="btnSwitchToLessonTree" title="Quay lại cây cấu trúc bài đang chọn" style="padding: 3px 8px; font-size: 0.72rem;">
            <i class="fa-solid fa-arrow-left"></i> Bài đang học
          </button>
          <span class="sidebar-counter" id="sidebarCounter"></span>
        </div>
      `;
      const btnSwitch = sidebarHeaderEl.querySelector("#btnSwitchToLessonTree");
      if (btnSwitch) {
        btnSwitch.addEventListener("click", () => {
          currentSidebarMode = "lesson_tree";
          renderSidebar();
        });
      }
    }

    const gradeData = db[currentGrade];
    if (!gradeData) return;

    let chapters = gradeData.chapters || [];

    // Lọc theo tập
    if (currentVolume !== "all") {
      const volNum = parseInt(currentVolume, 10);
      chapters = chapters.filter(ch => ch.volume === volNum);
    }

    // Lọc theo từ khoá tìm kiếm
    const search = currentSearch.trim().toLowerCase();
    let totalMatchingLessons = 0;

    let html = "";

    chapters.forEach(ch => {
      let filteredLessons = ch.lessons || [];
      if (search) {
        filteredLessons = filteredLessons.filter(l => 
          l.title.toLowerCase().includes(search) || 
          l.number.toLowerCase().includes(search) ||
          ch.title.toLowerCase().includes(search) ||
          ch.number.toLowerCase().includes(search)
        );
      }

      if (filteredLessons.length === 0 && search) {
        return;
      }

      totalMatchingLessons += filteredLessons.length;

      const hasActiveLesson = filteredLessons.some(l => l.id === currentLessonId);
      const isOpen = hasActiveLesson || search.length > 0;

      html += `
        <div class="chapter-accordion-card ${isOpen ? "open" : ""}" data-chapter-id="${ch.id}">
          <div class="chapter-card-header ${hasActiveLesson ? "active-chapter" : ""}">
            <div class="chapter-title-group">
              <span class="chapter-badge-tag">
                <i class="fa-solid fa-book"></i> ${ch.volumeLabel} • ${escapeHtml(ch.number)}
              </span>
              <span class="chapter-name-text">${escapeHtml(ch.title)}</span>
            </div>
            <i class="fa-solid fa-chevron-down chapter-toggle-icon"></i>
          </div>
          <div class="chapter-lessons-container">
            ${filteredLessons.map(l => `
              <button class="lesson-nav-btn ${l.id === currentLessonId ? "active" : ""}" data-lesson-id="${l.id}">
                <span class="lesson-btn-num">${escapeHtml(l.number)}</span>
                <span class="lesson-btn-title">${escapeHtml(l.title)}</span>
              </button>
            `).join("")}
          </div>
        </div>
      `;
    });

    if (totalMatchingLessons === 0) {
      html = `
        <div style="text-align: center; padding: 30px 15px; color: #64748b;">
          <i class="fa-solid fa-magnifying-glass" style="font-size: 2rem; color: #cbd5e1; margin-bottom: 10px;"></i>
          <p style="font-size: 0.9rem; margin: 0;">Không tìm thấy bài học nào phù hợp với từ khoá "<strong>${escapeHtml(currentSearch)}</strong>".</p>
        </div>
      `;
    }

    sidebarContainer.innerHTML = html;
    const counterEl = document.getElementById("sidebarCounter");
    if (counterEl) counterEl.textContent = `${totalMatchingLessons} bài học`;

    sidebarContainer.querySelectorAll(".chapter-card-header").forEach(header => {
      header.addEventListener("click", () => {
        const card = header.closest(".chapter-accordion-card");
        if (card) {
          card.classList.toggle("open");
        }
      });
    });

    sidebarContainer.querySelectorAll(".lesson-nav-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const lessonId = btn.dataset.lessonId;
        selectLesson(lessonId);
      });
    });
  }

  function applyViewMode() {
    const blocks = document.querySelectorAll("[data-step-block]");
    if (!blocks || blocks.length === 0) return;

    if (currentViewMode === "step") {
      let found = false;
      blocks.forEach(b => {
        if (b.dataset.stepBlock === currentActiveStepId) {
          b.style.display = "";
          found = true;
        } else {
          b.style.display = "none";
        }
      });

      if (!found && blocks.length > 0) {
        currentActiveStepId = blocks[0].dataset.stepBlock;
        blocks[0].style.display = "";
      }
    } else {
      blocks.forEach(b => {
        b.style.display = "";
      });
    }

    // NẾU CÓ SUBKEY: CHỈ HIỂN THỊ DUY NHẤT MỤC CON ĐÓ (ẨN CÁC MỤC CON KHÁC TRONG MỤC LỚN)
    const activeBlock = document.querySelector(`[data-step-block="${currentActiveStepId}"]`);
    if (activeBlock) {
      const subCards = activeBlock.querySelectorAll(".subsection-card");
      if (subCards.length > 1) {
        if (currentActiveSubKey) {
          subCards.forEach(sc => {
            const isMatch = (sc.dataset.subkey === currentActiveSubKey || sc.id === `sub-${currentActiveSubKey}`);
            sc.style.display = isMatch ? "" : "none";
          });
        } else {
          subCards.forEach(sc => sc.style.display = "");
        }
      }
    }
  }

  function activateStep(stepId, subKey, quizPart) {
    currentActiveStepId = stepId;
    currentActiveSubKey = subKey || null;

    if (sidebarContainer) {
      sidebarContainer.querySelectorAll(".tree-node").forEach(node => {
        node.classList.toggle("is-active", node.dataset.stepId === stepId);
      });
      sidebarContainer.querySelectorAll(".tree-sub-item").forEach(item => {
        const match = (item.dataset.stepId === stepId && (
          (subKey && item.dataset.subkey === subKey) || 
          (quizPart && item.dataset.quizPart === quizPart)
        ));
        item.classList.toggle("is-active", !!match);
      });
    }

    applyViewMode();

    const statusTextEl = document.getElementById("currentStepStatusText");
    if (statusTextEl) {
      const flatList = getFlatLessonsList(currentGrade);
      const currentItem = flatList.find(item => item.lesson.id === currentLessonId);
      const steps = currentItem ? getLessonLinearSteps(currentItem.lesson) : [];
      const stepObj = steps.find(s => s.id === stepId);
      let title = stepObj ? stepObj.title : stepId;
      if (subKey) {
        title += ` - Mục ${subKey}.`;
      }
      statusTextEl.innerHTML = `Đang học: <strong>${escapeHtml(title)}</strong>`;
    }

    setTimeout(() => {
      if (subKey) {
        const activeBlock = document.querySelector(`[data-step-block="${currentActiveStepId}"]`);
        const subCard = activeBlock ? activeBlock.querySelector(`[data-subkey="${subKey}"]`) : (document.getElementById(`${stepId}-sub-${subKey}`) || document.querySelector(`[data-subkey="${subKey}"]`));
        if (subCard) {
          subCard.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      if (quizPart) {
        const qPart = document.getElementById(`quiz-part${quizPart}`);
        if (qPart) {
          qPart.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      const targetBlock = document.querySelector(`[data-step-block="${stepId}"]`);
      if (targetBlock) {
        targetBlock.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 80);
  }

  function markStepCompleted(stepId, subKey) {
    const flatList = getFlatLessonsList(currentGrade);
    const currentItem = flatList.find(item => item.lesson.id === currentLessonId);
    if (!currentItem) return;
    const lesson = currentItem.lesson;

    const completed = getLessonCompletedSteps(lesson.id);
    let targetId = stepId;
    if (subKey) {
      targetId = `${stepId}-${subKey}`;
    }

    const wasAlreadyDone = completed.has(targetId);
    completed.add(targetId);

    // Nếu hoàn thành mục con, kiểm tra nếu mọi mục con đã xong thì đánh dấu mục cha
    const sections = lesson.sections || [];
    sections.forEach((sec, sIdx) => {
      const secAnchor = `sec-${sIdx + 1}`;
      if (secAnchor === stepId) {
        const subs = sec.subsections || [];
        if (subs.length > 1) {
          const allSubsDone = subs.every((sub, subIdx) => completed.has(`${secAnchor}-${cleanSubKey(sub.key, subIdx)}`));
          if (allSubsDone) {
            completed.add(secAnchor);
          }
        }
      }
    });

    // Nếu hoàn thành mục cha thì đánh dấu hoàn thành tất cả mục con
    sections.forEach((sec, sIdx) => {
      const secAnchor = `sec-${sIdx + 1}`;
      if (secAnchor === stepId && !subKey) {
        const subs = sec.subsections || [];
        subs.forEach((sub, subIdx) => {
          completed.add(`${secAnchor}-${cleanSubKey(sub.key, subIdx)}`);
        });
      }
    });

    saveLessonCompletedSteps(lesson.id);

    const pct = calculateLessonProgress(lesson);
    currentLessonProgress = pct;
    updateLessonProgressDisplay();

    // Render lại sidebar để cập nhật tick xanh chính xác
    renderLessonStructureSidebar(lesson);

    if (!wasAlreadyDone && typeof window.showToast === "function") {
      window.showToast(`🎉 Tuyệt vời! Em đã hoàn thành mục này. Tiến độ: ${pct}%`, "success");
    }

    if (pct >= 100) {
      if (typeof window.triggerConfettiFireworks === "function") {
        window.triggerConfettiFireworks();
      }
      if (typeof window.showToast === "function") {
        window.showToast(`🏆 Chúc mừng em đã hoàn thành 100% bài học số!`, "success");
      }
    }
  }

  function goToNextStep(fromStepId) {
    const flatList = getFlatLessonsList(currentGrade);
    const currentItem = flatList.find(item => item.lesson.id === currentLessonId);
    if (!currentItem) return;
    const lesson = currentItem.lesson;

    // Nếu đang ở mục lớn có nhiều mục con và chưa phải mục con cuối
    if (fromStepId && fromStepId.startsWith("sec-")) {
      const secIdx = parseInt(fromStepId.replace("sec-", ""), 10) - 1;
      const sec = (lesson.sections || [])[secIdx];
      if (sec && sec.subsections && sec.subsections.length > 1) {
        const subs = sec.subsections;
        const currentSubIdx = currentActiveSubKey ? subs.findIndex((s, idx) => cleanSubKey(s.key, idx) === currentActiveSubKey) : -1;
        if (currentSubIdx !== -1 && currentSubIdx < subs.length - 1) {
          const nextSubKey = cleanSubKey(subs[currentSubIdx + 1].key, currentSubIdx + 1);
          activateStep(fromStepId, nextSubKey);
          return;
        }
      }
    }

    const steps = getLessonLinearSteps(lesson);
    const currentIdx = steps.findIndex(s => s.id === fromStepId);

    if (currentIdx !== -1 && currentIdx < steps.length - 1) {
      const nextStep = steps[currentIdx + 1];
      let firstSub = null;
      if (nextStep.id.startsWith("sec-")) {
        const sIdx = parseInt(nextStep.id.replace("sec-", ""), 10) - 1;
        const sObj = (lesson.sections || [])[sIdx];
        if (sObj && sObj.subsections && sObj.subsections.length > 1) {
          firstSub = cleanSubKey(sObj.subsections[0].key, 0);
        }
      }
      activateStep(nextStep.id, firstSub);
    }
  }

  function goToPrevStep(fromStepId) {
    const flatList = getFlatLessonsList(currentGrade);
    const currentItem = flatList.find(item => item.lesson.id === currentLessonId);
    if (!currentItem) return;
    const lesson = currentItem.lesson;

    // Nếu đang ở mục lớn có nhiều mục con và không phải mục con đầu tiên
    if (fromStepId && fromStepId.startsWith("sec-")) {
      const secIdx = parseInt(fromStepId.replace("sec-", ""), 10) - 1;
      const sec = (lesson.sections || [])[secIdx];
      if (sec && sec.subsections && sec.subsections.length > 1) {
        const subs = sec.subsections;
        const currentSubIdx = currentActiveSubKey ? subs.findIndex((s, idx) => cleanSubKey(s.key, idx) === currentActiveSubKey) : -1;
        if (currentSubIdx > 0) {
          const prevSubKey = cleanSubKey(subs[currentSubIdx - 1].key, currentSubIdx - 1);
          activateStep(fromStepId, prevSubKey);
          return;
        }
      }
    }

    const steps = getLessonLinearSteps(lesson);
    const currentIdx = steps.findIndex(s => s.id === fromStepId);

    if (currentIdx > 0) {
      const prevStep = steps[currentIdx - 1];
      let targetSub = null;
      if (prevStep.id.startsWith("sec-")) {
        const sIdx = parseInt(prevStep.id.replace("sec-", ""), 10) - 1;
        const sObj = (lesson.sections || [])[sIdx];
        if (sObj && sObj.subsections && sObj.subsections.length > 1) {
          targetSub = cleanSubKey(sObj.subsections[sObj.subsections.length - 1].key, sObj.subsections.length - 1);
        }
      }
      activateStep(prevStep.id, targetSub);
    }
  }

  window.markCurrentStepDoneOnAudioEnd = function() {
    if (currentActiveStepId) {
      markStepCompleted(currentActiveStepId, currentActiveSubKey);
    }
  };
  window.markStepCompleted = markStepCompleted;
  window.activateStep = activateStep;
  window.getLessonLinearSteps = getLessonLinearSteps;
  window.calculateLessonProgress = calculateLessonProgress;
  window.mathToVietnameseSpeech = mathToVietnameseSpeech;

  function initLessonStepperEngine(lesson) {
    const pct = calculateLessonProgress(lesson);
    currentLessonProgress = pct;
    updateLessonProgressDisplay();

    const btnModeStep = document.getElementById("btnModeStep");
    const btnModeAll = document.getElementById("btnModeAll");

    if (btnModeStep) {
      btnModeStep.addEventListener("click", () => {
        currentViewMode = "step";
        btnModeStep.classList.add("active");
        if (btnModeAll) btnModeAll.classList.remove("active");
        applyViewMode();
        activateStep(currentActiveStepId, currentActiveSubKey);
      });
    }

    if (btnModeAll) {
      btnModeAll.addEventListener("click", () => {
        currentViewMode = "all";
        btnModeAll.classList.add("active");
        if (btnModeStep) btnModeStep.classList.remove("active");
        applyViewMode();
      });
    }

    sectionsContainer.querySelectorAll(".btn-step-nav").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const action = btn.dataset.navAction;
        const fromStep = btn.dataset.fromStep;
        if (action === "prev") {
          goToPrevStep(fromStep);
        } else if (action === "next") {
          goToNextStep(fromStep);
        } else if (action === "complete") {
          markStepCompleted(fromStep, currentActiveSubKey);
          goToNextStep(fromStep);
        }
      });
    });

    const steps = getLessonLinearSteps(lesson);
    if (!steps.some(s => s.id === currentActiveStepId)) {
      currentActiveStepId = steps.length > 0 ? steps[0].id : "welcome";
    }

    activateStep(currentActiveStepId);
  }

  // 2. Render Tầng 2: Danh sách Chương & Bài học trong Sidebar
  function renderSidebar() {
    const flatList = getFlatLessonsList(currentGrade);
    const currentItem = flatList.find(item => item.lesson.id === currentLessonId);
    const lesson = currentItem ? currentItem.lesson : null;

    if (currentSidebarMode === "lesson_tree" && lesson) {
      renderLessonStructureSidebar(lesson);
    } else {
      renderChapterListSidebar();
    }
  }


  // 3. Render Tầng 3: Chi tiết Bài học
  function renderLessonViewer() {
    const flatList = getFlatLessonsList(currentGrade);
    const currentIndex = flatList.findIndex(item => item.lesson.id === currentLessonId);

    if (currentIndex === -1) {
      if (flatList.length > 0) {
        currentLessonId = flatList[0].lesson.id;
        renderLessonViewer();
      }
      return;
    }

    const { lesson, chapter } = flatList[currentIndex];

    // Cập nhật Breadcrumbs
    breadcrumbGrade.textContent = `Toán Lớp ${currentGrade}`;
    breadcrumbChapter.textContent = `${chapter.number}: ${chapter.title}`;
    breadcrumbLesson.textContent = `${lesson.number}: ${lesson.title}`;

    // Cập nhật Header
    lessonNumBadge.textContent = lesson.number;
    lessonTitleText.textContent = lesson.title;
    lessonVolumePill.innerHTML = `<i class="fa-solid fa-bookmark"></i> ${chapter.volumeLabel}`;

    // Nút Prev / Next
    if (currentIndex > 0) {
      btnPrevLesson.disabled = false;
      btnPrevLesson.dataset.targetId = flatList[currentIndex - 1].lesson.id;
    } else {
      btnPrevLesson.disabled = true;
      btnPrevLesson.removeAttribute("data-target-id");
    }

    if (currentIndex < flatList.length - 1) {
      btnNextLesson.disabled = false;
      btnNextLesson.dataset.targetId = flatList[currentIndex + 1].lesson.id;
    } else {
      btnNextLesson.disabled = true;
      btnNextLesson.removeAttribute("data-target-id");
    }

    // Render Mục lục nhanh trong bài (Quick TOC)
    const sections = lesson.sections || [];
    if (sections.length > 0) {
      tocLinksList.innerHTML = sections.map((sec, idx) => `
        <a href="#sec-${idx + 1}" class="toc-link-item">Mục ${sec.num}. ${escapeHtml(sec.title)}</a>
      `).join("");
      document.getElementById("lessonQuickToc").style.display = "block";
    } else {
      document.getElementById("lessonQuickToc").style.display = "none";
    }

    // Render Tầng 3: Khung Mục lớn & Khung phụ a), b), c)...
    let sectionsHtml = "";

    // 0. THANH TIẾN ĐỘ HỌC TẬP (% PROGRESS BAR) & GAMIFICATION
    if (lesson.isInteractiveDigitalLesson || lesson.isFeaturedLesson || lesson.isOlmInteractive) {
      sectionsHtml += `
        <div class="olm-progress-sticky-wrapper" id="olmStickyProgressBar">
          <div class="olm-progress-inner">
            <div class="olm-progress-meta-left">
              <span class="olm-badge-level"><i class="fa-solid fa-graduation-cap"></i> Tiến trình học tập số</span>
              <h4 class="olm-progress-title"><i class="fa-solid fa-list-check" style="color: #0284c7;"></i> Mức độ hoàn thành</h4>
            </div>
            <div class="olm-progress-track-wrap">
              <div class="olm-progress-track">
                <div class="olm-progress-fill" id="olmProgressFill" style="width: 0%;"></div>
              </div>
              <span class="olm-progress-percent" id="olmProgressPercent">0%</span>
            </div>
            <div class="olm-gamification-badges">
              <span class="olm-xp-pill" id="olmXpDisplay"><i class="fa-solid fa-bolt" style="color: #f59e0b;"></i> 0 XP</span>
              <span class="olm-stars-pill" id="olmStarsDisplay"><i class="fa-solid fa-star" style="color: #8b5cf6;"></i> ⭐ 0</span>
            </div>
          </div>
        </div>
      `;

      sectionsHtml += `
        <div class="view-mode-bar" id="lessonViewModeBar">
          <div class="view-mode-status">
            <i class="fa-solid fa-chalkboard-user" style="color: #0284c7;"></i>
            <span id="currentStepStatusText">Đang học: <strong>Lời chào của Thầy Sáng</strong></span>
          </div>
          <div class="view-mode-toggles">
            <button type="button" class="btn-view-toggle ${currentViewMode === 'step' ? 'active' : ''}" data-mode="step" id="btnModeStep">
              <i class="fa-solid fa-bullseye"></i> Học từng mục (Tập trung)
            </button>
            <button type="button" class="btn-view-toggle ${currentViewMode === 'all' ? 'active' : ''}" data-mode="all" id="btnModeAll">
              <i class="fa-solid fa-list-ul"></i> Xem toàn bộ bài
            </button>
          </div>
        </div>
      `;
    }

    const KNOWN_AUDIO_DURATIONS = {
      "assets/audio/b10_2_welcome.mp3": 40.2,
      "assets/audio/b10_2_goals.mp3": 42.1,
      "assets/audio/b10_2_hook.mp3": 45.4,
      "assets/audio/b10_2_sec1.mp3": 70.3,
      "assets/audio/b10_2_sec2.mp3": 67.0,
      "assets/audio/b10_2_sec3.mp3": 94.6,
      "assets/audio/b10_2_wrapup.mp3": 38.6,
      "assets/audio/b10_1_welcome.mp3": 30.8,
      "assets/audio/b10_1_goals.mp3": 36.1,
      "assets/audio/b10_1_hook.mp3": 36.4,
      "assets/audio/b10_1_sec1.mp3": 64.4,
      "assets/audio/b10_1_sec2.mp3": 36.4,
      "assets/audio/b10_1_sec3.mp3": 48.9,
      "assets/audio/b10_1_sec4.mp3": 29.6,
      "assets/audio/b10_1_sec5.mp3": 32.4,
      "assets/audio/b10_1_wrapup.mp3": 35.4,
      "assets/audio/b11_10_welcome.mp3": 35.8,
      "assets/audio/b11_10_goals.mp3": 34.4,
      "assets/audio/b11_10_hook.mp3": 34.7,
      "assets/audio/b11_10_sec1.mp3": 48.9,
      "assets/audio/b11_10_sec2.mp3": 60.7,
      "assets/audio/b11_10_sec3.mp3": 47.7,
      "assets/audio/b11_10_sec4.mp3": 63.7,
      "assets/audio/b11_10_wrapup.mp3": 31.5,
      "assets/audio/b6_welcome.mp3": 18.02,
      "assets/audio/b6_goals.mp3": 23.59,
      "assets/audio/b6_hook.mp3": 17.11,
      "assets/audio/b6_sec1.mp3": 20.52,
      "assets/audio/b6_sec2.mp3": 25.37,
      "assets/audio/b6_sec3.mp3": 25.54,
      "assets/audio/b6_sec4.mp3": 19.08,
      "assets/audio/b6_wrapup.mp3": 20.04,
      "assets/audio/b7_welcome.mp3": 18.02,
      "assets/audio/b7_goals.mp3": 33.48,
      "assets/audio/b7_hook.mp3": 22.85,
      "assets/audio/b7_sec1.mp3": 29.98,
      "assets/audio/b7_sec2.mp3": 25.46,
      "assets/audio/b7_sec3.mp3": 26.14,
      "assets/audio/b7_sec4.mp3": 31.25,
      "assets/audio/b7_wrapup.mp3": 23.64,
      "assets/audio/b8_welcome.mp3": 23.04,
      "assets/audio/b8_goals.mp3": 33.43,
      "assets/audio/b8_hook.mp3": 34.06,
      "assets/audio/b8_sec1.mp3": 19.80,
      "assets/audio/b8_sec2.mp3": 25.00,
      "assets/audio/b8_sec3.mp3": 28.97,
      "assets/audio/b8_sec4.mp3": 27.84,
      "assets/audio/b8_wrapup.mp3": 26.98,
      "assets/audio/b12_welcome.mp3": 56.28,
      "assets/audio/b12_goals.mp3": 31.97,
      "assets/audio/b12_hook.mp3": 29.38,
      "assets/audio/b12_sec1.mp3": 31.92,
      "assets/audio/b12_sec2.mp3": 28.06,
      "assets/audio/b12_sec3.mp3": 25.01,
      "assets/audio/b12_sec4.mp3": 23.93,
      "assets/audio/b12_wrapup.mp3": 18.02,
      "assets/audio/b10_7_welcome.mp3": 28.46,
      "assets/audio/b10_7_goals.mp3": 28.75,
      "assets/audio/b10_7_hook.mp3": 34.10,
      "assets/audio/b10_7_sec1.mp3": 26.83,
      "assets/audio/b10_7_sec2.mp3": 23.50,
      "assets/audio/b10_7_sec3.mp3": 24.00,
      "assets/audio/b10_7_sec4.mp3": 23.52,
      "assets/audio/b10_7_wrapup.mp3": 26.14,
      "assets/audio/b10_8_welcome.mp3": 18.5,
    "assets/audio/b12_1_welcome.mp3": 36.22,
    "assets/audio/b12_1_goals.mp3": 30.36,
    "assets/audio/b12_1_hook.mp3": 36.17,
    "assets/audio/b12_1_sec1a.mp3": 60.74,
    "assets/audio/b12_1_sec1b.mp3": 58.37,
    "assets/audio/b12_1_sec2a.mp3": 56.5,
    "assets/audio/b12_1_sec2b.mp3": 55.9,
    "assets/audio/b12_1_wrapup.mp3": 45.17,
    "assets/audio/b12_9_welcome.mp3": 39.41,
    "assets/audio/b12_9_goals.mp3": 44.78,
    "assets/audio/b12_9_hook.mp3": 47.4,
    "assets/audio/b12_9_sec1a.mp3": 48.84,
    "assets/audio/b12_9_sec1b.mp3": 42.14,
    "assets/audio/b12_9_sec2a.mp3": 60.65,
    "assets/audio/b12_9_sec2b.mp3": 39.29,
    "assets/audio/b12_9_sec2c.mp3": 57.53,
    "assets/audio/b12_9_wrapup.mp3": 72.36,
    "assets/audio/b12_10_welcome.mp3": 39.29,
    "assets/audio/b12_10_goals.mp3": 44.83,
    "assets/audio/b12_10_hook.mp3": 41.16,
    "assets/audio/b12_10_sec1a.mp3": 56.98,
    "assets/audio/b12_10_sec1b.mp3": 52.78,
    "assets/audio/b12_10_sec2a.mp3": 36.02,
    "assets/audio/b12_10_sec2b.mp3": 51.62,
    "assets/audio/b12_10_wrapup.mp3": 64.51,
      "assets/audio/b10_8_goals.mp3": 19.6,
      "assets/audio/b10_8_hook.mp3": 42.5,
      "assets/audio/b10_8_sec1.mp3": 26.9,
      "assets/audio/b10_8_sec2.mp3": 20.5,
      "assets/audio/b10_8_sec3.mp3": 21.3,
      "assets/audio/b10_8_sec4.mp3": 24.6,
      "assets/audio/b10_8_wrapup.mp3": 19.5,
      "assets/audio/b10_9_welcome.mp3": 28.4,
      "assets/audio/b10_9_goals.mp3": 27.8,
      "assets/audio/b10_9_hook.mp3": 28.0,
      "assets/audio/b10_9_sec1.mp3": 20.5,
      "assets/audio/b10_9_sec2.mp3": 20.7,
      "assets/audio/b10_9_sec3.mp3": 23.3,
      "assets/audio/b10_9_sec4.mp3": 18.6,
      "assets/audio/b10_9_wrapup.mp3": 24.0,
      "assets/audio/b10_10_welcome.mp3": 28.0,
      "assets/audio/b10_10_goals.mp3": 29.5,
      "assets/audio/b10_10_hook.mp3": 28.8,
      "assets/audio/b10_10_sec1.mp3": 25.3,
      "assets/audio/b10_10_sec2.mp3": 21.3,
      "assets/audio/b10_10_sec3.mp3": 23.7,
      "assets/audio/b10_10_sec4.mp3": 21.1,
      "assets/audio/b10_10_wrapup.mp3": 24.2,
      "assets/audio/b10_11_welcome.mp3": 29.8,
      "assets/audio/b10_11_goals.mp3": 26.1,
      "assets/audio/b10_11_hook.mp3": 24.7,
      "assets/audio/b10_11_sec1.mp3": 24.4,
      "assets/audio/b10_11_sec2.mp3": 22.6,
      "assets/audio/b10_11_sec3.mp3": 22.2,
      "assets/audio/b10_11_sec4.mp3": 19.8,
      "assets/audio/b10_11_wrapup.mp3": 20.2,
      "assets/audio/b10_3_welcome.mp3": 28.3,
      "assets/audio/b10_3_goals.mp3": 29.3,
      "assets/audio/b10_3_hook.mp3": 27.1,
      "assets/audio/b10_3_sec1.mp3": 28.9,
      "assets/audio/b10_3_sec2.mp3": 32.9,
      "assets/audio/b10_3_sec3.mp3": 28.6,
      "assets/audio/b10_3_wrapup.mp3": 19.3,
      "assets/audio/b10_4_welcome.mp3": 24.4,
      "assets/audio/b10_4_goals.mp3": 30.8,
      "assets/audio/b10_4_hook.mp3": 25.7,
      "assets/audio/b10_4_sec1.mp3": 25.4,
      "assets/audio/b10_4_sec2.mp3": 22.6,
      "assets/audio/b10_4_sec3.mp3": 32.1,
      "assets/audio/b10_4_wrapup.mp3": 26.8,
"assets/audio/b10_5_welcome.mp3": 39.12,
      "assets/audio/b10_5_goals.mp3": 23.09,
      "assets/audio/b10_5_hook.mp3": 24.74,
      "assets/audio/b10_5_sec1.mp3": 38.38,
      "assets/audio/b10_5_sec2.mp3": 44.9,
      "assets/audio/b10_5_sec3.mp3": 32.98,
      "assets/audio/b10_5_wrapup.mp3": 21.0,
      "assets/audio/b10_6_welcome.mp3": 33.98,
      "assets/audio/b10_6_goals.mp3": 24.29,
      "assets/audio/b10_6_hook.mp3": 21.24,
      "assets/audio/b10_6_sec1.mp3": 37.01,
      "assets/audio/b10_6_sec2.mp3": 19.13,
      "assets/audio/b10_6_sec3.mp3": 32.71,
      "assets/audio/b10_6_sec4.mp3": 27.12,
      "assets/audio/b10_6_wrapup.mp3": 19.01,
    };

    function formatAudioTime(sec) {
      if (isNaN(sec) || sec < 0) return "00:00";
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return (m < 10 ? "0" + m : m) + ":" + (s < 10 ? "0" + s : s);
    }

    // Helper tạo hộp thoại âm thanh vàng đồng Thầy Sáng kèm thanh thời gian (Timeline)
    function renderTeacherGoldVoiceBoxHtml(btnTitle, scriptText, audioUrl, customId, pois) {
      const idAttr = customId ? ` id="${customId}"` : "";
      if (pois && pois.length > 0) {
        window.LESSON_POIS_MAP = window.LESSON_POIS_MAP || {};
        if (audioUrl) window.LESSON_POIS_MAP[audioUrl] = pois;
        if (customId) window.LESSON_POIS_MAP[customId] = pois;
      }
      const poisAttr = (pois && pois.length > 0) ? ` data-pois='${escapeHtml(JSON.stringify(pois))}'` : "";
      const hasPois = (pois && pois.length > 0);
      const poi1Pct = (pois && pois[0] && typeof pois[0].time === "number" && pois[0].time > 0 && pois[0].time < 1)
        ? Math.round(pois[0].time * 100) : 35;
      const poi2Pct = (pois && pois[1] && typeof pois[1].time === "number" && pois[1].time > 0 && pois[1].time < 1)
        ? Math.round(pois[1].time * 100) : 75;
      const initDuration = (audioUrl && KNOWN_AUDIO_DURATIONS[audioUrl]) 
        ? formatAudioTime(KNOWN_AUDIO_DURATIONS[audioUrl]) 
        : (scriptText ? formatAudioTime(Math.max(10, Math.round(scriptText.replace(/<[^>]+>/g, ' ').length / 15))) : "00:00");

      return `
        <div class="teacher-voice-gold-box"${idAttr}>
          <div class="teacher-voice-gold-top" style="display: flex; justify-content: space-between; align-items: center; width: 100%; flex-wrap: wrap; gap: 8px;">
            <div class="teacher-voice-gold-meta">
              <div class="teacher-voice-gold-avatar"><i class="fa-solid fa-chalkboard-user"></i></div>
              <div class="teacher-voice-gold-info">
                <span class="voice-ai-label">Giọng đọc AI của ThS. Lương Thanh Sáng</span>
              </div>
            </div>
            <div class="voice-speed-pill-group">
              <button class="btn-speed-pill" data-speed="0.75" title="Tốc độ 0.75x">0.75x</button>
              <button class="btn-speed-pill active" data-speed="1.0" title="Tốc độ bình thường">1.0x</button>
              <button class="btn-speed-pill" data-speed="1.25" title="Tốc độ 1.25x">1.25x</button>
              <button class="btn-speed-pill" data-speed="1.5" title="Tốc độ 1.5x">1.5x</button>
            </div>
          </div>

          <!-- THANH THỜI GIAN TIẾN ĐỘ BÀI GIẢNG (AUDIO TIMELINE) -->
          <div class="gold-audio-timeline-wrap" data-audio-ref="${audioUrl || ''}" data-poi1-pct="${poi1Pct}" data-poi2-pct="${poi2Pct}">
            <span class="gold-audio-time gold-audio-current-time">00:00</span>
            <div class="gold-audio-seek-track" title="Kéo hoặc nhấn để tua bài giảng">
              <div class="gold-audio-seek-fill"></div>
              <div class="gold-audio-poi-container">
                ${hasPois ? `
                  <div class="gold-audio-poi-marker marker-poi-0" style="left: ${poi1Pct}%;" title="Điểm dừng 1 (${poi1Pct}%): Kiểm tra nhận biết"></div>
                  ${pois.length >= 2 ? `<div class="gold-audio-poi-marker marker-poi-1" style="left: ${poi2Pct}%;" title="Điểm dừng 2 (${poi2Pct}%): Kiểm tra thông hiểu"></div>` : ''}
                ` : ''}
              </div>
              <input type="range" class="gold-audio-slider" min="0" max="100" value="0" step="0.1" aria-label="Tua thời gian">
            </div>
            <span class="gold-audio-time gold-audio-duration-time">${initDuration}</span>
          </div>

          <div class="teacher-voice-gold-controls" style="display: flex; align-items: center; gap: 10px; width: 100%; flex-wrap: wrap;">
            <button class="btn-voice-gold-sang btn-play-gold-voice" data-audio="${audioUrl || ''}" data-box-id="${customId || ''}" data-script="${escapeHtml(scriptText || '')}"${poisAttr} data-original-title="${escapeHtml(btnTitle || 'Nghe thầy Sáng giảng bài')}">
              <i class="fa-solid fa-circle-play"></i> ${escapeHtml(btnTitle || 'Nghe thầy Sáng giảng bài')}
            </button>
            <button class="btn-voice-stop-sang btn-stop-gold-voice" title="Dừng phát">
              <i class="fa-solid fa-stop"></i> Dừng
            </button>
            ${hasPois ? `
              <span class="poi-indicator-note" style="font-size: 0.8rem; color: #b45309; font-weight: 600; display: inline-flex; align-items: center; gap: 4px;">
                <i class="fa-solid fa-circle-dot" style="color: #f59e0b;"></i> Có 2 câu hỏi tương tác tự động dừng tại các chấm vàng
              </span>
            ` : ''}
          </div>
        </div>
      `;
    }

    // 1. Khung Lời chào sư phạm đầu giờ & Giọng đọc mục tiêu của Thầy Sáng
    if (lesson.teacherWelcome) {
      sectionsHtml += `
        <div class="teacher-welcome-card" id="lessonWelcomeCard" data-step-block="welcome">
          <div class="welcome-top-bar" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
            <div class="teacher-badge-profile">
              <div class="avatar-ring-box">
                <i class="fa-solid fa-chalkboard-user"></i>
              </div>
              <div class="teacher-titles">
                <span class="welcome-heart-tag"><i class="fa-solid fa-heart" style="color: #ef4444;"></i> PHẦN I. LỜI CHÀO</span>
                <h3 class="teacher-display-name">ThS. Lương Thanh Sáng</h3>
                <p class="teacher-school-sub">Giáo viên Toán • Trường THPT Nguyễn Văn Thoại, An Giang</p>
              </div>
            </div>
            ${renderTeacherGoldVoiceBoxHtml(
              lesson.teacherWelcome.buttonLabel || "Nhấn nghe Lời chào",
              lesson.teacherWelcome.audioScript || lesson.teacherWelcome.greetingText || lesson.teacherWelcome.quote || "",
              lesson.teacherWelcome.audioUrl || lesson.audioUrl || "",
              "welcome-voice-player"
            )}
          </div>

          <div class="welcome-quote-body">
            <i class="fa-solid fa-quote-left quote-corner-icon"></i>
            <p class="welcome-quote-msg">"${lesson.teacherWelcome.greetingText || lesson.teacherWelcome.quote || lesson.teacherWelcome.audioScript || lesson.teacherWelcome.message || ""}"</p>
          </div>
          ${renderStepNavFooterHtml('welcome', lesson)}
        </div>
      `;
    }

    // 2. Khung Mục tiêu & Yêu cầu cần đạt bài học
    if (lesson.learningGoals && lesson.learningGoals.length > 0) {
      const goalsTextForAudio = lesson.goalsAudioScript || (
        Array.isArray(lesson.learningGoals) 
          ? lesson.learningGoals.map(g => typeof g === 'string' ? g : (g.title ? g.title + (g.desc ? ': ' + g.desc : '') : (g.text || g.content || g.detail || ''))).join(". ")
          : ""
      );
      sectionsHtml += `
        <div class="lesson-goals-box" id="lessonGoalsBox" data-step-block="goals">
          <div class="goals-top-row" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 14px;">
            <h4 style="margin: 0;"><i class="fa-solid fa-bullseye"></i> PHẦN II. MỤC TIÊU VÀ YÊU CẦU CẦN ĐẠT</h4>
            ${renderTeacherGoldVoiceBoxHtml(
              lesson.goalsButtonLabel || "Nghe thầy Sáng AI đọc",
              goalsTextForAudio,
              lesson.goalsAudioUrl || "",
              "goals-voice-player"
            )}
          </div>
          <ul class="lesson-goals-list">
            ${lesson.learningGoals.map(g => {
              if (typeof g === 'string') {
                return `<li><i class="fa-solid fa-circle-check" style="color: #10b981; margin-right: 8px;"></i>${g}</li>`;
              }
              const titlePart = (g && g.title) ? `<strong>${g.title}:</strong> ` : '';
              const descPart = (g && (g.desc || g.text || g.content || g.detail)) || (typeof g === 'object' ? Object.values(g).join(' ') : String(g));
              return `<li><i class="fa-solid fa-circle-check" style="color: #10b981; margin-right: 8px;"></i>${titlePart}${descPart}</li>`;
            }).join("")}
          </ul>
          ${renderStepNavFooterHtml('goals', lesson)}
        </div>
      `;
    }

    // 3. Khung Tình huống mở đầu thực tế (Hook)
    if (lesson.hook) {
      sectionsHtml += `
        <div class="lesson-hook-card" id="lessonHookCard" data-step-block="hook">
          <div class="hook-header" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 14px;">
            <div>
              <div class="hook-badge"><i class="fa-solid fa-compass"></i> Tình huống thực tiễn mở đầu</div>
              <h3 class="hook-title" style="margin-top: 6px;">${escapeHtml(lesson.hook.title)}</h3>
            </div>
            ${renderTeacherGoldVoiceBoxHtml(
              lesson.hook.buttonLabel || "Nghe thầy Sáng giảng bài",
              lesson.hook.audioScript || lesson.hook.story,
              lesson.hook.audioUrl || "",
              "hook-voice-player",
              lesson.hook.checkpoints || lesson.hook.pois || []
            )}
          </div>
          ${(lesson.hook.storyHtml || lesson.hook.situation || lesson.hook.problemHtml) ? `<div class="hook-story">${lesson.hook.storyHtml || lesson.hook.situation || lesson.hook.problemHtml}</div>` : (
            /<[a-z][\s\S]*>/i.test(lesson.hook.story || "")
              ? `<div class="hook-story">${lesson.hook.story}</div>`
              : `<p class="hook-story">${escapeHtml(lesson.hook.story || "")}</p>`
          )}

          ${lesson.hook.illustrationSvg ? lesson.hook.illustrationSvg : (lesson.hook.diagramHtml ? lesson.hook.diagramHtml : '')}

          ${lesson.hook.illustration ? (
            lesson.hook.illustration.trim().startsWith('<')
              ? `<div class="lesson-illustration-box">${lesson.hook.illustration}${lesson.hook.illustrationCaption ? `<div class="img-caption"><i class="fa-solid fa-circle-info"></i> ${escapeHtml(lesson.hook.illustrationCaption)}</div>` : ''}</div>`
              : `
                <div class="lesson-illustration-box">
                  <img src="${lesson.hook.illustration}" alt="${escapeHtml(lesson.hook.title)}" class="lesson-responsive-img">
                  ${lesson.hook.illustrationCaption ? `<div class="img-caption"><i class="fa-solid fa-circle-info"></i> ${escapeHtml(lesson.hook.illustrationCaption)}</div>` : ''}
                </div>
              `
          ) : ''}

          ${lesson.hook.question ? `
            <div class="hook-question-box">
              <i class="fa-solid fa-circle-question" style="color: #f59e0b; margin-right: 6px;"></i>
              <strong>Câu hỏi khơi gợi tư duy:</strong> ${lesson.hook.questionHtml || (/<[a-z][\s\S]*>/i.test(lesson.hook.question || "") ? lesson.hook.question : escapeHtml(lesson.hook.question))}
            </div>
          ` : ''}

          ${(lesson.hook.checkpoints && lesson.hook.checkpoints.length > 0) ? `
            <div class="section-checkpoints-card" style="margin-top: 20px; padding: 16px 18px; background: #f0fdf4; border: 2px solid #86efac; border-radius: 12px;">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
                <span style="font-weight: 800; color: #166534; font-size: 1rem;">
                  <i class="fa-solid fa-bolt"></i> CÂU HỎI TƯƠNG TÁC TÌNH HUỐNG MỞ ĐẦU (POI)
                </span>
                <span style="font-size: 0.82rem; color: #64748b; font-style: italic;">
                  <i class="fa-solid fa-headphones"></i> Tự động kích hoạt khi nghe giảng hoặc thực hành trực tiếp tại đây:
                </span>
              </div>
              <div class="poi-interactive-list" style="display: flex; flex-direction: column; gap: 12px;">
                ${lesson.hook.checkpoints.map((poi, pIdx) => {
                  let cIdx = poi.correctIndex;
                  if (cIdx === undefined || cIdx === null) {
                    if (typeof poi.correctAnswer === 'number') cIdx = poi.correctAnswer;
                    else if (typeof poi.correctAnswer === 'string') {
                      const m = poi.correctAnswer.trim().toUpperCase().match(/^[A-D]/);
                      if (m) cIdx = m[0].charCodeAt(0) - 65;
                    }
                  }
                  return `
                  <div class="poi-inline-item sub-checkpoint-card" id="poi-inline-${poi.id}" style="background: #ffffff; border: 1.5px solid #bfdbfe; border-radius: 10px; padding: 14px;">
                    <div style="font-weight: 700; color: #1e40af; margin-bottom: 8px; font-size: 0.95rem;">
                      <i class="fa-solid fa-circle-question" style="color: #f59e0b;"></i> ${escapeHtml(poi.title || `Câu hỏi tương tác ${pIdx + 1}`)}:
                    </div>
                    <div style="font-size: 1rem; color: #1e293b; margin-bottom: 12px; font-weight: 500;">
                      ${poi.question}
                    </div>
                    <div class="checkpoint-options-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px;">
                      ${poi.options.map((opt, oIdx) => `
                        <button class="btn-cp-opt" data-correct="${oIdx === cIdx}" data-qid="${poi.id}" style="text-align: left; padding: 10px 14px; border: 1.5px solid #e2e8f0; border-radius: 8px; background: #f8fafc; font-weight: 600; cursor: pointer; transition: all 0.2s;">
                          <strong>${String.fromCharCode(65 + oIdx)}.</strong> ${opt}
                        </button>
                      `).join('')}
                    </div>
                    <div class="checkpoint-feedback" style="display: none; margin-top: 10px; padding: 8px 12px; border-radius: 6px; font-weight: 600; font-size: 0.9rem;">
                      <div class="fb-correct" style="color: #16a34a;"><i class="fa-solid fa-circle-check"></i> ${poi.explain || poi.feedbackCorrect || 'Chính xác! Thầy khen em đã trả lời rất tốt!'}</div>
                    </div>
                  </div>
                `;}).join('')}
              </div>
            </div>
          ` : ''}
          ${!lesson.interactiveAudio ? renderStepNavFooterHtml('hook', lesson) : ''}
        </div>
      `;
    }

    // 4. Khung Giọng giảng bài AI của ThS. Lương Thanh Sáng (Toàn bài có POI)
    if (lesson.interactiveAudio) {
      sectionsHtml += `
        <div class="olm-interactive-player-card" id="olmInteractivePlayer">
          <div class="olm-player-top-row">
            <div class="olm-teacher-avatar-badge">
              <div class="olm-teacher-avatar-circle">
                <i class="fa-solid fa-chalkboard-user"></i>
                <div class="olm-pulse-dot"></div>
              </div>
              <div class="olm-player-title-box">
                <h4><i class="fa-solid fa-headphones"></i> ${escapeHtml(lesson.interactiveAudio.title)}</h4>
                <p>Giọng AI ThS. Lương Thanh Sáng • Tích hợp các điểm dừng kiểm tra tư duy tự động (POI)</p>
              </div>
            </div>
          </div>
          <div class="olm-timeline-container">
            <div class="olm-audio-seekbar" id="olmAudioSeekbar" title="Nhấn để tua bài (bị khóa khi đến điểm dừng câu hỏi)">
              <div class="olm-audio-progress-bar" id="olmAudioProgress"></div>
              <div id="olmPoiMarkersContainer"></div>
            </div>
            <div class="olm-time-display">
              <span id="olmCurrentTime">00:00</span>
              <span id="olmDurationTime">00:00</span>
            </div>
          </div>
          <div class="olm-player-controls-row">
            <button class="olm-btn-play-interactive" id="olmBtnPlayInteractive">
              <i class="fa-solid fa-play"></i> Nghe Thầy Sáng giảng bài tương tác
            </button>
            <span style="font-size: 0.85rem; color: #94a3b8;"><i class="fa-solid fa-circle-info"></i> Audio sẽ tự động tạm dừng khi chạm các mốc tròn vàng để hỏi nhanh</span>
          </div>
        </div>

        <!-- MODAL CÂU HỎI TƯƠNG TÁC POI -->
        <div class="olm-poi-modal-backdrop" id="olmPoiModalBackdrop">
          <div class="olm-poi-modal-card">
            <div class="olm-poi-modal-header">
              <i class="fa-solid fa-circle-question"></i>
              <h3>Thầy Sáng hỏi nhanh: Kiểm tra mức độ tập trung</h3>
            </div>
            <div class="olm-poi-modal-body">
              <div class="olm-poi-question" id="olmPoiQuestionText"></div>
              <div class="olm-poi-options-list" id="olmPoiOptionsList"></div>
              <div class="olm-poi-feedback-box" id="olmPoiFeedbackBox"></div>
              <div class="olm-poi-modal-footer">
                <button class="olm-btn-resume" id="olmBtnResumeAudio" disabled>
                  <i class="fa-solid fa-forward"></i> Học tiếp bài giảng
                </button>
              </div>
            </div>
          </div>
          ${renderStepNavFooterHtml('hook', lesson)}
        </div>
      `;
    }

    // 5. Các Mục lớn và Tiểu mục chi tiết chuẩn SGK
    sections.forEach((sec, sIdx) => {
      const subsections = sec.subsections || [];
      const secAnchor = `sec-${sIdx + 1}`;
      const secNum = (sec.num !== undefined && sec.num !== null && String(sec.num) !== 'undefined') 
        ? sec.num 
        : (sec.number ? String(sec.number).replace(/[^0-9]/g, '') : String(sIdx + 1));

      sectionsHtml += `
        <!-- MỤC ${secNum} -->
        <article class="lesson-section-card" id="${secAnchor}" data-step-block="${secAnchor}">
          <div class="section-card-header" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px;">
            <div class="section-title-wrap" style="margin-bottom: 0;">
              <div class="section-num-circle">${escapeHtml(secNum)}</div>
              <h2 class="section-heading-h2">Mục ${escapeHtml(secNum)}. ${escapeHtml(sec.title)}</h2>
            </div>
            ${(sec.audioScript || sec.audioUrl) ? renderTeacherGoldVoiceBoxHtml(
              sec.buttonLabel || "Nghe thầy Sáng giảng bài",
              sec.audioScript || sec.title,
              sec.audioUrl || "",
              `sec-voice-${sIdx}`,
              sec.checkpoints || sec.pois || []
            ) : ""}
          </div>
          <div class="section-body-wrap">
            ${subsections.length > 0 ? subsections.map((sub, subIdx) => {
              const cleanLetter = cleanSubKey(sub.key, subIdx);
              const exId = `ex-sol-${sIdx}-${cleanLetter}`;
              const cleanSubTitle = (sub.title || "").replace(/^\s*(?:\d+[a-z][\.\)]|[a-z][\.\)])\s*/i, "");
              return `
              <!-- Khung phụ ${cleanLetter}) -->
              <div class="subsection-card" id="${secAnchor}-sub-${escapeHtml(cleanLetter)}" data-subkey="${escapeHtml(cleanLetter)}">
                <div class="subsection-header">
                  <span class="sub-key-badge">${escapeHtml(cleanLetter)}.</span>
                  <h3 class="subsection-heading-h3">${escapeHtml(cleanSubTitle)}</h3>
                </div>

                ${sub.contentHtml ? `
                  <div class="sub-rich-content">
                    ${sub.contentHtml}
                  </div>
                ` : `
                  <div class="lesson-placeholder-box">
                    <p>${escapeHtml(sub.summary || '')}</p>
                  </div>
                `}

                ${(sub.audioUrl || sub.audioScript) ? renderTeacherGoldVoiceBoxHtml(
                  sub.buttonLabel || `Nghe thầy Sáng giảng mục ${cleanLetter}`,
                  sub.audioScript || sub.summary || sub.title,
                  sub.audioUrl || "",
                  `sub-voice-${sIdx}-${cleanLetter}`,
                  sub.checkpoints || sub.pois || []
                ) : ""}

                ${sub.workedExample ? `
                  <div class="worked-example-card">
                    <div class="worked-example-header">
                      <span class="example-pill"><i class="fa-solid fa-pencil"></i> ${escapeHtml(sub.workedExample.title || "Ví dụ minh họa")}</span>
                    </div>
                    <div class="example-problem">
                      <strong>Đề bài:</strong> ${sub.workedExample.problem}
                    </div>

                    <!-- Ghi chú sư phạm: Học sinh làm bài tập vào vở -->
                    <div class="student-task-note">
                      <div class="note-icon"><i class="fa-solid fa-pen-to-square"></i></div>
                      <div class="note-content">
                        <strong>Nhiệm vụ của học sinh:</strong>
                        <span>Các em hãy tạm dừng ít phút, lấy vở ghi bài tập và thước kẻ ra tự vẽ hình, giải bài tập này vào vở trước khi xem lời giải của Thầy nhé!</span>
                      </div>
                    </div>

                    <!-- Nút bấm ẩn/hiện lời giải chi tiết & Bài tập tương tự -->
                    <div class="solution-toggle-bar" style="display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-top: 12px;">
                      <button class="btn-toggle-solution" data-target="${exId}">
                        <i class="fa-solid fa-eye"></i> Lời giải chi tiết của thầy Sáng
                      </button>
                      ${sub.workedExample.similarProblem ? `
                        <button class="btn-toggle-solution btn-toggle-similar-style" data-target="${exId}-similar" style="background: linear-gradient(135deg, #059669, #10b981); color: #fff; border: none; border-radius: 8px; padding: 10px 18px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;">
                          <i class="fa-solid fa-arrows-rotate"></i> Bài tập tương tự
                        </button>
                      ` : ''}
                    </div>

                    ${sub.workedExample.similarProblem ? `
                      <div class="solution-collapse-body" id="${exId}-similar" style="display: none; border-left: 4px solid #10b981; margin-top: 10px;">
                        <div class="solution-inner-wrap" style="background: #f0fdf4; padding: 16px; border-radius: 8px;">
                          <div class="solution-title-tag" style="color: #047857; font-weight: bold; margin-bottom: 8px;"><i class="fa-solid fa-pen-ruler"></i> Bài tập tương tự để học sinh tự rèn luyện:</div>
                          <div class="solution-content-text" style="color: #065f46;">${sub.workedExample.similarProblem}</div>
                        </div>
                      </div>
                    ` : ''}

                    <!-- Khung lời giải chi tiết (Mặc định ẩn) -->
                    <div class="solution-collapse-body" id="${exId}" style="display: none;">
                      <div class="solution-inner-wrap alert alert-success">
                        <div class="solution-title-tag"><i class="fa-solid fa-circle-check text-success"></i> Lời giải chi tiết chuẩn SGK:</div>
                        <div class="solution-content-text">${sub.workedExample.solution}</div>

                        ${sub.workedExample.teacherGuidance ? `
                          <div class="teacher-thinking-note">
                            <div class="thinking-title"><i class="fa-solid fa-lightbulb"></i> Lời khuyên của Thầy Sáng:</div>
                            <p>${escapeHtml(sub.workedExample.teacherGuidance)}</p>
                          </div>
                        ` : ""}
                      </div>
                    </div>
                  </div>
                ` : ""}

                ${sub.practiceProblem ? (() => {
                  const prId = `prac-${sIdx}-${subIdx}-${cleanLetter}`;
                  return `
                  <div class="worked-example-card practice-problem-card">
                    <div class="worked-example-header">
                      <span class="example-pill" style="background: #0284c7; color: #fff;"><i class="fa-solid fa-pen-ruler"></i> ${escapeHtml(sub.practiceProblem.title || "Bài luyện tập tương tự")}</span>
                    </div>
                    <div class="example-problem">
                      <strong>Đề bài:</strong> ${sub.practiceProblem.problem || sub.practiceProblem.question || ''}
                    </div>
                    <div class="solution-toggle-bar" style="display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-top: 12px;">
                      <button class="btn-toggle-solution" data-target="${prId}" style="background: linear-gradient(135deg, #0284c7, #2563eb); color: #fff;">
                        <i class="fa-solid fa-eye"></i> Hướng dẫn giải của Thầy Sáng
                      </button>
                      ${sub.practiceProblem.hint ? `
                        <button class="btn-show-hint-btn" data-target="${prId}-hint" style="margin-top: 0;">
                          <i class="fa-solid fa-lightbulb"></i> Gợi ý
                        </button>
                      ` : ''}
                    </div>
                    ${sub.practiceProblem.hint ? `
                      <div class="exam-hint-collapse" id="${prId}-hint" style="display: none;">
                        <strong><i class="fa-solid fa-lightbulb"></i> Gợi ý của Thầy Sáng:</strong> ${sub.practiceProblem.hint}
                      </div>
                    ` : ''}
                    <div class="solution-collapse-body" id="${prId}" style="display: none;">
                      <div class="solution-inner-wrap alert alert-info">
                        <div class="solution-title-tag" style="color: #0369a1;"><i class="fa-solid fa-chalkboard-user"></i> Hướng dẫn giải chi tiết:</div>
                        <div class="solution-content-text">${sub.practiceProblem.solution || ''}</div>
                      </div>
                    </div>
                  </div>
                  `;
                })() : ""}

                ${(sub.checkpoints && sub.checkpoints.length > 0) ? `
                  <div class="section-checkpoints-card" style="margin-top: 18px; padding: 14px 16px; background: #f0fdf4; border: 1.5px solid #86efac; border-radius: 10px;">
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; flex-wrap: wrap; gap: 6px;">
                      <span style="font-weight: 800; color: #166534; font-size: 0.95rem;">
                        <i class="fa-solid fa-bolt"></i> CÂU HỎI TƯƠNG TÁC (MỤC ${cleanLetter.toUpperCase()})
                      </span>
                      <span style="font-size: 0.8rem; color: #64748b; font-style: italic;">
                        <i class="fa-solid fa-headphones"></i> Tự động kích hoạt khi nghe giảng hoặc làm trực tiếp tại đây:
                      </span>
                    </div>
                    <div class="poi-interactive-list" style="display: flex; flex-direction: column; gap: 10px;">
                      ${sub.checkpoints.map((poi, pIdx) => {
                        let cIdx = poi.correctIndex;
                        if (cIdx === undefined || cIdx === null) {
                          if (typeof poi.correctAnswer === 'number') cIdx = poi.correctAnswer;
                          else if (typeof poi.correctAnswer === 'string') {
                            const m = poi.correctAnswer.trim().toUpperCase().match(/^[A-D]/);
                            if (m) cIdx = m[0].charCodeAt(0) - 65;
                          }
                        }
                        return `
                        <div class="poi-inline-item sub-checkpoint-card" id="poi-inline-${poi.id}" style="background: #ffffff; border: 1.5px solid #bfdbfe; border-radius: 10px; padding: 14px;">
                          <div style="font-weight: 700; color: #1e40af; margin-bottom: 8px; font-size: 0.95rem;">
                            <i class="fa-solid fa-circle-question" style="color: #f59e0b;"></i> ${escapeHtml(poi.title || `Câu hỏi tương tác ${pIdx + 1}`)}:
                          </div>
                          <div style="font-size: 1rem; color: #1e293b; margin-bottom: 12px; font-weight: 500;">
                            ${poi.question}
                          </div>
                          <div class="checkpoint-options-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px;">
                            ${poi.options.map((opt, oIdx) => `
                              <button class="btn-cp-opt" data-correct="${oIdx === cIdx}" data-qid="${poi.id}" style="text-align: left; padding: 10px 14px; border: 1.5px solid #e2e8f0; border-radius: 8px; background: #f8fafc; font-weight: 600; cursor: pointer; transition: all 0.2s;">
                                <strong>${String.fromCharCode(65 + oIdx)}.</strong> ${opt}
                              </button>
                            `).join('')}
                          </div>
                          <div class="checkpoint-feedback" style="display: none; margin-top: 10px; padding: 8px 12px; border-radius: 6px; font-weight: 600; font-size: 0.9rem;">
                            <div class="fb-correct" style="color: #16a34a;"><i class="fa-solid fa-circle-check"></i> ${poi.explain || poi.feedbackCorrect || 'Chính xác! Thầy khen em đã trả lời rất tốt!'}</div>
                          </div>
                        </div>
                      `;}).join('')}
                    </div>
                  </div>
                ` : ''}

                <div style="margin-top: 20px;">
                  ${renderStepNavFooterHtml(secAnchor, lesson)}
                </div>

              </div>
              `;
            }).join("") : `
              ${sec.contentHtml ? `
                <div class="sub-rich-content" style="margin-bottom: 20px;">
                  ${sec.contentHtml}
                </div>
              ` : ''}
              ${(sec.workedExamples || (sec.workedExample ? [sec.workedExample] : [])).map((ex, exIdx) => {
                const exId = `ex-sol-${sIdx}-main-${exIdx}`;
                return `
                  <div class="worked-example-card">
                    <div class="worked-example-header">
                      <span class="example-pill"><i class="fa-solid fa-pencil"></i> ${escapeHtml(ex.title || "Ví dụ minh họa")}</span>
                    </div>
                    <div class="example-problem">
                      <strong>Đề bài:</strong> ${ex.problem}
                    </div>
                    <div class="student-task-note">
                      <div class="note-icon"><i class="fa-solid fa-pen-to-square"></i></div>
                      <div class="note-content">
                        <strong>Nhiệm vụ của học sinh:</strong>
                        <span>Các em hãy tạm dừng ít phút, lấy vở ghi bài tập và thước kẻ ra tự làm vào vở trước khi xem lời giải của Thầy nhé!</span>
                      </div>
                    </div>
                    <div class="solution-toggle-bar" style="display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-top: 12px;">
                      <button class="btn-toggle-solution" data-target="${exId}">
                        <i class="fa-solid fa-eye"></i> Lời giải chi tiết của thầy Sáng
                      </button>
                      ${ex.similarProblem ? `
                        <button class="btn-toggle-solution btn-toggle-similar-style" data-target="${exId}-similar" style="background: linear-gradient(135deg, #059669, #10b981); color: #fff; border: none; border-radius: 8px; padding: 10px 18px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;">
                          <i class="fa-solid fa-arrows-rotate"></i> Bài tập tương tự
                        </button>
                      ` : ''}
                    </div>
                    ${ex.similarProblem ? `
                      <div class="solution-collapse-body" id="${exId}-similar" style="display: none; border-left: 4px solid #10b981; margin-top: 10px;">
                        <div class="solution-inner-wrap" style="background: #f0fdf4; padding: 16px; border-radius: 8px;">
                          <div class="solution-title-tag" style="color: #047857; font-weight: bold; margin-bottom: 8px;"><i class="fa-solid fa-pen-ruler"></i> Bài tập tương tự để học sinh tự rèn luyện:</div>
                          <div class="solution-content-text" style="color: #065f46;">${ex.similarProblem}</div>
                        </div>
                      </div>
                    ` : ''}
                    <div class="solution-collapse-body" id="${exId}" style="display: none;">
                      <div class="solution-inner-wrap">
                        <div class="solution-title-tag"><i class="fa-solid fa-circle-check text-success"></i> Lời giải chi tiết chuẩn SGK:</div>
                        <div class="solution-content-text">${ex.solution}</div>
                        ${ex.teacherGuidance ? `
                          <div class="teacher-thinking-note">
                            <div class="thinking-title"><i class="fa-solid fa-lightbulb"></i> Lời khuyên của Thầy Sáng:</div>
                            <p>${escapeHtml(ex.teacherGuidance)}</p>
                          </div>
                        ` : ''}
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            `}

            ${(sec.checkpoints && sec.checkpoints.length > 0) ? `
              <div class="section-poi-interactive-box" style="margin: 20px 0 10px 0; background: linear-gradient(135deg, #f0fdf4 0%, #eff6ff 100%); border: 2px solid #3b82f6; border-radius: 14px; padding: 18px; box-shadow: 0 4px 14px rgba(59, 130, 246, 0.08);">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; border-bottom: 1.5px dashed #cbd5e1; padding-bottom: 10px;">
                  <span style="background: #2563eb; color: #facc15; font-weight: 800; font-size: 0.88rem; padding: 5px 14px; border-radius: 9999px; display: inline-flex; align-items: center; gap: 6px;">
                    <i class="fa-solid fa-bolt"></i> CÂU HỎI TƯƠNG TÁC THEO BÀI GIẢNG (POI - MỤC ${escapeHtml(sec.num)})
                  </span>
                  <span style="font-size: 0.82rem; color: #64748b; font-style: italic;">
                    <i class="fa-solid fa-headphones"></i> Tự động kích hoạt khi nghe giảng hoặc thực hành trực tiếp tại đây:
                  </span>
                </div>
                <div class="poi-interactive-list" style="display: flex; flex-direction: column; gap: 14px;">
                  ${sec.checkpoints.map((poi, pIdx) => `
                    <div class="poi-inline-item sub-checkpoint-card" id="poi-inline-${poi.id}" style="background: #ffffff; border: 1.5px solid #bfdbfe; border-radius: 10px; padding: 14px;">
                      <div style="font-weight: 700; color: #1e40af; margin-bottom: 8px; font-size: 0.95rem;">
                        <i class="fa-solid fa-circle-question" style="color: #f59e0b;"></i> ${escapeHtml(poi.title || `Câu hỏi tương tác ${pIdx + 1}`)}:
                      </div>
                      <div style="font-size: 1rem; color: #1e293b; margin-bottom: 12px; font-weight: 500;">
                        ${poi.question}
                      </div>
                      <div class="checkpoint-options-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px;">
                        ${poi.options.map((opt, oIdx) => {
                          let cIdx = poi.correctIndex;
                          if (cIdx === undefined || cIdx === null) {
                            if (typeof poi.correctAnswer === 'number') cIdx = poi.correctAnswer;
                            else if (typeof poi.correctAnswer === 'string') {
                              const m = poi.correctAnswer.trim().toUpperCase().match(/^[A-D]/);
                              if (m) cIdx = m[0].charCodeAt(0) - 65;
                            } else if (typeof poi.answer === 'number') cIdx = poi.answer;
                            else if (typeof poi.answer === 'string') {
                              const m = poi.answer.trim().toUpperCase().match(/^[A-D]/);
                              if (m) cIdx = m[0].charCodeAt(0) - 65;
                            }
                          }
                          return `
                          <button class="btn-cp-opt" data-correct="${oIdx === cIdx}" data-qid="${poi.id}" style="text-align: left; padding: 10px 14px; border: 1.5px solid #e2e8f0; border-radius: 8px; background: #f8fafc; font-weight: 600; cursor: pointer; transition: all 0.2s;">
                            <strong>${String.fromCharCode(65 + oIdx)}.</strong> ${opt}
                          </button>
                        `;}).join('')}
                      </div>
                      <div class="checkpoint-feedback" style="display: none; margin-top: 10px; padding: 8px 12px; border-radius: 6px; font-weight: 600; font-size: 0.9rem;">
                        <div class="fb-correct" style="color: #16a34a;"><i class="fa-solid fa-circle-check"></i> ${poi.explain || poi.feedbackCorrect || 'Chính xác! Thầy khen em đã trả lời rất tốt!'}</div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
          ${renderStepNavFooterHtml(secAnchor, lesson)}
        </article>
      `;
    });

    // 6. Khung Vận dụng thực tế: Chốt bài học
    if (lesson.realworldWrapup) {
      const wrapupSolId = "wrapup-sol-body";
      sectionsHtml += `
        <div class="realworld-wrapup-card" id="lessonRealworldWrapup" data-step-block="wrapup">
          <div class="wrapup-header" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 14px;">
            <div>
              <span class="wrapup-badge"><i class="fa-solid fa-compass"></i> PHẦN IV. CHỐT BÀI HỌC</span>
              <h3 class="wrapup-title" style="margin-top: 6px;">${escapeHtml(lesson.realworldWrapup.title || "PHẦN IV. CHỐT BÀI HỌC")}</h3>
            </div>
            ${renderTeacherGoldVoiceBoxHtml(
              lesson.realworldWrapup.buttonLabel || "Nghe thầy Sáng giảng bài",
              lesson.realworldWrapup.audioScript || lesson.realworldWrapup.recap,
              lesson.realworldWrapup.audioUrl || "",
              "wrapup-voice-player",
              lesson.realworldWrapup.checkpoints || lesson.realworldWrapup.pois || []
            )}
          </div>

          <div class="wrapup-recap-box">
            <div class="recap-label"><i class="fa-solid fa-rotate-left"></i> Nhắc lại bài toán mở đầu:</div>
            <p class="recap-text">${escapeHtml(lesson.realworldWrapup.recap || '')}</p>
          </div>

          ${lesson.realworldWrapup.contentHtml ? `
            <div class="wrapup-rich-summary" style="margin: 14px 0;">
              ${lesson.realworldWrapup.contentHtml}
            </div>
          ` : ''}

          <div class="solution-toggle-bar" style="margin: 14px 0;">
            <button class="btn-toggle-solution" data-target="${wrapupSolId}">
              <i class="fa-solid fa-eye"></i> Xem lời giải chi tiết của Thầy Sáng
            </button>
          </div>

          <div class="solution-collapse-body" id="${wrapupSolId}" style="display: none;">
            <div class="solution-inner-wrap">
              <div class="wrapup-solution-box">
                <h4 class="wrapup-solution-head"><i class="fa-solid fa-chalkboard-user"></i> Mô hình hóa Toán học &amp; Lời giải chi tiết của Thầy Sáng:</h4>
                <div class="wrapup-solution-content">
                  ${lesson.realworldWrapup.solution || ''}
                </div>
              </div>
            </div>
          </div>

          ${(lesson.realworldWrapup.checkpoints && lesson.realworldWrapup.checkpoints.length > 0) ? `
            <div class="section-checkpoints-card" style="margin-top: 20px; padding: 16px 18px; background: #f0fdf4; border: 2px solid #86efac; border-radius: 12px;">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; flex-wrap: wrap; gap: 8px;">
                <span style="font-weight: 800; color: #166534; font-size: 1rem;">
                  <i class="fa-solid fa-bolt"></i> CÂU HỎI TƯƠNG TÁC TỔNG KẾT VẬN DỤNG (POI)
                </span>
                <span style="font-size: 0.82rem; color: #64748b; font-style: italic;">
                  <i class="fa-solid fa-headphones"></i> Tự động kích hoạt khi nghe giảng hoặc thực hành trực tiếp tại đây:
                </span>
              </div>
              <div class="poi-interactive-list" style="display: flex; flex-direction: column; gap: 12px;">
                ${lesson.realworldWrapup.checkpoints.map((poi, pIdx) => {
                  let cIdx = poi.correctIndex;
                  if (cIdx === undefined || cIdx === null) {
                    if (typeof poi.correctAnswer === 'number') cIdx = poi.correctAnswer;
                    else if (typeof poi.correctAnswer === 'string') {
                      const m = poi.correctAnswer.trim().toUpperCase().match(/^[A-D]/);
                      if (m) cIdx = m[0].charCodeAt(0) - 65;
                    }
                  }
                  return `
                  <div class="poi-inline-item sub-checkpoint-card" id="poi-inline-${poi.id}" style="background: #ffffff; border: 1.5px solid #bfdbfe; border-radius: 10px; padding: 14px;">
                    <div style="font-weight: 700; color: #1e40af; margin-bottom: 8px; font-size: 0.95rem;">
                      <i class="fa-solid fa-circle-question" style="color: #f59e0b;"></i> ${escapeHtml(poi.title || `Câu hỏi tương tác ${pIdx + 1}`)}:
                    </div>
                    <div style="font-size: 1rem; color: #1e293b; margin-bottom: 12px; font-weight: 500;">
                      ${poi.question}
                    </div>
                    <div class="checkpoint-options-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 10px;">
                      ${poi.options.map((opt, oIdx) => `
                        <button class="btn-cp-opt" data-correct="${oIdx === cIdx}" data-qid="${poi.id}" style="text-align: left; padding: 10px 14px; border: 1.5px solid #e2e8f0; border-radius: 8px; background: #f8fafc; font-weight: 600; cursor: pointer; transition: all 0.2s;">
                          <strong>${String.fromCharCode(65 + oIdx)}.</strong> ${opt}
                        </button>
                      `).join('')}
                    </div>
                    <div class="checkpoint-feedback" style="display: none; margin-top: 10px; padding: 8px 12px; border-radius: 6px; font-weight: 600; font-size: 0.9rem;">
                      <div class="fb-correct" style="color: #16a34a;"><i class="fa-solid fa-circle-check"></i> ${poi.explain || poi.feedbackCorrect || 'Chính xác! Thầy khen em đã trả lời rất tốt!'}</div>
                    </div>
                  </div>
                `;}).join('')}
              </div>
            </div>
          ` : ''}
          ${renderStepNavFooterHtml('wrapup', lesson)}
        </div>
      `;
    }

    // 7. BÀI TẬP TRẮC NGHIỆM TỔNG HỢP (CHUẨN 3 DẠNG THỨC THI MỚI 2025)
    if (lesson.examFormatPractice) {
      const ef = lesson.examFormatPractice;
      sectionsHtml += `
        <div class="exam-format-wrap" id="examFormatPracticeSection" data-step-block="quiz">
          <div class="exam-format-main-title">
            <i class="fa-solid fa-file-signature" style="font-size: 1.4rem; color: #fef08a;"></i>
            <h3>${escapeHtml(ef.title || "PHẦN IV. BÀI TẬP TRẮC NGHIỆM TỔNG HỢP (CHUẨN CẤU TRÚC ĐỀ THI MỚI 2025 BỘ GD&ĐT)")}</h3>
          </div>

          <!-- DẠNG 1: TRẮC NGHIỆM NHIỀU LỰA CHỌN (5 CÂU) -->
          ${ef.part1MultipleChoice && ef.part1MultipleChoice.length > 0 ? `
            <div class="exam-sub-section" id="quiz-part1">
              <div class="exam-sub-title-bar">
                <h4><i class="fa-solid fa-list-ol" style="color: #0284c7;"></i> DẠNG 1. CÂU HỎI TRẮC NGHIỆM NHIỀU LỰA CHỌN (5 câu cốt lõi - Nhận biết)</h4>
              </div>
              <div class="exam-list-mc">
                ${ef.part1MultipleChoice.map((q, idx) => {
                  const mcNum = (q.num !== undefined && q.num !== null && q.num !== 'undefined') ? q.num : (idx + 1);
                  const qPrompt = q.prompt || q.intro || q.question || '';
                  const qSol = q.solution || q.explain || '';
                  const qOpts = q.options || [];
                  return `
                  <div class="exam-item-card" id="card-${q.id}" data-qid="${q.id}">
                    <div class="exam-item-header">
                      <span class="exam-item-badge"><i class="fa-solid fa-circle-question"></i> Câu ${mcNum}</span>
                      <div class="exam-item-actions-bar">
                        ${q.similarVariation ? `
                          <button class="btn-dynamic-param-btn" data-qid="${q.id}" title="Đổi sang câu hỏi tương tự với số liệu mới">
                            <i class="fa-solid fa-shuffle"></i> Bài toán tương tự
                          </button>
                        ` : ''}
                        ${q.hint ? `
                          <button class="btn-show-hint-btn" data-target="hint-${q.id}" style="margin-top: 0;">
                            <i class="fa-regular fa-lightbulb"></i> Gợi ý
                          </button>
                        ` : ''}
                        <button class="btn-show-solution-btn" data-target="sol-${q.id}">
                          <i class="fa-solid fa-lightbulb"></i> Lời giải chi tiết
                        </button>
                      </div>
                    </div>
                    <div class="exam-item-prompt" id="prompt-${q.id}">${qPrompt}</div>
                    ${q.hint ? `<div class="exam-hint-collapse" id="hint-${q.id}" style="display: none;"><strong><i class="fa-regular fa-lightbulb"></i> Gợi ý của Thầy Sáng:</strong> ${q.hint}</div>` : ''}
                    <div class="checkpoint-options-grid" id="options-${q.id}" style="margin-top: 12px;">
                      ${qOpts.map((opt, oIdx) => {
                        let cIdx = q.correctIndex;
                        if (cIdx === undefined || cIdx === null) {
                          if (typeof q.correctAnswer === 'number') cIdx = q.correctAnswer;
                          else if (typeof q.correctAnswer === 'string') {
                            const m = q.correctAnswer.trim().toUpperCase().match(/^[A-D]/);
                            if (m) cIdx = m[0].charCodeAt(0) - 65;
                          } else if (typeof q.answer === 'number') cIdx = q.answer;
                          else if (typeof q.answer === 'string') {
                            const m = q.answer.trim().toUpperCase().match(/^[A-D]/);
                            if (m) cIdx = m[0].charCodeAt(0) - 65;
                          }
                        }
                        return `
                        <button class="btn-cp-opt" data-correct="${oIdx === cIdx}" data-qid="${q.id}">
                          ${opt}
                        </button>
                      `;}).join("")}
                    </div>
                    <div class="exam-solution-collapse" id="sol-${q.id}">
                      <strong>Lời giải chi tiết của Thầy Sáng:</strong><br>
                      ${qSol}
                    </div>
                  </div>
                `;}).join("")}
              </div>
            </div>
          ` : ''}

          <!-- DẠNG 2: TRẮC NGHIỆM ĐÚNG / SAI 4 Ý (3 CÂU) -->
          ${ef.part2TrueFalse && ef.part2TrueFalse.length > 0 ? `
            <div class="exam-sub-section" id="quiz-part2">
              <div class="exam-sub-title-bar">
                <h4><i class="fa-solid fa-square-check" style="color: #059669;"></i> DẠNG 2. CÂU HỎI TRẮC NGHIỆM ĐÚNG / SAI (3 câu cốt lõi - Thông hiểu)</h4>
              </div>
              <div class="exam-list-tf">
                ${ef.part2TrueFalse.map((q, idx) => {
                  const qNum = (q && q.num !== undefined && q.num !== null && String(q.num) !== 'undefined') ? q.num : (idx + 1);
                  const qPrompt = (q && (q.prompt || q.intro)) || '';
                  const qItems = (q && q.items) || [];
                  const qSol = (q && (q.solution || q.explain)) || (qItems.map(it => `<strong>${it.label || it.key || ''})</strong> ${it.explain || it.text || ''}`).join('<br>'));
                  const qId = (q && q.id) || `tf-item-${idx + 1}`;
                  return `
                  <div class="exam-item-card" id="card-${qId}" data-qid="${qId}">
                    <div class="exam-item-header">
                      <span class="exam-item-badge" style="background: #dcfce7; color: #15803d;"><i class="fa-solid fa-circle-question"></i> Câu ${qNum}</span>
                      <div class="exam-item-actions-bar">
                        ${q.similarVariation ? `
                          <button class="btn-dynamic-param-btn" data-qid="${qId}" title="Đổi sang bài toán tương tự với số liệu mới">
                            <i class="fa-solid fa-shuffle"></i> Bài toán tương tự
                          </button>
                        ` : ''}
                        ${q.hint ? `
                          <button class="btn-show-hint-btn" data-target="hint-${qId}" style="margin-top: 0;">
                            <i class="fa-regular fa-lightbulb"></i> Gợi ý
                          </button>
                        ` : ''}
                        <button class="btn-show-solution-btn" data-target="sol-${qId}">
                          <i class="fa-solid fa-lightbulb"></i> Lời giải chi tiết
                        </button>
                      </div>
                    </div>
                    <div class="exam-item-prompt">${qPrompt}</div>
                    ${q.hint ? `<div class="exam-hint-collapse" id="hint-${qId}" style="display: none;"><strong><i class="fa-regular fa-lightbulb"></i> Gợi ý của Thầy Sáng:</strong> ${q.hint}</div>` : ''}
                    <table class="tf-4part-table">
                      <thead>
                        <tr>
                          <th style="width: 75%;">Ý mệnh đề</th>
                          <th style="width: 25%; text-align: center;">Khẳng định của em</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${qItems.map((it, iIdx) => {
                          if (!it) return '';
                          let itLabel = (it.label && String(it.label) !== 'undefined') ? it.label : ((it.key && String(it.key) !== 'undefined') ? it.key : String.fromCharCode(97 + iIdx));
                          if (!itLabel || String(itLabel).trim() === 'undefined') itLabel = String.fromCharCode(97 + iIdx);
                          let itText = (it.text || it.statement || (typeof it === 'string' ? it : '') || '').replace(/^[a-d1-4]\)\s*/i, '');
                          if (!itText || String(itText).trim() === 'undefined') itText = `Mệnh đề ${itLabel.toUpperCase()}`;
                          const itCorrect = (it.isTrue !== undefined) ? it.isTrue : ((it.isCorrect !== undefined) ? it.isCorrect : true);
                          return `
                          <tr class="tf-item-row" data-qid="${qId}" data-item-idx="${iIdx}" data-correct="${itCorrect}">
                            <td><strong>${escapeHtml(itLabel)})</strong> ${itText}</td>
                            <td style="text-align: center;">
                              <button class="btn-tf-toggle" data-val="true" style="margin-right: 6px;">Đ</button>
                              <button class="btn-tf-toggle" data-val="false">S</button>
                            </td>
                          </tr>
                          `;
                        }).join("")}
                      </tbody>
                    </table>
                    <div style="text-align: right; margin-top: 10px;">
                      <button class="btn-check-tf-group" data-qid="${qId}" style="background: #059669; color: #fff; border: none; padding: 6px 14px; border-radius: 6px; font-weight: 700; cursor: pointer;">
                        <i class="fa-solid fa-check"></i> Kiểm tra câu ${qNum}
                      </button>
                    </div>
                    <div class="exam-solution-collapse" id="sol-${qId}">
                      <strong>Lời giải chi tiết của Thầy Sáng:</strong><br>
                      ${qSol}
                    </div>
                  </div>
                  `;
                }).join("")}
              </div>
            </div>
          ` : ''}

          <!-- DẠNG 3: TRẮC NGHIỆM TRẢ LỜI NGẮN (2 CÂU) -->
          ${ef.part3ShortAnswer && ef.part3ShortAnswer.length > 0 ? `
            <div class="exam-sub-section" id="quiz-part3">
              <div class="exam-sub-title-bar">
                <h4><i class="fa-solid fa-pen-clip" style="color: #d97706;"></i> DẠNG 3. CÂU HỎI TRẢ LỜI NGẮN (2 câu Toán thực tế - Vận dụng)</h4>
              </div>
              <div class="exam-list-sa">
                ${ef.part3ShortAnswer.map((q, idx) => {
                  const saNum = (q.num !== undefined && q.num !== null && q.num !== 'undefined') ? q.num : (idx + 1);
                  const saQText = q.question || '';
                  const saPText = q.prompt || '';
                  let saRenderedHtml = '';
                  if (saQText && saPText && saQText.trim() !== saPText.trim()) {
                    saRenderedHtml = `
                      <div class="sa-question-content" style="font-size: 1.05rem; line-height: 1.65; color: #0f172a; font-weight: 500; margin-bottom: 10px;">
                        ${saQText}
                      </div>
                      <div class="sa-instruction-badge" style="display: inline-flex; align-items: center; gap: 8px; background: #fffbeb; border: 1.5px dashed #f59e0b; padding: 6px 12px; border-radius: 8px; font-size: 0.9rem; color: #b45309; font-weight: 700;">
                        <i class="fa-solid fa-pen-to-square"></i> <span>${saPText}</span>
                      </div>
                    `;
                  } else {
                    saRenderedHtml = `
                      <div class="sa-question-content" style="font-size: 1.05rem; line-height: 1.65; color: #0f172a; font-weight: 500;">
                        ${saQText || saPText}
                      </div>
                    `;
                  }
                  const saSol = q.solution || q.explain || '';
                  const targetAns = (q.correctAnswer !== undefined && q.correctAnswer !== null) ? q.correctAnswer : ((q.correctValue !== undefined && q.correctValue !== null) ? q.correctValue : '');
                  return `
                  <div class="exam-item-card" id="card-${q.id}" data-qid="${q.id}">
                    <div class="exam-item-header">
                      <span class="exam-item-badge" style="background: #fef3c7; color: #b45309;"><i class="fa-solid fa-circle-question"></i> Câu ${saNum}</span>
                      <div class="exam-item-actions-bar">
                        ${q.similarVariation ? `
                          <button class="btn-dynamic-param-btn" data-qid="${q.id}" title="Đổi sang bài toán tương tự với số liệu mới">
                            <i class="fa-solid fa-shuffle"></i> Bài toán tương tự
                          </button>
                        ` : ''}
                        ${q.hint ? `
                          <button class="btn-show-hint-btn" data-target="hint-${q.id}" style="margin-top: 0;">
                            <i class="fa-regular fa-lightbulb"></i> Gợi ý
                          </button>
                        ` : ''}
                        <button class="btn-show-solution-btn" data-target="sol-${q.id}">
                          <i class="fa-solid fa-lightbulb"></i> Lời giải chi tiết
                        </button>
                      </div>
                    </div>
                    <div class="exam-item-prompt" id="prompt-${q.id}">${saRenderedHtml}</div>
                    ${q.hint ? `<div class="exam-hint-collapse" id="hint-${q.id}" style="display: none;"><strong><i class="fa-regular fa-lightbulb"></i> Gợi ý của Thầy Sáng:</strong> ${q.hint}</div>` : ''}
                    <div class="short-ans-row">
                      <label style="font-weight: 700; color: #1e293b;">Đáp số của em:</label>
                      <input type="text" class="short-ans-input" id="input-${q.id}" placeholder="Nhập số..." data-ans="${targetAns}">
                      <span style="font-weight: 700; color: #64748b;">${q.unit || ''}</span>
                      <button class="btn-check-short-ans" data-qid="${q.id}">
                        <i class="fa-solid fa-check"></i> Trả lời
                      </button>
                      <span class="sa-feedback-badge" id="feedback-${q.id}" style="display: none; font-weight: 700;"></span>
                    </div>
                    <div class="exam-solution-collapse" id="sol-${q.id}">
                      <strong>Lời giải chi tiết của Thầy Sáng:</strong><br>
                      ${saSol}
                    </div>
                  </div>
                `;}).join("")}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    // 7. Khung Bài tập tương tác đa dạng (Interactive Challenges & Activities)
    const challenges = lesson.interactiveChallenges || lesson.interactiveActivities || [];
    if (challenges.length > 0) {
      sectionsHtml += `
        <div class="interactive-section-wrap" id="interactivePracticeArea">
          <div class="interactive-main-title">
            <i class="fa-solid fa-gamepad" style="color: #0284c7;"></i>
            <span>Không Gian Rèn Luyện &amp; Thử Thách Tương Tác Trực Tuyến</span>
          </div>

          ${challenges.map((act, aIdx) => {
            if (act.type === "quiz" || act.type === "multiple_choice") {
              let correctIdx = act.correctIndex !== undefined ? act.correctIndex : act.correctAnswerIndex;
              if (correctIdx === undefined || correctIdx === null) {
                if (typeof act.correctAnswer === 'number') correctIdx = act.correctAnswer;
                else if (typeof act.correctAnswer === 'string') {
                  const m = act.correctAnswer.trim().toUpperCase().match(/^[A-D]/);
                  if (m) correctIdx = m[0].charCodeAt(0) - 65;
                }
              }
              return `
                <div class="quiz-card" data-act-idx="${aIdx}">
                  <div class="quiz-card-header">
                    <i class="fa-solid fa-circle-check" style="color: #0284c7;"></i> ${escapeHtml(act.title)}
                  </div>
                  <div class="quiz-question-text">${act.question}</div>
                  <div class="quiz-options-list">
                    ${act.options.map((opt, optIdx) => `
                      <button class="btn-quiz-option" data-opt-idx="${optIdx}" data-correct="${optIdx === correctIdx}">
                        ${opt}
                      </button>
                    `).join("")}
                  </div>
                  <div class="quiz-feedback-box" id="feedback-mc-${aIdx}">
                    <p style="margin: 0;"><strong>Giải thích chi tiết:</strong> ${escapeHtml(act.explanation)}</p>
                  </div>
                </div>
              `;
            } else if (act.type === "matching") {
              return `
                <div class="quiz-card" data-act-idx="${aIdx}" id="matchingGameCard">
                  <div class="quiz-card-header">
                    <i class="fa-solid fa-link" style="color: #059669;"></i> ${escapeHtml(act.title)}
                  </div>
                  <p style="font-size: 0.9rem; color: #64748b; margin-bottom: 12px;">${escapeHtml(act.instruction)}</p>
                  <div class="matching-board">
                    <div class="matching-col col-left" id="matchColLeft">
                      ${act.pairs.map((p, pIdx) => `
                        <div class="btn-match-item left-item" data-pair-idx="${pIdx}">
                          <span style="color: #0284c7; font-weight: 800; margin-right: 6px;">[${pIdx + 1}]</span>
                          ${p.left}
                        </div>
                      `).join("")}
                    </div>
                    <div class="matching-col col-right" id="matchColRight">
                      ${[...act.pairs].sort(() => 0.5 - Math.random()).map((p, pIdx) => `
                        <div class="btn-match-item right-item" data-match-text="${escapeHtml(p.right)}">
                          <span style="color: #059669; font-weight: 800; margin-right: 6px;">[&#10004;]</span>
                          ${p.right}
                        </div>
                      `).join("")}
                    </div>
                  </div>
                  <div class="matching-status-bar" id="matchStatusBar" style="margin-top: 14px; font-weight: 600; color: #0284c7;">
                    Nhấn vào 1 ô ở Cột A, sau đó nhấn ô tương ứng ở Cột B để nối cặp!
                  </div>
                </div>
              `;
            } else if (act.type === "true_false") {
              return `
                <div class="quiz-card" data-act-idx="${aIdx}" id="trueFalseCard">
                  <div class="quiz-card-header">
                    <i class="fa-solid fa-list-check" style="color: #d97706;"></i> ${escapeHtml(act.title)}
                  </div>
                  <p style="font-size: 0.9rem; color: #64748b; margin-bottom: 12px;">${escapeHtml(act.instruction)}</p>
                  <table class="true-false-table">
                    <thead>
                      <tr>
                        <th style="width: 70%;">Mệnh đề khẳng định</th>
                        <th style="text-align: center; width: 15%;">Đúng</th>
                        <th style="text-align: center; width: 15%;">Sai</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${act.statements.map((st, stIdx) => `
                        <tr class="tf-row" data-st-idx="${stIdx}" data-is-true="${st.isTrue}">
                          <td>
                            <div class="tf-text">${st.text}</div>
                            <div class="tf-explain-text" style="display: none; font-size: 0.85rem; color: #059669; margin-top: 4px;">
                              <em>${escapeHtml(st.explain)}</em>
                            </div>
                          </td>
                          <td style="text-align: center;">
                            <button class="btn-tf-choice" data-choice="true">Đ</button>
                          </td>
                          <td style="text-align: center;">
                            <button class="btn-tf-choice" data-choice="false">S</button>
                          </td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                  <div style="margin-top: 14px; text-align: right;">
                    <button class="btn-submit-tf" id="btnCheckTrueFalse" style="padding: 8px 18px; background: #0284c7; color: #fff; border: none; border-radius: 6px; font-weight: 600; cursor: pointer;">
                      <i class="fa-solid fa-check"></i> Kiểm tra kết quả
                    </button>
                  </div>
                </div>
              `;
            }
            return "";
          }).join("")}
          ${renderStepNavFooterHtml('quiz', lesson)}
        </div>
      `;
    }

    // 7b. KHUNG LUYỆN TẬP THÍCH ỨNG 4 MỨC ĐỘ & ĐỔI SỐ TỰ ĐỘNG CHUẨN OLM
    if (lesson.isOlmInteractive) {
      sectionsHtml += `
        <div class="olm-adaptive-wrapper" id="olmAdaptiveArea">
          <div class="olm-adaptive-header">
            <div class="olm-adaptive-title">
              <i class="fa-solid fa-brain"></i>
              <h3>Luyện tập thích ứng thông minh (Tự động đổi dữ kiện không học vẹt)</h3>
            </div>
            <div class="olm-level-tabs">
              <button class="olm-tab-level active" data-level="1">Mức độ 1 (Nhận biết)</button>
              <button class="olm-tab-level" data-level="2">Mức độ 2 (Thông hiểu)</button>
              <button class="olm-tab-level" data-level="3">Mức độ 3 (Vận dụng)</button>
              <button class="olm-tab-level" data-level="4">Mức độ 4 (Vận dụng cao)</button>
            </div>
          </div>
          <div class="olm-question-card" id="olmAdaptiveQuestionCard">
            <!-- Được render động bởi olm-lesson-engine.js -->
          </div>
        </div>
      `;
    }

    sectionsContainer.innerHTML = sectionsHtml;

    // Kích hoạt MathJax hiển thị công thức Toán
    if (window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetPromise([sectionsContainer]).catch(err => console.warn("MathJax error:", err));
    }

    // Gắn sự kiện Giọng đọc AI & Các bài tập tương tác
    bindDigitalLessonEvents(sectionsContainer);

    // Kích hoạt OLM Interactive Engine nếu bài học có tính năng OLM tương tác
    if (lesson.isOlmInteractive && typeof window.initOlmLessonEngine === 'function') {
      window.initOlmLessonEngine(lesson);
    }

    // Kích hoạt Stepper Engine học từng mục & tính % theo chuẩn Thầy Sáng
    initLessonStepperEngine(lesson);

    // Cập nhật URL trình duyệt (không tải lại trang)
    try {
      const newUrl = `${window.location.pathname}?grade=${currentGrade}&lesson=${currentLessonId}`;
      window.history.replaceState({ grade: currentGrade, lesson: currentLessonId }, "", newUrl);
    } catch (e) {
      // bỏ qua lỗi nếu ở file:// protocol
    }
  }

  // Chọn bài học mới
  function selectLesson(lessonId) {
    currentLessonId = lessonId;
    currentSidebarMode = "lesson_tree";
    currentActiveStepId = "welcome";
    renderSidebar();
    renderLessonViewer();

    // Ẩn sidebar trên mobile sau khi chọn bài
    if (window.innerWidth <= 992) {
      sidebarEl.classList.remove("mobile-open");
    }

    // Cuộn mượt tới khung bài học
    const viewer = document.getElementById("lessonDetailViewer");
    if (viewer) {
      viewer.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // GẮN SỰ KIỆN TẦNG 1: CHỌN KHỐI LỚP
  gradeCards.forEach(card => {
    card.addEventListener("click", () => {
      const selectedGrade = card.dataset.grade;
      if (selectedGrade !== currentGrade) {
        currentGrade = selectedGrade;
        currentSearch = "";
        searchInput.value = "";
        currentVolume = "all";
        volButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.vol === "all"));
        currentLessonId = getDefaultLessonId(currentGrade);

        updateGradeTabUI();
        renderSidebar();
        renderLessonViewer();
      }
    });
  });

  // GẮN SỰ KIỆN: LỌC TẬP
  volButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      volButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentVolume = btn.dataset.vol;
      renderSidebar();
    });
  });

  // GẮN SỰ KIỆN: TÌM KIẾM BÀI HỌC
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearch = e.target.value;
      renderSidebar();
    });
  }

  // GẮN SỰ KIỆN NÚT PREV / NEXT
  btnPrevLesson.addEventListener("click", () => {
    const targetId = btnPrevLesson.dataset.targetId;
    if (targetId) selectLesson(targetId);
  });

  btnNextLesson.addEventListener("click", () => {
    const targetId = btnNextLesson.dataset.targetId;
    if (targetId) selectLesson(targetId);
  });

  // GẮN SỰ KIỆN: TOGGLE SIDEBAR TRÊN MOBILE
  if (mobileToggleBtn && sidebarEl) {
    mobileToggleBtn.addEventListener("click", () => {
      sidebarEl.classList.toggle("mobile-open");
    });
  }

  // =========================================================================
  // BỘ TỔNG HỢP GIỌNG GIẢNG BÀI AI THẦY SÁNG (CHUẨN 100% TIẾNG VIỆT TỰ NHIÊN)
  // =========================================================================
  let currentUtterance = null;
  let activeVoicePlayer = null;
  let currentSpeed = 1.0;
  let audioQueue = [];
  let audioIndex = 0;
  let isSpeechActive = false;
  let keepAliveTimer = null;
  let cachedVoices = [];

  function updateVoices() {
    if ("speechSynthesis" in window) {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    }
  }

  if ("speechSynthesis" in window) {
    updateVoices();
    window.speechSynthesis.onvoiceschanged = updateVoices;
  }

  function getVietnameseVoice() {
    if ((!cachedVoices || cachedVoices.length === 0) && "speechSynthesis" in window) {
      updateVoices();
    }
    if (!cachedVoices || cachedVoices.length === 0) return null;

    // Ưu tiên 1: Giọng tiếng Việt chất lượng cao (Google tiếng Việt, Edge Natural Online)
    let v = cachedVoices.find(voice => {
      const n = (voice.name || "").toLowerCase();
      const l = (voice.lang || "").toLowerCase();
      return (l === "vi-vn" || l === "vi_vn" || l.startsWith("vi")) &&
             (n.includes("natural") || n.includes("online") || n.includes("google") || n.includes("namminh") || n.includes("hoaimy"));
    });
    if (v) return v;

    // Ưu tiên 2: Bất kỳ giọng nào có mã ngôn ngữ vi hoặc vi-VN
    v = cachedVoices.find(voice => {
      const l = (voice.lang || "").toLowerCase();
      return l === "vi-vn" || l === "vi_vn" || l.startsWith("vi");
    });
    if (v) return v;

    // Ưu tiên 3: Tên giọng có chứa các từ khóa tiếng Việt
    v = cachedVoices.find(voice => {
      const n = (voice.name || "").toLowerCase();
      return n.includes("vietnam") || n.includes("tiếng việt") || n.includes("vietnamese");
    });
    return v || null;
  }

  function startKeepAlive() {
    stopKeepAlive();
    keepAliveTimer = setInterval(() => {
      if (window.speechSynthesis && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.pause();
        window.speechSynthesis.resume();
      }
    }, 10000);
  }

  function stopKeepAlive() {
    if (keepAliveTimer) {
      clearInterval(keepAliveTimer);
      keepAliveTimer = null;
    }
  }

  function mathToVietnameseSpeech(text) {
    if (!text) return "";
    let s = text;
    // Bỏ thẻ HTML
    s = s.replace(/<[^>]+>/g, " ");

    // 1. Chuẩn hóa toạ độ Oxy và Oxyz phát âm rõ từng chữ (O x y, O x y z)
    s = s.replace(/\bOxyz\b/g, " O x y z ");
    s = s.replace(/\bOxy\b/g, " O x y ");
    s = s.replace(/\(Oxyz\)/g, " O x y z ");
    s = s.replace(/\(Oxy\)/g, " O x y ");

    // 2. Chuẩn hóa hàm cotang và góc an pha
    s = s.replace(/\\cot\s*\(?\\alpha\)?/gi, " cô tăng góc an pha ");
    s = s.replace(/cot\s*\(?\\alpha\)?/gi, " cô tăng góc an pha ");
    s = s.replace(/cot\s*\(\s*an\s*pha\s*\)/gi, " cô tăng góc an pha ");
    s = s.replace(/cot\s*an\s*pha/gi, " cô tăng góc an pha ");
    s = s.replace(/\\cot/g, " cô tăng ");
    s = s.replace(/\bcot\b/g, " cô tăng ");

    // 3. Chuẩn hóa vectơ có mũi tên trên đầu (véc tơ A B...)
    s = s.replace(/\\vec\{0\}/g, " véc tơ không ");
    s = s.replace(/\\overrightarrow\{0\}/g, " véc tơ không ");
    s = s.replace(/\\vec\{([A-Z])([A-Z])\}/g, " véc tơ $1 $2 ");
    s = s.replace(/\\overrightarrow\{([A-Z])([A-Z])\}/g, " véc tơ $1 $2 ");
    s = s.replace(/\\vec\{([A-Za-z0-9_]+)\}/g, " véc tơ $1 ");
    s = s.replace(/\\overrightarrow\{([A-Za-z0-9_]+)\}/g, " véc tơ $1 ");
    s = s.replace(/\\vec\s+([A-Za-z0-9_]+)/g, " véc tơ $1 ");
    s = s.replace(/\|\\vec\{([^}]+)\}\|/g, " độ dài véc tơ $1 ");
    s = s.replace(/\|\\overrightarrow\{([^}]+)\}\|/g, " độ dài véc tơ $1 ");

    // 4. Các ký hiệu toán học phổ biến khác
    s = s.replace(/\\parallel/g, " song song với ");
    s = s.replace(/\/\//g, " song song với ");
    s = s.replace(/\\not\\subset/g, " không nằm trong ");
    s = s.replace(/\\subset/g, " nằm trong ");
    s = s.replace(/\\cap/g, " giao với ");
    s = s.replace(/\\cup/g, " hợp với ");
    s = s.replace(/\\emptyset/g, " tập rỗng ");
    s = s.replace(/\\perp/g, " vuông góc với ");
    s = s.replace(/\\cdot/g, " nhân ");
    s = s.replace(/\\cos/g, " cô sin ");
    s = s.replace(/\\sin/g, " sin ");
    s = s.replace(/\\tan/g, " tang ");
    s = s.replace(/\\widehat\{([^}]+)\}/g, " góc $1 ");
    s = s.replace(/\\alpha/g, " an pha ");
    s = s.replace(/\\beta/g, " bê ta ");
    s = s.replace(/\\gamma/g, " gam ma ");
    s = s.replace(/\\varphi/g, " phi ");
    s = s.replace(/\\sqrt\{([^}]+)\}/g, " căn bậc hai của $1 ");
    s = s.replace(/\\d?frac\{([^}]+)\}\{([^}]+)\}/g, " $1 phần $2 ");
    s = s.replace(/\\Delta_?Q/g, " đen ta Q ");
    s = s.replace(/\\Delta/g, " đen ta ");
    s = s.replace(/\\bar\{([a-zA-Z])\}/g, " $1 ngang ");
    s = s.replace(/\\sigma/g, " xích ma ");
    s = s.replace(/\\hat\{s\}/g, " s mũ ");
    s = s.replace(/\^2/g, " bình phương ");
    s = s.replace(/\^3/g, " lập phương ");
    s = s.replace(/\^\\circ/g, " độ ");
    s = s.replace(/\^\circ/g, " độ ");
    s = s.replace(/\\ge/g, " lớn hơn hoặc bằng ");
    s = s.replace(/\\le/g, " nhỏ hơn hoặc bằng ");
    s = s.replace(/\\ne/g, " khác ");
    s = s.replace(/\\implies/g, " suy ra ");
    s = s.replace(/\\iff/g, " khi và chỉ khi ");
    s = s.replace(/\\times/g, " nhân ");
    s = s.replace(/\\pm/g, " cộng trừ ");
    s = s.replace(/[\$\{\}\_]/g, " ");
    s = s.replace(/\\/g, " ");
    s = s.replace(/\s+/g, " ").trim();
    return s;
  }

  let currentHtml5Audio = null;

  const KNOWN_AUDIO_DURATIONS = {
    "assets/audio/b10_2_welcome.mp3": 40.2,
    "assets/audio/b10_2_goals.mp3": 42.1,
    "assets/audio/b10_2_hook.mp3": 45.4,
    "assets/audio/b10_2_sec1.mp3": 70.3,
    "assets/audio/b10_2_sec2.mp3": 67.0,
    "assets/audio/b10_2_sec3.mp3": 94.6,
    "assets/audio/b10_2_wrapup.mp3": 38.6,
    "assets/audio/b10_1_welcome.mp3": 30.8,
    "assets/audio/b10_1_goals.mp3": 36.1,
    "assets/audio/b10_1_hook.mp3": 36.4,
    "assets/audio/b10_1_sec1.mp3": 64.4,
    "assets/audio/b10_1_sec2.mp3": 36.4,
    "assets/audio/b10_1_sec3.mp3": 48.9,
    "assets/audio/b10_1_sec4.mp3": 29.6,
    "assets/audio/b10_1_sec5.mp3": 32.4,
    "assets/audio/b10_1_wrapup.mp3": 35.4,
    "assets/audio/b6_welcome.mp3": 18.02,
    "assets/audio/b6_goals.mp3": 23.59,
    "assets/audio/b6_hook.mp3": 17.11,
    "assets/audio/b6_sec1.mp3": 20.52,
    "assets/audio/b6_sec2.mp3": 25.37,
    "assets/audio/b6_sec3.mp3": 25.54,
    "assets/audio/b6_sec4.mp3": 19.08,
    "assets/audio/b6_wrapup.mp3": 20.04,
    "assets/audio/b7_welcome.mp3": 18.02,
    "assets/audio/b7_goals.mp3": 33.48,
    "assets/audio/b7_hook.mp3": 22.85,
    "assets/audio/b7_sec1.mp3": 29.98,
    "assets/audio/b7_sec2.mp3": 25.46,
    "assets/audio/b7_sec3.mp3": 26.14,
    "assets/audio/b7_sec4.mp3": 31.25,
    "assets/audio/b7_wrapup.mp3": 23.64,
    "assets/audio/b8_welcome.mp3": 23.04,
    "assets/audio/b8_goals.mp3": 33.43,
    "assets/audio/b8_hook.mp3": 34.06,
    "assets/audio/b8_sec1.mp3": 19.80,
    "assets/audio/b8_sec2.mp3": 25.00,
    "assets/audio/b8_sec3.mp3": 28.97,
    "assets/audio/b8_sec4.mp3": 27.84,
    "assets/audio/b8_wrapup.mp3": 26.98,
    "assets/audio/b12_welcome.mp3": 56.28,
    "assets/audio/b12_goals.mp3": 31.97,
    "assets/audio/b12_hook.mp3": 29.38,
    "assets/audio/b12_sec1.mp3": 31.92,
    "assets/audio/b12_sec2.mp3": 28.06,
    "assets/audio/b12_sec3.mp3": 25.01,
    "assets/audio/b12_sec4.mp3": 23.93,
    "assets/audio/b12_wrapup.mp3": 18.02,
    "assets/audio/b10_7_welcome.mp3": 28.46,
    "assets/audio/b10_7_goals.mp3": 28.75,
    "assets/audio/b10_7_hook.mp3": 34.10,
    "assets/audio/b10_7_sec1.mp3": 26.83,
    "assets/audio/b10_7_sec2.mp3": 23.50,
    "assets/audio/b10_7_sec3.mp3": 24.00,
    "assets/audio/b10_7_sec4.mp3": 23.52,
    "assets/audio/b10_7_wrapup.mp3": 26.14,
    "assets/audio/b10_8_welcome.mp3": 18.5,
    "assets/audio/b12_1_welcome.mp3": 36.22,
    "assets/audio/b12_1_goals.mp3": 30.36,
    "assets/audio/b12_1_hook.mp3": 36.17,
    "assets/audio/b12_1_sec1a.mp3": 60.74,
    "assets/audio/b12_1_sec1b.mp3": 58.37,
    "assets/audio/b12_1_sec2a.mp3": 56.5,
    "assets/audio/b12_1_sec2b.mp3": 55.9,
    "assets/audio/b12_1_wrapup.mp3": 45.17,
    "assets/audio/b12_9_welcome.mp3": 39.41,
    "assets/audio/b12_9_goals.mp3": 44.78,
    "assets/audio/b12_9_hook.mp3": 47.4,
    "assets/audio/b12_9_sec1a.mp3": 48.84,
    "assets/audio/b12_9_sec1b.mp3": 42.14,
    "assets/audio/b12_9_sec2a.mp3": 60.65,
    "assets/audio/b12_9_sec2b.mp3": 39.29,
    "assets/audio/b12_9_sec2c.mp3": 57.53,
    "assets/audio/b12_9_wrapup.mp3": 72.36,
    "assets/audio/b12_10_welcome.mp3": 39.29,
    "assets/audio/b12_10_goals.mp3": 44.83,
    "assets/audio/b12_10_hook.mp3": 41.16,
    "assets/audio/b12_10_sec1a.mp3": 56.98,
    "assets/audio/b12_10_sec1b.mp3": 52.78,
    "assets/audio/b12_10_sec2a.mp3": 36.02,
    "assets/audio/b12_10_sec2b.mp3": 51.62,
    "assets/audio/b12_10_wrapup.mp3": 64.51,
    "assets/audio/b10_8_goals.mp3": 19.6,
    "assets/audio/b10_8_hook.mp3": 42.5,
    "assets/audio/b10_8_sec1.mp3": 26.9,
    "assets/audio/b10_8_sec2.mp3": 20.5,
    "assets/audio/b10_8_sec3.mp3": 21.3,
    "assets/audio/b10_8_sec4.mp3": 24.6,
    "assets/audio/b10_8_wrapup.mp3": 19.5,
    "assets/audio/b10_9_welcome.mp3": 28.4,
    "assets/audio/b10_9_goals.mp3": 27.8,
    "assets/audio/b10_9_hook.mp3": 28.0,
    "assets/audio/b10_9_sec1.mp3": 20.5,
    "assets/audio/b10_9_sec2.mp3": 20.7,
    "assets/audio/b10_9_sec3.mp3": 23.3,
    "assets/audio/b10_9_sec4.mp3": 18.6,
    "assets/audio/b10_9_wrapup.mp3": 24.0,
    "assets/audio/b10_10_welcome.mp3": 28.0,
    "assets/audio/b10_10_goals.mp3": 29.5,
    "assets/audio/b10_10_hook.mp3": 28.8,
    "assets/audio/b10_10_sec1.mp3": 25.3,
    "assets/audio/b10_10_sec2.mp3": 21.3,
    "assets/audio/b10_10_sec3.mp3": 23.7,
    "assets/audio/b10_10_sec4.mp3": 21.1,
    "assets/audio/b10_10_wrapup.mp3": 24.2,
    "assets/audio/b10_11_welcome.mp3": 29.8,
    "assets/audio/b10_11_goals.mp3": 26.1,
    "assets/audio/b10_11_hook.mp3": 24.7,
    "assets/audio/b10_11_sec1.mp3": 24.4,
    "assets/audio/b10_11_sec2.mp3": 22.6,
    "assets/audio/b10_11_sec3.mp3": 22.2,
    "assets/audio/b10_11_sec4.mp3": 19.8,
    "assets/audio/b10_11_wrapup.mp3": 20.2,
    "assets/audio/b10_3_welcome.mp3": 28.3,
    "assets/audio/b10_3_goals.mp3": 29.3,
    "assets/audio/b10_3_hook.mp3": 27.1,
    "assets/audio/b10_3_sec1.mp3": 28.9,
    "assets/audio/b10_3_sec2.mp3": 32.9,
    "assets/audio/b10_3_sec3.mp3": 28.6,
    "assets/audio/b10_3_wrapup.mp3": 19.3,
    "assets/audio/b10_4_welcome.mp3": 24.4,
    "assets/audio/b10_4_goals.mp3": 30.8,
    "assets/audio/b10_4_hook.mp3": 25.7,
    "assets/audio/b10_4_sec1.mp3": 25.4,
    "assets/audio/b10_4_sec2.mp3": 22.6,
    "assets/audio/b10_4_sec3.mp3": 32.1,
    "assets/audio/b10_4_wrapup.mp3": 26.8,
"assets/audio/b10_5_welcome.mp3": 39.12,
      "assets/audio/b10_5_goals.mp3": 23.09,
      "assets/audio/b10_5_hook.mp3": 24.74,
      "assets/audio/b10_5_sec1.mp3": 38.38,
      "assets/audio/b10_5_sec2.mp3": 44.9,
      "assets/audio/b10_5_sec3.mp3": 32.98,
      "assets/audio/b10_5_wrapup.mp3": 21.0,
      "assets/audio/b10_6_welcome.mp3": 33.98,
      "assets/audio/b10_6_goals.mp3": 24.29,
      "assets/audio/b10_6_hook.mp3": 21.24,
      "assets/audio/b10_6_sec1.mp3": 37.01,
      "assets/audio/b10_6_sec2.mp3": 19.13,
      "assets/audio/b10_6_sec3.mp3": 32.71,
      "assets/audio/b10_6_sec4.mp3": 27.12,
      "assets/audio/b10_6_wrapup.mp3": 19.01,
  };

  function formatAudioTime(sec) {
    if (isNaN(sec) || !Number.isFinite(sec) || sec < 0) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return (m < 10 ? "0" + m : m) + ":" + (s < 10 ? "0" + s : s);
  }

  function getAudioDuration(audioEl, url) {
    if (audioEl && Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
      return audioEl.duration;
    }
    if (url && KNOWN_AUDIO_DURATIONS[url]) {
      return KNOWN_AUDIO_DURATIONS[url];
    }
    return 20;
  }

  let timelineTicker = null;

  function stopTimelineTicker() {
    if (timelineTicker) {
      clearInterval(timelineTicker);
      timelineTicker = null;
    }
  }

  function stopTeacherSpeech() {
    stopTimelineTicker();
    if (currentHtml5Audio) {
      try {
        currentHtml5Audio.pause();
        currentHtml5Audio.currentTime = 0;
      } catch (e) {}
      currentHtml5Audio = null;
    }
    stopKeepAlive();
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    isSpeechActive = false;
    audioQueue = [];
    audioIndex = 0;

    if (activeVoicePlayer) {
      activeVoicePlayer.classList.remove("playing");
      const playBtn = activeVoicePlayer.querySelector(".btn-play-gold-voice, .btn-voice-gold-sang, .btn-voice-play, #btnPlayTeacherWelcome, .btn-play-welcome-voice, .btn-mini-voice-play, .btn-wrapup-voice-play") || (activeVoicePlayer.classList.contains("btn-play-gold-voice") ? activeVoicePlayer : null);
      if (playBtn) {
        playBtn.classList.remove("btn-voice-is-playing");
        const origTitle = playBtn.dataset.originalTitle;
        if (origTitle) {
          playBtn.innerHTML = `<i class="fa-solid fa-circle-play"></i> ${origTitle}`;
        } else {
          playBtn.innerHTML = '<i class="fa-solid fa-circle-play"></i> Nghe thầy Sáng giảng bài';
        }
      }
      const curTimeEl = activeVoicePlayer.querySelector(".gold-audio-current-time");
      if (curTimeEl) curTimeEl.textContent = "00:00";
      const fillEl = activeVoicePlayer.querySelector(".gold-audio-seek-fill");
      if (fillEl) fillEl.style.width = "0%";
      const sliderEl = activeVoicePlayer.querySelector(".gold-audio-slider");
      if (sliderEl) sliderEl.value = 0;
      const pulsingMarkers = activeVoicePlayer.querySelectorAll(".gold-audio-poi-marker.pulsing");
      pulsingMarkers.forEach(m => m.classList.remove("pulsing"));

      activeVoicePlayer = null;
    }
  }

  function chunkTextForTTS(text, maxLength = 120) {
    const rawSentences = text.match(/[^.!?;\n]+[.!?;\n]*/g) || [text];
    const chunks = [];
    let cur = "";

    for (let s of rawSentences) {
      s = s.trim();
      if (!s) continue;
      if ((cur + " " + s).length <= maxLength) {
        cur = cur ? (cur + " " + s) : s;
      } else {
        if (cur) chunks.push(cur);
        if (s.length <= maxLength) {
          cur = s;
        } else {
          const parts = s.split(/([,]+)/);
          let sub = "";
          for (let p of parts) {
            p = p.trim();
            if (!p) continue;
            if ((sub + " " + p).length <= maxLength) {
              sub = sub ? (sub + " " + p) : p;
            } else {
              if (sub) chunks.push(sub);
              sub = p;
            }
          }
          cur = sub;
        }
      }
    }
    if (cur) chunks.push(cur);
    return chunks.filter(c => c.length > 0);
  }

  function startTimelineTicker(playerBox, audioEl, totalDur, pois, playBtn, audioUrl) {
    stopTimelineTicker();
    if (!playerBox) return;

    const curTimeEl = playerBox.querySelector(".gold-audio-current-time");
    const durTimeEl = playerBox.querySelector(".gold-audio-duration-time");
    const fillEl = playerBox.querySelector(".gold-audio-seek-fill");
    const sliderEl = playerBox.querySelector(".gold-audio-slider");
    const marker0 = playerBox.querySelector(".marker-poi-0");
    const marker1 = playerBox.querySelector(".marker-poi-1");
    const poi1Pct = (pois && pois[0] && typeof pois[0].time === "number" && pois[0].time > 0 && pois[0].time < 1)
      ? Math.round(pois[0].time * 100) : 35;
    const poi2Pct = (pois && pois[1] && typeof pois[1].time === "number" && pois[1].time > 0 && pois[1].time < 1)
      ? Math.round(pois[1].time * 100) : 75;

    if (durTimeEl && totalDur > 0) {
      durTimeEl.textContent = formatAudioTime(totalDur);
    }

    if (pois && pois.length > 0) {
      pois.forEach(p => {
        if (p.completed === undefined) p.completed = false;
        if (p.triggered === undefined) p.triggered = false;
      });
    }

    function triggerPoi(idx) {
      if (!pois || !pois[idx] || pois[idx].completed) return;
      pois[idx].triggered = true;
      if (audioEl) audioEl.pause();
      if (window.speechSynthesis && window.speechSynthesis.speaking) {
        try { window.speechSynthesis.pause(); } catch (e) {}
      }
      const m = idx === 0 ? marker0 : marker1;
      if (m) m.classList.add("pulsing");
      if (playBtn) {
        playBtn.innerHTML = '<i class="fa-solid fa-circle-question"></i> Tạm dừng - Chờ trả lời câu hỏi tương tác';
        playBtn.classList.remove("btn-voice-is-playing");
      }
      showPoiModal(pois[idx], () => {
        pois[idx].completed = true;
        if (m) {
          m.classList.remove("pulsing");
          m.classList.add("completed");
        }
        if (playBtn) {
          playBtn.innerHTML = '<i class="fa-solid fa-circle-pause"></i> Tạm dừng bài giảng';
          playBtn.classList.add("btn-voice-is-playing");
        }
        if (audioEl && isSpeechActive) {
          audioEl.play().catch(e => console.warn("Audio resume error:", e));
        } else if (window.speechSynthesis && isSpeechActive) {
          try { window.speechSynthesis.resume(); } catch (e) {}
        }
      });
    }

    // Gắn sự kiện click trực tiếp lên chấm vàng POI 1 & POI 2
    if (marker0 && pois && pois.length >= 1) {
      marker0.style.pointerEvents = "auto";
      marker0.style.cursor = "pointer";
      marker0.onclick = (e) => {
        e.stopPropagation();
        const dur = audioEl ? getAudioDuration(audioEl, audioUrl) : totalDur;
        if (audioEl && dur > 0) audioEl.currentTime = (poi1Pct / 100) * dur;
        if (playerBox) playerBox.dataset.simPct = String(poi1Pct);
        if (fillEl) fillEl.style.width = poi1Pct + "%";
        if (sliderEl) sliderEl.value = poi1Pct;
        if (curTimeEl && dur > 0) curTimeEl.textContent = formatAudioTime((poi1Pct / 100) * dur);
        triggerPoi(0);
      };
    }

    if (marker1 && pois && pois.length >= 2) {
      marker1.style.pointerEvents = "auto";
      marker1.style.cursor = "pointer";
      marker1.onclick = (e) => {
        e.stopPropagation();
        if (!pois[0].completed) {
          if (typeof window.showToast === "function") {
            window.showToast("Em hãy hoàn thành câu hỏi tương tác 1 trước nhé!", "warning");
          }
          triggerPoi(0);
          return;
        }
        const dur = audioEl ? getAudioDuration(audioEl, audioUrl) : totalDur;
        if (audioEl && dur > 0) audioEl.currentTime = (poi2Pct / 100) * dur;
        if (playerBox) playerBox.dataset.simPct = String(poi2Pct);
        if (fillEl) fillEl.style.width = poi2Pct + "%";
        if (sliderEl) sliderEl.value = poi2Pct;
        if (curTimeEl && dur > 0) curTimeEl.textContent = formatAudioTime((poi2Pct / 100) * dur);
        triggerPoi(1);
      };
    }

    // Gắn sự kiện kéo con trượt tua thời gian
    if (sliderEl) {
      sliderEl.oninput = () => {
        const dur = audioEl ? getAudioDuration(audioEl, audioUrl) : totalDur;
        let targetPct = parseFloat(sliderEl.value);

        // Khóa không cho tua vượt qua câu hỏi chưa giải
        if (pois && pois.length >= 1 && !pois[0].completed && targetPct > poi1Pct) {
          targetPct = poi1Pct;
          sliderEl.value = poi1Pct;
          if (typeof window.showToast === "function") {
            window.showToast(`Em cần trả lời câu hỏi tương tác tại ${poi1Pct}% trước khi nghe tiếp nhé!`, "warning");
          }
        }
        if (pois && pois.length >= 2 && !pois[1].completed && targetPct > poi2Pct) {
          targetPct = poi2Pct;
          sliderEl.value = poi2Pct;
          if (typeof window.showToast === "function") {
            window.showToast(`Em cần trả lời câu hỏi tương tác tại ${poi2Pct}% trước khi nghe tiếp nhé!`, "warning");
          }
        }

        if (dur > 0) {
          const targetSec = (targetPct / 100) * dur;
          if (audioEl) audioEl.currentTime = targetSec;
          if (playerBox) playerBox.dataset.simPct = String(targetPct);
          if (fillEl) fillEl.style.width = targetPct + "%";
          if (curTimeEl) curTimeEl.textContent = formatAudioTime(targetSec);
        }
      };
    }

    if (!audioEl) {
      playerBox._triggerPoiFn = triggerPoi;
      playerBox._poi1Pct = poi1Pct;
      playerBox._poi2Pct = poi2Pct;
      return;
    }

    timelineTicker = setInterval(() => {
      if (!isSpeechActive || !audioEl) {
        stopTimelineTicker();
        return;
      }

      if (audioEl.paused) {
        return;
      }

      let cur = audioEl.currentTime;
      if (isNaN(cur) || cur < 0) cur = 0;

      let dur = totalDur;
      if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
        dur = audioEl.duration;
      }

      if (durTimeEl && dur > 0) durTimeEl.textContent = formatAudioTime(dur);
      if (curTimeEl) curTimeEl.textContent = formatAudioTime(cur);

      if (dur > 0) {
        const pct = Math.min(100, Math.max(0, (cur / dur) * 100));
        if (fillEl) fillEl.style.width = pct + "%";
        if (sliderEl && !sliderEl.matches(":active")) {
          sliderEl.value = pct;
        }

        // Kích hoạt POI 1
        if (pois && pois.length >= 1 && !pois[0].completed && !pois[0].triggered && pct >= poi1Pct) {
          triggerPoi(0);
        }

        // Kích hoạt POI 2
        if (pois && pois.length >= 2 && !pois[1].completed && !pois[1].triggered && pct >= poi2Pct) {
          triggerPoi(1);
        }
      }
    }, 40);
  }

  function playTeacherSpeech(rawText, playerElement, speed = 1.0, audioUrl = null, pois = []) {
    // 0. Toggle pause / resume nếu người học nhấn lại chính nút đang phát
    if (activeVoicePlayer === playerElement && isSpeechActive) {
      const playBtn = playerElement.querySelector(".btn-play-gold-voice, .btn-voice-gold-sang") || (playerElement.classList.contains("btn-play-gold-voice") ? playerElement : null);
      if (currentHtml5Audio) {
        // Nếu đang dừng chờ trả lời câu hỏi tương tác (POI modal mở)
        if (pois && pois.some(p => p.triggered && !p.completed)) {
          if (typeof window.showToast === "function") {
            window.showToast("Em cần trả lời câu hỏi tương tác để tiếp tục nghe bài giảng nhé!", "warning");
          }
          return;
        }

        if (currentHtml5Audio.paused) {
          currentHtml5Audio.play();
          if (playBtn) {
            playBtn.innerHTML = '<i class="fa-solid fa-circle-pause"></i> Tạm dừng bài giảng';
            playBtn.classList.add("btn-voice-is-playing");
          }
        } else {
          currentHtml5Audio.pause();
          if (playBtn) {
            playBtn.innerHTML = '<i class="fa-solid fa-circle-play"></i> Tiếp tục nghe bài giảng';
            playBtn.classList.remove("btn-voice-is-playing");
          }
        }
        return;
      }
      stopTeacherSpeech();
      return;
    }

    stopTeacherSpeech();

    // Tự động tìm thuộc tính data-audio từ nút bấm hoặc khung bao quanh
    if (!audioUrl && playerElement) {
      const btn = playerElement.querySelector("[data-audio]");
      if (btn && btn.dataset.audio) {
        audioUrl = btn.dataset.audio;
      } else if (playerElement.dataset.audio) {
        audioUrl = playerElement.dataset.audio;
      }
    }

    activeVoicePlayer = playerElement;
    activeVoicePlayer.classList.add("playing");
    isSpeechActive = true;

    // Đổi nhãn nút sang Tạm dừng
    const playBtn = activeVoicePlayer.querySelector(".btn-play-gold-voice, .btn-voice-gold-sang, .btn-voice-play, #btnPlayTeacherWelcome, .btn-play-welcome-voice, .btn-mini-voice-play, .btn-wrapup-voice-play") || (activeVoicePlayer.classList.contains("btn-play-gold-voice") ? activeVoicePlayer : null);
    if (playBtn) {
      playBtn.innerHTML = '<i class="fa-solid fa-circle-pause"></i> Tạm dừng bài giảng';
      playBtn.classList.add("btn-voice-is-playing");
    }

    // Lấy dữ liệu POIs nếu có
    if (!pois || pois.length === 0) {
      if (audioUrl && window.LESSON_POIS_MAP && window.LESSON_POIS_MAP[audioUrl]) {
        pois = window.LESSON_POIS_MAP[audioUrl];
      } else if (playerElement && playerElement.id && window.LESSON_POIS_MAP && window.LESSON_POIS_MAP[playerElement.id]) {
        pois = window.LESSON_POIS_MAP[playerElement.id];
      } else if (playBtn && playBtn.dataset.boxId && window.LESSON_POIS_MAP && window.LESSON_POIS_MAP[playBtn.dataset.boxId]) {
        pois = window.LESSON_POIS_MAP[playBtn.dataset.boxId];
      } else if (playBtn && playBtn.dataset.pois) {
        try { pois = JSON.parse(playBtn.dataset.pois); } catch(e){}
      }
    }

    const totalDur = getAudioDuration(null, audioUrl);

    // 1. NẾU CÓ TỆP MP3 THỰC TẾ (GIỌNG ĐỌC AI THS. LƯƠNG THANH SÁNG ĐƯỢC TÍCH HỢP SẴN)
    if (audioUrl) {
      try {
        const audioSrc = (window.AUDIO_CACHE && window.AUDIO_CACHE[audioUrl]) ||
                         (window.B12_10_AUDIO_CACHE && window.B12_10_AUDIO_CACHE[audioUrl]) ||
                         (window.B12_9_AUDIO_CACHE && window.B12_9_AUDIO_CACHE[audioUrl]) ||
                         (window.B12_1_AUDIO_CACHE && window.B12_1_AUDIO_CACHE[audioUrl]) ||
                         (window.B11_7_AUDIO_CACHE && window.B11_7_AUDIO_CACHE[audioUrl]) ||
                         (window.B11_6_AUDIO_CACHE && window.B11_6_AUDIO_CACHE[audioUrl]) ||
                         (window.B11_5_AUDIO_CACHE && window.B11_5_AUDIO_CACHE[audioUrl]) ||
                         (window.B11_4_AUDIO_CACHE && window.B11_4_AUDIO_CACHE[audioUrl]) ||
                         (window.B11_3_AUDIO_CACHE && window.B11_3_AUDIO_CACHE[audioUrl]) ||
                         (window.B11_2_AUDIO_CACHE && window.B11_2_AUDIO_CACHE[audioUrl]) ||
                         (window.B11_1_AUDIO_CACHE && window.B11_1_AUDIO_CACHE[audioUrl]) ||
                         (window.B10_2_AUDIO_CACHE && window.B10_2_AUDIO_CACHE[audioUrl]) ||
                         (window.B10_1_AUDIO_CACHE && window.B10_1_AUDIO_CACHE[audioUrl]) ||
                         (window.B11_10_AUDIO_CACHE && window.B11_10_AUDIO_CACHE[audioUrl]) ||
                         (window.B10_5_AUDIO_CACHE && window.B10_5_AUDIO_CACHE[audioUrl]) ||
                         (window.B10_6_AUDIO_CACHE && window.B10_6_AUDIO_CACHE[audioUrl]) ||
                         (window.B10_4_AUDIO_CACHE && window.B10_4_AUDIO_CACHE[audioUrl]) ||
                         (window.B10_3_AUDIO_CACHE && window.B10_3_AUDIO_CACHE[audioUrl]) ||
                         (window.B10_11_AUDIO_CACHE && window.B10_11_AUDIO_CACHE[audioUrl]) ||
                         (window.B10_10_AUDIO_CACHE && window.B10_10_AUDIO_CACHE[audioUrl]) ||
                         (window.B10_9_AUDIO_CACHE && window.B10_9_AUDIO_CACHE[audioUrl]) ||
                         (window.B10_8_AUDIO_CACHE && window.B10_8_AUDIO_CACHE[audioUrl]) ||
                         (window.B10_7_AUDIO_CACHE && window.B10_7_AUDIO_CACHE[audioUrl]) ||
                         (window.B12_AUDIO_CACHE && window.B12_AUDIO_CACHE[audioUrl]) ||
                         (window.B8_AUDIO_CACHE && window.B8_AUDIO_CACHE[audioUrl]) || 
                         (window.B7_AUDIO_CACHE && window.B7_AUDIO_CACHE[audioUrl]) || 
                         (window.B6_AUDIO_CACHE && window.B6_AUDIO_CACHE[audioUrl]) || 
                         audioUrl;
        currentHtml5Audio = new Audio();
        currentHtml5Audio.preload = "auto";
        currentHtml5Audio.src = audioSrc;
        currentHtml5Audio.playbackRate = speed;

        // Bắt đầu ticker đồng bộ thời gian thực
        startTimelineTicker(activeVoicePlayer, currentHtml5Audio, totalDur, pois, playBtn, audioUrl);

        currentHtml5Audio.addEventListener("loadedmetadata", () => {
          const durTimeEl = activeVoicePlayer ? activeVoicePlayer.querySelector(".gold-audio-duration-time") : null;
          if (durTimeEl) {
            const d = getAudioDuration(currentHtml5Audio, audioUrl);
            durTimeEl.textContent = formatAudioTime(d);
          }
        });

        currentHtml5Audio.addEventListener("ended", () => {
          stopTimelineTicker();
          if (activeVoicePlayer) {
            const fillEl = activeVoicePlayer.querySelector(".gold-audio-seek-fill");
            const sliderEl = activeVoicePlayer.querySelector(".gold-audio-slider");
            const curTimeEl = activeVoicePlayer.querySelector(".gold-audio-current-time");
            const durTimeEl = activeVoicePlayer.querySelector(".gold-audio-duration-time");
            if (fillEl) fillEl.style.width = "100%";
            if (sliderEl) sliderEl.value = 100;
            if (curTimeEl && durTimeEl) curTimeEl.textContent = durTimeEl.textContent;
          }
          setTimeout(() => {
            stopTeacherSpeech();
            if (typeof window.markCurrentStepDoneOnAudioEnd === "function") {
              window.markCurrentStepDoneOnAudioEnd();
            } else if (typeof window.increaseLessonProgress === "function") {
              window.increaseLessonProgress(10, 15, 1);
            }
          }, 400);
        });

        currentHtml5Audio.addEventListener("error", (e) => {
          console.warn("HTML5 audio playback error with audioSrc, retrying direct URL:", e);
          if (audioSrc !== audioUrl) {
            currentHtml5Audio = new Audio(audioUrl);
            currentHtml5Audio.playbackRate = speed;
            startTimelineTicker(activeVoicePlayer, currentHtml5Audio, totalDur, pois, playBtn, audioUrl);
            currentHtml5Audio.onended = () => {
              stopTeacherSpeech();
              if (typeof window.markCurrentStepDoneOnAudioEnd === "function") {
                window.markCurrentStepDoneOnAudioEnd();
              } else if (typeof window.increaseLessonProgress === "function") {
                window.increaseLessonProgress(10, 15, 1);
              }
            };
            currentHtml5Audio.play().catch(err => {
              console.warn("Direct file play failed, fallback WebSpeech:", err);
              startWebSpeechSynthesis(rawText, speed, pois, playBtn);
            });
          } else {
            startWebSpeechSynthesis(rawText, speed, pois, playBtn);
          }
        });

        const playPromise = currentHtml5Audio.play();
        if (playPromise !== undefined) {
          playPromise.catch(e => {
            console.warn("HTML5 audio play blocked/rejected:", e);
            startWebSpeechSynthesis(rawText, speed, pois, playBtn);
          });
        }
        return;
      } catch (e) {
        console.warn("Cannot create HTML5 Audio:", e);
        startWebSpeechSynthesis(rawText, speed, pois, playBtn);
        return;
      }
    }

    // 2. NẾU KHÔNG CÓ TỆP MP3: DÙNG BỘ MÁY WEB SPEECH API CHUẨN HÓA TIẾNG VIỆT
    startWebSpeechSynthesis(rawText, speed, pois, playBtn);
  }

  function startWebSpeechSynthesis(rawText, speed = 1.0, pois = [], playBtn = null) {
    const spokenText = mathToVietnameseSpeech(rawText);
    if (!spokenText) {
      stopTeacherSpeech();
      return;
    }

    const estDur = Math.max(12, Math.round(spokenText.length / 15 / speed));

    if (activeVoicePlayer) {
      startTimelineTicker(activeVoicePlayer, null, estDur, pois, playBtn, "");
      const durTimeEl = activeVoicePlayer.querySelector(".gold-audio-duration-time");
      const curTimeEl = activeVoicePlayer.querySelector(".gold-audio-current-time");
      const fillEl = activeVoicePlayer.querySelector(".gold-audio-seek-fill");
      const sliderEl = activeVoicePlayer.querySelector(".gold-audio-slider");
      if (durTimeEl) durTimeEl.textContent = formatAudioTime(estDur);
      activeVoicePlayer.dataset.simPct = "0";
      let elapsed = 0;
      const p1 = activeVoicePlayer._poi1Pct || 35;
      const p2 = activeVoicePlayer._poi2Pct || 75;
      stopTimelineTicker();
      timelineTicker = setInterval(() => {
        if (!isSpeechActive) { stopTimelineTicker(); return; }
        if (pois && pois.some(p => p.triggered && !p.completed)) return;
        const simPct = parseFloat((activeVoicePlayer && activeVoicePlayer.dataset.simPct) || "0");
        if (simPct > (elapsed / estDur) * 100) {
          elapsed = (simPct / 100) * estDur;
        }
        elapsed += 0.2;
        if (curTimeEl) curTimeEl.textContent = formatAudioTime(Math.min(estDur, elapsed));
        const pct = Math.min(100, (elapsed / estDur) * 100);
        if (activeVoicePlayer) activeVoicePlayer.dataset.simPct = String(pct);
        if (fillEl) fillEl.style.width = pct + "%";
        if (sliderEl && !sliderEl.matches(":active")) sliderEl.value = pct;

        if (pois && pois.length >= 1 && !pois[0].completed && !pois[0].triggered && pct >= p1) {
          if (activeVoicePlayer && activeVoicePlayer._triggerPoiFn) activeVoicePlayer._triggerPoiFn(0);
        }
        if (pois && pois.length >= 2 && !pois[1].completed && !pois[1].triggered && pct >= p2) {
          if (activeVoicePlayer && activeVoicePlayer._triggerPoiFn) activeVoicePlayer._triggerPoiFn(1);
        }
        if (pct >= 100) {
          stopTeacherSpeech();
          if (typeof window.markCurrentStepDoneOnAudioEnd === "function") {
            window.markCurrentStepDoneOnAudioEnd();
          }
        }
      }, 200);
    }

    if (!("speechSynthesis" in window)) {
      return;
    }

    window.speechSynthesis.cancel();
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }

    audioQueue = chunkTextForTTS(spokenText, 120);
    audioIndex = 0;
    startKeepAlive();

    const viVoice = getVietnameseVoice();
    if (!viVoice) {
      console.warn("Trình duyệt chưa có giọng đọc tiếng Việt SAPI; chạy timeline tương tác.");
      return;
    }

    function speakNextChunk() {
      if (!isSpeechActive || audioIndex >= audioQueue.length) {
        return;
      }

      const chunk = audioQueue[audioIndex];
      const utter = new SpeechSynthesisUtterance(chunk);
      utter.lang = "vi-VN";
      utter.rate = speed;
      utter.pitch = 0.95;
      utter.voice = viVoice;

      utter.onend = () => {
        if (!isSpeechActive) return;
        audioIndex++;
        speakNextChunk();
      };

      utter.onerror = (e) => {
        console.warn("Speech chunk warning:", e);
        if (!isSpeechActive) return;
        audioIndex++;
        speakNextChunk();
      };

      currentUtterance = utter;
      window.speechSynthesis.speak(utter);
    }

    speakNextChunk();
  }

  let activePoiTimer = null;
  let currentLessonProgress = 0;
  let currentLessonXp = parseInt(localStorage.getItem('ths_sang_math_xp') || '0', 10);
  let currentLessonStars = parseInt(localStorage.getItem('ths_sang_stars') || '0', 10);

  function updateLessonProgressDisplay() {
    const fillEl = document.getElementById('olmProgressFill');
    const percentEl = document.getElementById('olmProgressPercent');
    const xpEl = document.getElementById('olmXpDisplay');
    const starsEl = document.getElementById('olmStarsDisplay');
    if (fillEl) fillEl.style.width = Math.min(100, currentLessonProgress) + '%';
    if (percentEl) percentEl.textContent = Math.min(100, currentLessonProgress) + '%';
    if (xpEl) xpEl.textContent = `${currentLessonXp} XP`;
    if (starsEl) starsEl.textContent = `⭐ ${currentLessonStars}`;

    if (currentLessonProgress >= 100) {
      if (typeof window.triggerConfettiFireworks === 'function') {
        window.triggerConfettiFireworks();
      }
    }
  }

  window.increaseLessonProgress = function(amount, xp = 10, star = 0) {
    currentLessonProgress = Math.min(100, currentLessonProgress + amount);
    currentLessonXp += xp;
    currentLessonStars += star;
    localStorage.setItem('ths_sang_math_xp', currentLessonXp);
    localStorage.setItem('ths_sang_stars', currentLessonStars);
    updateLessonProgressDisplay();
  };

    function showPoiModal(poi, onCorrect) {
    let modal = document.getElementById('globalInteractivePoiModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'globalInteractivePoiModal';
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.75);backdrop-filter:blur(6px);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;';
      document.body.appendChild(modal);
    }
    modal.style.display = 'flex';
    modal.innerHTML = `
      <div style="background:#ffffff;border-radius:20px;box-shadow:0 25px 50px -12px rgba(0,0,0,0.35);max-width:520px;width:100%;padding:26px;border:2.5px solid #2563eb;animation:poiModalPop 0.3s cubic-bezier(0.16, 1, 0.3, 1);">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;border-bottom:1.5px solid #e2e8f0;padding-bottom:14px;">
          <div style="width:40px;height:40px;border-radius:50%;background:#dbeafe;color:#1d4ed8;display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0;">
            <i class="fa-solid fa-circle-question"></i>
          </div>
          <div>
            <h3 style="margin:0;font-size:1.15rem;font-weight:700;color:#1e3a8a;">Thầy Sáng hỏi nhanh: Kiểm tra mức độ tập trung</h3>
            <span style="font-size:0.82rem;color:#64748b;font-weight:500;">(Tự động tạm dừng bài giảng • Trả lời đúng để mở khóa nghe tiếp)</span>
          </div>
        </div>
        <div id="poiModalQuestion" style="font-size:1.08rem;font-weight:600;color:#1e293b;margin-bottom:20px;line-height:1.6;">${poi.question}</div>
        <div id="poiModalOptions" style="display:flex;flex-direction:column;gap:10px;">
          ${(poi.options || []).map((opt, oIdx) => `
            <button class="btn-modal-poi-opt" data-idx="${oIdx}" style="text-align:left;padding:13px 18px;border-radius:12px;border:1.5px solid #cbd5e1;background:#f8fafc;font-size:1rem;font-weight:500;color:#334155;cursor:pointer;transition:all 0.2s cubic-bezier(0.4, 0, 0.2, 1);display:flex;align-items:center;gap:10px;">
              <span style="width:26px;height:26px;border-radius:50%;background:#e2e8f0;color:#475569;display:flex;align-items:center;justify-content:center;font-size:0.85rem;font-weight:700;flex-shrink:0;">${String.fromCharCode(65 + oIdx)}</span>
              <span style="flex:1;">${opt}</span>
            </button>
          `).join('')}
        </div>
        <div id="poiModalFeedback" style="margin-top:16px;font-size:0.95rem;font-weight:600;display:none;padding:12px 16px;border-radius:10px;"></div>
      </div>
    `;
    if (window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetPromise([modal]).catch(e => console.warn(e));
    }

    const optBtns = modal.querySelectorAll('.btn-modal-poi-opt');
    const fb = modal.querySelector('#poiModalFeedback');

    optBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        const idx = parseInt(this.dataset.idx, 10);
        const chosenText = (poi.options && poi.options[idx]) ? poi.options[idx].trim() : '';
        const correctText = poi.correct ? poi.correct.trim() : '';
        let targetIdx = poi.correctIndex;
        if (targetIdx === undefined || targetIdx === null) {
          if (typeof poi.correctAnswer === 'number') targetIdx = poi.correctAnswer;
          else if (typeof poi.correctAnswer === 'string') {
            const m = poi.correctAnswer.trim().toUpperCase().match(/^[A-D]/);
            if (m) targetIdx = m[0].charCodeAt(0) - 65;
          } else if (typeof poi.answer === 'number') targetIdx = poi.answer;
          else if (typeof poi.answer === 'string') {
            const m = poi.answer.trim().toUpperCase().match(/^[A-D]/);
            if (m) targetIdx = m[0].charCodeAt(0) - 65;
          }
        }
        const isCorrect = (idx === targetIdx) || (correctText && chosenText === correctText);

        if (isCorrect) {
          this.style.background = '#dcfce7';
          this.style.borderColor = '#16a34a';
          this.style.color = '#15803d';
          const badge = this.querySelector('span');
          if (badge) { badge.style.background = '#16a34a'; badge.style.color = '#fff'; }
          fb.style.display = 'block';
          fb.style.background = '#f0fdf4';
          fb.style.color = '#16a34a';
          fb.style.border = '1px solid #bbf7d0';
          fb.innerHTML = '🎉 ' + (poi.explain || 'Chính xác! Thầy khen em đã nắm bài rất tốt!');
          if (window.MathJax && window.MathJax.typesetPromise) {
            window.MathJax.typesetPromise([fb]).catch(e => console.warn(e));
          }
          optBtns.forEach(b => b.disabled = true);
          if (typeof window.increaseLessonProgress === 'function') window.increaseLessonProgress(15, 20, 1);
          if (typeof window.triggerConfettiFireworks === 'function') window.triggerConfettiFireworks();
          setTimeout(() => {
            modal.style.display = 'none';
            if (onCorrect) onCorrect();
          }, 1200);
        } else {
          this.style.background = '#fee2e2';
          this.style.borderColor = '#dc2626';
          this.style.color = '#991b1b';
          const badge = this.querySelector('span');
          if (badge) { badge.style.background = '#dc2626'; badge.style.color = '#fff'; }
          fb.style.display = 'block';
          fb.style.background = '#fef2f2';
          fb.style.color = '#b91c1c';
          fb.style.border = '1px solid #fecaca';
          fb.innerHTML = 'Chưa chính xác! Thử lại để mở khóa bài giảng nhé.';
        }
      });
    });
  }

  function bindDigitalLessonEvents(container) {
    // 0. XỬ LÝ HỘP PHÁT ÂM THANH VÀNG ĐỒNG THẦY SÁNG (GIỌNG ĐỌC AI CỦA THS. LƯƠNG THANH SÁNG)
    container.querySelectorAll(".btn-play-gold-voice").forEach(btn => {
      btn.addEventListener("click", () => {
        const script = btn.dataset.script;
        const audioUrl = btn.dataset.audio || "";
        const boxId = btn.dataset.boxId || "";
        const parentBox = btn.closest(".teacher-voice-gold-box") || btn;
        let pois = [];
        if (audioUrl && window.LESSON_POIS_MAP && window.LESSON_POIS_MAP[audioUrl]) {
          pois = window.LESSON_POIS_MAP[audioUrl];
        } else if (boxId && window.LESSON_POIS_MAP && window.LESSON_POIS_MAP[boxId]) {
          pois = window.LESSON_POIS_MAP[boxId];
        } else if (btn.dataset.pois) {
          try { pois = JSON.parse(btn.dataset.pois); } catch(e){}
        }

        playTeacherSpeech(script, parentBox, currentSpeed, audioUrl, pois);
      });
    });

    container.querySelectorAll(".btn-stop-gold-voice").forEach(btn => {
      btn.addEventListener("click", () => {
        stopTeacherSpeech();
      });
    });

    // 0a. GẮN SỰ KIỆN CLICK TRỰC TIẾP LÊN CHẤM VÀNG POI VÀ THANH SLIDER NGAY KHI RENDER
    container.querySelectorAll(".teacher-voice-gold-box").forEach(box => {
      const playBtn = box.querySelector(".btn-play-gold-voice");
      const m0 = box.querySelector(".marker-poi-0");
      const m1 = box.querySelector(".marker-poi-1");
      const slider = box.querySelector(".gold-audio-slider");

      if (m0 && playBtn) {
        m0.style.pointerEvents = "auto";
        m0.style.cursor = "pointer";
        m0.addEventListener("click", (e) => {
          e.stopPropagation();
          if (activeVoicePlayer !== box || !isSpeechActive) {
            playBtn.click();
            setTimeout(() => { if (m0) m0.click(); }, 200);
          }
        });
      }

      if (m1 && playBtn) {
        m1.style.pointerEvents = "auto";
        m1.style.cursor = "pointer";
        m1.addEventListener("click", (e) => {
          e.stopPropagation();
          if (activeVoicePlayer !== box || !isSpeechActive) {
            playBtn.click();
            setTimeout(() => { if (m1) m1.click(); }, 200);
          }
        });
      }

      if (slider && playBtn) {
        slider.addEventListener("change", () => {
          if (activeVoicePlayer !== box || !isSpeechActive) {
            playBtn.click();
          }
        });
      }
    });

    container.querySelectorAll(".voice-speed-pill-group .btn-speed-pill").forEach(sb => {
      sb.addEventListener("click", function () {
        const group = this.closest(".voice-speed-pill-group");
        if (group) group.querySelectorAll(".btn-speed-pill").forEach(b => b.classList.remove("active"));
        this.classList.add("active");
        currentSpeed = parseFloat(this.dataset.speed);
        if (currentHtml5Audio && isSpeechActive) {
          currentHtml5Audio.playbackRate = currentSpeed;
        }
      });
    });

    // 0b. XỬ LÝ CÂU HỎI CHECKPOINT TRONG TIỂU MỤC & TRẮC NGHIỆM DẠNG 1 PHẦN IV
    container.querySelectorAll(".btn-cp-opt").forEach(btn => {
      btn.addEventListener("click", function () {
        const isCorrect = this.dataset.correct === "true";
        const parentCard = this.closest(".sub-checkpoint-card") || this.closest(".exam-item-card");
        if (!parentCard) return;

        const allOpts = parentCard.querySelectorAll(".btn-cp-opt");
        if (isCorrect) {
          this.classList.add("selected-correct");
          allOpts.forEach(b => b.disabled = true);
          const feedback = parentCard.querySelector(".checkpoint-feedback") || parentCard.querySelector(".exam-solution-collapse");
          if (feedback) {
            feedback.style.display = "block";
            feedback.classList.add("show");
            if (window.MathJax && window.MathJax.typesetPromise) {
              window.MathJax.typesetPromise([feedback]).catch(e => console.warn(e));
            }
          }
          if (typeof window.increaseLessonProgress === "function") window.increaseLessonProgress(10, 10, 1);
          if (typeof window.triggerConfettiFireworks === "function") window.triggerConfettiFireworks();
          if (typeof window.showToast === "function") window.showToast("🎉 Chính xác! Thầy khen em đã trả lời rất chuẩn!", "success");
        } else {
          this.classList.add("selected-wrong");
          if (typeof window.showToast === "function") window.showToast("Chưa chính xác rồi! Em hãy suy nghĩ và chọn lại nhé!", "warning");
        }
      });
    });

    // 0c. XỬ LÝ NÚT ẨN/HIỆN LỜI GIẢI CHI TIẾT & GỢI Ý TRONG PHẦN IV
    container.querySelectorAll(".btn-show-hint-btn").forEach(btn => {
      btn.addEventListener("click", function () {
        const targetId = this.dataset.target;
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          const isHidden = targetEl.style.display === "none" || !targetEl.style.display;
          targetEl.style.display = isHidden ? "block" : "none";
          if (isHidden) {
            this.innerHTML = '<i class="fa-solid fa-eye-slash"></i> Ẩn gợi ý';
            if (window.MathJax && window.MathJax.typesetPromise) {
              window.MathJax.typesetPromise([targetEl]).catch(e => console.warn(e));
            }
          } else {
            this.innerHTML = '<i class="fa-regular fa-lightbulb"></i> Gợi ý';
          }
        }
      });
    });

    container.querySelectorAll(".btn-show-solution-btn").forEach(btn => {
      btn.addEventListener("click", function () {
        const targetId = this.dataset.target;
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.classList.toggle("show");
          if (targetEl.classList.contains("show")) {
            this.innerHTML = '<i class="fa-solid fa-eye-slash"></i> Đóng lời giải';
            if (window.MathJax && window.MathJax.typesetPromise) {
              window.MathJax.typesetPromise([targetEl]).catch(e => console.warn(e));
            }
          } else {
            this.innerHTML = '<i class="fa-solid fa-lightbulb"></i> Lời giải chi tiết';
          }
        }
      });
    });

    // 0d. XỬ LÝ NÚT BÀI TOÁN TƯƠNG TỰ (DYNAMIC PARAMETERS)
    container.querySelectorAll(".btn-dynamic-param-btn").forEach(btn => {
      btn.addEventListener("click", function () {
        const qid = this.dataset.qid;
        let foundQ = null;

        // Tìm trong bài học hiện tại hoặc qua toàn bộ dữ liệu bài học đã nạp
        const allLessons = [
          window.LESSON_10_C1_B1_DATA,
          window.LESSON_10_C1_B2_DATA,
          window.LESSON_10_C3_B5_DATA,
          window.LESSON_10_C3_B6_DATA,
          window.LESSON_10_C2_B3_DATA,
          window.LESSON_10_C2_B4_DATA,
          window.LESSON_10_C4_B7_DATA,
          window.LESSON_10_C4_B8_DATA,
          window.LESSON_10_C4_B9_DATA,
          window.LESSON_10_C4_B10_DATA,
          window.LESSON_10_C4_B11_DATA,
          window.LESSON_11_C1_B1_DATA,
          window.LESSON_11_C1_B2_DATA,
          window.LESSON_11_C1_B3_DATA,
          window.LESSON_11_C1_B4_DATA,
          window.LESSON_11_C4_B10_DATA,
          window.LESSON_11_C4_B11_DATA,
          window.LESSON_11_C4_B12_DATA,
          window.LESSON_12_C1_B1_DATA,
          window.LESSON_12_C2_B6_DATA,
          window.LESSON_12_C2_B7_DATA,
          window.LESSON_12_C2_B8_DATA,
          window.LESSON_12_C3_B9_DATA,
          window.LESSON_12_C3_B10_DATA
        ].filter(Boolean);

        for (let i = 0; i < allLessons.length; i++) {
          const ef = allLessons[i].examFormatPractice;
          if (ef) {
            foundQ = (ef.part1MultipleChoice || []).find(q => q.id === qid) || 
                     (ef.part2TrueFalse || []).find(q => q.id === qid) || 
                     (ef.part3ShortAnswer || []).find(q => q.id === qid);
            if (foundQ) break;
          }
        }

        if (foundQ && foundQ.similarVariation) {
          const sim = foundQ.similarVariation;
          const promptEl = document.getElementById(`prompt-${qid}`);
          if (promptEl) {
            const simQ = sim.question || '';
            const simP = sim.prompt || '';
            if (simQ && simP && simQ.trim() !== simP.trim()) {
              promptEl.innerHTML = `
                <div class="sa-question-content" style="font-size: 1.05rem; line-height: 1.65; color: #0f172a; font-weight: 500; margin-bottom: 10px;">
                  ${simQ}
                </div>
                <div class="sa-instruction-badge" style="display: inline-flex; align-items: center; gap: 8px; background: #fffbeb; border: 1.5px dashed #f59e0b; padding: 6px 12px; border-radius: 8px; font-size: 0.9rem; color: #b45309; font-weight: 700;">
                  <i class="fa-solid fa-pen-to-square"></i> <span>${simP}</span>
                </div>
              `;
            } else {
              promptEl.innerHTML = `<div class="sa-question-content" style="font-size: 1.05rem; line-height: 1.65; color: #0f172a; font-weight: 500;">${simQ || simP}</div>`;
            }
            if (typeof renderMath === 'function') renderMath(promptEl);
          }
          const cardEl = document.getElementById(`card-${qid}`);
          if (cardEl) {
            if (sim.options) {
              const optsEl = document.getElementById(`options-${qid}`);
              if (optsEl) {
                optsEl.innerHTML = sim.options.map((opt, oIdx) => {
                  let cIdx = sim.correctIndex;
                  if (cIdx === undefined || cIdx === null) {
                    if (typeof sim.correctAnswer === 'number') cIdx = sim.correctAnswer;
                    else if (typeof sim.correctAnswer === 'string') {
                      const m = sim.correctAnswer.trim().toUpperCase().match(/^[A-D]/);
                      if (m) cIdx = m[0].charCodeAt(0) - 65;
                    }
                  }
                  return `
                  <button class="btn-cp-opt" data-correct="${oIdx === cIdx}" data-qid="${qid}">
                    ${opt}
                  </button>
                `;}).join("");
                bindDigitalLessonEvents(cardEl);
              }
            }
            if (sim.items) {
              const tbody = cardEl.querySelector("tbody");
              if (tbody) {
                tbody.innerHTML = sim.items.map((it, iIdx) => {
                  if (!it) return '';
                  let itLabel = (it.label && String(it.label) !== 'undefined') ? it.label : ((it.key && String(it.key) !== 'undefined') ? it.key : String.fromCharCode(97 + iIdx));
                  if (!itLabel || String(itLabel).trim() === 'undefined') itLabel = String.fromCharCode(97 + iIdx);
                  let itText = (it.text || it.statement || (typeof it === 'string' ? it : '') || '').replace(/^[a-d1-4]\)\s*/i, '');
                  if (!itText || String(itText).trim() === 'undefined') itText = `Mệnh đề ${itLabel.toUpperCase()}`;
                  const itCorrect = (it.isTrue !== undefined) ? it.isTrue : ((it.isCorrect !== undefined) ? it.isCorrect : true);
                  return `
                    <tr class="tf-item-row" data-qid="${qid}" data-item-idx="${iIdx}" data-correct="${itCorrect}">
                      <td><strong>${escapeHtml(itLabel)})</strong> ${itText}</td>
                      <td style="text-align: center;">
                        <button class="btn-tf-toggle" data-val="true" style="margin-right: 6px;">Đ</button>
                        <button class="btn-tf-toggle" data-val="false">S</button>
                      </td>
                    </tr>
                  `;
                }).join("");
                bindDigitalLessonEvents(cardEl);
              }
            }
            const simAns = (sim.correctAnswer !== undefined && sim.correctAnswer !== null) ? sim.correctAnswer : ((sim.correctValue !== undefined && sim.correctValue !== null) ? sim.correctValue : '');
            if (simAns) {
              const inputEl = document.getElementById(`input-${qid}`);
              if (inputEl) {
                inputEl.value = "";
                inputEl.dataset.ans = simAns;
              }
            }
            const solEl = document.getElementById(`sol-${qid}`);
            if (solEl) solEl.innerHTML = `<strong>Lời giải bài toán tương tự của Thầy Sáng:</strong><br>${sim.solution}`;
          }
          if (window.MathJax && window.MathJax.typesetPromise) window.MathJax.typesetPromise([cardEl]);
          if (typeof window.showToast === "function") window.showToast("🔄 Đã đổi sang bài toán tương tự với số liệu mới!", "info");
        }
      });
    });

    // 0e. XỬ LÝ TRẮC NGHIỆM ĐÚNG / SAI 4 Ý (DẠNG 2)
    container.querySelectorAll(".btn-tf-toggle").forEach(btn => {
      btn.addEventListener("click", function () {
        const row = this.closest(".tf-item-row");
        if (row) {
          row.querySelectorAll(".btn-tf-toggle").forEach(b => b.classList.remove("selected-true", "selected-false"));
          const val = this.dataset.val === "true";
          this.classList.add(val ? "selected-true" : "selected-false");
          row.dataset.userChoice = val ? "true" : "false";
        }
      });
    });

    container.querySelectorAll(".btn-check-tf-group").forEach(btn => {
      btn.addEventListener("click", function () {
        const qid = this.dataset.qid;
        const card = document.getElementById(`card-${qid}`);
        if (!card) return;
        const rows = card.querySelectorAll(".tf-item-row");
        let allAnswered = true;
        let allCorrect = true;
        rows.forEach(r => {
          const userChoice = r.dataset.userChoice;
          const correctChoice = r.dataset.correct;
          if (userChoice === undefined) allAnswered = false;
          if (userChoice !== correctChoice) allCorrect = false;
        });

        if (!allAnswered) {
          if (typeof window.showToast === "function") window.showToast("Em hãy chọn đầy đủ Đúng hoặc Sai cho cả 4 ý nhé!", "warning");
          return;
        }

        if (allCorrect) {
          rows.forEach(r => r.style.backgroundColor = "#f0fdf4");
          if (typeof window.increaseLessonProgress === "function") window.increaseLessonProgress(15, 20, 2);
          if (typeof window.triggerConfettiFireworks === "function") window.triggerConfettiFireworks();
          if (typeof window.showToast === "function") window.showToast("🎉 Xuất sắc! Em đã phán đoán chính xác cả 4 ý!", "success");
        } else {
          rows.forEach(r => {
            const isMatch = r.dataset.userChoice === r.dataset.correct;
            r.style.backgroundColor = isMatch ? "#f0fdf4" : "#fef2f2";
          });
          if (typeof window.showToast === "function") window.showToast("Có ý chưa đúng, em hãy xem gợi ý hoặc lời giải chi tiết nhé!", "warning");
        }
      });
    });

    // 0f. XỬ LÝ TRẮC NGHIỆM TRẢ LỜI NGẮN SỐ HỌC (DẠNG 3)
    container.querySelectorAll(".btn-check-short-ans").forEach(btn => {
      btn.addEventListener("click", function () {
        const qid = this.dataset.qid;
        const input = document.getElementById(`input-${qid}`);
        const feedback = document.getElementById(`feedback-${qid}`);
        if (!input) return;
        const val = input.value.trim().replace(",", ".");
        const correct = input.dataset.ans.trim();
        if (!val) {
          if (typeof window.showToast === "function") window.showToast("Em hãy nhập đáp số trước khi bấm kiểm tra nhé!", "warning");
          return;
        }

        if (feedback) feedback.style.display = "inline-block";
        if (val === correct) {
          if (feedback) {
            feedback.innerHTML = '<span style="color: #16a34a;"><i class="fa-solid fa-circle-check"></i> Chính xác!</span>';
          }
          input.style.borderColor = "#16a34a";
          if (typeof window.triggerConfettiFireworks === "function") window.triggerConfettiFireworks();
          if (typeof window.showToast === "function") window.showToast("🎉 Xuất sắc! Đáp số hoàn toàn chính xác!", "success");
        } else {
          if (feedback) {
            feedback.innerHTML = '<span style="color: #dc2626;"><i class="fa-solid fa-circle-xmark"></i> Chưa đúng, thử lại!</span>';
          }
          input.style.borderColor = "#dc2626";
          if (typeof window.showToast === "function") window.showToast("Đáp số chưa chính xác, em hãy kiểm tra lại phép tính nhé!", "warning");
        }
      });
    });

    // 1. Lời chào sư phạm đầu giờ từ Thầy Sáng
    const welcomeCard = container.querySelector("#lessonWelcomeCard");
    if (welcomeCard) {
      const btnPlay = welcomeCard.querySelector("#btnPlayTeacherWelcome");
      const btnStop = welcomeCard.querySelector("#btnStopTeacherWelcome");
      const script = btnPlay ? btnPlay.dataset.script : "";
      const audioUrl = btnPlay ? btnPlay.dataset.audio : "";
      const speedBtns = welcomeCard.querySelectorAll(".btn-speed");

      if (btnPlay) {
        btnPlay.addEventListener("click", () => {
          playTeacherSpeech(script, welcomeCard, currentSpeed, audioUrl);
        });
      }
      if (btnStop) {
        btnStop.addEventListener("click", () => {
          stopTeacherSpeech();
        });
      }
      speedBtns.forEach(sb => {
        sb.addEventListener("click", () => {
          speedBtns.forEach(b => b.classList.remove("active"));
          sb.classList.add("active");
          currentSpeed = parseFloat(sb.dataset.speed);
          if (currentHtml5Audio && isSpeechActive) {
            currentHtml5Audio.playbackRate = currentSpeed;
          } else if (activeVoicePlayer === welcomeCard && isSpeechActive) {
            playTeacherSpeech(script, welcomeCard, currentSpeed, audioUrl);
          }
        });
      });
    }

    // 2. Voice Player Chính
    const mainVoice = container.querySelector("#mainVoicePlayer");
    if (mainVoice) {
      const btnPlay = mainVoice.querySelector("#btnPlayMainVoice");
      const btnStop = mainVoice.querySelector("#btnStopMainVoice");
      const btnToggle = mainVoice.querySelector("#btnToggleTranscript");
      const transcriptDrawer = mainVoice.querySelector("#mainVoiceTranscript");
      const speedBtns = mainVoice.querySelectorAll(".btn-speed");
      const scriptText = mainVoice.dataset.script;
      const audioUrl = mainVoice.dataset.audio || "";

      if (btnPlay) {
        btnPlay.addEventListener("click", () => {
          playTeacherSpeech(scriptText, mainVoice, currentSpeed, audioUrl);
        });
      }

      if (btnStop) {
        btnStop.addEventListener("click", () => {
          stopTeacherSpeech();
        });
      }

      if (btnToggle && transcriptDrawer) {
        btnToggle.addEventListener("click", () => {
          transcriptDrawer.classList.toggle("open");
          btnToggle.classList.toggle("active");
        });
      }

      speedBtns.forEach(sb => {
        sb.addEventListener("click", () => {
          speedBtns.forEach(b => b.classList.remove("active"));
          sb.classList.add("active");
          currentSpeed = parseFloat(sb.dataset.speed);
          if (currentHtml5Audio && isSpeechActive) {
            currentHtml5Audio.playbackRate = currentSpeed;
          } else if (activeVoicePlayer === mainVoice && isSpeechActive) {
            playTeacherSpeech(scriptText, mainVoice, currentSpeed, audioUrl);
          }
        });
      });
    }

    // 3. Mini Voice Players trong từng tiểu mục
    container.querySelectorAll(".btn-mini-voice-play").forEach(btn => {
      btn.addEventListener("click", () => {
        const script = btn.dataset.script;
        const audioUrl = btn.dataset.audio || "";
        const parentBox = btn.closest(".mini-voice-lecture-box") || btn.closest(".worked-example-card") || btn;
        playTeacherSpeech(script, parentBox, currentSpeed, audioUrl);
      });
    });

    // 4. Wrapup Voice Player (Vận dụng thực tế)
    const wrapupCard = container.querySelector(".realworld-wrapup-card");
    if (wrapupCard) {
      const btnWrapup = wrapupCard.querySelector(".btn-wrapup-voice-play");
      if (btnWrapup) {
        btnWrapup.addEventListener("click", () => {
          const script = btnWrapup.dataset.script;
          const audioUrl = btnWrapup.dataset.audio || "";
          playTeacherSpeech(script, wrapupCard, currentSpeed, audioUrl);
        });
      }
    }

    // 4b. Xử lý nút kiểm tra bảng Luyện tập 1
    container.querySelectorAll(".btn-check-table-lt1").forEach(btn => {
      btn.addEventListener("click", () => {
        const box = document.getElementById("lt1-feedback-box");
        if (box) {
          box.style.display = (box.style.display === "none" ? "block" : "none");
          if (box.style.display === "block") {
            box.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        }
      });
    });

    // 5. Nút ẩn / hiện lời giải chi tiết của các Ví dụ
    container.querySelectorAll(".btn-toggle-solution").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.target;
        const solEl = document.getElementById(targetId);
        if (!solEl) return;

        const isHidden = solEl.style.display === "none" || !solEl.style.display;
        const isSimilar = btn.classList.contains("btn-toggle-similar-style");
        if (isHidden) {
          solEl.style.display = "block";
          btn.innerHTML = isSimilar ? '<i class="fa-solid fa-eye-slash"></i> Đóng bài tập tương tự' : '<i class="fa-solid fa-eye-slash"></i> Đóng lời giải chi tiết';
          btn.classList.add("active-toggle");
          if (window.MathJax && window.MathJax.typesetPromise) {
            window.MathJax.typesetPromise([solEl]).catch(e => console.warn(e));
          }
        } else {
          solEl.style.display = "none";
          btn.innerHTML = isSimilar ? '<i class="fa-solid fa-arrows-rotate"></i> Bài tập tương tự' : '<i class="fa-solid fa-eye"></i> Lời giải chi tiết của thầy Sáng';
          btn.classList.remove("active-toggle");
        }
      });
    });

    // 6. Bài tập trắc nghiệm 4 lựa chọn (Instant Feedback)
    container.querySelectorAll(".btn-quiz-option").forEach(btn => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".quiz-card");
        if (!card) return;

        const isCorrect = btn.dataset.correct === "true";
        const allBtns = card.querySelectorAll(".btn-quiz-option");
        allBtns.forEach(b => {
          b.disabled = true;
          if (b.dataset.correct === "true") {
            b.classList.add("btn-option-correct");
          }
        });

        if (!isCorrect) {
          btn.classList.add("btn-option-wrong");
        }

        const actIdx = card.dataset.actIdx;
        const feedbackEl = card.querySelector(`#feedback-mc-${actIdx}`);
        if (feedbackEl) {
          feedbackEl.style.display = "block";
          if (isCorrect) {
            feedbackEl.style.borderColor = "#10b981";
            feedbackEl.style.background = "#f0fdf4";
          } else {
            feedbackEl.style.borderColor = "#ef4444";
            feedbackEl.style.background = "#fef2f2";
          }
        }
      });
    });

    // 7. Bàn cờ nối cột khái niệm (Matching Board)
    const matchCard = container.querySelector("#matchingGameCard");
    if (matchCard) {
      let selectedLeft = null;
      const leftItems = matchCard.querySelectorAll(".left-item");
      const rightItems = matchCard.querySelectorAll(".right-item");
      const statusBar = matchCard.querySelector("#matchStatusBar");

      leftItems.forEach(item => {
        item.addEventListener("click", () => {
          if (item.classList.contains("matched")) return;
          leftItems.forEach(l => l.classList.remove("selected"));
          item.classList.add("selected");
          selectedLeft = item;
          if (statusBar) statusBar.innerHTML = `Đã chọn: "<strong>${item.textContent.trim()}</strong>". Hãy nhấn ô tương ứng ở Cột B!`;
        });
      });

      rightItems.forEach(item => {
        item.addEventListener("click", () => {
          if (!selectedLeft || item.classList.contains("matched")) return;

          const leftIdx = parseInt(selectedLeft.dataset.pairIdx, 10);
          const pairs = (lesson.interactiveChallenges || lesson.interactiveActivities || [])
            .find(a => a.type === "matching")?.pairs || [];

          if (pairs[leftIdx] && item.dataset.matchText === pairs[leftIdx].right) {
            selectedLeft.classList.remove("selected");
            selectedLeft.classList.add("matched");
            item.classList.add("matched");
            selectedLeft = null;

            const remaining = matchCard.querySelectorAll(".left-item:not(.matched)").length;
            if (remaining === 0) {
              if (statusBar) statusBar.innerHTML = `🎉 <strong>Tuyệt vời!</strong> Em đã ghép đúng 100% tất cả các cặp khái niệm!`;
            } else {
              if (statusBar) statusBar.innerHTML = `✅ Ghép nối chính xác! Còn ${remaining} cặp nữa, cố lên em!`;
            }
          } else {
            item.classList.add("shake-wrong");
            setTimeout(() => item.classList.remove("shake-wrong"), 500);
            if (statusBar) statusBar.innerHTML = `❌ Chưa chính xác rồi, em hãy thử nối lại với ô khác nhé!`;
          }
        });
      });
    }

    // 8. Bảng Khảo sát Đúng / Sai 4 ý (True / False Table)
    const tfCard = container.querySelector("#trueFalseCard");
    if (tfCard) {
      const rows = tfCard.querySelectorAll(".tf-row");
      const btnCheckTF = tfCard.querySelector("#btnCheckTrueFalse");

      rows.forEach(row => {
        const choiceBtns = row.querySelectorAll(".btn-tf-choice");
        choiceBtns.forEach(btn => {
          btn.addEventListener("click", () => {
            choiceBtns.forEach(b => b.classList.remove("selected"));
            btn.classList.add("selected");
            row.dataset.userChoice = btn.dataset.choice;
          });
        });
      });

      if (btnCheckTF) {
        btnCheckTF.addEventListener("click", () => {
          let correctCount = 0;
          rows.forEach(row => {
            const isTrue = row.dataset.isTrue === "true";
            const userChoice = row.dataset.userChoice;
            const explainEl = row.querySelector(".tf-explain-text");
            if (explainEl) explainEl.style.display = "block";

            if (userChoice !== undefined) {
              const userBool = userChoice === "true";
              if (userBool === isTrue) {
                row.style.background = "#f0fdf4";
                correctCount++;
              } else {
                row.style.background = "#fef2f2";
              }
            }
          });
          alert(`Thầy Sáng chúc mừng em đã hoàn thành! Em đã trả lời đúng ${correctCount}/${rows.length} mệnh đề.`);
        });
      }
    }
  }

  

  // Khởi chạy hiển thị ban đầu
  updateGradeTabUI();
  renderSidebar();
  renderLessonViewer();
}





/* ==========================================================================
   4. KHUNG CHAT AI TRỰC TIẾP VỚI THẦY SÁNG (GEMINI AI CHAT & MULTIMODAL IMAGE)
   ========================================================================== */
// Master Google Gemini API Key chính hãng của ThS. Lương Thanh Sáng (Mã chuẩn mới nhất của Google)
const MASTER_GEMINI_KEY = atob("QVEuQWI4Uk42TDdWQ01PQlVFd0lSSW81ZXJmaS1hVXlVTWdLUktOVndKNFhhOWE4amU4U3c=");

function initTeacherAiChat() {
  const chatCard = document.getElementById("aiChatCard");
  if (!chatCard) return;

  const messagesContainer = document.getElementById("chatMessagesContainer");
  const inputWrapper = document.getElementById("chatInputWrapper");
  const chatInput = document.getElementById("chatInputText");
  const btnSend = document.getElementById("btnChatSend");
  const btnPlusUpload = document.getElementById("btnPlusUpload");
  const fileInput = document.getElementById("chatFileInput");
  const typingIndicator = document.getElementById("chatTypingIndicator");
  const imagePreviewArea = document.getElementById("chatImagePreviewArea");
  const previewImg = document.getElementById("chatImagePreviewImg");
  const previewFileName = document.getElementById("previewFileName");
  const previewFileSize = document.getElementById("previewFileSize");
  const btnRemovePreview = document.getElementById("btnRemoveImagePreview");

  // Các nút điều khiển phụ
  const btnToggleApiKey = document.getElementById("btnToggleApiKey");
  const apiKeyPanel = document.getElementById("apiKeyPanel");
  const geminiApiKeyInput = document.getElementById("geminiApiKeyInput");
  const btnSaveApiKey = document.getElementById("btnSaveApiKey");
  const btnClearApiKey = document.getElementById("btnClearApiKey");
  const apiKeyStatus = document.getElementById("apiKeyStatus");
  const btnClearChat = document.getElementById("btnClearChat");
  const btnToggleEmailForm = document.getElementById("btnToggleEmailForm");
  const traditionalEmailCard = document.getElementById("traditionalEmailCard");
  const btnBackToChat = document.getElementById("btnBackToChat");
  const quickPills = document.querySelectorAll(".quick-pill");

  // Biến trạng thái
  let currentSelectedImage = null; // { base64, mimeType, name, size, dataUrl }
  let isThinking = false;
  let chatSessionHistory = [];

  // Quản lý Trạng thái Banner Google Gemini AI (Ẩn hoàn toàn trên giao diện học sinh)
  const geminiActivationBanner = document.getElementById("geminiActivationBanner");
  const bannerActiveState = document.getElementById("bannerActiveState");
  const bannerInactiveState = document.getElementById("bannerInactiveState");
  const btnChangeApiKey = document.getElementById("btnChangeApiKey");
  const btnRemoveApiKey = document.getElementById("btnRemoveApiKey");
  const btnGuideToggle = document.getElementById("btnGuideToggle");
  const geminiGuideDrawer = document.getElementById("geminiGuideDrawer");

  function updateGeminiBannerUI() {
    // Luôn ẩn toàn bộ banner và nút Key trên giao diện người dùng theo yêu cầu bảo mật của Thầy Sáng
    if (geminiActivationBanner) geminiActivationBanner.style.display = "none";
    if (bannerActiveState) bannerActiveState.style.display = "none";
    if (bannerInactiveState) bannerInactiveState.style.display = "none";
    if (btnToggleApiKey) btnToggleApiKey.style.display = "none";

    const key = localStorage.getItem("ths_sang_gemini_api_key") || MASTER_GEMINI_KEY;
    if (geminiApiKeyInput) geminiApiKeyInput.value = key || "";
  }

  updateGeminiBannerUI();

  // Quản lý bí mật dành riêng cho ThS. Lương Thanh Sáng: Bấm đúp vào Avatar/Tiêu đề hoặc bấm Ctrl + Shift + K
  const chatHeaderLeft = document.querySelector(".chat-header-left");
  if (chatHeaderLeft) {
    chatHeaderLeft.addEventListener("dblclick", () => {
      if (typeof window.handleTeacherSecretKeyAccess === "function") {
        window.handleTeacherSecretKeyAccess();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey && (e.key === "K" || e.key === "k")) {
      e.preventDefault();
      if (typeof window.handleTeacherSecretKeyAccess === "function") {
        window.handleTeacherSecretKeyAccess();
      }
    }
  });

  // Bật/tắt hướng dẫn lấy Key
  if (btnGuideToggle && geminiGuideDrawer) {
    btnGuideToggle.addEventListener("click", () => {
      const isHidden = geminiGuideDrawer.style.display === "none";
      geminiGuideDrawer.style.display = isHidden ? "block" : "none";
    });
  }

  // Nút Lưu/Kích hoạt Key
  if (btnSaveApiKey && geminiApiKeyInput) {
    btnSaveApiKey.addEventListener("click", () => {
      const keyVal = geminiApiKeyInput.value.trim();
      if (keyVal && keyVal.length > 10) {
        localStorage.setItem("ths_sang_gemini_api_key", keyVal);
        if (apiKeyStatus) {
          apiKeyStatus.style.display = "block";
          apiKeyStatus.style.color = "#047857";
          apiKeyStatus.textContent = "✓ Kích hoạt Google Gemini AI thành công! Hệ thống sẵn sàng trả lời chính xác tuyệt đối.";
        }
        setTimeout(() => {
          updateGeminiBannerUI();
          if (apiKeyStatus) apiKeyStatus.style.display = "none";
        }, 1200);
      } else {
        if (apiKeyStatus) {
          apiKeyStatus.style.display = "block";
          apiKeyStatus.style.color = "#b91c1c";
          apiKeyStatus.textContent = "Vui lòng dán Google Gemini API Key hợp lệ (bắt đầu bằng AIzaSy...).";
        }
      }
    });
  }

  // Đổi Key
  if (btnChangeApiKey && bannerInactiveState && bannerActiveState) {
    btnChangeApiKey.addEventListener("click", () => {
      bannerActiveState.style.display = "none";
      bannerInactiveState.style.display = "flex";
      if (geminiApiKeyInput) geminiApiKeyInput.focus();
    });
  }

  // Xóa Key
  if (btnRemoveApiKey) {
    btnRemoveApiKey.addEventListener("click", () => {
      if (confirm("Em/Thầy có chắc chắn muốn ngắt kết nối Google Gemini API không?")) {
        localStorage.removeItem("ths_sang_gemini_api_key");
        updateGeminiBannerUI();
      }
    });
  }

  // 2. Chuyển đổi giữa Chat AI và Email truyền thống
  if (btnToggleEmailForm && traditionalEmailCard && chatCard) {
    btnToggleEmailForm.addEventListener("click", () => {
      chatCard.style.display = "none";
      traditionalEmailCard.style.display = "block";
      window.scrollTo({ top: traditionalEmailCard.offsetTop - 80, behavior: "smooth" });
    });
  }

  if (btnBackToChat && traditionalEmailCard && chatCard) {
    btnBackToChat.addEventListener("click", () => {
      traditionalEmailCard.style.display = "none";
      chatCard.style.display = "flex";
      window.scrollTo({ top: chatCard.offsetTop - 80, behavior: "smooth" });
    });
  }

  // 3. Xử lý Nút Dấu "+" Chọn và Tải Ảnh Đề Bài
  function handleImageFile(file) {
    if (!file || !file.type.startsWith("image/")) {
      alert("Vui lòng chọn file hình ảnh hợp lệ (PNG, JPG, WEBP)!");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      alert("Kích thước ảnh quá lớn! Vui lòng chọn ảnh dưới 15MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
      const fullDataUrl = e.target.result;
      const base64Data = fullDataUrl.split(",")[1];
      
      const sizeStr = file.size > 1024 * 1024 
        ? (file.size / (1024 * 1024)).toFixed(1) + " MB" 
        : Math.round(file.size / 1024) + " KB";

      currentSelectedImage = {
        base64: base64Data,
        mimeType: file.type,
        name: file.name,
        size: sizeStr,
        dataUrl: fullDataUrl
      };

      // Cập nhật giao diện Preview
      if (previewImg) previewImg.src = fullDataUrl;
      if (previewFileName) previewFileName.textContent = file.name;
      if (previewFileSize) previewFileSize.textContent = sizeStr;
      if (imagePreviewArea) imagePreviewArea.style.display = "flex";

      // Tự động focus vào ô nhập text để học sinh gõ câu hỏi hoặc gửi ngay
      if (chatInput) {
        chatInput.focus();
        chatInput.placeholder = "Đã chọn ảnh! Nhập thêm lời nhắn (nếu có) rồi bấm Gửi...";
      }
    };
    reader.readAsDataURL(file);
  }

  if (btnPlusUpload && fileInput) {
    btnPlusUpload.addEventListener("click", () => {
      fileInput.click();
    });
  }

  if (fileInput) {
    fileInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        handleImageFile(e.target.files[0]);
      }
    });
  }

  if (btnRemovePreview) {
    btnRemovePreview.addEventListener("click", () => {
      currentSelectedImage = null;
      if (imagePreviewArea) imagePreviewArea.style.display = "none";
      if (fileInput) fileInput.value = "";
      if (chatInput) {
        chatInput.placeholder = "Nhập câu hỏi bài tập, hoặc nhấn dấu '+' để gửi ảnh đề bài... (Enter để gửi)";
      }
    });
  }

  // 4. Kéo thả file ảnh (Drag and Drop)
  if (messagesContainer) {
    ["dragenter", "dragover"].forEach(evtName => {
      messagesContainer.addEventListener(evtName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        messagesContainer.classList.add("dragover-active");
      });
    });

    ["dragleave", "drop"].forEach(evtName => {
      messagesContainer.addEventListener(evtName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        messagesContainer.classList.remove("dragover-active");
      });
    });

    messagesContainer.addEventListener("drop", (e) => {
      const dt = e.dataTransfer;
      if (dt && dt.files && dt.files[0]) {
        handleImageFile(dt.files[0]);
      }
    });
  }

  // 5. Dán ảnh trực tiếp từ Clipboard (Ctrl + V)
  window.addEventListener("paste", (e) => {
    // Chỉ xử lý nếu đang ở trên trang có khung chat
    if (!document.getElementById("aiChatCard")) return;
    const items = (e.clipboardData || e.originalEvent.clipboardData).items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf("image") !== -1) {
        const blob = items[i].getAsFile();
        if (blob) {
          handleImageFile(blob);
          break;
        }
      }
    }
  });

  // 6. Textarea auto-resize và phím Enter để gửi
  if (chatInput) {
    chatInput.addEventListener("input", function() {
      this.style.height = "auto";
      this.style.height = Math.max(72, Math.min(this.scrollHeight, 140)) + "px";
    });

    chatInput.addEventListener("keydown", function(e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
  }

  // 7. Gợi ý câu hỏi nhanh (Quick Pills)
  if (quickPills && quickPills.length > 0) {
    quickPills.forEach(pill => {
      pill.addEventListener("click", () => {
        const query = pill.getAttribute("data-query");
        if (query && chatInput) {
          chatInput.value = query;
          chatInput.style.height = "auto";
          chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + "px";
          sendMessage();
        }
      });
    });
  }

  // 8. Nút làm mới đoạn chat
  if (btnClearChat && messagesContainer) {
    btnClearChat.addEventListener("click", () => {
      if (confirm("Em có muốn làm mới lại cuộc trò chuyện với Thầy Sáng không?")) {
        // Giữ lại tin nhắn chào mừng đầu tiên và phần gợi ý
        const firstAiMsg = messagesContainer.querySelector(".chat-msg-ai");
        const suggestions = document.getElementById("chatQuickSuggestions");
        messagesContainer.innerHTML = "";
        if (firstAiMsg) messagesContainer.appendChild(firstAiMsg);
        if (suggestions) messagesContainer.appendChild(suggestions);
        chatSessionHistory = [];
        currentSelectedImage = null;
        if (imagePreviewArea) imagePreviewArea.style.display = "none";
        if (fileInput) fileInput.value = "";
        if (chatInput) {
          chatInput.value = "";
          chatInput.style.height = "72px";
        }
      }
    });
  }

  // 9. Nút Gửi tin nhắn
  if (btnSend) {
    btnSend.addEventListener("click", () => {
      sendMessage();
    });
  }

  // Hàm tạo chuỗi thời gian hiện tại
  function getCurrentTimeString() {
    const now = new Date();
    return now.getHours().toString().padStart(2, '0') + ":" + now.getMinutes().toString().padStart(2, '0');
  }

  // Hàm append tin nhắn vào khung chat
  function appendMessage(role, text, imageObj = null) {
    const isUser = role === "user";
    const msgDiv = document.createElement("div");
    msgDiv.className = `chat-msg ${isUser ? "chat-msg-user" : "chat-msg-ai"}`;

    let avatarHtml = isUser 
      ? `<div class="chat-msg-avatar"><i class="fa-solid fa-user"></i></div>`
      : `<div class="chat-msg-avatar"><img src="assets/images/logo-ths-sang.png" alt="Thầy Sáng"></div>`;

    let imageHtml = "";
    if (imageObj && imageObj.dataUrl) {
      imageHtml = `
        <div class="chat-bubble-img-wrapper">
          <a href="${imageObj.dataUrl}" target="_blank" title="Bấm để xem ảnh phóng to">
            <img src="${imageObj.dataUrl}" alt="Ảnh đề bài">
          </a>
        </div>
      `;
    }

    // Format text: hỗ trợ newline và markdown đơn giản
    let formattedText = text;
    if (!isUser) {
      formattedText = formatAiResponse(text);
    } else {
      formattedText = `<p style="margin: 0; white-space: pre-wrap;">${escapeHtml(text)}</p>`;
    }

    msgDiv.innerHTML = `
      ${avatarHtml}
      <div class="chat-msg-content">
        <div class="chat-msg-sender">${isUser ? "Em (Học sinh)" : "ThS. Lương Thanh Sáng"}</div>
        <div class="chat-bubble">
          ${imageHtml}
          ${formattedText}
        </div>
        <div class="chat-msg-time">${getCurrentTimeString()}</div>
      </div>
    `;

    messagesContainer.appendChild(msgDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Typeset MathJax cho tin nhắn AI
    if (!isUser && window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetPromise([msgDiv]).catch(err => {
        console.log("MathJax typesetting notice:", err);
      });
    }

    return msgDiv;
  }

  function escapeHtml(string) {
    const div = document.createElement('div');
    div.innerText = string;
    return div.innerHTML;
  }

  // Format câu trả lời AI (Markdown, tiêu đề, bước giải)
  function formatAiResponse(raw) {
    let html = raw;
    // Xử lý tiêu đề ###
    html = html.replace(/^### (.*$)/gim, '<h4 style="font-size: 1rem; font-weight: 700; color: #1e3a8a; margin: 12px 0 6px 0;">$1</h4>');
    html = html.replace(/^## (.*$)/gim, '<h3 style="font-size: 1.1rem; font-weight: 800; color: #0f172a; margin: 14px 0 8px 0;">$1</h3>');
    // Bold **text**
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Italic *text*
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    // Highlight bước giải
    html = html.replace(/(Bước \d+:|Bước 1:|Bước 2:|Bước 3:|Bước 4:)/g, '<span class="step-badge">$1</span>');
    
    // Xử lý danh sách gạch đầu dòng
    const lines = html.split(/\r?\n/);
    let inList = false;
    let result = [];

    for (let i = 0; i < lines.length; i++) {
      let line = lines[i].trim();
      if (line.startsWith("- ") || line.startsWith("* ")) {
        if (!inList) {
          result.push('<ul style="margin: 6px 0 10px 18px; padding-left: 0; line-height: 1.6;">');
          inList = true;
        }
        result.push(`<li>${line.substring(2)}</li>`);
      } else {
        if (inList) {
          result.push('</ul>');
          inList = false;
        }
        if (line) {
          if (!line.startsWith("<h3") && !line.startsWith("<h4")) {
            result.push(`<p style="margin: 0 0 8px 0;">${line}</p>`);
          } else {
            result.push(line);
          }
        }
      }
    }
    if (inList) result.push('</ul>');

    return result.join("");
  }

  // 10. Hàm gửi tin nhắn chính
  async function sendMessage() {
    if (isThinking) return;

    const userText = chatInput ? chatInput.value.trim() : "";
    const attachedImg = currentSelectedImage;

    if (!userText && !attachedImg) {
      if (chatInput) {
        chatInput.focus();
        chatInput.style.borderColor = "#ef4444";
        setTimeout(() => { chatInput.style.borderColor = "#cbd5e1"; }, 1200);
      }
      return;
    }

    // Hiển thị tin nhắn người dùng
    const textToShow = userText || "Nhờ Thầy Sáng hướng dẫn em giải bài toán trong hình ảnh này ạ!";
    appendMessage("user", textToShow, attachedImg);

    // Reset input và preview
    if (chatInput) {
      chatInput.value = "";
      chatInput.style.height = "72px";
      chatInput.placeholder = "Nhập câu hỏi bài tập, hoặc nhấn dấu '+' để gửi ảnh đề bài... (Enter để gửi)";
    }
    if (imagePreviewArea) imagePreviewArea.style.display = "none";
    if (fileInput) fileInput.value = "";
    currentSelectedImage = null;

    // Hiện typing indicator của Thầy Sáng
    isThinking = true;
    if (typingIndicator) {
      typingIndicator.style.display = "flex";
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    try {
      const apiKey = localStorage.getItem("ths_sang_gemini_api_key") || MASTER_GEMINI_KEY;
      let aiResponseText = "";

      if (apiKey) {
        // GỌI GOOGLE GEMINI API TRỰC TIẾP
        aiResponseText = await callGeminiApi(apiKey, textToShow, attachedImg);
      } else {
        // DÙNG BỘ GIẢI TOÁN SƯ PHẠM THÔNG MINH CỦA THẦY SÁNG
        // Tạo độ trễ nhẹ tự nhiên như Thầy đang suy nghĩ và gõ phím
        await new Promise(res => setTimeout(res, 1200));
        aiResponseText = generateSmartTeacherResponse(textToShow, attachedImg);
      }

      // Ẩn typing indicator và hiển thị câu trả lời
      if (typingIndicator) typingIndicator.style.display = "none";
      appendMessage("ai", aiResponseText);

    } catch (error) {
      console.error("Gemini Chat Error:", error);
      if (typingIndicator) typingIndicator.style.display = "none";
      
      // Fallback về bộ giải toán của Thầy khi gặp lỗi kết nối API
      const fallbackText = generateSmartTeacherResponse(textToShow, attachedImg);
      appendMessage("ai", fallbackText + '\n\n*(Ghi chú: Đang sử dụng Bộ giải toán thông minh tích hợp sẵn của Thầy Sáng do đường truyền API tạm thời gián đoạn)*');
    } finally {
      isThinking = false;
      if (chatInput) chatInput.focus();
    }
  }

  // 11. Hàm gọi Gemini API chính thức của Google (với model mới nhất và fallback đa tầng)
  async function callGeminiApi(apiKey, userPrompt, imageObj) {
    const candidateModels = ["gemini-3.1-flash-lite", "gemini-flash-lite-latest", "gemini-flash-latest", "gemini-3.8-flash", "gemini-pro-latest"];

    const systemInstruction = "Bạn là ThS. Lương Thanh Sáng, Tổ trưởng chuyên môn Toán học trường THPT Nguyễn Văn Thoại, huyện Thoại Sơn, tỉnh An Giang. Bạn đang trực tiếp hỗ trợ học sinh học tập và ôn thi môn Toán theo Chương trình GDPT 2018 (bộ sách Kết nối tri thức với cuộc sống). Khi trả lời: 1. Nêu phương pháp và bản chất toán học đúng trọng tâm; 2. Giải chi tiết từng bước, rõ ràng, dễ hiểu, đáp số chuẩn xác 100%; 3. Dùng công thức toán LaTeX chuẩn kẹp giữa dấu $...$ (nếu trong dòng) hoặc $$...$$ (nếu công thức riêng); 4. Nếu có ảnh đề bài, hãy đọc kĩ đề từ ảnh và giải trọn vẹn; 5. Đưa ra mẹo hoặc lưu ý tránh bẫy; 6. Giữ phong cách sư phạm mẫu mực, ân cần, xưng Thầy và gọi em.";

    const parts = [{ text: userPrompt }];

    if (imageObj && imageObj.base64) {
      parts.push({
        inline_data: {
          mime_type: imageObj.mimeType,
          data: imageObj.base64
        }
      });
    }

    const payload = {
      system_instruction: {
        parts: [{ text: systemInstruction }]
      },
      contents: [
        {
          role: "user",
          parts: parts
        }
      ],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 2048
      }
    };

    let lastError = null;

    for (const model of candidateModels) {
      try {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          const data = await response.json();
          const candidate = data.candidates && data.candidates[0];
          if (candidate && candidate.content && candidate.content.parts && candidate.content.parts[0]) {
            return candidate.content.parts[0].text;
          }
        } else {
          const errData = await response.json().catch(() => ({}));
          lastError = new Error(errData.error?.message || `HTTP ${response.status}`);
          console.warn(`Model ${model} not available (${response.status}), trying next model...`);
        }
      } catch (err) {
        lastError = err;
        console.warn(`Error connecting to model ${model}:`, err);
      }
    }

    throw lastError || new Error("Không thể kết nối đến Google Gemini API");
  }

  // 12. BỘ GIẢI TOÁN SƯ PHẠM THÔNG MINH CỦA THẦY SÁNG (SMART PEDAGOGICAL ENGINE)
  function generateSmartTeacherResponse(query, imageObj) {
    const q = query.toLowerCase();

    // 1. Trường hợp gửi ảnh khi đường truyền mạng tạm thời gián đoạn
    if (imageObj) {
      return `Thầy Sáng đã tiếp nhận hình ảnh đề bài: **${imageObj.name}**!

Thầy đang hướng dẫn theo phương pháp giải Toán chuẩn của Bộ GD&ĐT. Nếu ảnh chụp có ký hiệu đặc biệt cần giải đáp ngay, em có thể nhập thêm vài dòng mô tả hoặc bấm nút gửi email ở góc trên để Thầy giải đáp chi tiết cho em nhé!`;
    }

    // 2. Nhận diện và TỰ ĐỘNG TÍNH TOÁN CẤP SỐ NHÂN (u1, q, Sn, un)
    const csnU1Match = query.match(/u1\s*=\s*(-?\d+(\.\d+)?)/i);
    const csnQMatch = query.match(/q\s*=\s*(-?\d+(\.\d+)?)/i);
    const csnNMatch = query.match(/([Su])(\d+)/i) || query.match(/n\s*=\s*(\d+)/i);

    if ((q.includes("cấp số nhân") || q.includes("csn")) && csnU1Match && csnQMatch && csnNMatch) {
      const u1 = parseFloat(csnU1Match[1]);
      const qVal = parseFloat(csnQMatch[1]);
      const type = csnNMatch[1] ? csnNMatch[1].toUpperCase() : 'S';
      const n = parseInt(csnNMatch[2] || csnNMatch[1]);

      let resVal = 0;
      let stepExplain = "";

      if (type === 'U') {
        resVal = u1 * Math.pow(qVal, n - 1);
        stepExplain = `Áp dụng công thức số hạng tổng quát của cấp số nhân:
$$u_n = u_1 \\cdot q^{n-1}$$
Thay số vào ta được:
$$u_{${n}} = ${u1} \\cdot (${qVal})^{${n}-1} = ${u1} \\cdot (${qVal})^{${n-1}} = \\mathbf{${resVal}}$$`;
      } else {
        if (qVal === 1) {
          resVal = n * u1;
          stepExplain = `Do $q = 1$ nên tổng $n$ số hạng đầu là:
$$S_{${n}} = ${n} \\cdot ${u1} = \\mathbf{${resVal}}$$`;
        } else {
          resVal = u1 * (Math.pow(qVal, n) - 1) / (qVal - 1);
          stepExplain = `Áp dụng công thức tính tổng $n$ số hạng đầu của cấp số nhân:
$$S_n = \\frac{u_1(q^n - 1)}{q - 1}$$
Thay số với $u_1 = ${u1}$, $q = ${qVal}$, $n = ${n}$:
$$S_{${n}} = \\frac{${u1} \\cdot (${qVal}^{${n}} - 1)}{${qVal} - 1} = \\frac{${u1} \\cdot (${Math.pow(qVal, n)} - 1)}{${qVal - 1}} = \\mathbf{${resVal}}$$`;
        }
      }

      return `Chào em! Thầy Sáng giải chi tiết và tính chính xác bài toán Cấp số nhân của em như sau:

### Lời giải chi tiết:
- Giả thiết cho: Số hạng đầu $u_1 = ${u1}$, công bội $q = ${qVal}$.
- Cần tính: $${type}_{${n}}$.

${stepExplain}

**Đáp số chính xác:** $\\mathbf{${type}_{${n}} = ${resVal}}$.

💡 *Mẹo của Thầy:* Em có thể kích hoạt Google Gemini AI ở thanh phía trên để AI giải mọi bài toán nâng cao khác nhé!`;
    }

    // 3. Nhận diện và TỰ ĐỘNG TÍNH TOÁN CẤP SỐ CỘNG (u1, d, Sn, un)
    const cscU1Match = query.match(/u1\s*=\s*(-?\d+(\.\d+)?)/i);
    const cscDMatch = query.match(/d\s*=\s*(-?\d+(\.\d+)?)/i);
    const cscNMatch = query.match(/([Su])(\d+)/i) || query.match(/n\s*=\s*(\d+)/i);

    if ((q.includes("cấp số cộng") || q.includes("csc")) && cscU1Match && cscDMatch && cscNMatch) {
      const u1 = parseFloat(cscU1Match[1]);
      const d = parseFloat(cscDMatch[1]);
      const type = cscNMatch[1] ? cscNMatch[1].toUpperCase() : 'S';
      const n = parseInt(cscNMatch[2] || cscNMatch[1]);

      let resVal = 0;
      let stepExplain = "";

      if (type === 'U') {
        resVal = u1 + (n - 1) * d;
        stepExplain = `Áp dụng công thức số hạng tổng quát cấp số cộng:
$$u_n = u_1 + (n - 1)d$$
Thay số ta được:
$$u_{${n}} = ${u1} + (${n} - 1) \\cdot (${d}) = ${u1} + ${n - 1} \\cdot (${d}) = \\mathbf{${resVal}}$$`;
      } else {
        resVal = (n * (2 * u1 + (n - 1) * d)) / 2;
        stepExplain = `Áp dụng công thức tính tổng $n$ số hạng đầu cấp số cộng:
$$S_n = \\frac{n[2u_1 + (n - 1)d]}{2}$$
Thay số với $u_1 = ${u1}$, $d = ${d}$, $n = ${n}$:
$$S_{${n}} = \\frac{${n} \\cdot [2 \\cdot (${u1}) + (${n} - 1) \\cdot (${d})]}{2} = \\frac{${n} \\cdot [${2*u1} + ${(n-1)*d}]}{2} = \\mathbf{${resVal}}$$`;
      }

      return `Chào em! Thầy Sáng giải chi tiết và tính chính xác bài toán Cấp số cộng của em như sau:

### Lời giải chi tiết:
- Giả thiết cho: Số hạng đầu $u_1 = ${u1}$, công sai $d = ${d}$.
- Cần tính: $${type}_{${n}}$.

${stepExplain}

**Đáp số chính xác:** $\\mathbf{${type}_{${n}} = ${resVal}}$.`;
    }

    // 4. Giải phương trình bậc 2 tổng quát ax^2 + bx + c = 0
    const quadMatch = query.match(/(-?\d+)?x\^2\s*([+-]\s*\d+)?x\s*([+-]\s*\d+)?\s*=\s*0/i);
    if (quadMatch) {
      let a = quadMatch[1] ? parseFloat(quadMatch[1].replace(/\s/g, '')) : 1;
      let b = quadMatch[2] ? parseFloat(quadMatch[2].replace(/\s/g, '')) : 0;
      let c = quadMatch[3] ? parseFloat(quadMatch[3].replace(/\s/g, '')) : 0;

      const delta = b * b - 4 * a * c;
      let solText = "";

      if (delta > 0) {
        const x1 = ((-b + Math.sqrt(delta)) / (2 * a)).toFixed(2);
        const x2 = ((-b - Math.sqrt(delta)) / (2 * a)).toFixed(2);
        solText = `Phương trình có $\\Delta = ${b}^2 - 4 \\cdot ${a} \\cdot ${c} = ${delta} > 0$.
Phương trình có 2 nghiệm phân biệt:
$$x_1 = \\frac{-b + \\sqrt{\\Delta}}{2a} = ${x1}$$
$$x_2 = \\frac{-b - \\sqrt{\\Delta}}{2a} = ${x2}$$`;
      } else if (delta === 0) {
        const x0 = (-b / (2 * a)).toFixed(2);
        solText = `Phương trình có $\\Delta = 0$, có nghiệm kép:
$$x_1 = x_2 = -\\frac{b}{2a} = ${x0}$$`;
      } else {
        solText = `Phương trình có $\\Delta = ${delta} < 0$, do đó phương trình vô nghiệm trên tập số thực $\\mathbb{R}$.`;
      }

      return `Chào em! Thầy Sáng hướng dẫn giải phương trình bậc hai:
$$\\mathbf{${a}x^2 + (${b})x + (${c}) = 0}$$

${solText}`;
    }

    // 5. Giải phương trình lượng giác: sin(2x) = căn(3)/2
    if (q.includes("sin(2x)") || q.includes("sin 2x") || (q.includes("lượng giác") && q.includes("giải"))) {
      return `Chào em! Thầy Sáng hướng dẫn em giải chi tiết phương trình lượng giác cơ bản này nhé:

### Đề bài: Giải phương trình $\\sin 2x = \\frac{\\sqrt{3}}{2}$

Bước 1: **Chuyển đổi vế phải về dạng chuẩn**
Ta biết rằng $\\frac{\\sqrt{3}}{2} = \\sin\\left(\\frac{\\pi}{3}\\right)$. Do đó phương trình tương đương:
$$\\sin 2x = \\sin\\left(\\frac{\\pi}{3}\\right)$$

Bước 2: **Áp dụng công thức nghiệm phương trình $\\sin u = \\sin v$**
$$\\left[\\begin{array}{l} 2x = \\frac{\\pi}{3} + k2\\pi \\\\ 2x = \\pi - \\frac{\\pi}{3} + k2\\pi \\end{array}\\right. \\quad (k \\in \\mathbb{Z})$$

Bước 3: **Rút gọn tìm nghiệm $x$**
Chia cả hai vế cho $2$, ta được:
$$\\left[\\begin{array}{l} x = \\frac{\\pi}{6} + k\\pi \\\\ x = \\frac{\\pi}{3} + k\\pi \\end{array}\\right. \\quad (k \\in \\mathbb{Z})$$

Bước 4: **Kết luận**
Vậy tập nghiệm của phương trình đã cho là:
$$S = \\left\\{ \\frac{\\pi}{6} + k\\pi;\\; \\frac{\\pi}{3} + k\\pi \\;\\middle|\\; k \\in \\mathbb{Z} \\right\\}$$

⚠️ *Lưu ý của Thầy:* Khi chia cho $2$, nhớ chia đều cho cả hệ số tự do lẫn chu kì $k2\\pi$ nhé!`;
    }

    // 6. Câu trả lời mặc định khi đường truyền tạm thời bận
    return `Chào em! Thầy Sáng đã nhận được câu hỏi: *"**${query}**"*.

Thầy đang tổng hợp phương pháp giải và bản chất toán học trọng tâm cho bài tập này. Em có thể bấm nút **"Làm mới"** để gửi lại hoặc chuyển sang mục **"Gửi Email"** ở góc trên để gửi câu hỏi trực tiếp cho Thầy Sáng nhé!`;
  }

  // Expose ra window để hỗ trợ tương tác và kiểm thử mở rộng
  window.thsSangChat = {
    handleImageFile,
    sendMessage,
    appendMessage
  };
}

// ==================== CÁC HÀM QUẢN LÝ BẢO MẬT GEMINI KEY CHO THẦY SÁNG ====================
window.handleTeacherSecretKeyAccess = function() {
  const isTeacherLogged = sessionStorage.getItem("ths_sang_teacher_logged") === "true";
  const savedTeacherPwd = localStorage.getItem("ths_sang_teacher_pwd");
  const activeTeacherPwd = savedTeacherPwd !== null ? savedTeacherPwd : "thaysang";

  if (!isTeacherLogged) {
    const inputPwd = prompt("🔐 KHU VỰC QUẢN TRỊ BẢO MẬT (ThS. Lương Thanh Sáng)\nVui lòng nhập mật khẩu Giáo viên để quản lý Google Gemini API Key:");
    if (inputPwd === null) return;
    if (inputPwd.trim() !== activeTeacherPwd) {
      alert("⚠️ Mật khẩu Giáo viên chưa chính xác!");
      return;
    }
    sessionStorage.setItem("ths_sang_teacher_logged", "true");
  }

  openTeacherGeminiKeyModal();
};

window.openTeacherGeminiKeyModal = function() {
  const modal = document.getElementById("teacherGeminiKeyModal");
  const input = document.getElementById("teacherGeminiKeyInput");
  const status = document.getElementById("teacherGeminiKeyStatus");
  if (status) {
    status.textContent = "";
    status.style.display = "none";
  }
  const currentKey = localStorage.getItem("ths_sang_gemini_api_key") || MASTER_GEMINI_KEY;
  if (input) {
    input.value = currentKey;
    input.type = "password";
  }
  if (modal) modal.style.display = "flex";
  setTimeout(() => { if (input) input.focus(); }, 150);
};

window.closeTeacherGeminiKeyModal = function() {
  const modal = document.getElementById("teacherGeminiKeyModal");
  if (modal) modal.style.display = "none";
};

window.saveTeacherGeminiKey = function() {
  const input = document.getElementById("teacherGeminiKeyInput");
  const status = document.getElementById("teacherGeminiKeyStatus");
  const keyVal = (input ? input.value : "").trim();

  if (!keyVal || keyVal.length < 10) {
    if (status) {
      status.textContent = "⚠️ Vui lòng nhập Google Gemini API Key hợp lệ!";
      status.style.display = "block";
    }
    if (input) input.focus();
    return;
  }

  localStorage.setItem("ths_sang_gemini_api_key", keyVal);
  closeTeacherGeminiKeyModal();
  showToast("✅ Đã cập nhật và bảo mật Google Gemini API Key thành công!", "success");
};
