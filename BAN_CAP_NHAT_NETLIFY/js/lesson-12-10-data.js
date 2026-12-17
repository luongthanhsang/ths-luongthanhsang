/**
 * BÀI HỌC SỐ: BÀI 10. PHƯƠNG SAI VÀ ĐỘ LỆCH CHUẨN
 * Toán 12 - Tập 1 (Bộ sách Kết nối tri thức với cuộc sống - Trang 80 đến 84)
 * Biên soạn & Chuẩn hóa 5 Sao: ThS. Lương Thanh Sáng (THPT Nguyễn Văn Thoại, Thoại Sơn, An Giang)
 * ==========================================================================================
 */

window.LESSON_12_C3_B10_DATA = {
  id: "12-c3-b10",
  number: "Bài 10",
  title: "Phương sai và độ lệch chuẩn",
  isFeaturedLesson: true,
  isInteractiveDigitalLesson: true,

  // =======================================================================================
  // PHẦN I. LỜI CHÀO CỦA THẦY SÁNG (5% TIẾN TRÌNH)
  // =======================================================================================
  teacherWelcome: {
    greetingText: "Thầy Lương Thanh Sáng nồng nhiệt chào đón các em học sinh lớp 12 trở lại với bài học cuối cùng của Chương III! Ở Bài 9, chúng ta đã làm quen với Khoảng biến thiên $R$ và Khoảng tứ phân vị $\\Delta_Q$ để đo độ trải rộng của dữ liệu. Tuy nhiên, $R$ chỉ nhìn vào hai đầu mút còn $\\Delta_Q$ chỉ xét 50% phần giữa. Làm thế nào để tính toán độ phân tán có sự đóng góp của TẤT CẢ mọi phần tử xoay quanh giá trị trung bình $\\bar{x}$? Câu trả lời chính là Phương sai ($s^2$) và Độ lệch chuẩn ($s$) trong Bài 10 hôm nay — cặp thước đo quyền lực nhất dùng trong kiểm định chất lượng máy móc, đo lường rủi ro đầu tư tài chính và xuất hiện dày đặc trong đề thi Tốt nghiệp THPT 2026!",
    audioScript: "Thầy Lương Thanh Sáng nồng nhiệt chào đón các em học sinh lớp 12 trở lại với bài học cuối cùng của Chương 3! Ở Bài 9, chúng ta đã làm quen với Khoảng biến thiên R và Khoảng tứ phân vị delta Q để đo độ trải rộng của dữ liệu. Tuy nhiên, R chỉ nhìn vào hai đầu mút còn delta Q chỉ xét 50 phần trăm phần giữa. Làm thế nào để tính toán độ phân tán có sự đóng góp của tất cả mọi phần tử xoay quanh giá trị trung bình x ngang? Câu trả lời chính là Phương sai s bình và Độ lệch chuẩn s trong Bài 10 hôm nay, cặp thước đo quyền lực nhất dùng trong kiểm định chất lượng máy móc, đo lường rủi ro đầu tư tài chính và xuất hiện dày đặc trong đề thi Tốt nghiệp trung học phổ thông 2026!",
    audioUrl: "assets/audio/b12_10_welcome.mp3",
    buttonLabel: "Nghe lời chào truyền cảm hứng của Thầy Sáng",
    voiceLabel: "Giọng đọc AI của ThS. Lương Thanh Sáng"
  },

  // =======================================================================================
  // PHẦN II. MỤC TIÊU & YÊU CẦU CẦN ĐẠT (5% TIẾN TRÌNH)
  // =======================================================================================
  learningGoals: [
    "<strong>Về Công thức Toán học:</strong> Nắm vững và tính chính xác phương sai $s^2 = \\dfrac{1}{n}\\sum_{i=1}^k m_i(c_i - \\bar{x})^2 = \\dfrac{1}{n}\\sum_{i=1}^k m_i c_i^2 - \\bar{x}^2$, độ lệch chuẩn $s = \\sqrt{s^2}$, đồng thời phân biệt với phương sai mẫu hiệu chỉnh $\\hat{s}^2$ (chia cho $n - 1$).",
    "<strong>Về Ý nghĩa & Độ rủi ro:</strong> Hiểu $s$ có cùng đơn vị với số liệu; vận dụng $s$ để đánh giá độ ổn định trong sản xuất và mức độ rủi ro tài chính khi hai phương án có số trung bình ngang nhau.",
    "<strong>Về Tư duy Thống kê (Hệ số biến thiên $CV$):</strong> Nhận biết giới hạn khi so sánh hai mẫu có số trung bình $\\bar{x}$ chênh lệch quá lớn hoặc khác đơn vị đo, biết dùng Hệ số biến thiên $CV = \\dfrac{s}{\\bar{x}}$.",
    "<strong>Về Năng lực Số & Bấm máy (TT 02/2025):</strong> Thành thạo đọc dòng $\\sigma^2x$ và $\\sigma x$ trên Casio fx-580VN X và Vinacal 680EX Plus, tránh nhầm lẫn tai hại với $s^2x$ và $sx$."
  ],
  goalsAudioScript: "Phần 2: Mục tiêu và yêu cầu cần đạt của Bài 10 Phương sai và độ lệch chuẩn. Sau bài học này, các em cần nắm vững bốn trọng tâm chuẩn chương trình giáo dục phổ thông 2018. Thứ nhất, tính thành thạo phương sai s bình, độ lệch chuẩn s bằng căn bậc hai của phương sai và phân biệt với đại lượng mẫu hiệu chỉnh s mũ bình chia cho n trừ 1. Thứ hai, hiểu độ lệch chuẩn có cùng đơn vị đo với dữ liệu để đánh giá độ ổn định sản xuất và rủi ro đầu tư tài chính. Thứ ba, nhận biết khi nào không được dùng độ lệch chuẩn để so sánh trực tiếp mà phải dùng hệ số biến thiên CV bằng s chia x ngang. Thứ tư, bấm máy tính Casio 580VN X và Vinacal 680EX Plus thật chuẩn, luôn đọc dòng xích ma bình phương x và xích ma x.",
  goalsAudioUrl: "assets/audio/b12_10_goals.mp3",
  goalsButtonLabel: "Nghe thầy Sáng tóm tắt mục tiêu bài học",

  // =======================================================================================
  // PHẦN III. TIẾN TRÌNH BÀI HỌC ĐA PHƯƠNG TIỆN TƯƠNG TÁC (70% TIẾN TRÌNH)
  // =======================================================================================
  hook: {
    title: "Tình huống mở đầu: Kiểm định độ ổn định của máy đo độ ẩm (SGK tr. 80)",
    story: "Để xác định độ ổn định của một chiếc <strong>máy đo độ ẩm không khí</strong> trong phòng thí nghiệm, kỹ thuật viên dùng máy đó để đo liên tiếp $20$ lần. Quy chuẩn kỹ thuật quy định: <em>nếu độ lệch chuẩn $s$ của mẫu số liệu đo lớn hơn $0{,}15\\%$ thì máy đo bị mất ổn định và phải đưa đi sửa chữa</em>. Bảng kết quả đo ghép nhóm thu được như sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:12px 0;\"><table style=\"width:100%; max-width:640px; border-collapse:collapse; margin:auto; text-align:center; border:1.5px solid #94a3b8; background:#fff;\"><tr style=\"background:#eff6ff; color:#1e3a8a;\"><th style=\"border:1px solid #cbd5e1; padding:8px;\">Độ ẩm ($\\%$)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">$[52; 52{,}1)$</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">$[52{,}1; 52{,}2)$</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">$[52{,}2; 52{,}3)$</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">$[52{,}3; 52{,}4)$</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">$[52{,}4; 52{,}5)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:8px; font-weight:700; color:#2563eb;\">Tần số ($n=20$)</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">1</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">5</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">4</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">2</td></tr></table></div><strong>Câu hỏi dẫn nhập:</strong> Liệu chiếc máy đo độ ẩm này có cần phải đưa đi sửa chữa hay vẫn đạt chuẩn ổn định? Hãy cùng khám phá công thức tính phương sai và độ lệch chuẩn để đưa ra phán quyết chính xác!",
    illustrationSvg: `<div class="tikz-svg-wrap" style="text-align: center; margin: 16px 0;">
  <svg viewBox="0 0 700 260" style="max-width: 680px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 14px; border: 1.5px solid #2563eb; box-shadow: 0 6px 18px rgba(37, 99, 235, 0.1);">
    <defs>
      <marker id="arr-b10-hook" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
      </marker>
    </defs>
    <rect x="0" y="0" width="700" height="36" rx="12" fill="#eff6ff"/>
    <text x="350" y="23" text-anchor="middle" font-family="'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="bold" fill="#1e3a8a">PHÂN BỐ 20 LẦN ĐO ĐỘ ẨM KHÔNG KHÍ &amp; NGƯỠNG KIỂM ĐỊNH s ≤ 0,15%</text>

    <!-- Trục biểu đồ cột bên trái -->
    <line x1="65" y1="205" x2="430" y2="205" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-b10-hook)"/>
    <line x1="75" y1="212" x2="75" y2="54" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-b10-hook)"/>
    <text x="64" y="60" text-anchor="end" font-size="11" font-weight="bold" fill="#1e293b">Tần số</text>
    <text x="424" y="222" font-size="11" font-weight="bold" fill="#1e293b">Độ ẩm (%)</text>

    <!-- 5 cột: 1, 5, 8, 4, 2 (16px / đơn vị) -->
    <rect x="92" y="189" width="54" height="16" rx="3" fill="#93c5fd" stroke="#2563eb"/>
    <text x="119" y="183" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e40af">1</text>

    <rect x="156" y="125" width="54" height="80" rx="3" fill="#60a5fa" stroke="#2563eb"/>
    <text x="183" y="119" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e40af">5</text>

    <rect x="220" y="77" width="54" height="128" rx="3" fill="#2563eb" stroke="#1d4ed8"/>
    <text x="247" y="71" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e3a8a">8</text>

    <rect x="284" y="141" width="54" height="64" rx="3" fill="#60a5fa" stroke="#2563eb"/>
    <text x="311" y="135" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e40af">4</text>

    <rect x="348" y="173" width="54" height="32" rx="3" fill="#93c5fd" stroke="#2563eb"/>
    <text x="375" y="167" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e40af">2</text>

    <!-- Vạch trung bình -->
    <line x1="248" y1="60" x2="248" y2="210" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="5 3"/>
    <text x="248" y="53" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#b45309">Tâm phân bố x̄ ≈ 52,255%</text>

    <!-- Nhãn trục hoành -->
    <text x="119" y="220" text-anchor="middle" font-size="10" fill="#334155">[52;52,1)</text>
    <text x="183" y="220" text-anchor="middle" font-size="10" fill="#334155">[52,1;52,2)</text>
    <text x="247" y="220" text-anchor="middle" font-size="10" fill="#334155">[52,2;52,3)</text>
    <text x="311" y="220" text-anchor="middle" font-size="10" fill="#334155">[52,3;52,4)</text>
    <text x="375" y="220" text-anchor="middle" font-size="10" fill="#334155">[52,4;52,5)</text>

    <!-- Hộp quyết định bên phải -->
    <rect x="448" y="54" width="232" height="186" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="564" y="78" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e293b">QUY CHUẨN KIỂM ĐỊNH</text>
    <line x1="468" y1="88" x2="660" y2="88" stroke="#cbd5e1"/>
    <rect x="466" y="102" width="196" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="564" y="122" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#15803d">Nếu s ≤ 0,15%</text>
    <text x="564" y="139" text-anchor="middle" font-size="11" fill="#166534">Máy đo đạt chuẩn ổn định</text>

    <rect x="466" y="160" width="196" height="46" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
    <text x="564" y="180" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#b91c1c">Nếu s &gt; 0,15%</text>
    <text x="564" y="197" text-anchor="middle" font-size="11" fill="#991b1b">Đưa máy đi sửa chữa!</text>
    <text x="564" y="226" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563eb">Độ lệch chuẩn s = ?%</text>
  </svg>
</div>`,
    illustrationCaption: "Biểu đồ 20 lần đo độ ẩm không khí tại phòng thí nghiệm và quy chuẩn kiểm định độ ổn định (SGK tr. 80)",
    question: "Tại sao để kết luận máy đo độ ẩm có cần sửa chữa hay không, ta lại dùng tiêu chuẩn trên độ lệch chuẩn $s$ chứ không phải chỉ nhìn vào khoảng biến thiên $R = 52{,}5 - 52 = 0{,}5\\%$?",
    audioScript: "Chào mừng các em đến với Tình huống mở đầu của Bài 10 sách giáo khoa Kết nối tri thức trang 80. Kỹ thuật viên dùng một máy đo độ ẩm không khí để đo 20 lần. Tiêu chuẩn kiểm định đặt ra là nếu độ lệch chuẩn s lớn hơn 0 phẩy 15 phần trăm thì máy phải đem đi sửa chữa. Quan sát biểu đồ cột, phần lớn kết quả tập trung dày đặc ở cột giữa từ 52 phẩy 2 đến 52 phẩy 3 phần trăm, rất gần số trung bình x ngang. Nếu ta chỉ dùng khoảng biến thiên R thì nó ra 0 phẩy 5 phần trăm nhưng lại bỏ quên mật độ tập trung ở vùng giữa. Vậy làm sao tính chính xác độ lệch chuẩn s để trả lời xem máy này còn tốt hay phải sửa? Chúng ta hãy tìm công thức ở Mục 1 nhé!",
    audioUrl: "assets/audio/b12_10_hook.mp3",
    buttonLabel: "Nghe thầy Sáng giảng bài toán dẫn nhập",
    voiceLabel: "Giọng đọc AI của ThS. Lương Thanh Sáng",
    checkpoints: [
      {
        id: "poi-12-10-hook-1",
        time: 0.35,
        title: "Điểm dừng 1 (35%): Ngưỡng kiểm định máy đo",
        question: "Theo quy chuẩn tình huống mở đầu (SGK tr. 80), máy đo độ ẩm sẽ phải đưa đi sửa chữa khi nào?",
        options: [
          "Khi số trung bình nhỏ hơn $52\\%$",
          "Khi độ lệch chuẩn $s > 0{,}15\\%$",
          "Khi khoảng biến thiên $R > 0{,}15\\%$",
          "Khi tần số lớn nhất nhỏ hơn $10$"
        ],
        correctIndex: 1,
        explain: "Chính xác! Tiêu chuẩn kiểm định dựa trực tiếp vào độ lệch chuẩn $s$: nếu $s > 0{,}15\\%$ thì cần đưa máy đi sửa chữa."
      },
      {
        id: "poi-12-10-hook-2",
        time: 0.70,
        title: "Điểm dừng 2 (70%): Vai trò của dữ liệu vùng trung tâm",
        question: "Vì sao $s$ đánh giá độ ổn định của $20$ phép đo toàn diện hơn $R$?",
        options: [
          "Vì $s$ chỉ dùng nhóm đầu và nhóm cuối",
          "Vì $s$ tính đến độ lệch của mọi nhóm xung quanh số trung bình $\\bar{x}$",
          "Vì $s$ luôn bằng khoảng tứ phân vị $\\Delta_Q$",
          "Vì $s$ không cần biết tần số các nhóm"
        ],
        correctIndex: 1,
        explain: "Tuyệt vời! Khác với $R$ chỉ xét 2 đầu mút, phương sai và độ lệch chuẩn sử dụng toàn bộ tần số và giá trị đại diện của tất cả các nhóm."
      }
    ]
  },

  sections: [
    // -----------------------------------------------------------------------------------
    // MỤC 1: PHƯƠNG SAI VÀ ĐỘ LỆCH CHUẨN (GỒM 2 TIỂU MỤC 1a, 1b TÁCH BIỆT ĐỘC LẬP)
    // -----------------------------------------------------------------------------------
    {
      num: "1",
      title: "PHƯƠNG SAI VÀ ĐỘ LỆCH CHUẨN",
      subsections: [
        // ---------------------------------------------------------------------------------
        // TIỂU MỤC 1a
        // ---------------------------------------------------------------------------------
        {
          key: "a",
          title: "Công thức Phương sai $s^2$, Độ lệch chuẩn $s$ và Cách tính rút gọn",
          summary: "Nắm chắc công thức định nghĩa, công thức tính nhanh s² = (1/n)∑mᵢcᵢ² - x̄², căn bậc hai s = √(s²) và đại lượng hiệu chỉnh ŝ².",
          audioScript: "Bây giờ chúng ta vào Mục 1, Tiểu mục 1a: Công thức Phương sai và Độ lệch chuẩn của mẫu số liệu ghép nhóm. Trước hết, trên mỗi nhóm từ a i đến a i cộng 1 có tần số m i, các em tính giá trị đại diện c i bằng a i cộng a i cộng 1 chia 2, rồi tính số trung bình cộng x ngang. Khi đó, phương sai của mẫu số liệu ghép nhóm, ký hiệu s bình phương, bằng trung bình cộng của tổng m i nhân với bình phương hiệu c i trừ x ngang. Trong thực hành tính tay, công thức rút gọn s bình phương bằng 1 phần n nhân tổng m i nhân c i bình phương rồi trừ đi bình phương của x ngang thường nhanh và đỡ sai số nhất. Sau khi có phương sai s bình, các em lấy căn bậc hai số học sẽ được độ lệch chuẩn s. Điểm rất đáng chú ý là độ lệch chuẩn s luôn có cùng đơn vị đo với mẫu số liệu ban đầu, và luôn không âm. Ngoài ra, trong một số giáo trình thống kê suy diễn, người ta còn dùng đại lượng hiệu chỉnh s mũ bình chia cho mẫu số là n trừ 1 thay vì n.",
          audioUrl: "assets/audio/b12_10_sec1a.mp3",
          buttonLabel: "Nghe thầy Sáng giảng mục 1a",
          contentHtml: `
            <div class="sub-theory-block" style="text-align: justify;">
              <div style="background: #eff6ff; border-left: 4px solid #2563eb; padding: 14px 18px; border-radius: 10px; margin-bottom: 14px;">
                <p style="margin: 0 0 8px 0;"><strong style="color: #1d4ed8;">1. Bước chuẩn bị – Giá trị đại diện $c_i$ và Số trung bình $\\bar{x}$:</strong></p>
                <p style="margin: 4px 0;">Cho mẫu số liệu ghép nhóm gồm $k$ nhóm $\\left[a_1; a_2\\right), \\dots, \\left[a_k; a_{k+1}\\right)$ với tần số $m_1, \\dots, m_k$ và cỡ mẫu $n = m_1 + \\dots + m_k$.</p>
                <ul style="margin: 6px 0 0 20px; line-height: 1.7;">
                  <li><strong>Giá trị đại diện</strong> mỗi nhóm: $c_i = \\dfrac{a_i + a_{i+1}}{2}$ (còn ký hiệu $x_i$ trong SGK).</li>
                  <li><strong>Số trung bình</strong> mẫu ghép nhóm: $\\bar{x} = \\dfrac{m_1 c_1 + m_2 c_2 + \\dots + m_k c_k}{n}$.</li>
                </ul>
              </div>

              <div style="background: #f0fdf4; border-left: 4px solid #16a34a; padding: 14px 18px; border-radius: 10px; margin: 14px 0;">
                <p style="margin: 0 0 8px 0;"><strong style="color: #15803d;">2. Định nghĩa Phương sai $s^2$ &amp; Độ lệch chuẩn $s$ (SGK tr. 80):</strong></p>
                <ul style="margin: 4px 0 6px 20px; line-height: 1.7;">
                  <li><strong>Phương sai ($s^2$):</strong>
                  $$s^2 = \\dfrac{1}{n}\\sum_{i=1}^{k} m_i\\left(c_i - \\bar{x}\\right)^2 = \\dfrac{1}{n}\\sum_{i=1}^{k} m_i c_i^2 - \\left(\\bar{x}\\right)^2.$$</li>
                  <li><strong>Độ lệch chuẩn ($s$):</strong> là căn bậc hai số học của phương sai:
                  $$s = \\sqrt{s^2} \\ge 0.$$</li>
                  <li><strong>Chú ý đơn vị &amp; Đại lượng mẫu hiệu chỉnh (SGK tr. 81):</strong> Độ lệch chuẩn $s$ có <strong>cùng đơn vị đo</strong> với đơn vị của mẫu số liệu (trong khi $s^2$ mang đơn vị bình phương). Một số tài liệu còn dùng $\\hat{s}^2 = \\dfrac{1}{n-1}\\sum_{i=1}^k m_i\\left(c_i - \\bar{x}\\right)^2$ và $\\hat{s} = \\sqrt{\\hat{s}^2}$ (luôn có $\\hat{s}^2 > s^2$).</li>
                </ul>
              </div>

              <div class="tikz-svg-wrap" style="text-align: center; margin: 16px 0;">
                <svg viewBox="0 0 680 200" style="max-width: 660px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1.5px solid #cbd5e1; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);">
                  <rect x="0" y="0" width="680" height="32" rx="10" fill="#eff6ff"/>
                  <text x="340" y="21" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e3a8a">CƠ CHẾ ĐO ĐỘ PHÂN TÁN QUANH SỐ TRUNG BÌNH x̄ CỦA PHƯƠNG SAI s²</text>

                  <!-- Trục ngang với trung bình x_bar ở giữa (x=340) -->
                  <line x1="60" y1="145" x2="620" y2="145" stroke="#1e293b" stroke-width="2"/>
                  <line x1="340" y1="52" x2="340" y2="160" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="5 3"/>
                  <circle cx="340" cy="145" r="5" fill="#f59e0b"/>
                  <text x="340" y="176" text-anchor="middle" font-size="12" font-weight="bold" fill="#b45309">x̄ (Tâm cân bằng)</text>

                  <!-- Các giá trị đại diện c1, c2, c3, c4 -->
                  <circle cx="135" cy="145" r="5" fill="#2563eb"/>
                  <text x="135" y="166" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">c₁</text>
                  <circle cx="245" cy="145" r="5" fill="#2563eb"/>
                  <text x="245" y="166" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">c₂</text>
                  <circle cx="445" cy="145" r="5" fill="#16a34a"/>
                  <text x="445" y="166" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#15803d">c₃</text>
                  <circle cx="555" cy="145" r="5" fill="#16a34a"/>
                  <text x="555" y="166" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#15803d">c₄</text>

                  <!-- Mũi tên khoảng cách tới x_bar -->
                  <line x1="135" y1="84" x2="338" y2="84" stroke="#2563eb" stroke-width="1.8"/>
                  <line x1="135" y1="78" x2="135" y2="140" stroke="#93c5fd" stroke-dasharray="3 2"/>
                  <text x="236" y="77" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1d4ed8">|c₁ − x̄| (bình phương lên để không triệt tiêu dấu)</text>

                  <line x1="245" y1="112" x2="338" y2="112" stroke="#2563eb" stroke-width="1.8"/>
                  <line x1="245" y1="106" x2="245" y2="140" stroke="#93c5fd" stroke-dasharray="3 2"/>
                  <text x="292" y="106" text-anchor="middle" font-size="10" fill="#1d4ed8">|c₂ − x̄|</text>

                  <line x1="342" y1="112" x2="445" y2="112" stroke="#16a34a" stroke-width="1.8"/>
                  <line x1="445" y1="106" x2="445" y2="140" stroke="#86efac" stroke-dasharray="3 2"/>
                  <text x="394" y="106" text-anchor="middle" font-size="10" fill="#15803d">|c₃ − x̄|</text>

                  <line x1="342" y1="84" x2="555" y2="84" stroke="#16a34a" stroke-width="1.8"/>
                  <line x1="555" y1="78" x2="555" y2="140" stroke="#86efac" stroke-dasharray="3 2"/>
                  <text x="450" y="77" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#15803d">Lấy căn √(s²) → đưa về đúng đơn vị dữ liệu!</text>

                  <text x="340" y="194" text-anchor="middle" font-size="10.8" font-weight="bold" fill="#334155">Mẹo: Tần số mᵢ càng lớn ở xa x̄ thì phương sai s² và độ lệch chuẩn s càng lớn.</text>
                </svg>
              </div>
            </div>
          `,
          workedExample: {
            title: "Ví dụ mẫu (Ví dụ 1 SGK tr. 81)",
            problem: "Người ta theo dõi sự thay đổi cân nặng (kg) sau ba tháng áp dụng chế độ ăn kiêng của một số người nam và nữ:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:580px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:6px;\">Thay đổi cân nặng (kg)</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[-1; 0)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[0; 1)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[1; 2)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[2; 3)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[3; 4)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Số người nam ($n_1=15$)</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">2</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">3</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">5</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">3</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">2</td></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Số người nữ ($n_2=30$)</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">2</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">7</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">12</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">7</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">2</td></tr></table></div>Tính số trung bình, phương sai, độ lệch chuẩn và nhận xét về sự thay đổi cân nặng của người nam và người nữ.",
            solution: `
              <p><strong>1. Giá trị đại diện các nhóm:</strong> $-0{,}5;\\ 0{,}5;\\ 1{,}5;\\ 2{,}5;\\ 3{,}5$.</p>
              <p><strong>2. Đối với người nam ($n_1 = 15$):</strong></p>
              <ul style="margin: 4px 0 8px 20px; line-height: 1.7;">
                <li>Số trung bình: $\\bar{x}_1 = \\dfrac{1}{15}\\left[2\\cdot(-0{,}5) + 3\\cdot 0{,}5 + 5\\cdot 1{,}5 + 3\\cdot 2{,}5 + 2\\cdot 3{,}5\\right] = 1{,}5\\text{ (kg)}$.</li>
                <li>Phương sai: $s_1^2 = \\dfrac{1}{15}\\left[2\\cdot(-0{,}5)^2 + 3\\cdot 0{,}5^2 + 5\\cdot 1{,}5^2 + 3\\cdot 2{,}5^2 + 2\\cdot 3{,}5^2\\right] - 1{,}5^2 = \\dfrac{22}{15} \\approx 1{,}47$.</li>
                <li>Độ lệch chuẩn: $s_1 = \\sqrt{\\dfrac{22}{15}} \\approx 1{,}21\\text{ (kg)}$.</li>
              </ul>
              <p><strong>3. Đối với người nữ ($n_2 = 30$):</strong></p>
              <ul style="margin: 4px 0 8px 20px; line-height: 1.7;">
                <li>Số trung bình: $\\bar{x}_2 = \\dfrac{1}{30}\\left[2\\cdot(-0{,}5) + 7\\cdot 0{,}5 + 12\\cdot 1{,}5 + 7\\cdot 2{,}5 + 2\\cdot 3{,}5\\right] = 1{,}5\\text{ (kg)}$.</li>
                <li>Phương sai và độ lệch chuẩn: $s_2^2 = \\dfrac{1}{30}\\left[2\\cdot(-0{,}5)^2 + 7\\cdot 0{,}5^2 + 12\\cdot 1{,}5^2 + 7\\cdot 2{,}5^2 + 2\\cdot 3{,}5^2\\right] - 1{,}5^2 = 1 \\Rightarrow s_2 = 1\\text{ (kg)}$.</li>
              </ul>
              <p style="margin-bottom: 0;"><strong>Nhận xét:</strong> Trung bình thay đổi cân nặng ở nam và nữ đều là $1{,}5\\text{ kg}$, nhưng do $s_2 = 1 < 1{,}21 \\approx s_1$ nên sự biến động về thay đổi cân nặng của <strong>người nữ ít phân tán (đồng đều) hơn</strong> so với người nam.</p>
            `,
            teacherGuidance: "Nhìn nhanh tính đối xứng: cả nam và nữ đều đối xứng qua nhóm $[1; 2)$ có điểm giữa $1{,}5$ nên ta đoán trước ngay $\\bar{x}_1 = \\bar{x}_2 = 1{,}5$!"
          },
          practiceProblem: {
            title: "Bài Luyện tập tương tự (Luyện tập SGK tr. 82)",
            problem: "Một vận động viên luyện tập chạy cự li $100$ mét đã ghi lại kết quả luyện tập như bảng sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:540px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:6px;\">Thời gian (giây)</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[10{,}2; 10{,}4)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[10{,}4; 10{,}6)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[10{,}6; 10{,}8)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[10{,}8; 11)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Tần số ($n=20$)</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">3</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">7</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">2</td></tr></table></div>Tìm phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm này (làm tròn đến hàng phần nghìn).",
            hint: "Tính $4$ giá trị đại diện $10{,}3;\\ 10{,}5;\\ 10{,}7;\\ 10{,}9$, tính $\\bar{x} = 10{,}59$, rồi áp dụng công thức $s^2 = \\dfrac{1}{n}\\sum m_i c_i^2 - \\bar{x}^2$.",
            solution: `
              <p>Cỡ mẫu $n = 3 + 7 + 8 + 2 = 20$. Giá trị đại diện lần lượt là $10{,}3;\\ 10{,}5;\\ 10{,}7;\\ 10{,}9$.</p>
              <p>Số trung bình: $\\bar{x} = \\dfrac{3\\cdot 10{,}3 + 7\\cdot 10{,}5 + 8\\cdot 10{,}7 + 2\\cdot 10{,}9}{20} = 10{,}59\\text{ (giây)}$.</p>
              <p>Phương sai:
              $$s^2 = \\dfrac{1}{20}\\left(3\\cdot 10{,}3^2 + 7\\cdot 10{,}5^2 + 8\\cdot 10{,}7^2 + 2\\cdot 10{,}9^2\\right) - 10{,}59^2 = 0{,}0299.$$</p>
              <p>Độ lệch chuẩn: $s = \\sqrt{0{,}0299} \\approx 0{,}173\\text{ (giây)}$. Điều này cho thấy thành tích chạy $100$ mét của vận động viên tập trung khá sát quanh mức trung bình $10{,}59$ giây.</p>
            `
          },
          checkpoints: [
            {
              id: "poi-12-10-1a-1",
              time: 0.35,
              title: "Điểm dừng 1 (35%): Công thức rút gọn phương sai",
              question: "Công thức rút gọn dùng để tính nhanh phương sai $s^2$ của mẫu số liệu ghép nhóm là:",
              options: [
                "$s^2 = \\dfrac{1}{n}\\sum_{i=1}^k m_i c_i^2 - \\bar{x}$",
                "$s^2 = \\dfrac{1}{n}\\sum_{i=1}^k m_i c_i^2 - \\left(\\bar{x}\\right)^2$",
                "$s^2 = \\sqrt{\\dfrac{1}{n}\\sum_{i=1}^k m_i c_i^2 - \\left(\\bar{x}\\right)^2}$",
                "$s^2 = \\dfrac{1}{n}\\sum_{i=1}^k c_i^2 - \\left(\\bar{x}\\right)^2$"
              ],
              correctIndex: 1,
              explain: "Chính xác! Phải có tần số $m_i$ nhân với $c_i^2$ và trừ đi $\\left(\\bar{x}\\right)^2$: $s^2 = \\dfrac{1}{n}\\sum_{i=1}^k m_i c_i^2 - \\left(\\bar{x}\\right)^2$."
            },
            {
              id: "poi-12-10-1a-2",
              time: 0.70,
              title: "Điểm dừng 2 (70%): Đơn vị đo của Độ lệch chuẩn",
              question: "Một mẫu số liệu đo chiều cao có đơn vị là xăng-ti-mét (cm) và phương sai bằng $16$. Độ lệch chuẩn $s$ của mẫu này là bao nhiêu?",
              options: [
                "$4\\text{ cm}^2$",
                "$4\\text{ cm}$",
                "$16\\text{ cm}$",
                "$256\\text{ cm}$"
              ],
              correctIndex: 1,
              explain: "Tuyệt vời! Độ lệch chuẩn $s = \\sqrt{16} = 4$ và luôn mang cùng đơn vị đo (cm) với dữ liệu ban đầu."
            }
          ]
        },

        // ---------------------------------------------------------------------------------
        // TIỂU MỤC 1b
        // ---------------------------------------------------------------------------------
        {
          key: "b",
          title: "Ý nghĩa thống kê & Kỹ thuật bấm máy Casio 580 / Vinacal 680 ($\\sigma x$ vs $sx$)",
          summary: "Bấm chuẩn x̄, s², s trên Casio fx-580VN X bằng MENU 6-1, luôn chọn dòng σ²x và σx (chia n) thay vì s²x và sx (chia n-1).",
          audioScript: "Bây giờ thầy trò ta sang Tiểu mục 1b: Ý nghĩa thống kê và Kỹ thuật bấm máy tính chuẩn xác 100 phần trăm cho Phương sai và Độ lệch chuẩn. Khác với tứ phân vị phải nội suy trên đoạn, phương sai s bình phương và độ lệch chuẩn s được định nghĩa trực tiếp qua giá trị đại diện c i và tần số m i! Do đó, cả máy Casio fx 580 VN X lẫn Vinacal 680 EX Plus đều tính đúng tuyệt đối x ngang, s bình phương và s chỉ trong vài giây. Tuy nhiên, có một cái bẫy cực kỳ nguy hiểm trên màn hình máy tính mà rất nhiều học sinh hay bấm nhầm: trên kết quả OPTN, máy hiện cả hai dòng là xích ma bình phương x, xích ma x và s bình phương x, s x. Thầy nhắc kỹ các em phải chọn dòng ký hiệu Hy Lạp xích ma bình phương x cho phương sai s bình và xích ma x cho độ lệch chuẩn s, bởi vì dòng xích ma chia cho n đúng theo định nghĩa sách giáo khoa, còn dòng s x chia cho n trừ 1 dùng cho đại lượng hiệu chỉnh!",
          audioUrl: "assets/audio/b12_10_sec1b.mp3",
          buttonLabel: "Nghe thầy Sáng giảng mục 1b",
          contentHtml: `
            <div class="sub-theory-block" style="text-align: justify;">
              <p><strong style="color: #2563eb;">1. Ý nghĩa của Phương sai và Độ lệch chuẩn (SGK tr. 81):</strong></p>
              <ul style="margin: 6px 0 12px 20px; line-height: 1.7;">
                <li>Phương sai và độ lệch chuẩn của mẫu ghép nhóm là <strong>xấp xỉ</strong> cho phương sai và độ lệch chuẩn của mẫu số liệu gốc.</li>
                <li>Dùng để <strong>đo mức độ phân tán của mẫu số liệu quanh số trung bình $\\bar{x}$</strong>: $s^2$ và $s$ càng lớn thì các phần tử càng phân tán (kém đồng đều), ngược lại $s$ càng nhỏ thì dữ liệu càng co cụm sát quanh $\\bar{x}$.</li>
                <li><strong>Lưu ý:</strong> Vì dùng $c_i$ nhân với $(c_i - \\bar{x})^2$, nên $s^2$ và $s$ <strong>chịu ảnh hưởng mạnh nếu mẫu có giá trị ngoại lai</strong> (khác với $\\Delta_Q$).</li>
              </ul>

              <div style="background: #fffbeb; border-left: 4px solid #f59e0b; padding: 14px 18px; border-radius: 10px; margin: 14px 0;">
                <p style="margin: 0 0 8px 0;"><strong style="color: #b45309;">2. Quy trình bấm Casio fx-580VN X (Cho kết quả ĐÚNG TUYỆT ĐỐI cho $\\bar{x}, s^2, s$):</strong></p>
                <ol style="margin: 4px 0 8px 20px; line-height: 1.7;">
                  <li>Bật tần số: <code>SHIFT</code> $\\to$ <code>MENU</code> $\\to$ <code>↓</code> $\\to$ <code>3</code> $\\to$ <code>1: On</code>.</li>
                  <li>Vào Thống kê 1 biến: <code>MENU</code> $\\to$ <code>6</code> $\\to$ <code>1: 1-Variable</code>.</li>
                  <li>Nhập cột <code>x</code> là giá trị đại diện $c_i = \\dfrac{a_i + a_{i+1}}{2}$; cột <code>Freq</code> là tần số $m_i$. Nhấn <code>AC</code> rồi chọn <code>OPTN</code> $\\to$ <code>2: 1-Variable Calc</code>.</li>
                  <li><strong>Đọc đúng ký hiệu trên màn hình (Tuyệt đối KHÔNG nhầm!):</strong>
                    <br>• Số trung bình $\\bar{x}$: đọc ở dòng <code>x̄</code>.
                    <br>• Phương sai $s^2$ (SGK chia cho $n$): đọc ở dòng <strong style="color: #15803d;"><code>σ²x</code></strong> (<em>KHÔNG đọc <code>s²x</code> vì đó là $\\hat{s}^2$ chia $n-1$</em>!).
                    <br>• Độ lệch chuẩn $s$ (SGK chia cho $n$): đọc ở dòng <strong style="color: #15803d;"><code>σx</code></strong> (<em>KHÔNG đọc <code>sx</code></em>!).</li>
                </ol>
              </div>

              <div class="tikz-svg-wrap" style="text-align: center; margin: 16px 0;">
                <svg viewBox="0 0 680 180" style="max-width: 660px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1.5px solid #cbd5e1; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);">
                  <rect x="0" y="0" width="680" height="32" rx="10" fill="#fffbeb"/>
                  <text x="340" y="21" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#92400e">SOI MÀN HÌNH CASIO 580 / VINACAL 680: CHỌN ĐÚNG DÒNG σ²x VÀ σx</text>

                  <!-- Mô phỏng màn hình Casio bên trái -->
                  <rect x="30" y="46" width="290" height="118" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
                  <rect x="44" y="58" width="262" height="94" rx="4" fill="#ecfdf5"/>
                  <text x="54" y="76" font-family="monospace" font-size="12" fill="#1e293b">x̄   = 29.25</text>
                  <rect x="48" y="83" width="252" height="18" rx="3" fill="#bbf7d0"/>
                  <text x="54" y="96" font-family="monospace" font-size="12" font-weight="bold" fill="#166534">σ²x = 23.1875  &lt;-- Phương sai s²</text>
                  <rect x="48" y="104" width="252" height="18" rx="3" fill="#bbf7d0"/>
                  <text x="54" y="117" font-family="monospace" font-size="12" font-weight="bold" fill="#166534">σx  = 4.8153   &lt;-- Độ lệch s</text>
                  <rect x="48" y="126" width="252" height="18" rx="3" fill="#fee2e2"/>
                  <text x="54" y="139" font-family="monospace" font-size="12" fill="#b91c1c">s²x = 24.4079  (Chia n-1 = ŝ²!)</text>

                  <!-- Ghi chú phân biệt bên phải -->
                  <rect x="342" y="46" width="310" height="118" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
                  <text x="497" y="69" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">QUY TẮC PHÂN BIỆT NHANH</text>
                  <text x="358" y="92" font-size="11.5" font-weight="bold" fill="#15803d">• Đề bài SGK hỏi s², s (chuẩn):</text>
                  <text x="368" y="109" font-size="11" fill="#334155">Đọc dòng σ²x và σx (mẫu số chia n)</text>
                  <text x="358" y="131" font-size="11.5" font-weight="bold" fill="#dc2626">• Đề bài hỏi ŝ², ŝ (hiệu chỉnh):</text>
                  <text x="368" y="148" font-size="11" fill="#334155">Đọc dòng s²x và sx (mẫu số chia n-1)</text>
                </svg>
              </div>
            </div>
          `,
          workedExample: {
            title: "Ví dụ mẫu (Ví dụ 1 thực hành bấm máy – Chuyên đề Thầy Sáng tr. 6)",
            problem: "Cho bảng thống kê tuổi thọ (tháng) của $20$ bóng đèn LED như sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:540px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:6px;\">Tuổi thọ (tháng)</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[20; 25)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[25; 30)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[30; 35)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[35; 40)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Số bóng đèn</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">4</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">5</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">3</td></tr></table></div>Hãy sử dụng Casio fx-580VN X (và đối chiếu công thức) để tìm $\\bar{x}, s^2, s$ (làm tròn đến $2$ chữ số thập phân).",
            solution: `
              <p><strong>1. Tính giá trị đại diện các nhóm:</strong> $22{,}5;\\ 27{,}5;\\ 32{,}5;\\ 37{,}5$ ($n = 20$).</p>
              <p><strong>2. Thao tác trên Casio fx-580VN X:</strong></p>
              <ul style="margin: 4px 0 8px 20px; line-height: 1.7;">
                <li>Bật cột tần số (<code>SHIFT MENU ↓ 3 1</code>), vào <code>MENU 6 1</code>.</li>
                <li>Nhập cột <code>x</code>: $22{,}5;\\ 27{,}5;\\ 32{,}5;\\ 37{,}5$ và cột <code>Freq</code>: $4;\\ 8;\\ 5;\\ 3$.</li>
                <li>Bấm <code>AC</code> $\\to$ <code>OPTN</code> $\\to$ <code>2</code>, đọc kết quả trên màn hình:
                $$\\bar{x} = 29{,}25\\text{ (tháng)}; \\qquad s^2 = \\sigma^2x = 23{,}1875 \\approx 23{,}19; \\qquad s = \\sigma x \\approx 4{,}82\\text{ (tháng)}.$$</li>
              </ul>
              <p style="margin-bottom: 0;"><em>Kiểm chứng bằng tay:</em> $s^2 = \\dfrac{1}{20}(4\\cdot 22{,}5^2 + 8\\cdot 27{,}5^2 + 5\\cdot 32{,}5^2 + 3\\cdot 37{,}5^2) - 29{,}25^2 = 878{,}75 - 855{,}5625 = 23{,}1875$ (trùng khớp $100\\%$ với dòng <code>σ²x</code>).</p>
            `,
            teacherGuidance: "Khác với $Q_1, Q_3$, các em hãy tự tin bấm thẳng `MENU 6 1` cho $s^2$ và $s$ trên Casio 580VN X, chỉ cần nhớ đúng 2 chữ Hy Lạp $\\sigma^2x$ và $\\sigma x$!"
          },
          practiceProblem: {
            title: "Bài Luyện tập tương tự (Bài 3.6 SGK tr. 84)",
            problem: "Một nhóm $20$ học sinh dùng một thiết bị đo đường kính (đơn vị: $\\mu\\text{m}$) của một nhân tế bào cho kết quả như sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:520px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:6px;\">Kết quả đo ($\\mu\\text{m}$)</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[4{,}5; 5)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[5; 5{,}5)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[5{,}5; 6)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[6; 6{,}5)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Số học sinh</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">3</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">7</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">2</td></tr></table></div>a) Tính số trung bình và độ lệch chuẩn của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm).<br>b) Số trung bình và độ lệch chuẩn cho biết thông tin gì?",
            hint: "Giá trị đại diện là $4{,}75;\\ 5{,}25;\\ 5{,}75;\\ 6{,}25$. Nhập vào Casio 580 và đọc dòng `x̄` và `σx`.",
            solution: `
              <p><strong>a)</strong> Cỡ mẫu $n = 20$. Các giá trị đại diện là $4{,}75;\\ 5{,}25;\\ 5{,}75;\\ 6{,}25$.</p>
              <p>• Số trung bình: $\\bar{x} = \\dfrac{3\\cdot 4{,}75 + 8\\cdot 5{,}25 + 7\\cdot 5{,}75 + 2\\cdot 6{,}25}{20} = 5{,}45\\ (\\mu\\text{m})$.</p>
              <p>• Phương sai: $s^2 = \\dfrac{1}{20}(3\\cdot 4{,}75^2 + 8\\cdot 5{,}25^2 + 7\\cdot 5{,}75^2 + 2\\cdot 6{,}25^2) - 5{,}45^2 = 0{,}185$.</p>
              <p>• Độ lệch chuẩn: $s = \\sqrt{0{,}185} \\approx 0{,}43\\ (\\mu\\text{m})$.</p>
              <p><strong>b) Ý nghĩa:</strong> Đường kính trung bình nhân tế bào ước lượng khoảng $5{,}45\\ \\mu\\text{m}$, với mức độ phân tán (sai lệch trung bình quanh $5{,}45\\ \\mu\\text{m}$) giữa các lần đo là khá nhỏ, khoảng $0{,}43\\ \\mu\\text{m}$.</p>
            `
          },
          checkpoints: [
            {
              id: "poi-12-10-1b-1",
              time: 0.35,
              title: "Điểm dừng 1 (35%): Chọn đúng dòng Casio 580",
              question: "Trên bảng kết quả <code>1-Variable Calc</code> của máy Casio fx-580VN X, dòng nào biểu thị <strong>độ lệch chuẩn $s$</strong> chuẩn SGK (chia cho $n$)?",
              options: [
                "$sx$",
                "$s^2x$",
                "$\\sigma x$",
                "$\\sigma^2x$"
              ],
              correctIndex: 2,
              explain: "Chính xác! $\\sigma x$ là độ lệch chuẩn chia cho $n$ (dùng trong SGK), còn $\\sigma^2x$ là phương sai $s^2$."
            },
            {
              id: "poi-12-10-1b-2",
              time: 0.70,
              title: "Điểm dừng 2 (70%): So sánh $s^2$ và $\\hat{s}^2$",
              question: "Với mẫu số liệu ghép nhóm không suy biến (không phải mọi $c_i$ bằng nhau) có cỡ mẫu $n \\ge 2$, mối quan hệ giữa $\\hat{s}^2$ (chia $n-1$) và $s^2$ (chia $n$) là:",
              options: [
                "$\\hat{s}^2 < s^2$",
                "$\\hat{s}^2 > s^2$",
                "$\\hat{s}^2 = s^2$",
                "Không so sánh được"
              ],
              correctIndex: 1,
              explain: "Chuẩn xác! Vì cùng tử số dương mà mẫu số $n - 1 < n$ nên luôn có $\\hat{s}^2 = \\dfrac{n}{n-1} s^2 > s^2$."
            }
          ]
        }
      ]
    },

    // -----------------------------------------------------------------------------------
    // MỤC 2: SỬ DỤNG PHƯƠNG SAI, ĐỘ LỆCH CHUẨN ĐO ĐỘ RỦI RO & HỆ SỐ BIẾN THIÊN
    // -----------------------------------------------------------------------------------
    {
      num: "2",
      title: "ĐO ĐỘ RỦI RO TÀI CHÍNH & HỆ SỐ BIẾN THIÊN (CV)",
      subsections: [
        // ---------------------------------------------------------------------------------
        // TIỂU MỤC 2a
        // ---------------------------------------------------------------------------------
        {
          key: "a",
          title: "Đánh giá độ rủi ro đầu tư & ổn định sản xuất khi cùng số trung bình",
          summary: "Khi hai phương án có lợi nhuận hoặc kích thước trung bình ngang nhau, độ lệch chuẩn s càng lớn thì rủi ro / dao động càng cao.",
          audioScript: "Chào mừng các em đến với Mục 2, Tiểu mục 2a: Sử dụng phương sai và độ lệch chuẩn để đo độ rủi ro và độ ổn định. Trong lĩnh vực tài chính kinh doanh hoặc kiểm soát chất lượng dây chuyền sản xuất, giả sử ta cần so sánh hai phương án đầu tư hoặc hai máy sản xuất có kết quả trung bình bằng nhau. Khi đó, độ lệch chuẩn s trở thành thước đo rủi ro vàng: phương án nào có độ lệch chuẩn s càng lớn thì lợi nhuận tháng lên xuống thất thường, lúc lãi rất đậm nhưng lúc lại tụt rất sâu, tức là rủi ro cao hơn. Ngược lại, phương án hay máy móc nào có độ lệch chuẩn s nhỏ hơn sẽ cho thấy kết quả tập trung ổn định, đồng đều và an toàn hơn.",
          audioUrl: "assets/audio/b12_10_sec2a.mp3",
          buttonLabel: "Nghe thầy Sáng giảng mục 2a",
          contentHtml: `
            <div class="sub-theory-block" style="text-align: justify;">
              <div style="background: #eff6ff; border-left: 4px solid #2563eb; padding: 14px 18px; border-radius: 10px; margin-bottom: 14px;">
                <p style="margin: 0 0 8px 0;"><strong style="color: #1d4ed8;">1. Quy tắc đo độ rủi ro trong tài chính &amp; sản xuất (SGK tr. 82):</strong></p>
                <ul style="margin: 4px 0 0 20px; line-height: 1.7;">
                  <li>Trong tài chính, một cách phổ biến để đo mức độ rủi ro của phương án đầu tư là sử dụng <strong>độ lệch chuẩn $s$</strong> của lợi nhuận thu được.</li>
                  <li>Khi hai phương án có <strong>lợi nhuận trung bình tương đương nhau</strong> ($\\bar{x}_A \\approx \\bar{x}_B$):
                    <br>• Phương án có $s$ <strong>càng lớn</strong> thì mức độ biến động càng mạnh $\\Rightarrow$ phương án đó càng <strong style="color: #dc2626;">rủi ro hơn</strong>.
                    <br>• Phương án có $s$ <strong>càng nhỏ</strong> thì dòng tiền / sản phẩm càng <strong style="color: #15803d;">ổn định, ít rủi ro hơn</strong>.</li>
                </ul>
              </div>

              <div class="tikz-svg-wrap" style="text-align: center; margin: 16px 0;">
                <svg viewBox="0 0 680 200" style="max-width: 660px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1.5px solid #cbd5e1; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);">
                  <rect x="0" y="0" width="680" height="32" rx="10" fill="#eff6ff"/>
                  <text x="340" y="21" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e3a8a">MINH HỌA VÍ DỤ 2 SGK: CÙNG LỢI NHUẬN TRUNG BÌNH 17,5 TRIỆU NHƯNG KHÁC RỦI RO</text>

                  <!-- Trục -->
                  <line x1="55" y1="158" x2="625" y2="158" stroke="#334155" stroke-width="1.6"/>
                  <line x1="340" y1="48" x2="340" y2="165" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
                  <text x="340" y="175" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e293b">x̄_A = x̄_B = 17,5 triệu</text>

                  <!-- Cột A (xanh) tụ ở giữa: 5, 10, 30, 10, 5 -->
                  <rect x="108" y="142" width="32" height="16" fill="#2563eb" rx="2"/>
                  <rect x="208" y="126" width="32" height="32" fill="#2563eb" rx="2"/>
                  <rect x="308" y="62" width="32" height="96" fill="#2563eb" rx="2"/>
                  <rect x="408" y="126" width="32" height="32" fill="#2563eb" rx="2"/>
                  <rect x="508" y="142" width="32" height="16" fill="#2563eb" rx="2"/>

                  <!-- Cột B (vàng) dồn 2 cực: 20, 5, 10, 5, 20 -->
                  <rect x="142" y="94" width="32" height="64" fill="#f59e0b" rx="2"/>
                  <rect x="242" y="142" width="32" height="16" fill="#f59e0b" rx="2"/>
                  <rect x="342" y="126" width="32" height="32" fill="#f59e0b" rx="2"/>
                  <rect x="442" y="142" width="32" height="16" fill="#f59e0b" rx="2"/>
                  <rect x="542" y="94" width="32" height="64" fill="#f59e0b" rx="2"/>

                  <!-- Chú giải -->
                  <rect x="75" y="45" width="12" height="12" rx="2" fill="#2563eb"/>
                  <text x="92" y="55" font-size="11" font-weight="bold" fill="#1d4ed8">Lĩnh vực A: s_A = 5 (An toàn, tập trung giữa)</text>
                  <rect x="405" y="45" width="12" height="12" rx="2" fill="#f59e0b"/>
                  <text x="422" y="55" font-size="11" font-weight="bold" fill="#b45309">Lĩnh vực B: s_B ≈ 8,42 (Rủi ro cao, dạt 2 biên)</text>

                  <text x="340" y="193" text-anchor="middle" font-size="10.8" fill="#475569">Biên độ dạt 2 đầu càng nhiều (tức nhiều tháng quá ít hoặc quá nhiều) → độ lệch chuẩn s càng tăng vọt!</text>
                </svg>
              </div>
            </div>
          `,
          workedExample: {
            title: "Ví dụ mẫu (Ví dụ 2 SGK tr. 82–83)",
            problem: "Anh An đầu tư số tiền bằng nhau vào hai lĩnh vực kinh doanh A, B. Thống kê số tiền thu được mỗi tháng trong vòng $60$ tháng cho kết quả như sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:580px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:6px;\">Số tiền (triệu đồng)</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[5; 10)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[10; 15)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[15; 20)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[20; 25)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[25; 30)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Lĩnh vực A</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">5</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">10</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">30</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">10</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">5</td></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Lĩnh vực B</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">20</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">5</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">10</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">5</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">20</td></tr></table></div>So sánh giá trị trung bình và độ lệch chuẩn của số tiền thu được mỗi tháng khi đầu tư vào mỗi lĩnh vực A, B. Đầu tư vào lĩnh vực nào \"rủi ro\" hơn?",
            solution: `
              <p><strong>1. Giá trị đại diện các nhóm:</strong> $7{,}5;\\ 12{,}5;\\ 17{,}5;\\ 22{,}5;\\ 27{,}5$ ($n = 60$).</p>
              <p><strong>2. Số tiền trung bình mỗi tháng:</strong> Do hai bảng tần số đều đối xứng qua nhóm giữa $[15; 20)$ nên:
              $$\\bar{x}_A = \\bar{x}_B = 17{,}5\\text{ (triệu đồng)}.$$</p>
              <p><strong>3. Độ lệch chuẩn:</strong></p>
              <ul style="margin: 4px 0 8px 20px; line-height: 1.7;">
                <li>Lĩnh vực A: $s_A = \\sqrt{\\dfrac{1}{60}\\left(5\\cdot 7{,}5^2 + 10\\cdot 12{,}5^2 + 30\\cdot 17{,}5^2 + 10\\cdot 22{,}5^2 + 5\\cdot 27{,}5^2\\right) - 17{,}5^2} = \\sqrt{25} = 5\\text{ (triệu đồng)}$.</li>
                <li>Lĩnh vực B: $s_B = \\sqrt{\\dfrac{1}{60}\\left(20\\cdot 7{,}5^2 + 5\\cdot 12{,}5^2 + 10\\cdot 17{,}5^2 + 5\\cdot 22{,}5^2 + 20\\cdot 27{,}5^2\\right) - 17{,}5^2} = \\sqrt{\\dfrac{425}{6}} \\approx 8{,}42\\text{ (triệu đồng)}$.</li>
              </ul>
              <p style="margin-bottom: 0;"><strong>Kết luận:</strong> Dù lợi nhuận trung bình bằng nhau ($17{,}5$ triệu/tháng), nhưng $s_B \\approx 8{,}42 > 5 = s_A$ nên đầu tư vào <strong>lĩnh vực B \"rủi ro\" hơn</strong>.</p>
            `,
            teacherGuidance: "Cẩn thận: $R_A = R_B = 25$ (bằng nhau!), $\\bar{x}_A = \\bar{x}_B = 17{,}5$, chỉ có độ lệch chuẩn $s$ (và $\\Delta_Q$) mới vạch trần mức độ rủi ro ẩn bên dưới!"
          },
          practiceProblem: {
            title: "Bài Luyện tập tương tự (Bài 3.5 SGK tr. 84)",
            problem: "Tuổi thọ (năm) của một số linh kiện điện tử được sản xuất bởi hai phân xưởng được cho như sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:580px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:6px;\">Tuổi thọ (năm)</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[1{,}5; 2)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[2; 2{,}5)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[2{,}5; 3)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[3; 3{,}5)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[3{,}5; 4)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Phân xưởng 1</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">4</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">9</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">13</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">6</td></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Phân xưởng 2</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">2</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">20</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">7</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">3</td></tr></table></div>Tính phương sai và độ lệch chuẩn của mỗi mẫu số liệu ghép nhóm và nhận xét về độ phân tán của tuổi thọ linh kiện sản xuất bởi mỗi phân xưởng.",
            hint: "Hai phân xưởng đều có cỡ mẫu $n = 40$, giá trị đại diện $1{,}75;\\ 2{,}25;\\ 2{,}75;\\ 3{,}25;\\ 3{,}75$.",
            solution: `
              <p>Với $n_1 = n_2 = 40$, các giá trị đại diện là $1{,}75;\\ 2{,}25;\\ 2{,}75;\\ 3{,}25;\\ 3{,}75$.</p>
              <p><strong>Phân xưởng 1:</strong> $\\bar{x}_1 = 2{,}7875$ (năm); $s_1^2 = \\dfrac{2271}{6400} \\approx 0{,}355$; $s_1 \\approx 0{,}60$ (năm).</p>
              <p><strong>Phân xưởng 2:</strong> $\\bar{x}_2 = 2{,}7625$ (năm); $s_2^2 = \\dfrac{1399}{6400} \\approx 0{,}219$; $s_2 \\approx 0{,}47$ (năm).</p>
              <p><strong>Nhận xét:</strong> Vì $s_2 \\approx 0{,}47 < 0{,}60 \\approx s_1$ nên tuổi thọ linh kiện do <strong>Phân xưởng 2</strong> sản xuất đồng đều (ít phân tán) hơn Phân xưởng 1.</p>
            `
          },
          checkpoints: [
            {
              id: "poi-12-10-2a-1",
              time: 0.35,
              title: "Điểm dừng 1 (35%): Chọn phương án ít rủi ro",
              question: "Hai dự án X và Y có lợi nhuận trung bình đều là $20$ triệu/tháng, với độ lệch chuẩn $s_X = 3{,}2$ triệu và $s_Y = 7{,}5$ triệu. Khẳng định nào đúng?",
              options: [
                "Dự án X rủi ro hơn dự án Y",
                "Dự án Y rủi ro hơn dự án X",
                "Hai dự án có mức rủi ro như nhau",
                "Dự án X có lợi nhuận cao hơn hẳn dự án Y"
              ],
              correctIndex: 1,
              explain: "Chính xác! Vì cùng mức trung bình $20$ triệu mà $s_Y > s_X$ nên lợi nhuận dự án Y biến động thất thường và rủi ro cao hơn."
            },
            {
              id: "poi-12-10-2a-2",
              time: 0.70,
              title: "Điểm dừng 2 (70%): Độ ổn định dây chuyền sản xuất",
              question: "Hai máy tiện A và B có đường kính sản phẩm trung bình bằng nhau. Khi nào máy A được đánh giá gia công <strong>ổn định hơn</strong> máy B?",
              options: [
                "Khi $s_A > s_B$",
                "Khi $s_A < s_B$",
                "Khi $n_A > n_B$",
                "Khi đường kính lớn nhất của A lớn hơn B"
              ],
              correctIndex: 1,
              explain: "Tuyệt vời! Độ lệch chuẩn $s_A$ nhỏ hơn chứng tỏ sản phẩm máy A ít sai lệch khỏi kích thước chuẩn, tức gia công ổn định hơn."
            }
          ]
        },

        // ---------------------------------------------------------------------------------
        // TIỂU MỤC 2b
        // ---------------------------------------------------------------------------------
        {
          key: "b",
          title: "Giới hạn của độ lệch chuẩn & Hệ số biến thiên ($CV = s / \\bar{x}$)",
          summary: "Không dùng s so sánh khi hai mẫu chênh lệch lớn về giá trị trung bình hoặc khác đơn vị đo; khi đó dùng Hệ số biến thiên CV = s/x̄.",
          audioScript: "Bây giờ ta chuyển sang Tiểu mục 2b, một nội dung tư duy rất hay ra trong đề thi phân hóa: Giới hạn của độ lệch chuẩn và Hệ số biến thiên CV. Các em thử tưởng tượng so sánh hai nhà đầu tư: một người vốn nhỏ lãi trung bình 35 triệu một tháng với độ lệch chuẩn 10 phẩy 95 triệu; còn một đại gia lãi trung bình 535 triệu một tháng với độ lệch chuẩn 13 phẩy 78 triệu. Nếu nhìn thuần túy vào độ lệch chuẩn s thấy 13 phẩy 78 lớn hơn 10 phẩy 95 mà kết luận đại gia rủi ro hơn là sai hoàn toàn! Bởi vì quy mô trung bình của hai mẫu chênh lệch nhau tới hơn 15 lần! Quy tắc vàng là không được dùng phương sai hay độ lệch chuẩn để so sánh khi hai mẫu có số trung bình khác nhau quá nhiều hoặc khác đơn vị đo, chẳng hạn so sánh doanh thu cửa hàng bán lẻ và siêu thị. Khi ấy, các nhà thống kê dùng Hệ số biến thiên CV bằng s chia cho x ngang để quy về tỷ lệ phần trăm công bằng!",
          audioUrl: "assets/audio/b12_10_sec2b.mp3",
          buttonLabel: "Nghe thầy Sáng giảng mục 2b",
          contentHtml: `
            <div class="sub-theory-block" style="text-align: justify;">
              <div style="background: #fef2f2; border-left: 4px solid #dc2626; padding: 14px 18px; border-radius: 10px; margin-bottom: 14px;">
                <p style="margin: 0 0 8px 0;"><strong style="color: #b91c1c;">1. Khi nào KHÔNG NÊN dùng $s^2$ và $s$ để so sánh? (SGK tr. 83–84):</strong></p>
                <ul style="margin: 4px 0 0 20px; line-height: 1.7;">
                  <li><strong>Chênh lệch quy mô trung bình quá lớn:</strong> Ví dụ so sánh lợi nhuận của một hộ tiểu thương ($\\bar{x} = 35$ triệu) và một tập đoàn lớn ($\\bar{x} = 535$ triệu), hay doanh thu của $100$ cửa hàng bán lẻ với $100$ siêu thị.</li>
                  <li><strong>Khác đơn vị đo:</strong> Ví dụ so sánh độ phân tán của chiều cao (cm) với cân nặng (kg) hoặc thu nhập (triệu VNĐ) với giờ làm việc.</li>
                </ul>
              </div>

              <div style="background: #f0fdf4; border-left: 4px solid #16a34a; padding: 14px 18px; border-radius: 10px; margin: 14px 0;">
                <p style="margin: 0 0 8px 0;"><strong style="color: #15803d;">2. Hệ số biến thiên $CV$ – Thước đo chuẩn hóa tương đối (Em có biết? SGK tr. 83):</strong></p>
                <p style="margin: 4px 0;">Để so sánh công bằng hai mẫu khác hẳn số trung bình ($\\bar{x} > 0$) hoặc khác đơn vị đo, ta dùng <strong>Hệ số biến thiên (Coefficient of Variation)</strong>:</p>
                <p style="text-align: center; font-size: 1.12rem; font-weight: 700; color: #15803d; margin: 8px 0;">$$CV = \\dfrac{s}{\\bar{x}} \\quad \\left(\\text{hoặc } \\dfrac{s}{\\bar{x}} \\cdot 100\\%\\right).$$</p>
                <p style="margin: 0;"><em>Ý nghĩa:</em> $CV$ là đại lượng <strong>không có đơn vị</strong> (triệt tiêu đơn vị đo của $s$ và $\\bar{x}$). Mẫu nào có $CV$ nhỏ hơn thì biến động tương đối ít hơn (ổn định hơn).</p>
              </div>

              <div class="tikz-svg-wrap" style="text-align: center; margin: 16px 0;">
                <svg viewBox="0 0 680 185" style="max-width: 660px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1.5px solid #cbd5e1; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);">
                  <rect x="0" y="0" width="680" height="32" rx="10" fill="#f0fdf4"/>
                  <text x="340" y="21" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#166534">SO SÁNH QUY MÔ TƯƠNG ĐỐI QUA HỆ SỐ BIẾN THIÊN CV = s / x̄ (VÍ DỤ 3 SGK)</text>

                  <!-- Thanh A: nhỏ -->
                  <rect x="30" y="52" width="295" height="114" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.6"/>
                  <text x="177" y="75" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400e">NHÀ ĐẦU TƯ NHỎ (A)</text>
                  <text x="177" y="96" text-anchor="middle" font-size="11.5" fill="#334155">x̄_A = 35 tr  |  s_A ≈ 10,95 tr</text>
                  <rect x="65" y="108" width="225" height="20" rx="5" fill="#e2e8f0"/>
                  <rect x="65" y="108" width="70" height="20" rx="5" fill="#f59e0b"/>
                  <text x="177" y="148" text-anchor="middle" font-size="12" font-weight="bold" fill="#b45309">CV_A = 10,95 / 35 ≈ 31,30% (Biến động mạnh!)</text>

                  <!-- Thanh B: lớn -->
                  <rect x="355" y="52" width="295" height="114" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
                  <text x="502" y="75" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e3a8a">NHÀ ĐẦU TƯ LỚN (B)</text>
                  <text x="502" y="96" text-anchor="middle" font-size="11.5" fill="#334155">x̄_B = 535 tr  |  s_B ≈ 13,78 tr</text>
                  <rect x="390" y="108" width="225" height="20" rx="5" fill="#e2e8f0"/>
                  <rect x="390" y="108" width="12" height="20" rx="5" fill="#2563eb"/>
                  <text x="502" y="148" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">CV_B = 13,78 / 535 ≈ 2,58% (Cực kỳ ổn định!)</text>
                </svg>
              </div>
            </div>
          `,
          workedExample: {
            title: "Ví dụ mẫu (Ví dụ 3 SGK tr. 83)",
            problem: "Thống kê lợi nhuận hằng tháng (triệu đồng) trong $20$ tháng của hai nhà đầu tư nhỏ (A) và lớn (B) được cho trong hai bảng sau:<br>• <strong>Nhà đầu tư nhỏ (A):</strong> Các nhóm $[10;20), [20;30), [30;40), [40;50), [50;60)$ có tần số tương ứng $2;\\ 4;\\ 8;\\ 4;\\ 2$.<br>• <strong>Nhà đầu tư lớn (B):</strong> Các nhóm $[510;520), [520;530), [530;540), [540;550), [550;560)$ có tần số tương ứng $4;\\ 3;\\ 6;\\ 3;\\ 4$.<br>Tính độ lệch chuẩn của hai mẫu và cho biết có nên dựa vào độ lệch chuẩn để so sánh rủi ro của hai nhà đầu tư này không? Nếu dùng $CV$, ai ổn định hơn?",
            solution: `
              <p><strong>1. Tính $\\bar{x}$ và $s$ của hai nhà đầu tư:</strong></p>
              <ul style="margin: 4px 0 8px 20px; line-height: 1.7;">
                <li>Nhà đầu tư nhỏ (A): $\\bar{x}_A = 35\\text{ (triệu đồng)}$; $s_A = \\sqrt{120} \\approx 10{,}95\\text{ (triệu đồng)}$.</li>
                <li>Nhà đầu tư lớn (B): $\\bar{x}_B = 535\\text{ (triệu đồng)}$; $s_B = \\sqrt{190} \\approx 13{,}78\\text{ (triệu đồng)}$.</li>
              </ul>
              <p><strong>2. Nhận xét về việc dùng độ lệch chuẩn:</strong> Mặc dù $s_B \\approx 13{,}78 > 10{,}95 \\approx s_A$, nhưng lợi nhuận trung bình của hai nhà đầu tư chênh lệch nhau quá xa ($535$ so với $35$ triệu đồng). Vì thế <strong>KHÔNG nên dùng độ lệch chuẩn $s$</strong> để so sánh rủi ro giữa hai nhà đầu tư này.</p>
              <p style="margin-bottom: 0;"><strong>3. Mở rộng theo Hệ số biến thiên $CV$:</strong> $CV_A = \\dfrac{10{,}95}{35} \\approx 31{,}30\\%$ lớn gấp $12$ lần $CV_B = \\dfrac{13{,}78}{535} \\approx 2{,}58\\%$. Như vậy nhà đầu tư lớn B thực chất có tỷ lệ biến động thấp và ổn định hơn rất nhiều!</p>
            `,
            teacherGuidance: "Gặp câu hỏi: 'Có nên dùng phương sai/độ lệch chuẩn để so sánh 2 mẫu không?', các em lập tức liếc nhìn $\\bar{x}_1$ và $\\bar{x}_2$: nếu bằng hoặc gần nhau thì NÊN dùng $s$; nếu lệch nhau một trời một vực thì KHÔNG nên dùng $s$ mà dùng $CV$!"
          },
          practiceProblem: {
            title: "Bài Luyện tập tương tự (Bài 3.7 & Bài 3.8 SGK tr. 84)",
            problem: "1) <em>(Bài 3.7 SGK)</em> Thời gian chạy cự li $100\\text{ m}$ (giây) của hai vận động viên A ($n_A=20$) và B ($n_B=25$) trên các nhóm $[10; 10{,}3), [10{,}3; 10{,}6), [10{,}6; 10{,}9), [10{,}9; 11{,}2)$ lần lượt có tần số của A là $2;\\ 10;\\ 5;\\ 3$ và của B là $3;\\ 7;\\ 9;\\ 6$. Dựa trên $s$, ai ổn định hơn?<br>2) <em>(Bài 3.8 SGK)</em> Có nên dùng độ lệch chuẩn để so sánh độ phân tán khi:<br>a) Điểm thi tốt nghiệp môn Toán của hai trường THPT có chất lượng tương đương.<br>b) Doanh thu của $100$ cửa hàng bán lẻ và doanh thu của $100$ siêu thị.",
            hint: "Câu 1 tính $s_A, s_B$ (vì thành tích trung bình xấp xỉ $10{,}6$ giây). Câu 2 kiểm tra sự chênh lệch giá trị trung bình.",
            solution: `
              <p><strong>1)</strong> Giá trị đại diện: $10{,}15;\\ 10{,}45;\\ 10{,}75;\\ 11{,}05$.</p>
              <p>• VĐV A: $\\bar{x}_A = 10{,}585\\text{ (giây)}$, $s_A = \\sqrt{\\dfrac{2691}{40000}} \\approx 0{,}259\\text{ (giây)}$.</p>
              <p>• VĐV B: $\\bar{x}_B = 10{,}666\\text{ (giây)}$, $s_B = \\sqrt{\\dfrac{1296}{15625}} = 0{,}288\\text{ (giây)}$.</p>
              <p>Do $\\bar{x}_A \\approx \\bar{x}_B$ và $s_A < s_B$ nên <strong>vận động viên A tập luyện ổn định hơn</strong>.</p>
              <p><strong>2)</strong> a) <strong>Nên dùng</strong> vì điểm thi cùng thang đo và điểm trung bình hai trường tương đương nhau.<br>b) <strong>Không nên dùng</strong> vì doanh thu trung bình của siêu thị lớn hơn rất nhiều lần so với cửa hàng bán lẻ (cần dùng hệ số biến thiên $CV$).</p>
            `
          },
          checkpoints: [
            {
              id: "poi-12-10-2b-1",
              time: 0.35,
              title: "Điểm dừng 1 (35%): Trường hợp không dùng được $s$",
              question: "Trong tình huống nào sau đây <strong>KHÔNG nên</strong> dùng trực tiếp độ lệch chuẩn $s$ để so sánh mức độ phân tán của hai mẫu?",
              options: [
                "So sánh chiều cao của học sinh hai lớp 12A và 12B",
                "So sánh điểm thi Toán của hai tổ có lực học tương đương",
                "So sánh doanh thu của 100 tạp hóa nhỏ và 100 siêu thị lớn",
                "So sánh tuổi thọ bóng đèn của hai dây chuyền cùng công suất"
              ],
              correctIndex: 2,
              explain: "Chính xác! Doanh thu trung bình giữa tạp hóa nhỏ và siêu thị chênh lệch quá lớn nên không thể so sánh trực tiếp bằng độ lệch chuẩn $s$."
            },
            {
              id: "poi-12-10-2b-2",
              time: 0.70,
              title: "Điểm dừng 2 (70%): Công thức Hệ số biến thiên CV",
              question: "Công thức tính Hệ số biến thiên $CV$ của mẫu số liệu có số trung bình $\\bar{x} > 0$ và độ lệch chuẩn $s$ là:",
              options: [
                "$CV = s \\cdot \\bar{x}$",
                "$CV = \\dfrac{s}{\\bar{x}}$",
                "$CV = \\dfrac{\\bar{x}}{s}$",
                "$CV = \\dfrac{s^2}{\\bar{x}}$"
              ],
              correctIndex: 1,
              explain: "Chuẩn xác! $CV = \\dfrac{s}{\\bar{x}}$ giúp triệt tiêu đơn vị đo và quy độ phân tán về tỷ lệ phần trăm so với mức trung bình."
            }
          ]
        }
      ]
    }
  ],

  // -------------------------------------------------------------------------------------
  // CHỐT KIẾN THỨC THEN CHỐT & GIẢI QUYẾT TÌNH HUỐNG MỞ ĐẦU (VẬN DỤNG SGK TR. 82)
  // -------------------------------------------------------------------------------------
  realworldWrapup: {
    title: "Chốt kiến thức & Giải mã Tình huống mở đầu: Máy đo độ ẩm có cần sửa chữa?",
    recap: "Giải trọn vẹn bài toán Vận dụng SGK tr. 82: tính s ≈ 0,102% < 0,15% nên máy đo đạt chuẩn ổn định; tổng kết bức tranh toàn Chương III.",
    audioScript: "Đã đến lúc chúng ta chốt lại kiến thức toàn Chương 3 và giải quyết bài toán kiểm định máy đo độ ẩm ở đầu giờ! Từ bảng 20 lần đo của kỹ thuật viên, ta lần lượt tính năm giá trị đại diện là 52 phẩy 05; 52 phẩy 15; 52 phẩy 25; 52 phẩy 35 và 52 phẩy 45 phần trăm. Số trung bình độ ẩm đo được là 52 phẩy 255 phần trăm. Áp dụng công thức phương sai hoặc bấm dòng xích ma bình phương x trên máy Casio 580, ta thu được s bình bằng 0 phẩy 010475, suy ra độ lệch chuẩn s bằng căn bậc hai của số đó, xấp xỉ 0 phẩy 102 phần trăm. Đối chiếu với ngưỡng kiểm định kỹ thuật 0 phẩy 15 phần trăm, vì 0 phẩy 102 nhỏ hơn hẳn 0 phẩy 15 nên kỹ thuật viên kết luận: chiếc máy đo độ ẩm vẫn hoạt động ổn định, KHÔNG cần phải đưa đi sửa chữa! Qua Bài 9 và Bài 10, các em hãy bỏ túi bộ tứ công cụ đo phân tán: khoảng biến thiên R xét hai đầu biên, khoảng tứ phân vị delta Q chống ngoại lai ở 50 phần trăm giữa, phương sai s bình và độ lệch chuẩn s phản ánh độ ổn định của toàn bộ dữ liệu quanh trung bình.",
    audioUrl: "assets/audio/b12_10_wrapup.mp3",
    buttonLabel: "Nghe thầy Sáng chốt kiến thức",
    contentHtml: `
      <div class="tikz-svg-wrap" style="text-align: center; margin: 14px 0;">
        <svg viewBox="0 0 680 205" style="max-width: 660px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1.5px solid #cbd5e1; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);">
          <rect x="0" y="0" width="680" height="32" rx="10" fill="#f0fdf4"/>
          <text x="340" y="21" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#166534">PHÁN QUYẾT KIỂM ĐỊNH MÁY ĐO ĐỘ ẨM (VẬN DỤNG SGK TR. 82)</text>

          <!-- Thanh đo ngưỡng từ 0 đến 0,25% -->
          <rect x="70" y="68" width="330" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
          <rect x="400" y="68" width="210" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>

          <text x="235" y="88" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#15803d">Vùng đạt chuẩn: s ≤ 0,15%</text>
          <text x="505" y="88" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#b91c1c">Vùng phải sửa: s &gt; 0,15%</text>

          <!-- Mũi tên chỉ kết quả s = 0,102% -->
          <line x1="295" y1="110" x2="295" y2="145" stroke="#2563eb" stroke-width="2.5"/>
          <polygon points="289,114 295,102 301,114" fill="#2563eb"/>
          <rect x="175" y="146" width="240" height="38" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
          <text x="295" y="169" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e40af">Kết quả đo: s ≈ 0,102% &lt; 0,15% ⇒ ĐẠT CHUẨN!</text>

          <line x1="400" y1="54" x2="400" y2="112" stroke="#1e293b" stroke-width="2" stroke-dasharray="4 2"/>
          <text x="400" y="48" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">Ngưỡng 0,15%</text>
          <text x="340" y="198" text-anchor="middle" font-size="10.5" fill="#475569">Kết luận kỹ thuật: Không cần đưa máy đo độ ẩm đi sửa chữa.</text>
        </svg>
      </div>
    `,
    solution: `
      <div class="wrapup-box" style="text-align: justify;">
        <p><strong style="color: #15803d;">Giải chi tiết bài toán Vận dụng (SGK tr. 82):</strong></p>
        <ul style="margin: 6px 0 10px 20px; line-height: 1.7;">
          <li><strong>Cỡ mẫu &amp; Giá trị đại diện:</strong> $n = 1 + 5 + 8 + 4 + 2 = 20$. Các giá trị đại diện là $52{,}05;\\ 52{,}15;\\ 52{,}25;\\ 52{,}35;\\ 52{,}45$.</li>
          <li><strong>Độ ẩm trung bình:</strong> $\\bar{x} = \\dfrac{1\\cdot 52{,}05 + 5\\cdot 52{,}15 + 8\\cdot 52{,}25 + 4\\cdot 52{,}35 + 2\\cdot 52{,}45}{20} = 52{,}255\\%$.</li>
          <li><strong>Phương sai và Độ lệch chuẩn:</strong>
          $$s^2 = \\dfrac{1}{20}\\left(1\\cdot 52{,}05^2 + 5\\cdot 52{,}15^2 + 8\\cdot 52{,}25^2 + 4\\cdot 52{,}35^2 + 2\\cdot 52{,}45^2\\right) - 52{,}255^2 = 0{,}010475.$$
          $$s = \\sqrt{0{,}010475} \\approx 0{,}1023\\%.$$</li>
          <li><strong>Phán quyết:</strong> Vì $s \\approx 0{,}102\\% < 0{,}15\\%$ nên <strong>KHÔNG cần đưa máy đo độ ẩm đi sửa chữa</strong>.</li>
        </ul>

        <p><strong style="color: #1e3a8a;">Bảng tổng hợp 4 số đặc trưng đo độ phân tán (Chương III Toán 12):</strong></p>
        <div class="stat-table-wrapper" style="overflow-x:auto; margin:8px 0;">
          <table style="width:100%; border-collapse:collapse; text-align:center; border:1px solid #94a3b8; background:#fff;">
            <tr style="background:#eff6ff;">
              <th style="border:1px solid #cbd5e1; padding:6px;">Số đặc trưng</th>
              <th style="border:1px solid #cbd5e1; padding:6px;">Ký hiệu</th>
              <th style="border:1px solid #cbd5e1; padding:6px;">Chịu ảnh hưởng ngoại lai?</th>
              <th style="border:1px solid #cbd5e1; padding:6px;">Ưu điểm &amp; Ứng dụng</th>
            </tr>
            <tr>
              <td style="border:1px solid #cbd5e1; padding:6px; font-weight:700;">Khoảng biến thiên</td>
              <td style="border:1px solid #cbd5e1; padding:6px;">$R = a_{k+1} - a_1$</td>
              <td style="border:1px solid #cbd5e1; padding:6px; color:#dc2626; font-weight:700;">Rất mạnh</td>
              <td style="border:1px solid #cbd5e1; padding:6px;">Tính cực nhanh, luôn $R \\ge R_{\\text{gốc}}$.</td>
            </tr>
            <tr>
              <td style="border:1px solid #cbd5e1; padding:6px; font-weight:700;">Khoảng tứ phân vị</td>
              <td style="border:1px solid #cbd5e1; padding:6px;">$\\Delta_Q = Q_3 - Q_1$</td>
              <td style="border:1px solid #cbd5e1; padding:6px; color:#15803d; font-weight:700;">Không bị ảnh hưởng</td>
              <td style="border:1px solid #cbd5e1; padding:6px;">Đo 50% dữ liệu giữa, phát hiện ngoại lai.</td>
            </tr>
            <tr>
              <td style="border:1px solid #cbd5e1; padding:6px; font-weight:700;">Phương sai &amp; Độ lệch chuẩn</td>
              <td style="border:1px solid #cbd5e1; padding:6px;">$s^2,\\ s = \\sqrt{s^2}$</td>
              <td style="border:1px solid #cbd5e1; padding:6px; color:#d97706; font-weight:700;">Có ảnh hưởng</td>
              <td style="border:1px solid #cbd5e1; padding:6px;">Dùng toàn bộ số liệu, đo rủi ro &amp; ổn định.</td>
            </tr>
          </table>
        </div>
      </div>
    `,
    checkpoints: [
      {
        id: "poi-12-10-wrap-1",
        time: 0.35,
        title: "Điểm dừng 1 (35%): Kết quả kiểm định máy đo độ ẩm",
        question: "Với mẫu số liệu $20$ lần đo độ ẩm ở Tình huống mở đầu, độ lệch chuẩn $s$ tính được gần nhất với giá trị nào?",
        options: [
          "$0{,}01\\%$",
          "$0{,}102\\%$",
          "$0{,}185\\%$",
          "$0{,}50\\%$"
        ],
        correctIndex: 1,
        explain: "Chính xác! Ta tính được $s^2 = 0{,}010475$, suy ra $s = \\sqrt{0{,}010475} \\approx 0{,}102\\% < 0{,}15\\%$."
      },
      {
        id: "poi-12-10-wrap-2",
        time: 0.70,
        title: "Điểm dừng 2 (70%): Tổng hợp Chương III",
        question: "Cặp số đặc trưng nào sau đây <strong>không bị ảnh hưởng</strong> bởi một giá trị ngoại lai nằm rất xa ở biên?",
        options: [
          "Khoảng biến thiên $R$",
          "Phương sai $s^2$",
          "Khoảng tứ phân vị $\\Delta_Q$",
          "Độ lệch chuẩn $s$"
        ],
        correctIndex: 2,
        explain: "Tuyệt vời! Chỉ có Khoảng tứ phân vị $\\Delta_Q$ (dựa trên 50% dữ liệu ở giữa) kháng được giá trị ngoại lai."
      }
    ]
  },

  // -------------------------------------------------------------------------------------
  // PHẦN IV: BÀI TẬP TRẮC NGHIỆM CỦNG CỐ CHUẨN CẤU TRÚC ĐỀ THI 2026 BỘ GD&ĐT
  // (Đáp án Phần I phân bổ đều C - A - D - B - C - D; Đủ 3 Dạng thức + similarVariation)
  // -------------------------------------------------------------------------------------
  examFormatPractice: {
    part1MultipleChoice: [
      {
        id: "q-12-10-mc1",
        num: 1,
        question: "Cho mẫu số liệu ghép nhóm gồm các nhóm $[2; 4), [4; 6), [6; 8), [8; 10)$ có tần số tương ứng là $4;\\ 8;\\ 6;\\ 2$ ($n = 20$). Độ lệch chuẩn $s$ của mẫu số liệu ghép nhóm này bằng:",
        options: [
          "A. $3{,}24$",
          "B. $5{,}60$",
          "C. $1{,}80$",
          "D. $1{,}85$"
        ],
        correctIndex: 2,
        correctAnswer: "C",
        hint: "Giá trị đại diện $3;\\ 5;\\ 7;\\ 9$. Lưu ý tính $s = \\sqrt{s^2}$, đừng nhầm lấy phương sai $s^2 = 3{,}24$ hay $\\hat{s} \\approx 1{,}85$!",
        solution: "Ta có $\\bar{x} = \\dfrac{4\\cdot 3 + 8\\cdot 5 + 6\\cdot 7 + 2\\cdot 9}{20} = 5{,}6$.<br>• $s^2 = \\dfrac{1}{20}(4\\cdot 3^2 + 8\\cdot 5^2 + 6\\cdot 7^2 + 2\\cdot 9^2) - 5{,}6^2 = 34{,}6 - 31{,}36 = 3{,}24$.<br>• $s = \\sqrt{3{,}24} = 1{,}80$. Chọn <strong>C</strong>.",
        similarVariation: {
          question: "Nếu tần số trên các nhóm $[2; 4), [4; 6), [6; 8), [8; 10)$ được đổi thành $3;\\ 7;\\ 6;\\ 4$ ($n = 20$), độ lệch chuẩn $s$ (làm tròn đến hàng phần trăm) bằng:",
          options: [
            "A. $3{,}79$",
            "B. $2{,}00$",
            "C. $1{,}95$",
            "D. $6{,}10$"
          ],
          correctIndex: 2,
          correctAnswer: "C",
          hint: "Tính $\\bar{x} = 6{,}1$, rồi $s^2 = 3{,}79$ và lấy căn bậc hai.",
          solution: "$\\bar{x} = 6{,}1$; $s^2 = 3{,}79 \\Rightarrow s = \\sqrt{3{,}79} \\approx 1{,}95$. Chọn <strong>C</strong>."
        }
      },
      {
        id: "q-12-10-mc2",
        num: 2,
        question: "Khảo sát chiều dài (cm) của $20$ chiếc lá cây cho bảng sau: các nhóm $[4; 6), [6; 8), [8; 10), [10; 12)$ có tần số tương ứng $2;\\ 6;\\ 8;\\ 4$. Phương sai $s^2$ của mẫu số liệu ghép nhóm bằng:",
        options: [
          "A. $3{,}24$",
          "B. $1{,}80$",
          "C. $8{,}40$",
          "D. $3{,}41$"
        ],
        correctIndex: 0,
        correctAnswer: "A",
        hint: "Giá trị đại diện là $5;\\ 7;\\ 9;\\ 11$. Chú ý đề hỏi <strong>phương sai $s^2$</strong> (không lấy căn và chia cho $n = 20$).",
        solution: "$\\bar{x} = \\dfrac{2\\cdot 5 + 6\\cdot 7 + 8\\cdot 9 + 4\\cdot 11}{20} = 8{,}4$.<br>• $s^2 = \\dfrac{1}{20}(2\\cdot 5^2 + 6\\cdot 7^2 + 8\\cdot 9^2 + 4\\cdot 11^2) - 8{,}4^2 = 73{,}8 - 70{,}56 = 3{,}24$. Chọn <strong>A</strong>.",
        similarVariation: {
          question: "Thay đổi tần số $20$ chiếc lá trên các nhóm $[4; 6), [6; 8), [8; 10), [10; 12)$ thành $3;\\ 5;\\ 7;\\ 5$. Phương sai $s^2$ lúc này bằng:",
          options: [
            "A. $4{,}04$",
            "B. $2{,}01$",
            "C. $4{,}25$",
            "D. $3{,}24$"
          ],
          correctIndex: 0,
          correctAnswer: "A",
          hint: "Tính $\\bar{x} = 8{,}4$ rồi $s^2 = \\dfrac{1}{20}\\sum m_i c_i^2 - 8{,}4^2$.",
          solution: "$\\bar{x} = 8{,}4$; $s^2 = \\dfrac{1}{20}(3\\cdot 5^2 + 5\\cdot 7^2 + 7\\cdot 9^2 + 5\\cdot 11^2) - 8{,}4^2 = 74{,}6 - 70{,}56 = 4{,}04$. Chọn <strong>A</strong>."
        }
      },
      {
        id: "q-12-10-mc3",
        num: 3,
        question: "Một mẫu số liệu ghép nhóm có cỡ mẫu $n = 20$ và phương sai $s^2 = 15{,}16$. Khi tính phương sai mẫu hiệu chỉnh $\\hat{s}^2$ (chia cho $n - 1$, ứng với dòng <code>s²x</code> trên Casio 580), kết quả làm tròn đến hàng phần trăm là:",
        options: [
          "A. $14{,}40$",
          "B. $15{,}16$",
          "C. $3{,}89$",
          "D. $15{,}96$"
        ],
        correctIndex: 3,
        correctAnswer: "D",
        hint: "Liên hệ giữa $\\hat{s}^2$ và $s^2$ là $\\hat{s}^2 = \\dfrac{n}{n - 1} \\cdot s^2$.",
        solution: "Ta có $\\hat{s}^2 = \\dfrac{n}{n - 1} \\cdot s^2 = \\dfrac{20}{19} \\cdot 15{,}16 \\approx 15{,}96$. Chọn <strong>D</strong>.",
        similarVariation: {
          question: "Một mẫu số liệu ghép nhóm cỡ $n = 25$ có phương sai $s^2 = 12$. Giá trị phương sai mẫu hiệu chỉnh $\\hat{s}^2$ (chia cho $n - 1$) bằng bao nhiêu?",
          options: [
            "A. $11{,}52$",
            "B. $12{,}00$",
            "C. $13{,}20$",
            "D. $12{,}50$"
          ],
          correctIndex: 3,
          correctAnswer: "D",
          hint: "Áp dụng $\\hat{s}^2 = \\dfrac{25}{24} \\cdot 12$.",
          solution: "$\\hat{s}^2 = \\dfrac{25}{24} \\cdot 12 = 12{,}50$. Chọn <strong>D</strong>."
        }
      },
      {
        id: "q-12-10-mc4",
        num: 4,
        question: "Nhập dữ liệu tuổi thọ (tháng) của $20$ bóng đèn ở bảng $[20; 25), [25; 30), [30; 35), [35; 40)$ với tần số $4;\\ 8;\\ 5;\\ 3$ vào chế độ <code>MENU 6 → 1</code> trên Casio fx-580VN X. Dòng kết quả phương sai $s^2$ (đọc tại <code>σ²x</code>) bằng:",
        options: [
          "A. $24{,}41$",
          "B. $23{,}1875$",
          "C. $4{,}82$",
          "D. $29{,}25$"
        ],
        correctIndex: 1,
        correctAnswer: "B",
        hint: "Giá trị đại diện là $22{,}5;\\ 27{,}5;\\ 32{,}5;\\ 37{,}5$. Tránh nhầm sang `s²x = 24,41` hay `σx = 4,82`!",
        solution: "$\\bar{x} = 29{,}25$; $s^2 = \\sigma^2x = \\dfrac{1}{20}(4\\cdot 22{,}5^2 + 8\\cdot 27{,}5^2 + 5\\cdot 32{,}5^2 + 3\\cdot 37{,}5^2) - 29{,}25^2 = 23{,}1875$. Chọn <strong>B</strong>.",
        similarVariation: {
          question: "Nếu tần số $20$ bóng đèn trên các nhóm $[20; 25), [25; 30), [30; 35), [35; 40)$ là $5;\\ 7;\\ 5;\\ 3$ thì phương sai $s^2$ bằng:",
          options: [
            "A. $26{,}58$",
            "B. $25{,}25$",
            "C. $5{,}02$",
            "D. $29{,}00$"
          ],
          correctIndex: 1,
          correctAnswer: "B",
          hint: "Tính $\\bar{x} = 29{,}00$, rồi tính $s^2 = \\dfrac{1}{20}\\sum m_i c_i^2 - 29^2$.",
          solution: "$\\bar{x} = 29$; $s^2 = \\dfrac{1}{20}(5\\cdot 22{,}5^2 + 7\\cdot 27{,}5^2 + 5\\cdot 32{,}5^2 + 3\\cdot 37{,}5^2) - 29^2 = 866{,}25 - 841 = 25{,}25$. Chọn <strong>B</strong>."
        }
      },
      {
        id: "q-12-10-mc5",
        num: 5,
        question: "Hai dự án đầu tư A và B được theo dõi lợi nhuận (triệu đồng) trong $40$ tháng theo các nhóm $[0; 10), [10; 20), [20; 30), [30; 40)$ với tần số dự án A là $4;\\ 16;\\ 16;\\ 4$ và dự án B là $12;\\ 8;\\ 8;\\ 12$. Kết luận nào sau đây đúng?",
        options: [
          "A. Lợi nhuận trung bình dự án B cao hơn dự án A",
          "B. Dự án A rủi ro hơn dự án B vì $s_A > s_B$",
          "C. Cùng lợi nhuận trung bình $20$ triệu, dự án B rủi ro hơn với $s_B \\approx 12{,}04$",
          "D. Hai dự án có độ lệch chuẩn bằng nhau"
        ],
        correctIndex: 2,
        correctAnswer: "C",
        hint: "Tính $\\bar{x}_A = \\bar{x}_B = 20$, rồi tính $s_A = \\sqrt{65} \\approx 8{,}06$ và $s_B = \\sqrt{145} \\approx 12{,}04$.",
        solution: "Cả hai dự án đều đối xứng nên $\\bar{x}_A = \\bar{x}_B = 20$ (triệu). Ta có $s_A = \\sqrt{65} \\approx 8{,}06 < 12{,}04 \\approx \\sqrt{145} = s_B$, do đó dự án B rủi ro hơn. Chọn <strong>C</strong>.",
        similarVariation: {
          question: "Thay đổi tần số dự án A thành $5;\\ 15;\\ 15;\\ 5$ và dự án B thành $10;\\ 10;\\ 10;\\ 10$ ($n = 40$) trên cùng các khoảng $[0; 10)..[30; 40)$. Kết luận nào đúng?",
          options: [
            "A. Dự án A rủi ro hơn dự án B",
            "B. Hai dự án có độ lệch chuẩn đều bằng $10$",
            "C. Cùng trung bình $20$ triệu, dự án B rủi ro hơn với $s_B = \\sqrt{125} \\approx 11{,}18$",
            "D. Không thể so sánh vì thiếu cỡ mẫu"
          ],
          correctIndex: 2,
          correctAnswer: "C",
          hint: "So sánh $s_A = \\sqrt{75} \\approx 8{,}66$ và $s_B = \\sqrt{125} \\approx 11{,}18$.",
          solution: "$\\bar{x}_A = \\bar{x}_B = 20$; $s_A = \\sqrt{75} \\approx 8{,}66 < 11{,}18 \\approx \\sqrt{125} = s_B$, nên dự án B rủi ro hơn. Chọn <strong>C</strong>."
        }
      },
      {
        id: "q-12-10-mc6",
        num: 6,
        question: "Một mẫu X có $\\bar{x}_X = 25$ (triệu đồng), $s_X \\approx 7{,}07$ (triệu đồng) và mẫu Y có $\\bar{x}_Y = 525$ (triệu đồng), $s_Y \\approx 7{,}07$ (triệu đồng). Để đánh giá chính xác mẫu nào có biến động tương đối lớn hơn, ta làm thế nào?",
        options: [
          "A. Kết luận hai mẫu biến động như nhau vì $s_X = s_Y$",
          "B. Chỉ dùng khoảng biến thiên $R$",
          "C. Kết luận mẫu Y rủi ro hơn vì $\\bar{x}_Y$ lớn hơn",
          "D. Dùng hệ số biến thiên $CV = \\dfrac{s}{\\bar{x}}$ và thấy mẫu X ($CV_X \\approx 28{,}3\\%$) biến động mạnh hơn hẳn mẫu Y ($CV_Y \\approx 1{,}35\\%$)"
        ],
        correctIndex: 3,
        correctAnswer: "D",
        hint: "Khi $\\bar{x}_X$ và $\\bar{x}_Y$ chênh lệch rất lớn, phải chuẩn hóa bằng hệ số biến thiên $CV = \\dfrac{s}{\\bar{x}}$.",
        solution: "Do $\\bar{x}_X = 25$ quá nhỏ so với $\\bar{x}_Y = 525$, ta dùng $CV$: $CV_X = \\dfrac{7{,}07}{25} \\approx 28{,}28\\% \\gg 1{,}35\\% \\approx \\dfrac{7{,}07}{525} = CV_Y$. Chọn <strong>D</strong>.",
        similarVariation: {
          question: "Khi muốn so sánh mức độ phân tán doanh thu giữa $100$ cửa hàng tạp hóa bán lẻ và $100$ siêu thị quy mô lớn, công cụ thống kê nào phù hợp nhất?",
          options: [
            "A. Phương sai $s^2$",
            "B. Độ lệch chuẩn $s$",
            "C. Khoảng biến thiên $R$",
            "D. Hệ số biến thiên $CV = \\dfrac{s}{\\bar{x}}$"
          ],
          correctIndex: 3,
          correctAnswer: "D",
          hint: "Vì doanh thu trung bình của siêu thị lớn hơn rất nhiều lần cửa hàng bán lẻ.",
          solution: "Khi giá trị trung bình của hai mẫu chênh lệch rất nhiều, không nên dùng $s^2, s$ mà phải dùng Hệ số biến thiên $CV = \\dfrac{s}{\\bar{x}}$. Chọn <strong>D</strong>."
        }
      }
    ],

    part2TrueFalse: [
      {
        id: "q-12-10-tf1",
        num: 1,
        prompt: "Khảo sát chiều dài (cm) của $20$ mẫu lá cây thu được bảng số liệu:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:8px 0;\"><table style=\"width:100%; max-width:500px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:5px;\">Chiều dài (cm)</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[4; 6)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[6; 8)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[8; 10)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[10; 12)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:5px; font-weight:700;\">Số lá cây</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">2</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">6</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">4</td></tr></table></div>Xét tính đúng sai của các khẳng định sau:",
        hint: "Tính các giá trị đại diện, $\\bar{x}, s^2, s$, và chú ý kiểm tra thật kỹ <strong>đơn vị đo</strong> ở ý d)!",
        items: [
          { label: "a", statement: "Giá trị đại diện các nhóm lần lượt là $5;\\ 7;\\ 9;\\ 11$.", isTrue: true, explain: "<strong>Đúng.</strong> Trung điểm của $[4;6), [6;8), [8;10), [10;12)$ lần lượt là $5;\\ 7;\\ 9;\\ 11$." },
          { label: "b", statement: "Chiều dài trung bình của mẫu lá cây là $\\bar{x} = 8{,}4\\text{ cm}$.", isTrue: true, explain: "<strong>Đúng.</strong> $\\bar{x} = \\dfrac{2\\cdot 5 + 6\\cdot 7 + 8\\cdot 9 + 4\\cdot 11}{20} = 8{,}4\\text{ cm}$." },
          { label: "c", statement: "Phương sai của mẫu số liệu ghép nhóm bằng $3{,}24$.", isTrue: true, explain: "<strong>Đúng.</strong> $s^2 = \\dfrac{1}{20}(2\\cdot 25 + 6\\cdot 49 + 8\\cdot 81 + 4\\cdot 121) - 8{,}4^2 = 73{,}8 - 70{,}56 = 3{,}24$." },
          { label: "d", statement: "Độ lệch chuẩn của mẫu số liệu ghép nhóm bằng $1{,}8\\text{ cm}^2$.", isTrue: false, explain: "<strong>Sai ở đơn vị!</strong> Độ lệch chuẩn $s = \\sqrt{3{,}24} = 1{,}8$ mang cùng đơn vị đo với dữ liệu là <strong>$\\text{cm}$</strong>, KHÔNG phải $\\text{cm}^2$!" }
        ],
        similarVariation: {
          prompt: "Thay đổi tần số $20$ mẫu lá cây trên thành $4;\\ 6;\\ 6;\\ 4$ trên cùng các nhóm $[4; 6), [6; 8), [8; 10), [10; 12)$. Xét tính đúng sai của các khẳng định sau:",
          hint: "Do tần số đối xứng ($4;6;6;4$) nên $\\bar{x} = 8\\text{ cm}$. Tính tiếp $s^2$ và $s$.",
          items: [
            { label: "a", statement: "Chiều dài trung bình của mẫu lá cây là $\\bar{x} = 8\\text{ cm}$.", isTrue: true, explain: "<strong>Đúng.</strong> Do tính đối xứng qua $8$, $\\bar{x} = 8\\text{ cm}$." },
            { label: "b", statement: "Phương sai của mẫu số liệu ghép nhóm bằng $4{,}2$.", isTrue: true, explain: "<strong>Đúng.</strong> $s^2 = \\dfrac{1}{20}(4\\cdot 25 + 6\\cdot 49 + 6\\cdot 81 + 4\\cdot 121) - 8^2 = 68{,}2 - 64 = 4{,}2$." },
            { label: "c", statement: "Độ lệch chuẩn làm tròn đến hàng phần trăm là $2{,}05\\text{ cm}$.", isTrue: true, explain: "<strong>Đúng.</strong> $s = \\sqrt{4{,}2} \\approx 2{,}05\\text{ cm}$." },
            { label: "d", statement: "Độ lệch chuẩn luôn có đơn vị bằng bình phương đơn vị của mẫu số liệu.", isTrue: false, explain: "<strong>Sai.</strong> Phương sai mới có đơn vị bình phương, còn độ lệch chuẩn $s$ luôn có <strong>cùng đơn vị đo</strong> với dữ liệu ($\\text{cm}$)." }
          ]
        }
      },
      {
        id: "q-12-10-tf2",
        num: 2,
        prompt: "Thời gian di chuyển đi học (phút) của $20$ học sinh được thống kê như sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:8px 0;\"><table style=\"width:100%; max-width:500px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:5px;\">Thời gian (phút)</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[20; 24)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[24; 28)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[28; 32)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[32; 36)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:5px; font-weight:700;\">Số học sinh</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">3</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">7</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">6</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">4</td></tr></table></div>Xét tính đúng sai của các khẳng định sau:",
        hint: "Giá trị đại diện là $22;\\ 26;\\ 30;\\ 34$. Nhớ rõ $\\hat{s}^2 = \\dfrac{n}{n-1}s^2 > s^2$!",
        items: [
          { label: "a", statement: "Thời gian đi học trung bình là $\\bar{x} = 28{,}2$ phút.", isTrue: true, explain: "<strong>Đúng.</strong> $\\bar{x} = \\dfrac{3\\cdot 22 + 7\\cdot 26 + 6\\cdot 30 + 4\\cdot 34}{20} = 28{,}2$ phút." },
          { label: "b", statement: "Phương sai của mẫu là $s^2 = 15{,}16$.", isTrue: true, explain: "<strong>Đúng.</strong> $s^2 = \\dfrac{1}{20}(3\\cdot 22^2 + 7\\cdot 26^2 + 6\\cdot 30^2 + 4\\cdot 34^2) - 28{,}2^2 = 810{,}4 - 795{,}24 = 15{,}16$." },
          { label: "c", statement: "Độ lệch chuẩn làm tròn đến hàng phần trăm là $3{,}89$ phút.", isTrue: true, explain: "<strong>Đúng.</strong> $s = \\sqrt{15{,}16} \\approx 3{,}89$ phút." },
          { label: "d", statement: "Phương sai mẫu hiệu chỉnh $\\hat{s}^2$ (chia cho $n - 1$) luôn nhỏ hơn $s^2$ (chia cho $n$).", isTrue: false, explain: "<strong>Sai.</strong> Vì $n - 1 < n$ nên cùng một tử số dương ta luôn có $\\hat{s}^2 = \\dfrac{20}{19}s^2 \\approx 15{,}96 > 15{,}16 = s^2$." }
        ],
        similarVariation: {
          prompt: "Đổi tần số thời gian đi học của $20$ học sinh trên thành $4;\\ 6;\\ 6;\\ 4$. Xét tính đúng sai của các khẳng định sau:",
          hint: "Tần số đối xứng nên $\\bar{x} = 28$ phút. Tính $s^2, s$ và $\\hat{s}^2 = \\dfrac{20}{19}s^2$.",
          items: [
            { label: "a", statement: "Thời gian đi học trung bình là $\\bar{x} = 28$ phút.", isTrue: true, explain: "<strong>Đúng.</strong> Đối xứng qua $28$ nên $\\bar{x} = 28$ phút." },
            { label: "b", statement: "Phương sai của mẫu là $s^2 = 16{,}8$.", isTrue: true, explain: "<strong>Đúng.</strong> $s^2 = \\dfrac{1}{20}(4\\cdot 22^2 + 6\\cdot 26^2 + 6\\cdot 30^2 + 4\\cdot 34^2) - 28^2 = 800{,}8 - 784 = 16{,}8$." },
            { label: "c", statement: "Độ lệch chuẩn làm tròn đến hàng phần trăm là $4{,}10$ phút.", isTrue: true, explain: "<strong>Đúng.</strong> $s = \\sqrt{16{,}8} \\approx 4{,}10$ phút." },
            { label: "d", statement: "Phương sai hiệu chỉnh $\\hat{s}^2$ (chia cho $19$) nhỏ hơn $16{,}8$.", isTrue: false, explain: "<strong>Sai.</strong> $\\hat{s}^2 = \\dfrac{20}{19}\\cdot 16{,}8 \\approx 17{,}68 > 16{,}8$." }
          ]
        }
      },
      {
        id: "q-12-10-tf3",
        num: 3,
        prompt: "Lợi nhuận hằng tháng (triệu đồng) trong $20$ tháng của hai cửa hàng A và B được cho trong bảng ghép nhóm:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:8px 0;\"><table style=\"width:100%; max-width:520px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:5px;\">Lợi nhuận (triệu)</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[0; 4)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[4; 8)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[8; 12)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[12; 16)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:5px; font-weight:700;\">Cửa hàng A</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">2</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">2</td></tr><tr><td style=\"border:1px solid #cbd5e1; padding:5px; font-weight:700;\">Cửa hàng B</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">6</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">4</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">4</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">6</td></tr></table></div>Xét tính đúng sai của các khẳng định sau:",
        hint: "Giá trị đại diện là $2;\\ 6;\\ 10;\\ 14$. Cả hai cửa hàng đều đối xứng qua $8$!",
        items: [
          { label: "a", statement: "Lợi nhuận trung bình mỗi tháng của hai cửa hàng đều bằng $8$ triệu đồng.", isTrue: true, explain: "<strong>Đúng.</strong> Do tần số đối xứng qua mốc $8$ nên $\\bar{x}_A = \\bar{x}_B = 8$ triệu." },
          { label: "b", statement: "Độ lệch chuẩn lợi nhuận của cửa hàng A là $\\sqrt{10{,}4} \\approx 3{,}22$ triệu đồng.", isTrue: true, explain: "<strong>Đúng.</strong> $s_A^2 = \\dfrac{1}{20}(2\\cdot 4 + 8\\cdot 36 + 8\\cdot 100 + 2\\cdot 196) - 64 = 10{,}4 \\Rightarrow s_A \\approx 3{,}22$." },
          { label: "c", statement: "Độ lệch chuẩn lợi nhuận của cửa hàng B lớn hơn $4{,}5$ triệu đồng.", isTrue: true, explain: "<strong>Đúng.</strong> $s_B^2 = \\dfrac{1}{20}(6\\cdot 4 + 4\\cdot 36 + 4\\cdot 100 + 6\\cdot 196) - 64 = 23{,}2 \\Rightarrow s_B \\approx 4{,}82 > 4{,}5$." },
          { label: "d", statement: "Cửa hàng A có hoạt động kinh doanh ít rủi ro (ổn định) hơn cửa hàng B.", isTrue: true, explain: "<strong>Đúng.</strong> Vì $\\bar{x}_A = \\bar{x}_B = 8$ và $s_A < s_B$ nên cửa hàng A ít rủi ro hơn." }
        ],
        similarVariation: {
          prompt: "Thay đổi tần số Cửa hàng A thành $3;\\ 7;\\ 7;\\ 3$ và Cửa hàng B thành $5;\\ 5;\\ 5;\\ 5$ ($n = 20$) trên cùng các nhóm $[0; 4)..[12; 16)$. Xét các khẳng định sau:",
          hint: "Kiểm tra $\\bar{x} = 8$, $s_A^2 = 13{,}6$ và $s_B^2 = 20$.",
          items: [
            { label: "a", statement: "Cả hai cửa hàng vẫn có lợi nhuận trung bình bằng $8$ triệu đồng.", isTrue: true, explain: "<strong>Đúng.</strong> Hai bảng vẫn đối xứng qua $8$." },
            { label: "b", statement: "Phương sai của cửa hàng B bằng $20$.", isTrue: true, explain: "<strong>Đúng.</strong> $s_B^2 = \\dfrac{5(4+36+100+196)}{20} - 64 = 84 - 64 = 20$." },
            { label: "c", statement: "Độ lệch chuẩn của cửa hàng A xấp xỉ $3{,}69$ triệu đồng.", isTrue: true, explain: "<strong>Đúng.</strong> $s_A^2 = 13{,}6 \\Rightarrow s_A = \\sqrt{13{,}6} \\approx 3{,}69$." },
            { label: "d", statement: "Cửa hàng B hoạt động ổn định hơn cửa hàng A.", isTrue: false, explain: "<strong>Sai.</strong> $s_B = \\sqrt{20} \\approx 4{,}47 > 3{,}69 \\approx s_A$, nên A vẫn ổn định hơn B." }
          ]
        }
      },
      {
        id: "q-12-10-tf4",
        num: 4,
        prompt: "<em>(Biến thể Bài 3.5 SGK tr. 84)</em> Bảng thống kê tuổi thọ (năm) của $40$ linh kiện điện tử ở Phân xưởng 1 và $40$ linh kiện ở Phân xưởng 2:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:8px 0;\"><table style=\"width:100%; max-width:540px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:5px;\">Tuổi thọ (năm)</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[1{,}5; 2)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[2; 2{,}5)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[2{,}5; 3)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[3; 3{,}5)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[3{,}5; 4)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:5px; font-weight:700;\">Phân xưởng 1</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">4</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">9</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">13</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">6</td></tr><tr><td style=\"border:1px solid #cbd5e1; padding:5px; font-weight:700;\">Phân xưởng 2</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">2</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">20</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">7</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">3</td></tr></table></div>Xét tính đúng sai của các khẳng định sau:",
        hint: "Đưa số liệu hai phân xưởng vào Casio 580 và đọc <code>x̄</code>, <code>σ²x</code>, <code>σx</code>.",
        items: [
          { label: "a", statement: "Tuổi thọ trung bình của linh kiện Phân xưởng 1 xấp xỉ $2{,}79$ năm.", isTrue: true, explain: "<strong>Đúng.</strong> $\\bar{x}_1 = 2{,}7875 \\approx 2{,}79$ năm." },
          { label: "b", statement: "Phương sai tuổi thọ của Phân xưởng 1 nhỏ hơn $0{,}30$.", isTrue: false, explain: "<strong>Sai.</strong> $s_1^2 = \\dfrac{2271}{6400} \\approx 0{,}355 > 0{,}30$." },
          { label: "c", statement: "Độ lệch chuẩn của Phân xưởng 2 làm tròn đến hàng phần trăm là $0{,}47$ năm.", isTrue: true, explain: "<strong>Đúng.</strong> $s_2^2 = \\dfrac{1399}{6400} \\approx 0{,}2186 \\Rightarrow s_2 \\approx 0{,}47$ năm." },
          { label: "d", statement: "Tuổi thọ linh kiện của Phân xưởng 2 đồng đều hơn Phân xưởng 1.", isTrue: true, explain: "<strong>Đúng.</strong> Vì $s_2 \\approx 0{,}47 < 0{,}60 \\approx s_1$." }
        ],
        similarVariation: {
          prompt: "Đổi tần số Phân xưởng 1 thành $5;\\ 10;\\ 12;\\ 8;\\ 5$ và Phân xưởng 2 thành $2;\\ 7;\\ 22;\\ 7;\\ 2$ ($n = 40$). Xét tính đúng sai của các khẳng định sau:",
          hint: "Kiểm tra lại với máy tính: $\\bar{x}_1 = 2{,}725$; $\\bar{x}_2 = 2{,}75$; $s_1 \\approx 0{,}60$; $s_2 \\approx 0{,}43$.",
          items: [
            { label: "a", statement: "Tuổi thọ trung bình của Phân xưởng 2 là $\\bar{x}_2 = 2{,}75$ năm.", isTrue: true, explain: "<strong>Đúng.</strong> Do tần số Phân xưởng 2 đối xứng qua nhóm $[2{,}5; 3)$." },
            { label: "b", statement: "Phương sai của Phân xưởng 2 bằng $0{,}1875$.", isTrue: true, explain: "<strong>Đúng.</strong> $s_2^2 = \\dfrac{3}{16} = 0{,}1875$." },
            { label: "c", statement: "Độ lệch chuẩn của Phân xưởng 1 nhỏ hơn $0{,}50$ năm.", isTrue: false, explain: "<strong>Sai.</strong> $s_1^2 = \\dfrac{579}{1600} \\approx 0{,}3619 \\Rightarrow s_1 \\approx 0{,}60 > 0{,}50$." },
            { label: "d", statement: "Phân xưởng 2 tiếp tục có tuổi thọ đồng đều hơn Phân xưởng 1.", isTrue: true, explain: "<strong>Đúng.</strong> $s_2 \\approx 0{,}43 < 0{,}60 \\approx s_1$." }
          ]
        }
      }
    ],

    part3ShortAnswer: [
      {
        id: "q-12-10-sa1",
        num: 1,
        question: "Biểu đồ cột dưới đây mô tả tuổi thọ (tháng) của $20$ linh kiện điện tử chia theo $4$ nhóm $[10; 14), [14; 18), [18; 22), [22; 26)$:<div class=\"tikz-svg-wrap\" style=\"text-align:center; margin:10px 0;\"><svg viewBox=\"0 0 540 195\" style=\"max-width:500px; width:100%; height:auto; display:block; margin:0 auto; background:#fff; border:1px solid #cbd5e1; border-radius:10px;\"><rect x=\"0\" y=\"0\" width=\"540\" height=\"26\" rx=\"8\" fill=\"#eff6ff\"/><text x=\"270\" y=\"17\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#1e3a8a\">TUỔI THỌ 20 LINH KIỆN ĐIỆN TỬ (THÁNG)</text><line x1=\"60\" y1=\"158\" x2=\"490\" y2=\"158\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"60\" y1=\"158\" x2=\"60\" y2=\"38\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"100\" y=\"132\" width=\"68\" height=\"26\" fill=\"#60a5fa\" rx=\"3\"/><text x=\"134\" y=\"125\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">2</text><rect x=\"195\" y=\"80\" width=\"68\" height=\"78\" fill=\"#2563eb\" rx=\"3\"/><text x=\"229\" y=\"73\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">6</text><rect x=\"290\" y=\"54\" width=\"68\" height=\"104\" fill=\"#1d4ed8\" rx=\"3\"/><text x=\"324\" y=\"47\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">8</text><rect x=\"385\" y=\"106\" width=\"68\" height=\"52\" fill=\"#60a5fa\" rx=\"3\"/><text x=\"419\" y=\"99\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e293b\">4</text><text x=\"134\" y=\"175\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">[10;14)</text><text x=\"229\" y=\"175\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">[14;18)</text><text x=\"324\" y=\"175\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">[18;22)</text><text x=\"419\" y=\"175\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">[22;26)</text></svg></div>Hãy tính độ lệch chuẩn $s$ của mẫu số liệu ghép nhóm trên.",
        prompt: "Nhập giá trị chính xác của độ lệch chuẩn $s$:",
        correctAnswer: "3.6",
        unit: "tháng",
        hint: "Giá trị đại diện là $12;\\ 16;\\ 20;\\ 24$ với tần số $2;\\ 6;\\ 8;\\ 4$. Tính $\\bar{x} = 18{,}8$ rồi $s^2 = 12{,}96$.",
        solution: "Với $n = 20$ và các giá trị đại diện $12;\\ 16;\\ 20;\\ 24$:<br>• $\\bar{x} = \\dfrac{2\\cdot 12 + 6\\cdot 16 + 8\\cdot 20 + 4\\cdot 24}{20} = 18{,}8$.<br>• $s^2 = \\dfrac{1}{20}(2\\cdot 12^2 + 6\\cdot 16^2 + 8\\cdot 20^2 + 4\\cdot 24^2) - 18{,}8^2 = 366{,}4 - 353{,}44 = 12{,}96$.<br>• $s = \\sqrt{12{,}96} = 3{,}6$ (tháng).",
        similarVariation: {
          question: "Nếu số linh kiện ở $4$ cột $[10; 14), [14; 18), [18; 22), [22; 26)$ lần lượt là $3;\\ 7;\\ 6;\\ 4$ ($n = 20$), hãy tính độ lệch chuẩn $s$ (làm tròn đến hàng phần trăm).",
          prompt: "Nhập giá trị $s$ làm tròn đến hàng phần trăm:",
          correctAnswer: "3.89",
          unit: "tháng",
          hint: "Tính $\\bar{x} = 18{,}2$, rồi $s^2 = 15{,}16$.",
          solution: "$\\bar{x} = 18{,}2$; $s^2 = \\dfrac{1}{20}(3\\cdot 12^2 + 7\\cdot 16^2 + 6\\cdot 20^2 + 4\\cdot 24^2) - 18{,}2^2 = 15{,}16 \\Rightarrow s = \\sqrt{15{,}16} \\approx 3{,}89$ (tháng)."
        }
      },
      {
        id: "q-12-10-sa2",
        num: 2,
        question: "Hai dự án A (xanh) và B (vàng đồng) được theo dõi lợi nhuận (triệu đồng) trong $40$ tháng theo các nhóm $[0; 10), [10; 20), [20; 30), [30; 40)$:<div class=\"tikz-svg-wrap\" style=\"text-align:center; margin:10px 0;\"><svg viewBox=\"0 0 540 200\" style=\"max-width:500px; width:100%; height:auto; display:block; margin:0 auto; background:#fff; border:1px solid #cbd5e1; border-radius:10px;\"><rect x=\"0\" y=\"0\" width=\"540\" height=\"26\" rx=\"8\" fill=\"#fffbeb\"/><text x=\"270\" y=\"17\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#92400e\">LỢI NHUẬN 40 THÁNG CỦA HAI DỰ ÁN A VÀ B (TRIỆU ĐỒNG)</text><line x1=\"60\" y1=\"162\" x2=\"495\" y2=\"162\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"60\" y1=\"162\" x2=\"60\" y2=\"38\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"92\" y=\"134\" width=\"28\" height=\"28\" fill=\"#2563eb\"/><text x=\"106\" y=\"128\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#1d4ed8\">4</text><rect x=\"124\" y=\"78\" width=\"28\" height=\"84\" fill=\"#f59e0b\"/><text x=\"138\" y=\"72\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#b45309\">12</text><rect x=\"190\" y=\"50\" width=\"28\" height=\"112\" fill=\"#2563eb\"/><text x=\"204\" y=\"44\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#1d4ed8\">16</text><rect x=\"222\" y=\"106\" width=\"28\" height=\"56\" fill=\"#f59e0b\"/><text x=\"236\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#b45309\">8</text><rect x=\"288\" y=\"50\" width=\"28\" height=\"112\" fill=\"#2563eb\"/><text x=\"302\" y=\"44\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#1d4ed8\">16</text><rect x=\"320\" y=\"106\" width=\"28\" height=\"56\" fill=\"#f59e0b\"/><text x=\"334\" y=\"100\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#b45309\">8</text><rect x=\"386\" y=\"134\" width=\"28\" height=\"28\" fill=\"#2563eb\"/><text x=\"400\" y=\"128\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#1d4ed8\">4</text><rect x=\"418\" y=\"78\" width=\"28\" height=\"84\" fill=\"#f59e0b\"/><text x=\"432\" y=\"72\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#b45309\">12</text><text x=\"122\" y=\"179\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">[0;10)</text><text x=\"220\" y=\"179\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">[10;20)</text><text x=\"318\" y=\"179\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">[20;30)</text><text x=\"416\" y=\"179\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">[30;40)</text></svg></div>Tính độ lệch chuẩn của dự án có mức độ rủi ro lớn hơn (làm tròn đến hàng phần trăm).",
        prompt: "Nhập độ lệch chuẩn dự án rủi ro hơn (làm tròn 2 chữ số):",
        correctAnswer: "12.04",
        unit: "triệu đồng",
        hint: "Dự án A là $4;\\ 16;\\ 16;\\ 4$, Dự án B là $12;\\ 8;\\ 8;\\ 12$. Cùng trung bình $20$, dự án B có nhiều tháng ở hai đầu biên hơn nên rủi ro hơn.",
        solution: "Cả hai dự án đều có $\\bar{x}_A = \\bar{x}_B = 20$.<br>• $s_A = \\sqrt{\\dfrac{4\\cdot 5^2 + 16\\cdot 15^2 + 16\\cdot 25^2 + 4\\cdot 35^2}{40} - 20^2} = \\sqrt{65} \\approx 8{,}06$.<br>• $s_B = \\sqrt{\\dfrac{12\\cdot 5^2 + 8\\cdot 15^2 + 8\\cdot 25^2 + 12\\cdot 35^2}{40} - 20^2} = \\sqrt{145} \\approx 12{,}04$.<br>Vậy dự án B rủi ro hơn với độ lệch chuẩn $12{,}04$ (triệu đồng).",
        similarVariation: {
          question: "Thay đổi tần số Dự án A thành $5;\\ 15;\\ 15;\\ 5$ và Dự án B thành $10;\\ 10;\\ 10;\\ 10$ ($n = 40$). Tính độ lệch chuẩn của dự án rủi ro hơn (làm tròn đến hàng phần trăm).",
          prompt: "Nhập kết quả làm tròn đến hàng phần trăm:",
          correctAnswer: "11.18",
          unit: "triệu đồng",
          hint: "Dự án B có $10;\\ 10;\\ 10;\\ 10$ phân tán hơn A nên tính $s_B = \\sqrt{125}$.",
          solution: "$s_A = \\sqrt{75} \\approx 8{,}66$; $s_B = \\sqrt{\\dfrac{10(5^2+15^2+25^2+35^2)}{40} - 20^2} = \\sqrt{125} \\approx 11{,}18$ (triệu đồng)."
        }
      },
      {
        id: "q-12-10-sa3",
        num: 3,
        question: "<em>(Bài 3.4 SGK tr. 84)</em> Kiểm tra khối lượng $30$ bao xi măng (kg) thu được dãy số liệu: $49{,}5; 51{,}1; 50{,}8; 50{,}2; 48{,}7; 49{,}6; 51{,}3; 51{,}4; 50{,}1; 50{,}5; 48{,}9; 49{,}3; 50{,}7; 48{,}8; 49{,}8; 48{,}8; 51{,}2; 50{,}4; 50{,}0; 51{,}2; 51{,}4; 48{,}7; 51{,}2; 50{,}6; 50{,}9; 49{,}2; 50{,}7; 51{,}1; 48{,}6; 49{,}6$. Khi ghép nhóm vào $6$ khoảng $[48{,}5; 49), [49; 49{,}5), [49{,}5; 50), [50; 50{,}5), [50{,}5; 51), [51; 51{,}5)$, độ lệch chuẩn $s$ của mẫu ghép nhóm (làm tròn đến hàng phần trăm) là bao nhiêu?",
        prompt: "Nhập độ lệch chuẩn $s$ làm tròn đến hàng phần trăm:",
        correctAnswer: "0.93",
        unit: "kg",
        hint: "Đếm tần số ở 6 nhóm thu được $6;\\ 2;\\ 4;\\ 4;\\ 6;\\ 8$ ($n = 30$), rồi bấm Casio 580.",
        solution: "Ghép nhóm thu được bảng tần số cho $6$ khoảng là $6;\\ 2;\\ 4;\\ 4;\\ 6;\\ 8$ ($n = 30$).<br>• $\\bar{x} = \\dfrac{3011}{60} \\approx 50{,}183\\text{ (kg)}$.<br>• $s^2 = \\dfrac{194}{225} \\approx 0{,}8622$.<br>• $s = \\sqrt{\\dfrac{194}{225}} \\approx 0{,}93\\text{ (kg)}$ (xấp xỉ tốt độ lệch chuẩn mẫu gốc $s_{\\text{gốc}} \\approx 0{,}93\\text{ kg}$).",
        similarVariation: {
          question: "<em>(Biến thể Bài 3.4 SGK)</em> Cũng với bảng ghép nhóm $6$ khoảng trên ($m = 6;\\ 2;\\ 4;\\ 4;\\ 6;\\ 8$), giá trị <strong>phương sai $s^2$</strong> (làm tròn đến hàng phần trăm) bằng bao nhiêu?",
          prompt: "Nhập giá trị $s^2$ làm tròn đến hàng phần trăm:",
          correctAnswer: "0.86",
          unit: "kg²",
          hint: "Phương sai $s^2 = \\dfrac{194}{225}$.",
          solution: "$s^2 = \\dfrac{194}{225} \\approx 0{,}86$."
        }
      }
    ]
  }
};
