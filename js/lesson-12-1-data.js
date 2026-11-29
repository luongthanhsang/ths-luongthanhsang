/**
 * BÀI HỌC SỐ: BÀI 1. TÍNH ĐƠN ĐIỆU VÀ CỰC TRỊ CỦA HÀM SỐ
 * Toán 12 - Tập 1 (Bộ sách Kết nối tri thức với cuộc sống - Trang 5 đến 12)
 * Biên soạn & Chuẩn hóa 5 Sao: ThS. Lương Thanh Sáng (THPT Nguyễn Văn Thoại, Thoại Sơn, An Giang)
 * =========================================================================================
 */

window.LESSON_12_C1_B1_DATA = {
  id: "12-c1-b1",
  number: "Bài 1",
  title: "Tính đơn điệu và cực trị của hàm số",
  isFeaturedLesson: true,
  isInteractiveDigitalLesson: true,

  // =======================================================================================
  // PHẦN I. LỜI CHÀO CỦA THẦY SÁNG (5% TIẾN TRÌNH)
  // =======================================================================================
  teacherWelcome: {
    greetingText: "Thầy Lương Thanh Sáng thân ái chào tất cả các em học sinh lớp 12! Hôm nay chúng ta chính thức mở đầu chương trình Giải tích lớp 12 với bài học nền tảng nhưng vô cùng thú vị: Tính đơn điệu và cực trị của hàm số. Từ việc dự đoán thời điểm một vật chuyển động đảo chiều, thiết kế nhịp cầu vòm parabol sao cho chịu lực tối ưu, cho đến bài toán tối đa hóa lợi nhuận sản xuất của doanh nghiệp, tất cả đều xoay quanh đạo hàm, chiều biến thiên và các điểm cực trị. Thầy tin rằng với từng ví dụ trực quan, bảng biến thiên mạch lạc và câu hỏi tương tác ngay trong bài giảng, các em sẽ làm chủ hoàn toàn chuyên đề trọng tâm này. Chúng ta cùng bắt đầu nhé!",
    audioScript: "Thầy Lương Thanh Sáng thân ái chào tất cả các em học sinh lớp 12! Hôm nay chúng ta chính thức mở đầu chương trình Giải tích lớp 12 với bài học nền tảng nhưng vô cùng thú vị: Tính đơn điệu và cực trị của hàm số. Từ việc dự đoán thời điểm một vật chuyển động đảo chiều, thiết kế nhịp cầu vòm pa-ra-bon sao cho chịu lực tối ưu, cho đến bài toán tối đa hóa lợi nhuận sản xuất của doanh nghiệp, tất cả đều xoay quanh đạo hàm, chiều biến thiên và các điểm cực trị. Thầy tin rằng với từng ví dụ trực quan, bảng biến thiên mạch lạc và câu hỏi tương tác ngay trong bài giảng, các em sẽ làm chủ hoàn toàn chuyên đề trọng tâm này. Chúng ta cùng bắt đầu nhé!",
    audioUrl: "assets/audio/b12_1_welcome.mp3",
    buttonLabel: "Nghe lời chào truyền cảm hứng của Thầy Sáng",
    voiceLabel: "Giọng đọc AI của ThS. Lương Thanh Sáng"
  },

  // =======================================================================================
  // PHẦN II. MỤC TIÊU & YÊU CẦU CẦN ĐẠT (5% TIẾN TRÌNH)
  // =======================================================================================
  learningGoals: [
    "<strong>Về tính đơn điệu của hàm số:</strong> Nhận biết tính đồng biến, nghịch biến của hàm số trên một khoảng thông qua dấu của đạo hàm cấp một; thiết lập được bảng biến thiên để tìm chính xác các khoảng đơn điệu của hàm đa thức và hàm phân thức.",
    "<strong>Về cực trị của hàm số:</strong> Nêu được định nghĩa điểm cực đại, điểm cực tiểu, giá trị cực đại, giá trị cực tiểu của hàm số và điểm cực trị của đồ thị; nhận diện cực trị từ đồ thị, bảng biến thiên và định lí đổi dấu của đạo hàm $f'(x)$ (kết hợp kiểm tra bằng $f''(x_0)$).",
    "<strong>Về vận dụng thực tiễn & Giải quyết vấn đề:</strong> Sử dụng đạo hàm để giải quyết các bài toán thực tế về vận tốc chuyển động chất điểm, thiết kế kỹ thuật (cầu vòm, thể tích hình khối) và tối ưu hóa lợi nhuận sản xuất.",
    "<strong>Về năng lực số (TT 02/2025/TT-BGDĐT):</strong> Biết khai thác phần mềm vẽ đồ thị (như GeoGebra) để quan sát trực quan dáng điệu đi lên, đi xuống và xác định nhanh tọa độ điểm cực trị của đồ thị hàm số."
  ],
  goalsAudioScript: "Sau khi hoàn thành Bài 1 Tính đơn điệu và cực trị của hàm số, các em cần đạt được bốn mục tiêu trọng tâm chuẩn chương trình giáo dục phổ thông 2018. Thứ nhất, hiểu và sử dụng thành thạo dấu của đạo hàm cùng bảng biến thiên để xác định các khoảng đồng biến, nghịch biến của hàm số. Thứ hai, phân biệt rạch ròi điểm cực trị của hàm số, giá trị cực trị và điểm cực trị của đồ thị, đồng thời áp dụng đúng điều kiện đủ đổi dấu của đạo hàm khi tìm cực trị. Thứ ba, vận dụng đạo hàm vào các bài toán thực tế như khảo sát chiều chuyển động và bài toán tối ưu. Thứ tư, phát triển năng lực số khi biết sử dụng phần mềm vẽ đồ thị để kiểm chứng tính đơn điệu và cực trị.",
  goalsAudioUrl: "assets/audio/b12_1_goals.mp3",
  goalsButtonLabel: "Nghe thầy Sáng tóm tắt mục tiêu bài học",

  // =======================================================================================
  // PHẦN III. TIẾN TRÌNH BÀI HỌC ĐA PHƯƠNG TIỆN TƯƠNG TÁC (70% TIẾN TRÌNH)
  // =======================================================================================
  hook: {
    title: "Tình huống mở đầu: Chuyển động của chất điểm & Nhịp cầu vòm (SGK tr. 5)",
    story: "Một chất điểm chuyển động thẳng có phương trình quãng đường phụ thuộc thời gian là $s(t) = t^3 - 9t^2 + 15t$ ($t \\ge 0$, $t$ tính bằng giây, $s$ tính bằng mét — Hình 1.1 SGK). Quan sát quỹ đạo đồ thị $s(t)$, có lúc chất điểm tiến về phía trước theo chiều dương, nhưng cũng có lúc nó dừng lại rồi quay ngược chiều âm trước khi đổi hướng đi tới tiếp! Vậy <strong>làm sao không cần vẽ đồ thị mà chỉ dùng phép tính vi phân</strong> ta vẫn biết chính xác trong khoảng thời gian nào chất điểm đi theo chiều dương, lúc nào đi ngược chiều và tại thời điểm nào chất điểm đạt vị trí xa nhất theo hai phía?",
    illustrationSvg: `<div class="tikz-svg-wrap" style="text-align: center; margin: 16px 0;">
  <svg viewBox="0 0 720 310" style="max-width: 700px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 14px; border: 1.5px solid #2563eb; box-shadow: 0 6px 18px rgba(37, 99, 235, 0.1);">
    <defs>
      <marker id="arr-b1-hook" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
      </marker>
    </defs>

    <rect x="0" y="0" width="720" height="36" rx="12" fill="#eff6ff"/>
    <text x="360" y="23" text-anchor="middle" font-family="'Segoe UI', Roboto, sans-serif" font-size="13.5" font-weight="bold" fill="#1e3a8a">HÌNH 1.1 SGK: ĐỒ THỊ CHUYỂN ĐỘNG s(t) = t³ − 9t² + 15t (t ≥ 0)</text>

    <!-- Trục tọa độ bên trái: hệ trục (t, s) -->
    <!-- Gốc O tại (95, 165). Trục t: x từ 70 -> 430 (tỷ lệ 1s = 48px, max t=6.5). Trục s: y lên -3px/m? Nén nhẹ: s=+7 -> 165-42=123; s=-25 -> 165+95=260; 1 đơn vị s = 3.8px -->
    <rect x="20" y="48" width="435" height="246" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <!-- Tô màu vùng theo chiều dương/âm -->
    <rect x="95" y="58" width="48" height="218" fill="#dcfce7" fill-opacity="0.45"/>
    <rect x="143" y="58" width="192" height="218" fill="#fef3c7" fill-opacity="0.45"/>
    <rect x="335" y="58" width="85" height="218" fill="#dcfce7" fill-opacity="0.45"/>

    <!-- Trục Ot và Os -->
    <line x1="65" y1="165" x2="430" y2="165" stroke="#1e293b" stroke-width="2" marker-end="url(#arr-b1-hook)"/>
    <text x="436" y="170" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="bold" fill="#1e293b">t (s)</text>
    <line x1="95" y1="280" x2="95" y2="56" stroke="#1e293b" stroke-width="2" marker-end="url(#arr-b1-hook)"/>
    <text x="103" y="64" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="bold" fill="#1e293b">s (m)</text>
    <text x="82" y="180" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="bold" fill="#475569">O</text>

    <!-- Đường dóng tại t=1 (x=143, y=138), t=5 (x=335, y=260) -->
    <line x1="143" y1="165" x2="143" y2="138" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="4 3"/>
    <line x1="95" y1="138" x2="143" y2="138" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="4 3"/>
    <text x="143" y="180" text-anchor="middle" font-size="12" font-weight="bold" fill="#16a34a">1</text>
    <text x="86" y="142" text-anchor="end" font-size="12" font-weight="bold" fill="#16a34a">7</text>

    <line x1="335" y1="165" x2="335" y2="260" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 3"/>
    <line x1="95" y1="260" x2="335" y2="260" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 3"/>
    <text x="335" y="156" text-anchor="middle" font-size="12" font-weight="bold" fill="#d97706">5</text>
    <text x="88" y="264" text-anchor="end" font-size="12" font-weight="bold" fill="#d97706">−25</text>

    <!-- Đồ thị bậc 3 s(t) qua (0,0)->(95,165), (1,7)->(143,138), (2.38,0)->(209,165), (5,-25)->(335,260), (6.2,-5)->(393,184), (6.65,0)->(414,165) -->
    <path d="M 95,165 C 115,140 128,138 143,138 C 185,138 275,260 335,260 C 370,260 398,195 418,125" fill="none" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>

    <!-- Điểm cực đại & cực tiểu -->
    <circle cx="143" cy="138" r="5" fill="#16a34a" stroke="#ffffff" stroke-width="1.5"/>
    <text x="155" y="128" font-size="11.5" font-weight="bold" fill="#15803d">Cực đại (1; 7)</text>
    <circle cx="335" cy="260" r="5" fill="#f59e0b" stroke="#ffffff" stroke-width="1.5"/>
    <text x="335" y="280" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#b45309">Cực tiểu (5; −25)</text>

    <!-- Nhãn trạng thái -->
    <text x="119" y="80" text-anchor="middle" font-size="11" font-weight="bold" fill="#16a34a">v &gt; 0 ↗</text>
    <text x="239" y="80" text-anchor="middle" font-size="11" font-weight="bold" fill="#b45309">v &lt; 0 ↘ (ngược chiều)</text>
    <text x="378" y="80" text-anchor="middle" font-size="11" font-weight="bold" fill="#16a34a">v &gt; 0 ↗</text>

    <!-- Khung tóm tắt liên kết phải -->
    <rect x="468" y="48" width="232" height="246" rx="10" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="1.2"/>
    <text x="584" y="74" text-anchor="middle" font-size="13" font-weight="bold" fill="#0369a1">BÀI TOÁN THỰC TIỄN</text>
    <line x1="486" y1="84" x2="682" y2="84" stroke="#bae6fd" stroke-width="1"/>
    <text x="484" y="106" font-size="12" font-weight="bold" fill="#1e293b">1. Vận tốc tức thời:</text>
    <text x="492" y="126" font-size="12" fill="#2563eb" font-weight="bold">v(t) = s'(t) = 3t² − 18t + 15</text>
    <text x="484" y="152" font-size="12" font-weight="bold" fill="#1e293b">2. Dấu hiệu đổi chiều:</text>
    <text x="492" y="172" font-size="11.5" fill="#334155">• v(t) &gt; 0 ⇒ Đi tới (ĐB)</text>
    <text x="492" y="191" font-size="11.5" fill="#334155">• v(t) &lt; 0 ⇒ Đi lùi (NB)</text>
    <text x="492" y="210" font-size="11.5" fill="#b45309" font-weight="bold">• v(t) = 0 và đổi dấu ⇒ Đảo chiều!</text>
    <rect x="484" y="226" width="200" height="54" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
    <text x="584" y="247" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#92400e">Tại t = 1s và t = 5s,</text>
    <text x="584" y="265" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#92400e">chất điểm dừng lại để đổi hướng!</text>
  </svg>
</div>`,
    illustrationCaption: "Hình 1.1 SGK Toán 12 Tập 1: Đồ thị hàm quãng đường $s(t) = t^3 - 9t^2 + 15t$ minh họa chiều chuyển động và điểm đổi chiều",
    question: "Theo em, tại sao khi vận tốc $v(t) = s'(t)$ mang dấu âm trên khoảng $(1; 5)$ thì đồ thị $s(t)$ lại đi xuống từ trái sang phải, và tại $t = 1$ hay $t = 5$ chất điểm lại có sự đổi chiều chuyển động?",
    audioScript: "Chào mừng các em đến với tình huống mở đầu của Bài 1 theo Hình 1.1 sách giáo khoa Kết nối tri thức. Một chất điểm chuyển động thẳng có quãng đường $s(t) = t^3 - 9t^2 + 15t$ với $t \\ge 0$. Khi nhìn vào đồ thị, từ 0 đến 1 giây đường cong đi lên đạt đỉnh tại 7 mét; từ 1 đến 5 giây đường cong đi xuống tận âm 25 mét; rồi từ 5 giây trở đi lại tăng mạnh. Để giải thích chính xác bằng đại số mà không cần vẽ hình, ta chỉ cần xét dấu của đạo hàm $s'(t)$ chính là vận tốc tức thời $v(t)$. Hãy cùng thầy khám phá quy luật kỳ diệu này ở Mục 1 và Mục 2 nhé!",
    audioUrl: "assets/audio/b12_1_hook.mp3",
    buttonLabel: "Nghe thầy Sáng giảng bài toán dẫn nhập",
    voiceLabel: "Giọng đọc AI của ThS. Lương Thanh Sáng",
    bridge: "Hãy cùng Thầy Sáng bước vào khám phá Mục 1: Tính đơn điệu của hàm số ngay sau đây!"
  },

  sections: [
    // =====================================================================================
    // MỤC 1: TÍNH ĐƠN ĐIỆU CỦA HÀM SỐ (KHÔNG GỘP AUDIO/POI Ở MỤC LỚN — TÁCH RIÊNG 1a, 1b)
    // =====================================================================================
    {
      num: "1",
      title: "TÍNH ĐƠN ĐIỆU CỦA HÀM SỐ",
      subsections: [
        // ---------------------------------------------------------------------------------
        // TIỂU MỤC 1a
        // ---------------------------------------------------------------------------------
        {
          key: "a",
          title: "Khái niệm tính đơn điệu của hàm số",
          summary: "Định nghĩa hàm số đồng biến, nghịch biến trên khoảng K và Định lí liên hệ giữa dấu đạo hàm f'(x) với tính đơn điệu.",
          audioScript: "Chúng ta bắt đầu Tiểu mục 1a: Khái niệm tính đơn điệu của hàm số. Trước hết, hàm số $y = f(x)$ xác định trên khoảng $K$ được gọi là đồng biến trên $K$ nếu với mọi $x_1 < x_2$ thuộc $K$ ta có $f(x_1) < f(x_2)$, tức là đồ thị đi lên từ trái sang phải. Ngược lại, hàm số nghịch biến trên $K$ nếu $x_1 < x_2$ kéo theo $f(x_1) > f(x_2)$, đồ thị đi xuống từ trái sang phải. Để xét nhanh không cần lấy hai điểm bất kỳ, Định lí 1 khẳng định: nếu đạo hàm $f'(x) > 0$ với mọi $x$ thuộc $K$ thì hàm số đồng biến trên $K$; nếu $f'(x) < 0$ với mọi $x$ thuộc $K$ thì hàm số nghịch biến trên $K$. Đặc biệt chú ý định lí mở rộng: khi $f'(x) \\ge 0$ trên $K$ và chỉ bằng 0 tại một số hữu hạn điểm thì hàm số vẫn đồng biến trên $K$, tương tự với $f'(x) \\le 0$. Cuối cùng, với những hàm như $y = |x|$ không có đạo hàm tại $x = 0$, ta vẫn xét được tính đơn điệu bằng định nghĩa trên từng nhánh.",
          audioUrl: "assets/audio/b12_1_sec1a.mp3",
          buttonLabel: "Nghe thầy Sáng giảng mục 1a",
          contentHtml: `
            <div class="sub-theory-block" style="text-align: justify;">
              <p><strong style="color: #1d4ed8;">1. Định nghĩa (SGK tr. 6):</strong> Cho hàm số $y = f(x)$ xác định trên $K$ (với $K$ là một khoảng, đoạn hoặc nửa khoảng):</p>
              <ul style="margin: 8px 0 12px 20px; line-height: 1.7;">
                <li>Hàm số $y = f(x)$ gọi là <strong style="color: #16a34a;">đồng biến</strong> trên $K$ nếu $\\forall x_1, x_2 \\in K, x_1 < x_2 \\implies f(x_1) < f(x_2)$ (đồ thị <strong>đi lên</strong> từ trái sang phải).</li>
                <li>Hàm số $y = f(x)$ gọi là <strong style="color: #d97706;">nghịch biến</strong> trên $K$ nếu $\\forall x_1, x_2 \\in K, x_1 < x_2 \\implies f(x_1) > f(x_2)$ (đồ thị <strong>đi xuống</strong> từ trái sang phải).</li>
                <li>Hàm số đồng biến hoặc nghịch biến trên $K$ được gọi chung là <strong style="color: #1d4ed8;">hàm số đơn điệu</strong> trên $K$.</li>
              </ul>

              <div style="background: #eff6ff; border-left: 4px solid #2563eb; padding: 14px 18px; border-radius: 10px; margin: 14px 0;">
                <p style="margin: 0 0 8px 0;"><strong style="color: #1e40af;">2. Định lí về dấu của đạo hàm và tính đơn điệu (SGK tr. 6–7):</strong></p>
                <p style="margin: 4px 0;">Cho hàm số $y = f(x)$ có đạo hàm trên khoảng $K$:</p>
                <ul style="margin: 6px 0 6px 20px; line-height: 1.7;">
                  <li>Nếu $f'(x) > 0, \\forall x \\in K$ thì hàm số $f(x)$ <strong style="color: #16a34a;">đồng biến</strong> trên $K$.</li>
                  <li>Nếu $f'(x) < 0, \\forall x \\in K$ thì hàm số $f(x)$ <strong style="color: #d97706;">nghịch biến</strong> trên $K$.</li>
                </ul>
                <p style="margin: 8px 0 0 0; color: #b45309;"><strong>Chú ý quan trọng:</strong> Nếu $f'(x) \\ge 0$ (hoặc $f'(x) \\le 0$) với mọi $x \\in K$ và $f'(x) = 0$ chỉ tại một số <strong>hữu hạn điểm</strong> thì hàm số vẫn đồng biến (hoặc nghịch biến) trên $K$.</p>
              </div>

              <div class="tikz-svg-wrap" style="text-align: center; margin: 16px 0;">
                <svg viewBox="0 0 700 230" style="max-width: 680px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1.5px solid #cbd5e1; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);">
                  <defs>
                    <marker id="arr-b1-1a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
                    </marker>
                  </defs>
                  <!-- Hình 1.3a: Đồng biến -->
                  <rect x="14" y="14" width="212" height="202" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.2"/>
                  <text x="120" y="34" text-anchor="middle" font-size="12" font-weight="bold" fill="#15803d">Hình 1.3a: ĐỒNG BIẾN (f'(x) &gt; 0)</text>
                  <line x1="32" y1="172" x2="208" y2="172" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-b1-1a)"/>
                  <line x1="60" y1="192" x2="60" y2="48" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-b1-1a)"/>
                  <path d="M 68,158 Q 125,138 188,68" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
                  <line x1="95" y1="172" x2="95" y2="144" stroke="#64748b" stroke-dasharray="3 3"/>
                  <line x1="162" y1="172" x2="162" y2="95" stroke="#64748b" stroke-dasharray="3 3"/>
                  <circle cx="95" cy="144" r="3.5" fill="#2563eb"/>
                  <circle cx="162" cy="95" r="3.5" fill="#2563eb"/>
                  <text x="95" y="187" text-anchor="middle" font-size="11" fill="#1e293b">x₁</text>
                  <text x="162" y="187" text-anchor="middle" font-size="11" fill="#1e293b">x₂</text>
                  <text x="120" y="205" text-anchor="middle" font-size="11" font-weight="bold" fill="#15803d">Đồ thị đi lên ↗</text>

                  <!-- Hình 1.3b: Nghịch biến -->
                  <rect x="244" y="14" width="212" height="202" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.2"/>
                  <text x="350" y="34" text-anchor="middle" font-size="12" font-weight="bold" fill="#b45309">Hình 1.3b: NGHỊCH BIẾN (f'(x) &lt; 0)</text>
                  <line x1="262" y1="172" x2="438" y2="172" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-b1-1a)"/>
                  <line x1="290" y1="192" x2="290" y2="48" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-b1-1a)"/>
                  <path d="M 300,68 Q 355,136 420,158" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
                  <line x1="324" y1="172" x2="324" y2="94" stroke="#64748b" stroke-dasharray="3 3"/>
                  <line x1="392" y1="172" x2="392" y2="146" stroke="#64748b" stroke-dasharray="3 3"/>
                  <circle cx="324" cy="94" r="3.5" fill="#2563eb"/>
                  <circle cx="392" cy="146" r="3.5" fill="#2563eb"/>
                  <text x="324" y="187" text-anchor="middle" font-size="11" fill="#1e293b">x₁</text>
                  <text x="392" y="187" text-anchor="middle" font-size="11" fill="#1e293b">x₂</text>
                  <text x="350" y="205" text-anchor="middle" font-size="11" font-weight="bold" fill="#b45309">Đồ thị đi xuống ↘</text>

                  <!-- Hình 1.4: y = |x| -->
                  <rect x="474" y="14" width="212" height="202" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
                  <text x="580" y="34" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">Hình 1.4 SGK: Hàm y = |x|</text>
                  <line x1="494" y1="168" x2="666" y2="168" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-b1-1a)"/>
                  <line x1="580" y1="192" x2="580" y2="48" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-b1-1a)"/>
                  <polyline points="512,92 580,168 648,92" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>
                  <circle cx="580" cy="168" r="4" fill="#dc2626"/>
                  <text x="580" y="184" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">O(0;0): không có đạo hàm</text>
                  <text x="580" y="205" text-anchor="middle" font-size="10.8" fill="#1e3a8a">NB trên (-∞; 0) • ĐB trên (0; +∞)</text>
                </svg>
              </div>
            </div>
          `,
          workedExample: {
            title: "Ví dụ mẫu (Ví dụ 2 SGK tr. 7)",
            problem: "Tìm các khoảng đồng biến, nghịch biến của hàm số $y = x^2 - 4x + 2$.",
            solution: `
              <p><strong>Bước 1:</strong> Tập xác định của hàm số là $D = \\mathbb{R}$.</p>
              <p><strong>Bước 2:</strong> Ta có đạo hàm $y' = 2x - 4$. Giải $y' = 0 \\iff 2x - 4 = 0 \\iff x = 2$.</p>
              <p><strong>Bước 3:</strong> Xét dấu đạo hàm $y'$:</p>
              <ul style="margin: 6px 0 8px 20px;">
                <li>Với $x \\in (2; +\\infty)$ thì $y' = 2x - 4 > 0$, nên hàm số <strong>đồng biến</strong> trên khoảng $(2; +\\infty)$.</li>
                <li>Với $x \\in (-\\infty; 2)$ thì $y' = 2x - 4 < 0$, nên hàm số <strong>nghịch biến</strong> trên khoảng $(-\\infty; 2)$.</li>
              </ul>
              <p style="margin-bottom: 0;"><strong>Kết luận:</strong> Hàm số đồng biến trên $(2; +\\infty)$ và nghịch biến trên $(-\\infty; 2)$.</p>
            `,
            teacherGuidance: "Với hàm số bậc hai $y = ax^2 + bx + c$, hoành độ đỉnh parabol $x = -\\dfrac{b}{2a}$ chính là nghiệm của phương trình $y' = 0$, đồng thời là ranh giới phân chia hai khoảng đơn điệu!"
          },
          practiceProblem: {
            title: "Bài Luyện tập tương tự (Luyện tập 2 SGK tr. 7)",
            problem: "Tìm các khoảng đồng biến, nghịch biến của hàm số $y = -x^2 + 2x + 3$.",
            hint: "Tính đạo hàm $y' = -2x + 2$, giải $y' = 0$ để tìm mốc chia khoảng rồi xét dấu biểu thức bậc nhất $y'$.",
            solution: `
              <p><strong>Bước 1:</strong> Tập xác định: $D = \\mathbb{R}$.</p>
              <p><strong>Bước 2:</strong> Ta có đạo hàm $y' = -2x + 2$. Cho $y' = 0 \\iff x = 1$.</p>
              <p><strong>Bước 3:</strong> Xét dấu của $y'$:</p>
              <ul style="margin: 6px 0 8px 20px;">
                <li>Với $x < 1$, ta có $y' = -2x + 2 > 0$ nên hàm số <strong>đồng biến</strong> trên khoảng $(-\\infty; 1)$.</li>
                <li>Với $x > 1$, ta có $y' = -2x + 2 < 0$ nên hàm số <strong>nghịch biến</strong> trên khoảng $(1; +\\infty)$.</li>
              </ul>
              <p style="margin-bottom: 0;"><strong>Kết luận:</strong> Hàm số đồng biến trên $(-\\infty; 1)$ và nghịch biến trên $(1; +\\infty)$.</p>
            `
          },
          checkpoints: [
            {
              id: "poi-12-1-1a-1",
              time: 0.35,
              title: "Điểm dừng 1 (35%): Ý nghĩa hình học của tính đơn điệu",
              question: "Nếu hàm số $y = f(x)$ đồng biến trên khoảng $(a; b)$ thì dáng điệu đồ thị của hàm số trên $(a; b)$ khi nhìn từ trái sang phải có đặc điểm gì?",
              options: [
                "Đi xuống từ trái sang phải",
                "Đi lên từ trái sang phải",
                "Nằm ngang song song trục hoành",
                "Luôn cắt trục tung tại gốc tọa độ"
              ],
              correctIndex: 1,
              explain: "Chính xác! Khi $x$ tăng mà $f(x)$ cũng tăng thì đồ thị hàm số đi lên từ trái sang phải trên $(a; b)$."
            },
            {
              id: "poi-12-1-1a-2",
              time: 0.70,
              title: "Điểm dừng 2 (70%): Mở rộng dấu bằng của đạo hàm",
              question: "Cho hàm số $y = f(x)$ có đạo hàm trên khoảng $K$. Khẳng định nào sau đây là ĐÚNG về điều kiện để hàm số đồng biến trên $K$?",
              options: [
                "$f'(x) \\ge 0, \\forall x \\in K$ và $f'(x) = 0$ tại một số hữu hạn điểm",
                "$f'(x) = 0$ với mọi $x \\in K$",
                "$f'(x) < 0$ với mọi $x \\in K$",
                "$f(x) > 0$ với mọi $x \\in K$"
              ],
              correctIndex: 0,
              explain: "Tuyệt vời! Theo chú ý SGK, nếu $f'(x) \\ge 0$ trên $K$ và bằng $0$ tại hữu hạn điểm (ví dụ $y = x^3$ có $y'(0)=0$) thì hàm số vẫn đồng biến trên $K$."
            }
          ]
        },

        // ---------------------------------------------------------------------------------
        // TIỂU MỤC 1b
        // ---------------------------------------------------------------------------------
        {
          key: "b",
          title: "Sử dụng bảng biến thiên xét tính đơn điệu của hàm số",
          summary: "Quy trình 4 bước chuẩn xác lập bảng biến thiên xét tính đơn điệu của hàm đa thức và hàm phân thức.",
          audioScript: "Bây giờ chúng ta sang Tiểu mục 1b: Sử dụng bảng biến thiên để xét tính đơn điệu của hàm số. Đây là kỹ năng giải bài tập quan trọng nhất trong toàn bộ chuyên đề khảo sát hàm số. Quy trình chuẩn của chúng ta gồm đúng bốn bước. Bước 1: Tìm tập xác định của hàm số, đặc biệt lưu ý mẫu số phải khác không ở hàm phân thức. Bước 2: Tính đạo hàm cấp một $f'(x)$ và tìm tất cả các điểm thuộc tập xác định mà tại đó $f'(x) = 0$ hoặc đạo hàm không xác định. Bước 3: Sắp xếp các điểm tìm được theo thứ tự tăng dần từ trái sang phải và lập bảng biến thiên gồm ba dòng: $x$, $f'(x)$ và $f(x)$. Ở dòng $f'(x)$ ta điền dấu cộng hoặc trừ; ở dòng $f(x)$ ta vẽ mũi tên đi lên với dấu cộng và đi xuống với dấu trừ. Bước 4: Dựa vào các khoảng mang dấu cộng và dấu trừ để kết luận khoảng đồng biến, khoảng nghịch biến. Thầy nhắc một lỗi sai kinh điển cần tránh: tuyệt đối không dùng ký hiệu hợp giữa hai khoảng đồng biến bị tách bởi điểm gián đoạn!",
          audioUrl: "assets/audio/b12_1_sec1b.mp3",
          buttonLabel: "Nghe thầy Sáng giảng mục 1b",
          contentHtml: `
            <div class="sub-theory-block" style="text-align: justify;">
              <p><strong style="color: #1d4ed8;">Quy trình 4 bước xét tính đơn điệu bằng bảng biến thiên (SGK tr. 7):</strong></p>

              <div class="tikz-svg-wrap" style="text-align: center; margin: 14px 0;">
                <svg viewBox="0 0 710 155" style="max-width: 690px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1.5px solid #2563eb; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.08);">
                  <defs>
                    <marker id="arr-b1-1b" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
                    </marker>
                  </defs>
                  <text x="355" y="24" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e3a8a">SƠ ĐỒ 4 BƯỚC XÉT TÍNH ĐƠN ĐIỆU BẰNG BẢNG BIẾN THIÊN</text>

                  <!-- Bước 1 -->
                  <rect x="16" y="42" width="150" height="92" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
                  <text x="91" y="64" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">BƯỚC 1</text>
                  <text x="91" y="84" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e293b">Tìm tập xác định D</text>
                  <text x="91" y="102" text-anchor="middle" font-size="10.5" fill="#475569">Lưu ý điều kiện mẫu</text>
                  <text x="91" y="118" text-anchor="middle" font-size="10.5" fill="#475569">và căn thức (nếu có)</text>

                  <line x1="168" y1="88" x2="188" y2="88" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-b1-1b)"/>

                  <!-- Bước 2 -->
                  <rect x="192" y="42" width="154" height="92" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.6"/>
                  <text x="269" y="64" text-anchor="middle" font-size="12" font-weight="bold" fill="#b45309">BƯỚC 2</text>
                  <text x="269" y="84" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e293b">Tính f'(x) &amp; điểm tới hạn</text>
                  <text x="269" y="102" text-anchor="middle" font-size="10.5" fill="#475569">Giải f'(x) = 0 và tìm nơi</text>
                  <text x="269" y="118" text-anchor="middle" font-size="10.5" fill="#475569">f'(x) không xác định</text>

                  <line x1="348" y1="88" x2="368" y2="88" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-b1-1b)"/>

                  <!-- Bước 3 -->
                  <rect x="372" y="42" width="154" height="92" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/>
                  <text x="449" y="64" text-anchor="middle" font-size="12" font-weight="bold" fill="#15803d">BƯỚC 3</text>
                  <text x="449" y="84" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e293b">Lập Bảng biến thiên</text>
                  <text x="449" y="102" text-anchor="middle" font-size="10.5" fill="#475569">Sắp xếp x tăng dần</text>
                  <text x="449" y="118" text-anchor="middle" font-size="10.5" fill="#475569">Dấu f'(x) ⇒ Mũi tên f(x)</text>

                  <line x1="528" y1="88" x2="548" y2="88" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-b1-1b)"/>

                  <!-- Bước 4 -->
                  <rect x="552" y="42" width="142" height="92" rx="10" fill="#f8fafc" stroke="#1e293b" stroke-width="1.6"/>
                  <text x="623" y="64" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">BƯỚC 4</text>
                  <text x="623" y="84" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e293b">Kết luận khoảng ĐB, NB</text>
                  <text x="623" y="102" text-anchor="middle" font-size="10.5" fill="#dc2626" font-weight="bold">KHÔNG dùng dấu ∪</text>
                  <text x="623" y="118" text-anchor="middle" font-size="10.5" fill="#475569">ghi rõ từng khoảng rời</text>
                </svg>
              </div>

              <div style="background: #fffbeb; border-left: 4px solid #f59e0b; padding: 12px 16px; border-radius: 8px; margin-top: 10px;">
                <strong style="color: #b45309;">⚠️ Quy tắc vàng khi kết luận:</strong> Luôn liệt kê các khoảng đơn điệu bằng chữ <strong>"và"</strong> (hoặc dấu phẩy), tuyệt đối <strong>không ghép bằng ký hiệu hợp ($\\cup$)</strong> vì phép hợp của hai khoảng đơn điệu chưa chắc tạo thành một khoảng đơn điệu!
              </div>
            </div>
          `,
          workedExample: {
            title: "Ví dụ mẫu (Ví dụ 3 SGK tr. 8)",
            problem: "Xét tính đơn điệu của hàm số $y = \\dfrac{x^2 - 2x + 5}{x - 1}$.",
            solution: `
              <p><strong>Bước 1 (Tập xác định):</strong> $D = \\mathbb{R} \\setminus \\{1\\}$.</p>
              <p><strong>Bước 2 (Đạo hàm):</strong> Ta có
                $$y' = \\dfrac{(2x - 2)(x - 1) - (x^2 - 2x + 5)}{(x - 1)^2} = \\dfrac{2x^2 - 4x + 2 - x^2 + 2x - 5}{(x - 1)^2} = \\dfrac{x^2 - 2x - 3}{(x - 1)^2}.$$
                Cho $y' = 0 \\iff x^2 - 2x - 3 = 0 \\iff x = -1$ hoặc $x = 3$.
              </p>
              <p><strong>Bước 3 (Bảng biến thiên):</strong></p>
              <div style="text-align: center; margin: 12px 0;">
                <svg viewBox="0 0 600 165" style="max-width: 580px; width: 100%; height: auto; background: #ffffff; border: 1.5px solid #16a34a; border-radius: 10px;">
                  <line x1="20" y1="44" x2="580" y2="44" stroke="#334155" stroke-width="1.2"/>
                  <line x1="20" y1="84" x2="580" y2="84" stroke="#334155" stroke-width="1.2"/>
                  <line x1="78" y1="12" x2="78" y2="152" stroke="#334155" stroke-width="1.2"/>

                  <!-- Cột nhãn -->
                  <text x="48" y="33" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">x</text>
                  <text x="48" y="69" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">y'</text>
                  <text x="48" y="122" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">y</text>

                  <!-- Giá trị x -->
                  <text x="105" y="33" text-anchor="middle" font-size="12.5" fill="#1e293b">−∞</text>
                  <text x="200" y="33" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#16a34a">−1</text>
                  <text x="325" y="33" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#dc2626">1</text>
                  <text x="450" y="33" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#16a34a">3</text>
                  <text x="555" y="33" text-anchor="middle" font-size="12.5" fill="#1e293b">+∞</text>

                  <!-- Dấu y' -->
                  <text x="150" y="69" text-anchor="middle" font-size="14" font-weight="bold" fill="#16a34a">+</text>
                  <text x="200" y="69" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e293b">0</text>
                  <text x="262" y="69" text-anchor="middle" font-size="14" font-weight="bold" fill="#f59e0b">−</text>
                  <!-- Kẻ sổ đôi không xác định tại x=1 -->
                  <line x1="322" y1="45" x2="322" y2="152" stroke="#dc2626" stroke-width="1.4"/>
                  <line x1="328" y1="45" x2="328" y2="152" stroke="#dc2626" stroke-width="1.4"/>
                  <text x="387" y="69" text-anchor="middle" font-size="14" font-weight="bold" fill="#f59e0b">−</text>
                  <text x="450" y="69" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e293b">0</text>
                  <text x="505" y="69" text-anchor="middle" font-size="14" font-weight="bold" fill="#16a34a">+</text>

                  <!-- Hàng y + Mũi tên -->
                  <defs>
                    <marker id="arr-bbt-ex3" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
                    </marker>
                  </defs>
                  <text x="106" y="142" text-anchor="middle" font-size="12" fill="#475569">−∞</text>
                  <text x="200" y="102" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#15803d">−4</text>
                  <text x="307" y="142" text-anchor="middle" font-size="12" fill="#dc2626">−∞</text>
                  <text x="344" y="102" text-anchor="middle" font-size="12" fill="#dc2626">+∞</text>
                  <text x="450" y="142" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#b45309">4</text>
                  <text x="554" y="102" text-anchor="middle" font-size="12" fill="#475569">+∞</text>

                  <line x1="122" y1="136" x2="184" y2="104" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-bbt-ex3)"/>
                  <line x1="216" y1="104" x2="294" y2="136" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-bbt-ex3)"/>
                  <line x1="358" y1="104" x2="434" y2="136" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-bbt-ex3)"/>
                  <line x1="466" y1="136" x2="538" y2="104" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-bbt-ex3)"/>
                </svg>
              </div>
              <p style="margin-bottom: 0;"><strong>Bước 4 (Kết luận):</strong> Hàm số <strong style="color: #16a34a;">đồng biến</strong> trên các khoảng $(-\\infty; -1)$ và $(3; +\\infty)$; <strong style="color: #d97706;">nghịch biến</strong> trên các khoảng $(-1; 1)$ và $(1; 3)$.</p>
            `,
            teacherGuidance: "Vì hàm số không xác định tại $x = 1$ nên trên bảng biến thiên phải có hai gạch đứng ngăn đôi khoảng $(-1; 1)$ và $(1; 3)$ — tuyệt đối không viết gộp thành nghịch biến trên $(-1; 3)$!"
          },
          practiceProblem: {
            title: "Bài Luyện tập tương tự (Luyện tập 3a SGK tr. 9)",
            problem: "Xét tính đơn điệu của hàm số $y = \\dfrac{1}{3}x^3 + 3x^2 + 5x + 2$.",
            hint: "Tính $y' = x^2 + 6x + 5$, tìm hai nghiệm $x = -5$ và $x = -1$ rồi áp dụng quy tắc 'trong trái, ngoài cùng' cho dấu tam thức bậc hai.",
            solution: `
              <p><strong>Bước 1:</strong> Tập xác định $D = \\mathbb{R}$.</p>
              <p><strong>Bước 2:</strong> Ta có $y' = x^2 + 6x + 5$. Giải $y' = 0 \\iff x = -5$ hoặc $x = -1$.</p>
              <p><strong>Bước 3:</strong> Tam thức bậc hai $y' = x^2 + 6x + 5$ có $a = 1 > 0$ nên $y' > 0$ khi $x \\in (-\\infty; -5)$ hoặc $x \\in (-1; +\\infty)$, và $y' < 0$ khi $x \\in (-5; -1)$.</p>
              <p style="margin-bottom: 0;"><strong>Kết luận:</strong> Hàm số đồng biến trên các khoảng $(-\\infty; -5)$ và $(-1; +\\infty)$; nghịch biến trên khoảng $(-5; -1)$.</p>
            `
          },
          checkpoints: [
            {
              id: "poi-12-1-1b-1",
              time: 0.35,
              title: "Điểm dừng 1 (35%): Cách ghi khoảng đơn điệu khi hàm bị gián đoạn",
              question: "Trong bảng biến thiên của hàm số $y = \\dfrac{x^2 - 2x + 5}{x - 1}$, giá trị $x = 1$ làm mẫu bằng $0$ và $y'$ mang dấu âm trên $(-1; 1)$ và $(1; 3)$. Cách kết luận nào dưới đây là CHÍNH XÁC?",
              options: [
                "Nghịch biến trên khoảng $(-1; 3)$",
                "Nghịch biến trên $(-1; 1) \\cup (1; 3)$",
                "Nghịch biến trên các khoảng $(-1; 1)$ và $(1; 3)$",
                "Nghịch biến trên $\\mathbb{R} \\setminus \\{1\\}$"
              ],
              correctIndex: 2,
              explain: "Chuẩn xác! Khi hàm số không liên tục tại $x = 1$, ta phải tách rõ hai khoảng bằng chữ 'và', tuyệt đối không dùng ký hiệu hợp $\\cup$."
            },
            {
              id: "poi-12-1-1b-2",
              time: 0.70,
              title: "Điểm dừng 2 (70%): Chiều mũi tên trong Bảng biến thiên",
              question: "Trên khoảng $(a; b)$ mà $f'(x) < 0$, tại dòng $f(x)$ trong bảng biến thiên ta biểu diễn bằng:",
              options: [
                "Mũi tên đi lên từ trái sang phải",
                "Mũi tên đi xuống từ trái sang phải",
                "Dấu gạch chéo hai sọc",
                "Đường nằm ngang không đổi"
              ],
              correctIndex: 1,
              explain: "Chính xác! Đạo hàm âm ($f'(x) < 0$) tương ứng hàm số nghịch biến nên mũi tên trên bảng biến thiên đi xuống từ trái sang phải."
            }
          ]
        }
      ]
    },

    // =====================================================================================
    // MỤC 2: CỰC TRỊ CỦA HÀM SỐ (KHÔNG GỘP AUDIO/POI Ở MỤC LỚN — TÁCH RIÊNG 2a, 2b)
    // =====================================================================================
    {
      num: "2",
      title: "CỰC TRỊ CỦA HÀM SỐ",
      subsections: [
        // ---------------------------------------------------------------------------------
        // TIỂU MỤC 2a
        // ---------------------------------------------------------------------------------
        {
          key: "a",
          title: "Khái niệm cực trị của hàm số",
          summary: "Định nghĩa cực đại, cực tiểu trên khoảng lân cận (a; b) và phân biệt rõ 3 thuật ngữ cực trị dễ nhầm lẫn.",
          audioScript: "Chào mừng các em đến với Tiểu mục 2a: Khái niệm cực trị của hàm số. Quan sát một ngọn đồi hay một thung lũng trên đồ thị, phần nhô cao nhất xung quanh một vùng lân cận được gọi là điểm cực đại, còn phần trũng thấp nhất trong vùng lân cận được gọi là điểm cực tiểu. Cụ thể theo định nghĩa sách giáo khoa trang 9: $x_0$ được gọi là điểm cực đại của hàm số $f$ nếu tồn tại một khoảng chứa $x_0$ sao cho $f(x) < f(x_0)$ với mọi $x$ khác $x_0$ trong khoảng đó; tương tự, $x_0$ là điểm cực tiểu nếu $f(x) > f(x_0)$ trong một khoảng chứa $x_0$. Điều các em đặc biệt hay bị bẫy trong đề thi là phân biệt ba tên gọi: Điểm cực đại của hàm số là giá trị $x_0$; Giá trị cực đại (hay cực đại) là $y = f(x_0)$; còn Điểm cực đại của đồ thị hàm số phải là một cặp tọa độ $M_0(x_0; f(x_0))$. Cuối cùng hãy nhớ: cực trị chỉ mang tính chất địa phương, nên đôi khi giá trị cực tiểu ở vùng này vẫn có thể lớn hơn giá trị cực đại ở một vùng khác!",
          audioUrl: "assets/audio/b12_1_sec2a.mp3",
          buttonLabel: "Nghe thầy Sáng giảng mục 2a",
          contentHtml: `
            <div class="sub-theory-block" style="text-align: justify;">
              <p><strong style="color: #1d4ed8;">1. Định nghĩa (SGK tr. 9):</strong> Cho hàm số $y = f(x)$ xác định và liên tục trên khoảng $(a; b)$ (có thể $a = -\\infty, b = +\\infty$) và điểm $x_0 \\in (a; b)$:</p>
              <ul style="margin: 8px 0 12px 20px; line-height: 1.7;">
                <li>Nếu tồn tại số $h > 0$ sao cho $f(x) < f(x_0)$ với mọi $x \\in (x_0 - h; x_0 + h) \\subset (a; b)$ và $x \\neq x_0$ thì $x_0$ là một <strong style="color: #16a34a;">điểm cực đại</strong> của hàm số $f(x)$.</li>
                <li>Nếu tồn tại số $h > 0$ sao cho $f(x) > f(x_0)$ với mọi $x \\in (x_0 - h; x_0 + h) \\subset (a; b)$ và $x \\neq x_0$ thì $x_0$ là một <strong style="color: #d97706;">điểm cực tiểu</strong> của hàm số $f(x)$.</li>
              </ul>

              <div style="background: #f0fdf4; border-left: 4px solid #16a34a; padding: 14px 18px; border-radius: 10px; margin: 14px 0;">
                <p style="margin: 0 0 8px 0;"><strong style="color: #15803d;">2. Phân biệt 3 thuật ngữ cực trị (Chú ý SGK tr. 10 &amp; KHBD):</strong></p>
                <ul style="margin: 4px 0 6px 20px; line-height: 1.7;">
                  <li><strong style="color: #1d4ed8;">Điểm cực đại / cực tiểu CỦA HÀM SỐ:</strong> chỉ hoành độ $x_{CĐ}, x_{CT}$ (là một số thực).</li>
                  <li><strong style="color: #16a34a;">Giá trị cực đại / cực tiểu (Cực đại / Cực tiểu):</strong> là tung độ tương ứng $y_{CĐ} = f(x_{CĐ}), \\; y_{CT} = f(x_{CT})$.</li>
                  <li><strong style="color: #b45309;">Điểm cực trị CỦA ĐỒ THỊ HÀM SỐ:</strong> là tọa độ một điểm trên mặt phẳng $Oxy$, viết dạng $M(x_0; f(x_0))$.</li>
                </ul>
                <p style="margin: 6px 0 0 0; font-style: italic; color: #334155;">• Cực trị mang tính <strong>địa phương</strong> (cục bộ): Giá trị cực đại không nhất thiết là giá trị lớn nhất của hàm số trên toàn bộ tập xác định.</p>
              </div>

              <div class="tikz-svg-wrap" style="text-align: center; margin: 16px 0;">
                <svg viewBox="0 0 700 245" style="max-width: 680px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1.5px solid #cbd5e1; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);">
                  <defs>
                    <marker id="arr-b1-2a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
                    </marker>
                  </defs>

                  <!-- Trái: Hình 1.7 SGK y = x^3 + 3x^2 - 4 -->
                  <rect x="14" y="14" width="328" height="218" rx="10" fill="#f8fafc" stroke="#93c5fd" stroke-width="1.2"/>
                  <text x="178" y="34" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e3a8a">Hình 1.7 SGK: y = x³ + 3x² − 4</text>
                  <line x1="36" y1="120" x2="316" y2="120" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arr-b1-2a)"/>
                  <line x1="205" y1="214" x2="205" y2="48" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arr-b1-2a)"/>
                  <text x="322" y="124" font-size="11" font-weight="bold">x</text>
                  <text x="213" y="56" font-size="11" font-weight="bold">y</text>

                  <!-- CĐ tại (-2; 0) => x = 205-70=135, y=120; CT tại (0; -4) => x=205, y=120+60=180 -->
                  <path d="M 85,206 C 102,140 116,120 135,120 C 158,120 182,180 205,180 C 232,180 256,115 276,62" fill="none" stroke="#2563eb" stroke-width="2.8"/>
                  <circle cx="135" cy="120" r="4.5" fill="#16a34a" stroke="#ffffff" stroke-width="1.2"/>
                  <text x="128" y="106" text-anchor="middle" font-size="11" font-weight="bold" fill="#15803d">CĐ (−2; 0)</text>
                  <circle cx="205" cy="180" r="4.5" fill="#f59e0b" stroke="#ffffff" stroke-width="1.2"/>
                  <text x="242" y="192" text-anchor="middle" font-size="11" font-weight="bold" fill="#b45309">CT (0; −4)</text>
                  <text x="178" y="224" text-anchor="middle" font-size="10.5" fill="#475569">x_CĐ = −2, y_CĐ = 0 | x_CT = 0, y_CT = −4</text>

                  <!-- Phải: Minh họa Hình 1.8 SGK (Ví dụ 5) -->
                  <rect x="358" y="14" width="328" height="218" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.2"/>
                  <text x="522" y="34" text-anchor="middle" font-size="12" font-weight="bold" fill="#15803d">Hình 1.8 SGK (Ví dụ 5): Dạng chữ W</text>
                  <line x1="380" y1="186" x2="660" y2="186" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arr-b1-2a)"/>
                  <line x1="522" y1="204" x2="522" y2="48" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arr-b1-2a)"/>
                  <text x="666" y="190" font-size="11" font-weight="bold">x</text>
                  <text x="530" y="56" font-size="11" font-weight="bold">y</text>

                  <!-- x=0 -> 522; x=-1 -> 462; x=1 -> 582; y=0 -> 186; y=2 -> 136; y=3 -> 108 -->
                  <path d="M 426,68 C 438,118 448,136 462,136 C 482,136 502,108 522,108 C 542,108 562,136 582,136 C 596,136 606,118 618,68" fill="none" stroke="#2563eb" stroke-width="2.8"/>
                  <line x1="462" y1="186" x2="462" y2="136" stroke="#64748b" stroke-dasharray="3 3"/>
                  <line x1="582" y1="186" x2="582" y2="136" stroke="#64748b" stroke-dasharray="3 3"/>
                  <line x1="462" y1="136" x2="582" y2="136" stroke="#64748b" stroke-dasharray="3 3"/>
                  <circle cx="462" cy="136" r="4.5" fill="#f59e0b" stroke="#fff" stroke-width="1.2"/>
                  <circle cx="582" cy="136" r="4.5" fill="#f59e0b" stroke="#fff" stroke-width="1.2"/>
                  <circle cx="522" cy="108" r="4.5" fill="#16a34a" stroke="#fff" stroke-width="1.2"/>
                  <text x="462" y="200" text-anchor="middle" font-size="11" font-weight="bold" fill="#b45309">−1</text>
                  <text x="582" y="200" text-anchor="middle" font-size="11" font-weight="bold" fill="#b45309">1</text>
                  <text x="515" y="100" text-anchor="end" font-size="11" font-weight="bold" fill="#15803d">CĐ(0; 3)</text>
                  <text x="456" y="154" text-anchor="end" font-size="10.5" font-weight="bold" fill="#b45309">(−1; 2)</text>
                  <text x="590" y="154" text-anchor="start" font-size="10.5" font-weight="bold" fill="#b45309">(1; 2)</text>
                  <text x="522" y="224" text-anchor="middle" font-size="10.5" fill="#475569">x_CĐ = 0, y_CĐ = 3 | x_CT = ±1, y_CT = 2</text>
                </svg>
              </div>
            </div>
          `,
          workedExample: {
            title: "Ví dụ mẫu (Ví dụ 5 SGK tr. 10)",
            problem: "Dựa vào đồ thị hàm số $y = f(x)$ ở <strong>Hình 1.8 SGK</strong> (biểu diễn ở khung bên phải phía trên), hãy tìm các điểm cực trị của hàm số và các giá trị cực trị tương ứng.",
            solution: `
              <p>Quan sát đồ thị $y = f(x)$ trên Hình 1.8:</p>
              <ul style="margin: 6px 0 8px 20px; line-height: 1.7;">
                <li>Tại $x = 0$, đồ thị có bề lõm hướng xuống (nhô cao nhất trong lân cận $(-1; 1)$) và $f(0) = 3$. Vậy hàm số đạt <strong style="color: #16a34a;">cực đại</strong> tại $x_{CĐ} = 0$ và giá trị cực đại là $y_{CĐ} = 3$.</li>
                <li>Tại $x = -1$ và $x = 1$, đồ thị trũng xuống thấp nhất trong lân cận mỗi điểm với tung độ đều bằng $2$. Vậy hàm số đạt <strong style="color: #d97706;">cực tiểu</strong> tại $x_{CT} = -1$ và $x_{CT} = 1$, giá trị cực tiểu đều là $y_{CT} = 2$.</li>
              </ul>
              <p style="margin-bottom: 0;"><strong>Kết luận:</strong> Đồ thị hàm số có điểm cực đại là $(0; 3)$ và hai điểm cực tiểu là $(-1; 2)$, $(1; 2)$.</p>
            `,
            teacherGuidance: "Khi đọc cực trị từ đồ thị, các em hãy dóng thẳng xuống trục $Ox$ để lấy điểm cực trị của hàm số ($x$), dóng sang trục $Oy$ để lấy giá trị cực trị ($y$), và ghép $(x; y)$ cho điểm cực trị của đồ thị!"
          },
          practiceProblem: {
            title: "Bài Luyện tập tương tự (Luyện tập 4 SGK tr. 10)",
            problem: "Cho đồ thị hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ có một 'đỉnh đồi' tại điểm $A(-1; 5)$ và một 'đáy thung lũng' tại điểm $B(1; 1)$ (Hình 1.9 SGK). Hãy xác định: điểm cực đại, giá trị cực đại, điểm cực tiểu, giá trị cực tiểu của hàm số và viết tọa độ các điểm cực trị của đồ thị.",
            hint: "Áp dụng đúng quy tắc 3 thành phần: hoành độ là $x_{CĐ}/x_{CT}$, tung độ là $y_{CĐ}/y_{CT}$, còn cặp $(x; y)$ chính là điểm cực trị của đồ thị.",
            solution: `
              <p>Dựa vào hình dáng đồ thị tại hai điểm nhô cao và trũng thấp:</p>
              <ul style="margin: 6px 0 8px 20px; line-height: 1.7;">
                <li>Hàm số đạt cực đại tại $x_{CĐ} = -1$ với giá trị cực đại là $y_{CĐ} = 5$.</li>
                <li>Hàm số đạt cực tiểu tại $x_{CT} = 1$ với giá trị cực tiểu là $y_{CT} = 1$.</li>
                <li>Điểm cực đại của đồ thị hàm số là $A(-1; 5)$; điểm cực tiểu của đồ thị hàm số là $B(1; 1)$.</li>
              </ul>
            `
          },
          checkpoints: [
            {
              id: "poi-12-1-2a-1",
              time: 0.35,
              title: "Điểm dừng 1 (35%): Phân biệt tên gọi cực trị",
              question: "Nếu điểm $M(2; -5)$ là một điểm cực tiểu của đồ thị hàm số $y = f(x)$, thì giá trị cực tiểu của hàm số bằng bao nhiêu?",
              options: [
                "$2$",
                "$-5$",
                "$-3$",
                "$(2; -5)$"
              ],
              correctIndex: 1,
              explain: "Chính xác! Hoành độ $x = 2$ là điểm cực tiểu của hàm số, còn giá trị cực tiểu là tung độ $y_{CT} = -5$."
            },
            {
              id: "poi-12-1-2a-2",
              time: 0.70,
              title: "Điểm dừng 2 (70%): Bản chất địa phương của cực trị",
              question: "Phát biểu nào sau đây là ĐÚNG về cực trị của hàm số $y = f(x)$ xác định trên $\\mathbb{R}$?",
              options: [
                "Giá trị cực đại luôn là giá trị lớn nhất của hàm số trên $\\mathbb{R}$",
                "Một hàm số chỉ có tối đa một điểm cực đại và một điểm cực tiểu",
                "Giá trị cực đại có thể nhỏ hơn giá trị cực tiểu ở một khoảng khác",
                "Mọi điểm có tung độ dương đều là điểm cực đại"
              ],
              correctIndex: 2,
              explain: "Rất chính xác! Cực trị mang tính địa phương nên hoàn toàn có trường hợp $y_{CĐ}$ tại vùng này lại nhỏ hơn $y_{CT}$ tại vùng khác."
            }
          ]
        },

        // ---------------------------------------------------------------------------------
        // TIỂU MỤC 2b
        // ---------------------------------------------------------------------------------
        {
          key: "b",
          title: "Cách tìm cực trị của hàm số",
          summary: "Định lí đổi dấu của đạo hàm f'(x), quy tắc 4 bước lập bảng biến thiên tìm cực trị và lưu ý trường hợp đạo hàm không đổi dấu.",
          audioScript: "Bây giờ thầy trò ta cùng đến với Tiểu mục 2b: Cách tìm cực trị của hàm số bằng đạo hàm. Dựa vào bảng biến thiên, các em dễ dàng nhận thấy một quy luật tự nhiên theo Định lí trang 10 sách giáo khoa: Giả sử hàm số $f$ liên tục trên khoảng $(a; b)$ chứa điểm $x_0$ và có đạo hàm trên khoảng này trừ có thể tại $x_0$. Khi $x$ đi qua $x_0$: nếu $f'(x)$ đổi dấu từ dương sang âm, đồ thị đang đi lên chuyển sang đi xuống nên $x_0$ là điểm cực đại; ngược lại, nếu $f'(x)$ đổi dấu từ âm sang dương, đồ thị đang đi xuống chuyển sang đi lên nên $x_0$ là điểm cực tiểu. Còn nếu $f'(x)$ bằng 0 tại $x_0$ nhưng không đổi dấu, chẳng hạn như hàm số $y = x^3$ tại $x = 0$, thì $x_0$ hoàn toàn không phải là điểm cực trị. Ngoài ra với hàm có đạo hàm cấp hai, nếu $f'(x_0) = 0$ và $f''(x_0) < 0$ thì $x_0$ là cực đại; nếu $f''(x_0) > 0$ thì $x_0$ là cực tiểu. Quy trình 4 bước giải chuẩn mực chỉ khác mục 1 ở chỗ tại Bước 4 ta đọc trực tiếp các đỉnh và đáy từ bảng biến thiên.",
          audioUrl: "assets/audio/b12_1_sec2b.mp3",
          buttonLabel: "Nghe thầy Sáng giảng mục 2b",
          contentHtml: `
            <div class="sub-theory-block" style="text-align: justify;">
              <p><strong style="color: #1d4ed8;">1. Định lí về điều kiện đủ để hàm số có cực trị (SGK tr. 10–11):</strong></p>
              <p>Giả sử hàm số $y = f(x)$ liên tục trên khoảng $(a; b)$ chứa điểm $x_0$ và có đạo hàm trên $(a; b) \\setminus \\{x_0\\}$. Khi đi qua điểm $x_0$:</p>
              <ul style="margin: 6px 0 12px 20px; line-height: 1.7;">
                <li>Nếu $f'(x)$ đổi dấu từ <strong style="color: #16a34a;">dương $(+)$ sang âm $(-)$</strong> thì $x_0$ là một <strong style="color: #16a34a;">điểm cực đại</strong>.</li>
                <li>Nếu $f'(x)$ đổi dấu từ <strong style="color: #d97706;">âm $(-)$ sang dương $(+)$</strong> thì $x_0$ là một <strong style="color: #d97706;">điểm cực tiểu</strong>.</li>
              </ul>

              <div class="tikz-svg-wrap" style="text-align: center; margin: 14px 0;">
                <svg viewBox="0 0 700 215" style="max-width: 680px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1.5px solid #cbd5e1; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);">
                  <defs>
                    <marker id="arr-b1-2b" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
                    </marker>
                  </defs>

                  <!-- Ô 1: Cực đại -->
                  <rect x="14" y="14" width="212" height="186" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
                  <text x="120" y="34" text-anchor="middle" font-size="12" font-weight="bold" fill="#15803d">CỰC ĐẠI (+ đổi sang −)</text>
                  <line x1="26" y1="68" x2="214" y2="68" stroke="#64748b" stroke-width="1"/>
                  <line x1="26" y1="100" x2="214" y2="100" stroke="#64748b" stroke-width="1"/>
                  <text x="120" y="58" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">x₀</text>
                  <text x="68" y="88" text-anchor="middle" font-size="14" font-weight="bold" fill="#16a34a">+</text>
                  <text x="120" y="88" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e293b">0 | ||</text>
                  <text x="172" y="88" text-anchor="middle" font-size="14" font-weight="bold" fill="#f59e0b">−</text>
                  <line x1="48" y1="158" x2="104" y2="122" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-b1-2b)"/>
                  <text x="120" y="122" text-anchor="middle" font-size="12" font-weight="bold" fill="#15803d">y_CĐ</text>
                  <line x1="136" y1="122" x2="192" y2="158" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-b1-2b)"/>
                  <text x="120" y="186" text-anchor="middle" font-size="10.8" fill="#15803d">f''(x₀) &lt; 0 ⇒ Cực đại</text>

                  <!-- Ô 2: Cực tiểu -->
                  <rect x="244" y="14" width="212" height="186" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.4"/>
                  <text x="350" y="34" text-anchor="middle" font-size="12" font-weight="bold" fill="#b45309">CỰC TIỂU (− đổi sang +)</text>
                  <line x1="256" y1="68" x2="444" y2="68" stroke="#64748b" stroke-width="1"/>
                  <line x1="256" y1="100" x2="444" y2="100" stroke="#64748b" stroke-width="1"/>
                  <text x="350" y="58" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">x₀</text>
                  <text x="298" y="88" text-anchor="middle" font-size="14" font-weight="bold" fill="#f59e0b">−</text>
                  <text x="350" y="88" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e293b">0 | ||</text>
                  <text x="402" y="88" text-anchor="middle" font-size="14" font-weight="bold" fill="#16a34a">+</text>
                  <line x1="278" y1="120" x2="334" y2="156" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-b1-2b)"/>
                  <text x="350" y="164" text-anchor="middle" font-size="12" font-weight="bold" fill="#b45309">y_CT</text>
                  <line x1="366" y1="156" x2="422" y2="120" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-b1-2b)"/>
                  <text x="350" y="186" text-anchor="middle" font-size="10.8" fill="#b45309">f''(x₀) &gt; 0 ⇒ Cực tiểu</text>

                  <!-- Ô 3: Hình 1.10 SGK y = x^3 (Không đổi dấu) -->
                  <rect x="474" y="14" width="212" height="186" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.4"/>
                  <text x="580" y="34" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">Hình 1.10 SGK: y = x³</text>
                  <line x1="504" y1="114" x2="656" y2="114" stroke="#1e293b" stroke-width="1.2"/>
                  <line x1="580" y1="168" x2="580" y2="48" stroke="#1e293b" stroke-width="1.2"/>
                  <path d="M 526,162 C 555,152 565,114 580,114 C 595,114 605,76 634,66" fill="none" stroke="#dc2626" stroke-width="2.6"/>
                  <circle cx="580" cy="114" r="4" fill="#dc2626"/>
                  <text x="580" y="178" text-anchor="middle" font-size="10.8" font-weight="bold" fill="#991b1b">y'(0) = 0 nhưng KHÔNG đổi dấu</text>
                  <text x="580" y="193" text-anchor="middle" font-size="10.8" font-weight="bold" fill="#dc2626">⇒ Không phải cực trị!</text>
                </svg>
              </div>

              <div style="background: #eff6ff; border-left: 4px solid #2563eb; padding: 12px 16px; border-radius: 10px; margin: 10px 0;">
                <p style="margin: 0 0 6px 0;"><strong style="color: #1e40af;">2. Dấu hiệu bổ sung &amp; Lưu ý (SGK tr. 11 &amp; KHBD):</strong></p>
                <ul style="margin: 4px 0 0 20px; line-height: 1.65;">
                  <li>Hàm số có thể đạt cực trị tại điểm mà đạo hàm <strong>không xác định</strong> (miễn hàm số vẫn liên tục tại đó và đạo hàm đổi dấu, ví dụ $y = |x|$ tại $x=0$).</li>
                  <li>Nếu $f(x)$ có đạo hàm cấp hai tại $x_0$ và $f'(x_0) = 0$: nếu $f''(x_0) < 0$ thì $x_0$ là điểm <strong>cực đại</strong>; nếu $f''(x_0) > 0$ thì $x_0$ là điểm <strong>cực tiểu</strong>.</li>
                </ul>
              </div>
            </div>
          `,
          workedExample: {
            title: "Ví dụ mẫu (Ví dụ 6 SGK tr. 11)",
            problem: "Tìm cực trị của hàm số $y = x^3 - 6x^2 + 9x + 30$.",
            solution: `
              <p><strong>Bước 1:</strong> Tập xác định của hàm số là $D = \\mathbb{R}$.</p>
              <p><strong>Bước 2:</strong> Ta có $y' = 3x^2 - 12x + 9$. Giải $y' = 0 \\iff 3(x - 1)(x - 3) = 0 \\iff x = 1$ hoặc $x = 3$.</p>
              <p><strong>Bước 3:</strong> Lập bảng biến thiên của hàm số:</p>
              <div style="overflow-x: auto; margin: 10px 0;">
                <table style="width: 100%; border-collapse: collapse; text-align: center; background: #fff;">
                  <tr style="background: #f0fdf4;">
                    <th style="border: 1px solid #86efac; padding: 8px; width: 12%;">$x$</th>
                    <td style="border: 1px solid #86efac; padding: 8px;">$-\\infty$</td>
                    <td style="border: 1px solid #86efac; padding: 8px;"></td>
                    <td style="border: 1px solid #86efac; padding: 8px;"><strong>$1$</strong></td>
                    <td style="border: 1px solid #86efac; padding: 8px;"></td>
                    <td style="border: 1px solid #86efac; padding: 8px;"><strong>$3$</strong></td>
                    <td style="border: 1px solid #86efac; padding: 8px;"></td>
                    <td style="border: 1px solid #86efac; padding: 8px;">$+\\infty$</td>
                  </tr>
                  <tr>
                    <th style="border: 1px solid #86efac; padding: 8px;">$y'$</th>
                    <td style="border: 1px solid #86efac; padding: 8px;"></td>
                    <td style="border: 1px solid #86efac; padding: 8px; color: #16a34a; font-weight: bold;">$+$</td>
                    <td style="border: 1px solid #86efac; padding: 8px;">$0$</td>
                    <td style="border: 1px solid #86efac; padding: 8px; color: #d97706; font-weight: bold;">$-$</td>
                    <td style="border: 1px solid #86efac; padding: 8px;">$0$</td>
                    <td style="border: 1px solid #86efac; padding: 8px; color: #16a34a; font-weight: bold;">$+$</td>
                    <td style="border: 1px solid #86efac; padding: 8px;"></td>
                  </tr>
                  <tr>
                    <th style="border: 1px solid #86efac; padding: 8px;">$y$</th>
                    <td style="border: 1px solid #86efac; padding: 8px;">$-\\infty$</td>
                    <td style="border: 1px solid #86efac; padding: 8px; color: #2563eb;">$\\nearrow$</td>
                    <td style="border: 1px solid #86efac; padding: 8px; color: #15803d; font-weight: bold;">$34$</td>
                    <td style="border: 1px solid #86efac; padding: 8px; color: #2563eb;">$\\searrow$</td>
                    <td style="border: 1px solid #86efac; padding: 8px; color: #b45309; font-weight: bold;">$30$</td>
                    <td style="border: 1px solid #86efac; padding: 8px; color: #2563eb;">$\\nearrow$</td>
                    <td style="border: 1px solid #86efac; padding: 8px;">$+\\infty$</td>
                  </tr>
                </table>
              </div>
              <p>Với $y(1) = 1 - 6 + 9 + 30 = 34$ và $y(3) = 27 - 54 + 27 + 30 = 30$.</p>
              <p style="margin-bottom: 0;"><strong>Bước 4 (Kết luận):</strong> Hàm số đạt cực đại tại $x = 1$, với $y_{CĐ} = 34$; đạt cực tiểu tại $x = 3$, với $y_{CT} = 30$.</p>
            `,
            teacherGuidance: "Các em hoàn toàn có thể kiểm chứng nhanh bằng đạo hàm cấp hai: $y'' = 6x - 12$. Vì $y''(1) = -6 < 0$ nên $x=1$ là điểm cực đại; $y''(3) = 6 > 0$ nên $x=3$ là điểm cực tiểu."
          },
          practiceProblem: {
            title: "Bài Luyện tập tương tự (Luyện tập 5a SGK tr. 12)",
            problem: "Tìm cực trị của hàm số $y = x^4 - 3x^2 + 1$.",
            hint: "Tính $y' = 4x^3 - 6x = 2x(2x^2 - 3)$ để tìm $3$ nghiệm phân biệt rồi xét dấu của $y'$ (với $a = 4 > 0$, khoảng ngoài cùng bên phải mang dấu $+$).",
            solution: `
              <p><strong>Bước 1:</strong> Tập xác định $D = \\mathbb{R}$.</p>
              <p><strong>Bước 2:</strong> Ta có $y' = 4x^3 - 6x = 2x(2x^2 - 3)$. Giải $y' = 0 \\iff x = 0$ hoặc $x = -\\dfrac{\\sqrt{6}}{2}$ hoặc $x = \\dfrac{\\sqrt{6}}{2}$.</p>
              <p><strong>Bước 3:</strong> Xét dấu $y'$ qua ba nghiệm đơn (từ trái sang phải dấu lần lượt là $-, +, -, +$):</p>
              <ul style="margin: 6px 0 8px 20px;">
                <li>Tại $x = 0$: $y'$ đổi dấu từ $+$ sang $-$, nên hàm số đạt cực đại tại $x = 0$ với $y_{CĐ} = y(0) = 1$.</li>
                <li>Tại $x = \\pm \\dfrac{\\sqrt{6}}{2}$: $y'$ đổi dấu từ $-$ sang $+$, nên hàm số đạt cực tiểu tại hai điểm $x = \\pm \\dfrac{\\sqrt{6}}{2}$ với $y_{CT} = \\left(\\dfrac{3}{2}\\right)^2 - 3\\cdot\\dfrac{3}{2} + 1 = -\\dfrac{5}{4}$.</li>
              </ul>
            `
          },
          checkpoints: [
            {
              id: "poi-12-1-2b-1",
              time: 0.35,
              title: "Điểm dừng 1 (35%): Điều kiện cần nhưng chưa đủ tại f'(x₀) = 0",
              question: "Hàm số $y = x^3$ có đạo hàm $y'(0) = 0$. Điểm $x = 0$ có phải là điểm cực trị của hàm số này không? Vì sao?",
              options: [
                "Có, vì $y'(0) = 0$ suy ra $x = 0$ luôn là cực trị",
                "Không, vì $y' = 3x^2 \\ge 0$ không đổi dấu khi đi qua $x = 0$",
                "Là điểm cực đại vì hệ số $a = 1 > 0$",
                "Là điểm cực tiểu vì đi qua gốc tọa độ $O(0; 0)$"
              ],
              correctIndex: 1,
              explain: "Chính xác! Nghiệm kép hoặc bậc chẵn làm $f'(x)$ không đổi dấu khi đi qua $x_0$, nên $x_0$ không phải là điểm cực trị."
            },
            {
              id: "poi-12-1-2b-2",
              time: 0.70,
              title: "Điểm dừng 2 (70%): Quy tắc đổi dấu & Đạo hàm cấp hai",
              question: "Cho hàm số $y = f(x)$ có đạo hàm cấp hai trên $\\mathbb{R}$. Nếu $f'(x_0) = 0$ và $f''(x_0) < 0$ (hoặc $f'(x)$ đổi dấu từ dương sang âm khi qua $x_0$), kết luận nào sau đây là đúng?",
              options: [
                "$x_0$ là điểm cực tiểu của hàm số",
                "$x_0$ là điểm cực đại của hàm số",
                "$x_0$ không phải là điểm cực trị",
                "Hàm số nghịch biến trên toàn bộ $\\mathbb{R}$"
              ],
              correctIndex: 1,
              explain: "Tuyệt vời! $f'(x)$ đổi dấu từ dương sang âm (tức đồ thị đang đi lên chuyển sang đi xuống, tương ứng $f''(x_0) < 0$) nên $x_0$ là điểm cực đại."
            }
          ]
        }
      ]
    }
  ],

  // =======================================================================================
  // CHỐT KIẾN THỨC THEN CHỐT (WRAP-UP)
  // =======================================================================================
  realworldWrapup: {
    title: "Chốt kiến thức & Giải đáp trọn vẹn bài toán chất điểm mở đầu",
    recap: "Quay lại bài toán mở đầu theo Hình 1.1 SGK: Một chất điểm chuyển động thẳng có phương trình quãng đường $s(t) = t^3 - 9t^2 + 15t$ ($t \\ge 0$). Hãy dùng đạo hàm và bảng biến thiên để xác định chính xác các khoảng thời gian chất điểm chuyển động theo chiều dương, theo chiều âm và các thời điểm đổi chiều!",
    contentHtml: `
      <div style="background: linear-gradient(135deg, #eff6ff 0%, #f0fdf4 100%); border: 1.5px solid #93c5fd; border-radius: 12px; padding: 16px 20px; text-align: justify;">
        <h4 style="margin: 0 0 10px 0; color: #1e3a8a;"><i class="fa-solid fa-star" style="color: #f59e0b;"></i> TỔNG KẾT TƯ DUY CỐT LÕI BÀI 1</h4>
        <ul style="margin: 0 0 0 20px; line-height: 1.75; color: #1e293b;">
          <li><strong>Chiều biến thiên:</strong> $f'(x) > 0 \\implies$ đồng biến (đồ thị đi lên); $f'(x) < 0 \\implies$ nghịch biến (đồ thị đi xuống). Luôn nhớ <strong>không dùng dấu hợp ($\\cup$)</strong> giữa các khoảng bị ngắt quãng!</li>
          <li><strong>Cực trị hàm số:</strong> Cực đại khi $f'(x)$ đổi dấu <strong>$+ \\to -$</strong>; cực tiểu khi $f'(x)$ đổi dấu <strong>$- \\to +$</strong>. Nếu $f'(x_0)=0$ nhưng $f'(x)$ <strong>không đổi dấu</strong> thì $x_0$ không phải cực trị.</li>
          <li><strong>Ý nghĩa Vật lí — Kinh tế:</strong> Đạo hàm $s'(t)$ là vận tốc tức thời; điểm đổi chiều chuyển động chính là điểm cực trị của hàm quãng đường $s(t)$!</li>
        </ul>
      </div>
    `,
    solution: `
      <p><strong>Bước 1:</strong> Xét hàm số $s(t) = t^3 - 9t^2 + 15t$ trên nửa khoảng $[0; +\\infty)$.</p>
      <p><strong>Bước 2:</strong> Vận tốc tức thời của chất điểm là đạo hàm:
        $$v(t) = s'(t) = 3t^2 - 18t + 15 = 3(t - 1)(t - 5).$$
        Cho $v(t) = 0 \\iff t = 1$ hoặc $t = 5$ (cả hai đều thỏa $t \\ge 0$).
      </p>
      <p><strong>Bước 3:</strong> Lập bảng xét dấu $v(t)$ trên $[0; +\\infty)$:</p>
      <ul style="margin: 6px 0 8px 20px; line-height: 1.7;">
        <li>Trong khoảng $(0; 1)$ và $(5; +\\infty)$: $v(t) > 0$ nên $s(t)$ <strong>đồng biến</strong> $\\implies$ chất điểm chuyển động theo <strong>chiều dương</strong>.</li>
        <li>Trong khoảng $(1; 5)$: $v(t) < 0$ nên $s(t)$ <strong>nghịch biến</strong> $\\implies$ chất điểm chuyển động ngược <strong>chiều âm</strong> (kéo dài $5 - 1 = 4$ giây).</li>
      </ul>
      <p style="margin-bottom: 0;"><strong>Bước 4 (Kết luận thời điểm đổi chiều):</strong> Chất điểm đổi chiều lần đầu tại $t = 1\\text{ s}$ ở vị trí cực đại $s(1) = 7\\text{ m}$, và đổi chiều lần thứ hai tại $t = 5\\text{ s}$ ở vị trí cực tiểu $s(5) = -25\\text{ m}$.</p>
    `,
    audioScript: "Qua bài học hôm nay, các em đã có trong tay hai công cụ cực kỳ sắc bén của Giải tích 12: bảng biến thiên để xét tính đơn điệu và quy tắc đổi dấu đạo hàm để tìm cực trị. Áp dụng ngay vào bài toán chất điểm mở đầu $s(t) = t^3 - 9t^2 + 15t$: lấy đạo hàm ta thu được vận tốc $v(t) = 3t^2 - 18t + 15$, triệt tiêu tại $t = 1$ và $t = 5$. Từ đó chất điểm chuyển động theo chiều dương trên khoảng $(0; 1)$ và $(5; +\\infty)$, còn trong khoảng từ 1 đến 5 giây thì chuyển động ngược chiều âm; đồng thời hai thời điểm đổi chiều đúng bằng điểm cực đại $t = 1$ giây tại vị trí 7 mét và điểm cực tiểu $t = 5$ giây tại vị trí âm 25 mét. Bây giờ hãy cùng thầy chinh phục Phần IV luyện tập theo chuẩn đề thi 2026 nhé!",
    audioUrl: "assets/audio/b12_1_wrapup.mp3",
    buttonLabel: "Nghe thầy Sáng chốt kiến thức trọng tâm",
    checkpoints: [
      {
        id: "poi-12-1-wrap-1",
        time: 0.35,
        title: "Chốt 1 (35%): Liên hệ Vật lí — Giải tích",
        question: "Với chất điểm chuyển động thẳng theo phương trình $s(t)$, chất điểm đang đi theo chiều âm trong khoảng thời gian nào?",
        options: [
          "Khi $s(t) < 0$",
          "Khi vận tốc $v(t) = s'(t) < 0$",
          "Khi $v(t) = s'(t) = 0$",
          "Khi $s(t)$ là hàm hằng"
        ],
        correctIndex: 1,
        explain: "Chính xác! Chất điểm đi theo chiều âm ứng với hàm $s(t)$ nghịch biến, tức là đạo hàm $v(t) = s'(t) < 0$."
      },
      {
        id: "poi-12-1-wrap-2",
        time: 0.70,
        title: "Chốt 2 (70%): Thời gian đi ngược chiều",
        question: "Trong bài toán $s(t) = t^3 - 9t^2 + 15t$, chất điểm chuyển động ngược chiều âm trong tổng cộng bao nhiêu giây?",
        options: [
          "$1$ giây",
          "$2$ giây",
          "$4$ giây",
          "$5$ giây"
        ],
        correctIndex: 2,
        explain: "Chuẩn xác! Chất điểm chuyển động theo chiều âm trên khoảng $(1; 5)$ nên tổng thời gian là $5 - 1 = 4$ giây."
      }
    ]
  },

  // =======================================================================================
  // PHẦN IV. BÀI TẬP TRẮC NGHIỆM CỦNG CỐ (20% TIẾN TRÌNH - CHUẨN ĐỀ THI 2026 BỘ GD&ĐT)
  // =======================================================================================
  examFormatPractice: {
    title: "PHẦN IV. BÀI TẬP TRẮC NGHIỆM CỦNG CỐ (CHUẨN CẤU TRÚC ĐỀ THI MỚI NHẤT 2026 BỘ GD&ĐT)",
    // DẠNG 1: 5 câu trắc nghiệm 4 lựa chọn (Hoán vị đáp án đều A, B, C, D: C - B - D - A - D)
    part1MultipleChoice: [
      {
        id: "mc-12-1-1",
        num: 1,
        question: "Cho hàm số $y = f(x)$ có đạo hàm $f'(x) = (x - 1)(x + 2)$ với mọi $x \\in \\mathbb{R}$. Hàm số $y = f(x)$ đồng biến trên khoảng nào dưới đây?",
        options: [
          "A. $(-2; 1)$",
          "B. $(0; +\\infty)$",
          "C. $(1; +\\infty)$",
          "D. $(-\\infty; 0)$"
        ],
        correctIndex: 2,
        correctAnswer: "C",
        hint: "Giải $f'(x) = 0$ được hai nghiệm $x = -2$ và $x = 1$, sau đó áp dụng quy tắc 'trong trái, ngoài cùng' với hệ số $a = 1 > 0$.",
        solution: "Ta có $f'(x) = 0 \\iff x = -2$ hoặc $x = 1$. Vì $a = 1 > 0$ nên $f'(x) > 0$ trên các khoảng $(-\\infty; -2)$ và $(1; +\\infty)$. Đối chiếu các phương án, chọn <strong>C. $(1; +\\infty)$</strong>.",
        similarVariation: {
          question: "Cho hàm số $y = f(x)$ có đạo hàm $f'(x) = (x + 1)(x - 3)$ với mọi $x \\in \\mathbb{R}$. Hàm số đồng biến trên khoảng nào dưới đây?",
          options: [
            "A. $(-1; 3)$",
            "B. $(0; +\\infty)$",
            "C. $(3; +\\infty)$",
            "D. $(-\\infty; 1)$"
          ],
          correctIndex: 2,
          correctAnswer: "C",
          solution: "$f'(x) = 0 \\iff x = -1$ hoặc $x = 3$. Do $a = 1 > 0$, $f'(x) > 0$ trên $(-\\infty; -1)$ và $(3; +\\infty)$. Chọn C."
        }
      },
      {
        id: "mc-12-1-2",
        num: 2,
        question: "Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$, có $f'(x)$ đổi dấu từ dương sang âm khi đi qua $x = -1$ với $f(-1) = 4$, và đổi dấu từ âm sang dương khi đi qua $x = 2$ với $f(2) = -1$. Giá trị cực đại của hàm số đã cho bằng:",
        options: [
          "A. $x = -1$",
          "B. $4$",
          "C. $-1$",
          "D. $(-1; 4)$"
        ],
        correctIndex: 1,
        correctAnswer: "B",
        hint: "Chú ý phân biệt giữa 'điểm cực đại của hàm số' ($x_{CĐ}$), 'giá trị cực đại của hàm số' ($y_{CĐ}$) và 'điểm cực đại của đồ thị'.",
        solution: "$f'(x)$ đổi dấu từ $+$ sang $-$ qua $x = -1$ nên $x_{CĐ} = -1$. Do đó <strong>giá trị cực đại</strong> của hàm số là $y_{CĐ} = f(-1) = 4$. Chọn <strong>B</strong>.",
        similarVariation: {
          question: "Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$, đạt cực đại tại $x = 1$ với $f(1) = 7$ và đạt cực tiểu tại $x = 4$ với $f(4) = -2$. Điểm cực tiểu của hàm số là:",
          options: [
            "A. $y = -2$",
            "B. $x = 4$",
            "C. $x = 1$",
            "D. $(4; -2)$"
          ],
          correctIndex: 1,
          correctAnswer: "B",
          solution: "Điểm cực tiểu CỦA HÀM SỐ là hoành độ $x_{CT} = 4$. Chọn B."
        }
      },
      {
        id: "mc-12-1-3",
        num: 3,
        question: "Cho hàm số $y = \\dfrac{x - 3}{x + 1}$. Khẳng định nào sau đây là ĐÚNG?",
        options: [
          "A. Hàm số đồng biến trên $\\mathbb{R} \\setminus \\{-1\\}$",
          "B. Hàm số đồng biến trên $(-\\infty; -1) \\cup (-1; +\\infty)$",
          "C. Hàm số nghịch biến trên các khoảng $(-\\infty; -1)$ và $(-1; +\\infty)$",
          "D. Hàm số đồng biến trên các khoảng $(-\\infty; -1)$ và $(-1; +\\infty)$"
        ],
        correctIndex: 3,
        correctAnswer: "D",
        hint: "Tính $y' = \\dfrac{ad - bc}{(cx + d)^2}$ và nhớ tuyệt đối không dùng ký hiệu hợp $\\cup$ hay tập $\\mathbb{R} \\setminus \\{-1\\}$ khi kết luận khoảng đồng biến!",
        solution: "Tập xác định $D = \\mathbb{R} \\setminus \\{-1\\}$. Đạo hàm $y' = \\dfrac{1 \\cdot 1 - (-3) \\cdot 1}{(x + 1)^2} = \\dfrac{4}{(x + 1)^2} > 0, \\; \\forall x \\neq -1$. Khi kết luận phải tách thành hai khoảng rời: hàm số đồng biến trên $(-\\infty; -1)$ và $(-1; +\\infty)$. Chọn <strong>D</strong>.",
        similarVariation: {
          question: "Cho hàm số $y = \\dfrac{-x + 2}{x - 1}$. Khẳng định nào sau đây là ĐÚNG?",
          options: [
            "A. Hàm số nghịch biến trên $\\mathbb{R} \\setminus \\{1\\}$",
            "B. Hàm số nghịch biến trên $(-\\infty; 1) \\cup (1; +\\infty)$",
            "C. Hàm số đồng biến trên các khoảng $(-\\infty; 1)$ và $(1; +\\infty)$",
            "D. Hàm số nghịch biến trên các khoảng $(-\\infty; 1)$ và $(1; +\\infty)$"
          ],
          correctIndex: 3,
          correctAnswer: "D",
          solution: "$y' = \\dfrac{(-1)(-1) - 2\\cdot 1}{(x - 1)^2} = \\dfrac{-1}{(x - 1)^2} < 0, \\; \\forall x \\neq 1$. Vậy hàm số nghịch biến trên các khoảng $(-\\infty; 1)$ và $(1; +\\infty)$. Chọn D."
        }
      },
      {
        id: "mc-12-1-4",
        num: 4,
        question: "Hàm số $y = \\dfrac{x^2 + 3x + 3}{x + 1}$ có bao nhiêu điểm cực trị?",
        options: [
          "A. $2$",
          "B. $1$",
          "C. $3$",
          "D. $0$"
        ],
        correctIndex: 0,
        correctAnswer: "A",
        hint: "Tính đạo hàm $y' = \\dfrac{(2x+3)(x+1) - (x^2+3x+3)}{(x+1)^2}$ và đếm số nghiệm đơn khác $-1$ của tử thức.",
        solution: "Tập xác định $D = \\mathbb{R} \\setminus \\{-1\\}$. Ta có $y' = \\dfrac{x^2 + 2x}{(x + 1)^2} = \\dfrac{x(x + 2)}{(x + 1)^2}$. Phương trình $y' = 0$ có hai nghiệm đơn phân biệt $x = 0$ và $x = -2$ đều thuộc $D$, nên $y'$ đổi dấu hai lần. Vậy hàm số có <strong>$2$</strong> điểm cực trị. Chọn <strong>A</strong>.",
        similarVariation: {
          question: "Hàm số $y = \\dfrac{x^2 - 2x + 5}{x - 1}$ có bao nhiêu điểm cực trị?",
          options: [
            "A. $2$",
            "B. $0$",
            "C. $1$",
            "D. $3$"
          ],
          correctIndex: 0,
          correctAnswer: "A",
          solution: "$y' = \\dfrac{x^2 - 2x - 3}{(x - 1)^2} = 0 \\iff x = -1$ hoặc $x = 3$ (hai nghiệm đơn thuộc $D = \\mathbb{R} \\setminus \\{1\\}$). Có $2$ điểm cực trị. Chọn A."
        }
      },
      {
        id: "mc-12-1-5",
        num: 5,
        question: "Hàm số $y = x^3 - 3x^2 - 9x + 5$ đạt cực tiểu tại điểm nào dưới đây?",
        options: [
          "A. $x = -1$",
          "B. $x = -22$",
          "C. $x = 10$",
          "D. $x = 3$"
        ],
        correctIndex: 3,
        correctAnswer: "D",
        hint: "Giải $y' = 3x^2 - 6x - 9 = 0$ rồi dùng dấu của $y'$ (hoặc $y'' = 6x - 6 > 0$) để chọn điểm cực tiểu.",
        solution: "Ta có $y' = 3x^2 - 6x - 9 = 3(x + 1)(x - 3) = 0 \\iff x = -1$ hoặc $x = 3$. Kiểm tra $y'' = 6x - 6$: tại $x = 3$ có $y''(3) = 12 > 0$, nên hàm số đạt cực tiểu tại $x = 3$. Chọn <strong>D</strong>.",
        similarVariation: {
          question: "Hàm số $y = x^3 - 3x + 2$ đạt cực tiểu tại điểm nào?",
          options: [
            "A. $x = -1$",
            "B. $x = 4$",
            "C. $x = 0$",
            "D. $x = 1$"
          ],
          correctIndex: 3,
          correctAnswer: "D",
          solution: "$y' = 3x^2 - 3 = 0 \\iff x = \\pm 1$. $y'' = 6x$, $y''(1) = 6 > 0$ nên đạt cực tiểu tại $x = 1$. Chọn D."
        }
      }
    ],

    // DẠNG 2: 3 câu Đúng / Sai 4 ý (a, b, c, d) — luôn dùng thuộc tính isTrue
    part2TrueFalse: [
      {
        id: "tf-12-1-1",
        num: 1,
        prompt: "Cho hàm số bậc ba $y = f(x) = x^3 - 3x^2 + 2$ xác định trên $\\mathbb{R}$. Xét tính đúng sai của các mệnh đề sau:",
        hint: "Tính $f'(x) = 3x^2 - 6x$, lập bảng biến thiên trên $\\mathbb{R}$ qua hai mốc $x = 0$ và $x = 2$, đồng thời tính $f(0)$ và $f(2)$.",
        items: [
          {
            label: "a",
            text: "Đạo hàm của hàm số là $f'(x) = 3x^2 - 6x$ và phương trình $f'(x) = 0$ có hai nghiệm $x = 0; \\; x = 2$.",
            isTrue: true,
            explain: "Đúng. $f'(x) = 3x^2 - 6x = 3x(x - 2) = 0 \\iff x = 0$ hoặc $x = 2$."
          },
          {
            label: "b",
            text: "Hàm số đồng biến trên khoảng $(0; 2)$.",
            isTrue: false,
            explain: "Sai. Với $x \\in (0; 2)$, ta có $f'(x) = 3x(x - 2) < 0$ nên hàm số nghịch biến trên $(0; 2)$."
          },
          {
            label: "c",
            text: "Hàm số đạt cực đại tại $x_{CĐ} = 0$ và có giá trị cực đại $y_{CĐ} = 2$.",
            isTrue: true,
            explain: "Đúng. $f'(x)$ đổi dấu từ $+$ sang $-$ qua $x = 0$, và $f(0) = 2$."
          },
          {
            label: "d",
            text: "Điểm cực tiểu của đồ thị hàm số là điểm $M(2; -2)$.",
            isTrue: true,
            explain: "Đúng. $f'(x)$ đổi dấu từ $-$ sang $+$ qua $x = 2$, và $f(2) = 2^3 - 3 \\cdot 2^2 + 2 = -2$."
          }
        ],
        solution: "<strong>a) Đúng:</strong> $f'(x) = 3x^2 - 6x = 0 \\iff x = 0; \\; x = 2$.<br><strong>b) Sai:</strong> Trên $(0; 2)$ thì $f'(x) < 0$ nên hàm số nghịch biến.<br><strong>c) Đúng:</strong> Qua $x = 0$, $f'(x)$ đổi dấu $+ \\to -$ nên $x_{CĐ} = 0, \\; y_{CĐ} = f(0) = 2$.<br><strong>d) Đúng:</strong> Qua $x = 2$, $f'(x)$ đổi dấu $- \\to +$ và $f(2) = -2$, vậy điểm cực tiểu của đồ thị là $M(2; -2)$.",
        similarVariation: {
          prompt: "Cho hàm số $y = f(x) = -x^3 + 3x^2 + 1$. Xét các mệnh đề sau:",
          items: [
            { label: "a", text: "Đạo hàm $f'(x) = -3x^2 + 6x$.", isTrue: true },
            { label: "b", text: "Hàm số đồng biến trên khoảng $(0; 2)$.", isTrue: true },
            { label: "c", text: "Giá trị cực đại của hàm số bằng $5$.", isTrue: true },
            { label: "d", text: "Điểm cực tiểu của đồ thị là $(0; -1)$.", isTrue: false }
          ],
          solution: "$f'(x) = -3x(x - 2) > 0$ trên $(0; 2)$ (ĐB). CĐ tại $x = 2, y_{CĐ} = 5$; CT tại $x = 0, y_{CT} = 1$, nên ý d) $(0; -1)$ là Sai."
        }
      },
      {
        id: "tf-12-1-2",
        num: 2,
        prompt: "Cho hàm phân thức $y = \\dfrac{x^2 - x - 1}{x - 2}$. Xét tính đúng sai của các mệnh đề sau:",
        hint: "Lưu ý tập xác định $D = \\mathbb{R} \\setminus \\{2\\}$ và tính cẩn thận tử số của $y'$ theo quy tắc đạo hàm thương.",
        items: [
          {
            label: "a",
            text: "Tập xác định của hàm số là $D = \\mathbb{R} \\setminus \\{2\\}$.",
            isTrue: true,
            explain: "Đúng vì điều kiện xác định là $x - 2 \\neq 0 \\iff x \\neq 2$."
          },
          {
            label: "b",
            text: "Với mọi $x \\neq 2$, đạo hàm của hàm số là $y' = \\dfrac{x^2 - 4x + 3}{(x - 2)^2}$.",
            isTrue: true,
            explain: "Đúng. $(2x - 1)(x - 2) - (x^2 - x - 1) = (2x^2 - 5x + 2) - (x^2 - x - 1) = x^2 - 4x + 3$."
          },
          {
            label: "c",
            text: "Hàm số nghịch biến trên khoảng $(1; 3)$.",
            isTrue: false,
            explain: "Sai! Hàm số bị gián đoạn tại $x = 2$, phải kết luận nghịch biến trên từng khoảng $(1; 2)$ và $(2; 3)$."
          },
          {
            label: "d",
            text: "Tổng giá trị cực đại và giá trị cực tiểu của hàm số bằng $6$.",
            isTrue: true,
            explain: "Đúng. $y' = 0 \\iff x = 1$ (CĐ) hoặc $x = 3$ (CT). Ta có $y_{CĐ} = y(1) = 1$, $y_{CT} = y(3) = 5$, nên $y_{CĐ} + y_{CT} = 6$."
          }
        ],
        solution: "<strong>a) Đúng:</strong> Mẫu khác $0 \\iff x \\neq 2$.<br><strong>b) Đúng:</strong> $y' = \\dfrac{x^2 - 4x + 3}{(x - 2)^2} = \\dfrac{(x - 1)(x - 3)}{(x - 2)^2}$.<br><strong>c) Sai:</strong> Tại $x = 2$ hàm số không xác định nên không thể nghịch biến trên khoảng $(1; 3)$.<br><strong>d) Đúng:</strong> $y_{CĐ} = y(1) = \\dfrac{-1}{-1} = 1$, $y_{CT} = y(3) = \\dfrac{5}{1} = 5 \\implies 1 + 5 = 6$.",
        similarVariation: {
          prompt: "Cho hàm phân thức $y = \\dfrac{x^2 + 3}{x + 1}$. Xét các mệnh đề sau:",
          items: [
            { label: "a", text: "Tập xác định là $D = \\mathbb{R} \\setminus \\{-1\\}$.", isTrue: true },
            { label: "b", text: "Đạo hàm $y' = \\dfrac{x^2 + 2x - 3}{(x + 1)^2}$.", isTrue: true },
            { label: "c", text: "Hàm số nghịch biến trên $(-3; 1)$.", isTrue: false },
            { label: "d", text: "$y_{CĐ} + y_{CT} = -4$.", isTrue: true }
          ],
          solution: "$y'=0 \\iff x=-3$ ($y(-3)=-6$) và $x=1$ ($y(1)=2$). Gián đoạn tại $x=-1$ nên c) Sai; $-6 + 2 = -4$ nên d) Đúng."
        }
      },
      {
        id: "tf-12-1-3",
        num: 3,
        prompt: "Một chất điểm chuyển động trên trục $Os$ với phương trình tọa độ theo thời gian là $s(t) = -t^3 + 6t^2 + 15t$ ($t \\ge 0$ tính bằng giây, $s$ tính bằng mét). Xét tính đúng sai của các mệnh đề sau:",
        hint: "Vận tốc tức thời là $v(t) = s'(t)$. Để tìm vận tốc cực đại, tiếp tục khảo sát dấu đạo hàm của hàm $v(t)$, tức là $v'(t)$.",
        items: [
          {
            label: "a",
            text: "Vận tốc tức thời của chất điểm tại thời điểm $t$ là $v(t) = -3t^2 + 12t + 15$.",
            isTrue: true,
            explain: "Đúng. Đạo hàm của $s(t)$ là $v(t) = s'(t) = -3t^2 + 12t + 15$."
          },
          {
            label: "b",
            text: "Chất điểm đạt vận tốc cực đại tại $t = 2\\text{ s}$ và vận tốc cực đại bằng $27\\text{ m/s}$.",
            isTrue: true,
            explain: "Đúng. $v'(t) = -6t + 12 = 0 \\iff t = 2$; $v'(t)$ đổi dấu $+ \\to -$ qua $t=2$, nên $v_{\\max} = v(2) = -12 + 24 + 15 = 27\\text{ m/s}$."
          },
          {
            label: "c",
            text: "Trong khoảng thời gian từ $t = 0\\text{ s}$ đến $t = 5\\text{ s}$, hàm số $s(t)$ nghịch biến.",
            isTrue: false,
            explain: "Sai. $v(t) = -3(t+1)(t-5) > 0, \\; \\forall t \\in (0; 5)$, do đó $s(t)$ đồng biến trên $[0; 5]$."
          },
          {
            label: "d",
            text: "Sau thời điểm $t = 5\\text{ s}$, chất điểm chuyển động theo chiều âm.",
            isTrue: true,
            explain: "Đúng. Với $t > 5$, $v(t) = -3(t + 1)(t - 5) < 0$ nên chất điểm chuyển động ngược chiều dương."
          }
        ],
        solution: "<strong>a) Đúng:</strong> $v(t) = s'(t) = -3t^2 + 12t + 15$.<br><strong>b) Đúng:</strong> $v'(t) = -6t + 12 = 0 \\iff t = 2 \\implies v_{CĐ} = v(2) = 27\\text{ m/s}$.<br><strong>c) Sai:</strong> Trên $(0; 5)$ có $v(t) > 0$ nên $s(t)$ đồng biến.<br><strong>d) Đúng:</strong> Với $t > 5$ thì $v(t) < 0$ nên chất điểm đi theo chiều âm.",
        similarVariation: {
          prompt: "Chất điểm chuyển động theo phương trình $s(t) = -t^3 + 3t^2 + 9t$ ($t \\ge 0$). Xét các mệnh đề sau:",
          items: [
            { label: "a", text: "Vận tốc $v(t) = -3t^2 + 6t + 9$.", isTrue: true },
            { label: "b", text: "Vận tốc đạt cực đại tại $t = 1\\text{ s}$ bằng $12\\text{ m/s}$.", isTrue: true },
            { label: "c", text: "Chất điểm đi theo chiều dương trong $(0; 3)$.", isTrue: true },
            { label: "d", text: "Chất điểm không bao giờ đổi chiều chuyển động.", isTrue: false }
          ],
          solution: "$v(t) = -3(t+1)(t-3)$ đổi dấu từ dương sang âm tại $t = 3\\text{ s}$, nên chất điểm có đổi chiều tại $t = 3\\text{ s}$ (ý d Sai)."
        }
      }
    ],

    // DẠNG 3: 2 câu Trả lời ngắn toán thực tế (Vận dụng)
    part3ShortAnswer: [
      {
        id: "sa-12-1-1",
        num: 1,
        question: "Một doanh nghiệp sản xuất mỗi ngày $x$ sản phẩm ($1 \\le x \\le 50$). Tổng lợi nhuận thu được (tính bằng triệu đồng) khi sản xuất $x$ sản phẩm được mô hình hóa bởi hàm số $P(x) = -\\dfrac{1}{3}x^3 + 9x^2 - 56x - 40$.",
        prompt: "Để lợi nhuận thu được đạt cực đại, mỗi ngày doanh nghiệp cần sản xuất bao nhiêu sản phẩm?",
        correctAnswer: "14",
        unit: "sản phẩm",
        hint: "Tính đạo hàm $P'(x) = -x^2 + 18x - 56$, giải $P'(x) = 0$ để tìm hai nghiệm $x = 4$ và $x = 14$, rồi xác định nơi $P'(x)$ đổi dấu từ dương sang âm.",
        solution: `
          <p>Xét hàm lợi nhuận $P(x) = -\\dfrac{1}{3}x^3 + 9x^2 - 56x - 40$ trên $[1; 50]$.</p>
          <p>Đạo hàm: $P'(x) = -x^2 + 18x - 56 = -(x - 4)(x - 14)$.</p>
          <p>Cho $P'(x) = 0 \\iff x = 4$ hoặc $x = 14$ (cả hai đều thuộc $[1; 50]$).</p>
          <p>Lập bảng biến thiên: trên $(1; 4)$ có $P'(x) < 0$; trên $(4; 14)$ có $P'(x) > 0$; trên $(14; 50)$ có $P'(x) < 0$. Do đó $P'(x)$ đổi dấu từ $+$ sang $-$ tại $x = 14$ (khi đó $P(14) = \\dfrac{76}{3} \\approx 25{,}33$ triệu đồng, còn $P(1) \\approx -87{,}33$ triệu đồng).</p>
          <p style="margin-bottom: 0;"><strong>Đáp số:</strong> <strong>14</strong> sản phẩm.</p>
        `,
        similarVariation: {
          question: "Một công ty sản xuất mỗi ngày $x$ sản phẩm ($1 \\le x \\le 40$) với hàm lợi nhuận (triệu đồng) là $P(x) = -\\dfrac{1}{3}x^3 + 8x^2 - 39x - 20$.",
          prompt: "Doanh nghiệp cần sản xuất bao nhiêu sản phẩm mỗi ngày để lợi nhuận đạt cực đại?",
          correctAnswer: "13",
          solution: "$P'(x) = -x^2 + 16x - 39 = -(x - 3)(x - 13) = 0 \\iff x = 3$ hoặc $x = 13$. Đổi dấu $+ \\to -$ tại $x = 13$. Đáp số: 13."
        }
      },
      {
        id: "sa-12-1-2",
        num: 2,
        question: "Từ một tấm nhôm hình vuông cạnh $12\\text{ dm}$, người ta cắt ở bốn góc bốn hình vuông bằng nhau có cạnh $x\\text{ dm}$ ($0 < x < 6$) rồi gập phần còn lại lên để tạo thành một chiếc hộp chữ nhật không nắp có thể tích $V(x) = x(12 - 2x)^2$ ($\\text{dm}^3$).",
        prompt: "Tìm độ dài $x$ (tính bằng dm) để chiếc hộp thu được có thể tích đạt cực đại?",
        correctAnswer: "2",
        unit: "dm",
        hint: "Khai triển $V(x) = 4x^3 - 48x^2 + 144x$, tính $V'(x) = 12x^2 - 96x + 144$ rồi xét dấu trên khoảng $(0; 6)$.",
        solution: `
          <p>Với $x \\in (0; 6)$, thể tích chiếc hộp không nắp là:</p>
          <p>$$V(x) = x(12 - 2x)^2 = x(144 - 48x + 4x^2) = 4x^3 - 48x^2 + 144x.$$</p>
          <p>Đạo hàm: $V'(x) = 12x^2 - 96x + 144 = 12(x - 2)(x - 6)$.</p>
          <p>Trên khoảng $(0; 6)$, $V'(x) = 0 \\iff x = 2$. Khi qua $x = 2$, $V'(x)$ đổi dấu từ $+$ (trên $(0; 2)$) sang $-$ (trên $(2; 6)$).</p>
          <p style="margin-bottom: 0;">Vậy chiếc hộp đạt thể tích cực đại bằng $V(2) = 2 \\cdot 8^2 = 128\\text{ dm}^3$ khi <strong>$x = 2\\text{ dm}$</strong>. Đáp số: <strong>2</strong>.</p>
        `,
        similarVariation: {
          question: "Từ một tấm tôn hình vuông cạnh $18\\text{ dm}$, cắt bốn góc bốn hình vuông cạnh $x\\text{ dm}$ ($0 < x < 9$) và gập lên thành hộp không nắp có thể tích $V(x) = x(18 - 2x)^2$.",
          prompt: "Tìm độ dài $x$ (tính bằng dm) để thể tích chiếc hộp đạt cực đại?",
          correctAnswer: "3",
          solution: "$V(x) = 4x^3 - 72x^2 + 324x \\implies V'(x) = 12(x - 3)(x - 9) = 0 \\iff x = 3$ trên $(0; 9)$. Đáp số: 3."
        }
      }
    ]
  }
};
