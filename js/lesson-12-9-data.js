/**
 * BÀI HỌC SỐ: BÀI 9. KHOẢNG BIẾN THIÊN VÀ KHOẢNG TỨ PHÂN VỊ
 * Toán 12 - Tập 1 (Bộ sách Kết nối tri thức với cuộc sống - Trang 75 đến 79)
 * Biên soạn & Chuẩn hóa 5 Sao: ThS. Lương Thanh Sáng (THPT Nguyễn Văn Thoại, Thoại Sơn, An Giang)
 * ==========================================================================================
 */

window.LESSON_12_C3_B9_DATA = {
  id: "12-c3-b9",
  number: "Bài 9",
  title: "Khoảng biến thiên và khoảng tứ phân vị",
  isFeaturedLesson: true,
  isInteractiveDigitalLesson: true,

  // =======================================================================================
  // PHẦN I. LỜI CHÀO CỦA THẦY SÁNG (5% TIẾN TRÌNH)
  // =======================================================================================
  teacherWelcome: {
    greetingText: "Thầy Lương Thanh Sáng thân ái chào tất cả các em học sinh lớp 12! Ở lớp 11, chúng ta đã biết dùng số trung bình, trung vị và tứ phân vị để tìm tâm của một bảng số liệu ghép nhóm. Nhưng trong thực tế, hai lớp học có cùng điểm trung bình vẫn có thể khác hẳn nhau: một lớp học rất đồng đều, còn lớp kia điểm số lại chênh lệch rất xa! Để đo mức độ tản mạn hay đồng đều đó, hôm nay thầy trò ta cùng khám phá Bài 9: Khoảng biến thiên và Khoảng tứ phân vị. Đây là những công cụ thống kê cực kỳ thiết thực từ dự báo thời tiết, đánh giá thu nhập, y tế cho đến đề thi Tốt nghiệp THPT năm 2026. Chúng ta cùng bắt đầu ngay nhé!",
    audioScript: "Thầy Lương Thanh Sáng thân ái chào tất cả các em học sinh lớp 12! Ở lớp 11, chúng ta đã biết dùng số trung bình, trung vị và tứ phân vị để tìm tâm của một bảng số liệu ghép nhóm. Nhưng trong thực tế, hai lớp học có cùng điểm trung bình vẫn có thể khác hẳn nhau: một lớp học rất đồng đều, còn lớp kia điểm số lại chênh lệch rất xa! Để đo mức độ tản mạn hay đồng đều đó, hôm nay thầy trò ta cùng khám phá Bài 9: Khoảng biến thiên và Khoảng tứ phân vị. Đây là những công cụ thống kê cực kỳ thiết thực từ dự báo thời tiết, đánh giá thu nhập, y tế cho đến đề thi Tốt nghiệp trung học phổ thông năm 2026. Chúng ta cùng bắt đầu ngay nhé!",
    audioUrl: "assets/audio/b12_9_welcome.mp3",
    buttonLabel: "Nghe lời chào truyền cảm hứng của Thầy Sáng",
    voiceLabel: "Giọng đọc AI của ThS. Lương Thanh Sáng"
  },

  // =======================================================================================
  // PHẦN II. MỤC TIÊU & YÊU CẦU CẦN ĐẠT (5% TIẾN TRÌNH)
  // =======================================================================================
  learningGoals: [
    "<strong>Về Khoảng biến thiên ($R$):</strong> Hiểu rõ khái niệm và tính đúng khoảng biến thiên của mẫu số liệu ghép nhóm theo công thức $R = a_{k+1} - a_1$, biết bỏ qua các nhóm biên có tần số bằng $0$ và giải thích được vì sao luôn có $R \\ge R_{\\text{gốc}}$.",
    "<strong>Về Khoảng tứ phân vị ($\\Delta_Q$):</strong> Vận dụng thành thạo công thức nội suy lớp 11 để tìm $Q_1, Q_3$ bằng tần số tích lũy $cf_i$ và tính khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$.",
    "<strong>Về Ý nghĩa thực tiễn & Xử lí ngoại lai:</strong> Phân biệt rạch ròi khi nào dùng $R$ và khi nào ưu tiên $\\Delta_Q$ để đo độ phân tán $50\\%$ số liệu chính giữa mà không bị nhiễu bởi giá trị ngoại lai bất thường.",
    "<strong>Về Năng lực số & Kỹ thuật bấm máy (TT 02/2025):</strong> Sử dụng chuẩn xác máy tính Vinacal 680EX Plus (`MENU 6 → 2`) và biết tránh sai lầm khi bấm $Q_1, Q_3$ trên Casio fx-580VN X (chỉ tính tay qua `MENU 1`)."
  ],
  goalsAudioScript: "Phần 2: Mục tiêu và yêu cầu cần đạt của Bài 9 Khoảng biến thiên và khoảng tứ phân vị. Sau bài học hôm nay, các em cần chinh phục 4 mục tiêu chuẩn chương trình giáo dục phổ thông 2018. Thứ nhất, hiểu và tính đúng khoảng biến thiên R bằng đầu mút phải nhóm cuối trừ đầu mút trái nhóm đầu có tần số dương, luôn nhớ R lớn hơn hoặc bằng R gốc. Thứ hai, thành thạo lập tần số tích lũy để nội suy Q 1, Q 3 và tính khoảng tứ phân vị delta Q bằng Q 3 trừ Q 1. Thứ ba, giải thích được ý nghĩa đo độ phân tán của 50 phần trăm số liệu chính giữa giúp loại bỏ ảnh hưởng của giá trị ngoại lai. Thứ tư, làm chủ kỹ thuật bấm máy trên Vinacal 680EX Plus và tránh cái bẫy sai số khi dùng Casio 580VN X.",
  goalsAudioUrl: "assets/audio/b12_9_goals.mp3",
  goalsButtonLabel: "Nghe thầy Sáng tóm tắt mục tiêu bài học",

  // =======================================================================================
  // PHẦN III. TIẾN TRÌNH BÀI HỌC ĐA PHƯƠNG TIỆN TƯƠNG TÁC (70% TIẾN TRÌNH)
  // =======================================================================================
  hook: {
    title: "Tình huống mở đầu: Biến động nhiệt độ tháng Sáu ở Hà Nội (SGK tr. 75)",
    story: "Mở đầu Chương III, nhà kinh tế trưởng Google <em>Hal Varian</em> từng nhấn mạnh: <em>\"Khả năng làm việc với dữ liệu để xử lí, trích xuất, trực quan hóa và truyền đạt dữ liệu sẽ là kĩ năng cực kì quan trọng trong những thập kỉ tới\"</em>. Quan sát bảng thống kê nhiệt độ cao nhất trong ngày (đơn vị: $^\\circ\\text{C}$) của $30$ ngày tháng Sáu năm $2021$ và tháng Sáu năm $2022$ tại Hà Nội (theo <em>accuweather.com</em>):<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:12px 0;\"><table style=\"width:100%; max-width:680px; border-collapse:collapse; margin:auto; text-align:center; border:1.5px solid #94a3b8; background:#fff;\"><tr style=\"background:#eff6ff; color:#1e3a8a;\"><th style=\"border:1px solid #cbd5e1; padding:8px;\">Nhiệt độ ($^\\circ\\text{C}$)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">$[28; 30)$</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">$[30; 32)$</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">$[32; 34)$</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">$[34; 36)$</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">$[36; 38)$</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">$[38; 40)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:8px; font-weight:700; color:#2563eb;\">Số ngày tháng 6/2021</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">0</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">2</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">5</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">6</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">9</td></tr><tr><td style=\"border:1px solid #cbd5e1; padding:8px; font-weight:700; color:#d97706;\">Số ngày tháng 6/2022</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">2</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">3</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">4</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">11</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">2</td></tr></table></div><strong>Câu hỏi dẫn nhập:</strong> Tháng Sáu năm nào ở Hà Nội có nhiệt độ cao nhất trong ngày <strong>biến đổi nhiều hơn</strong>? Để trả lời thuyết phục bằng toán học, ta cần những thước đo độ phân tán nào?",
    illustrationSvg: `<div class="tikz-svg-wrap" style="text-align: center; margin: 16px 0;">
  <svg viewBox="0 0 720 295" style="max-width: 700px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 14px; border: 1.5px solid #2563eb; box-shadow: 0 6px 18px rgba(37, 99, 235, 0.1);">
    <defs>
      <marker id="arr-b9-hook" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
      </marker>
    </defs>
    <rect x="0" y="0" width="720" height="36" rx="12" fill="#eff6ff"/>
    <text x="360" y="23" text-anchor="middle" font-family="'Segoe UI', Roboto, sans-serif" font-size="13.5" font-weight="bold" fill="#1e3a8a">SO SÁNH PHÂN BỐ NHIỆT ĐỘ THÁNG 6/2021 VÀ THÁNG 6/2022 TẠI HÀ NỘI (n = 30 NGÀY)</text>

    <!-- Biểu đồ cột đôi bên trái -->
    <rect x="18" y="48" width="445" height="232" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <!-- Trục tọa độ: gốc tại (62, 240). Chiều cao 11 ngày = 143px => 13px/ngày -->
    <line x1="55" y1="240" x2="445" y2="240" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-b9-hook)"/>
    <line x1="62" y1="248" x2="62" y2="62" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-b9-hook)"/>
    <text x="48" y="66" font-size="11.5" font-weight="bold" fill="#1e293b">Ngày</text>
    <text x="442" y="256" font-size="11.5" font-weight="bold" fill="#1e293b">°C</text>
    <!-- Vạch ngang tham chiếu 5 và 10 -->
    <line x1="62" y1="175" x2="435" y2="175" stroke="#e2e8f0" stroke-dasharray="4 3"/>
    <text x="54" y="179" text-anchor="end" font-size="10.5" fill="#64748b">5</text>
    <line x1="62" y1="110" x2="435" y2="110" stroke="#e2e8f0" stroke-dasharray="4 3"/>
    <text x="54" y="114" text-anchor="end" font-size="10.5" fill="#64748b">10</text>

    <!-- 6 nhóm (mỗi nhóm rộng 58px từ x=76): [28;30),[30;32),[32;34),[34;36),[36;38),[38;40) -->
    <!-- G1 [28;30): 2021=0, 2022=2 (26px) -->
    <rect x="104" y="214" width="20" height="26" rx="2" fill="#f59e0b"/>
    <text x="114" y="209" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#b45309">2</text>
    <!-- G2 [30;32): 2021=2 (26px), 2022=3 (39px) -->
    <rect x="140" y="214" width="20" height="26" rx="2" fill="#2563eb"/>
    <text x="150" y="209" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1d4ed8">2</text>
    <rect x="162" y="201" width="20" height="39" rx="2" fill="#f59e0b"/>
    <text x="172" y="196" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#b45309">3</text>
    <!-- G3 [32;34): 2021=8 (104px), 2022=4 (52px) -->
    <rect x="198" y="136" width="20" height="104" rx="2" fill="#2563eb"/>
    <text x="208" y="131" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1d4ed8">8</text>
    <rect x="220" y="188" width="20" height="52" rx="2" fill="#f59e0b"/>
    <text x="230" y="183" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#b45309">4</text>
    <!-- G4 [34;36): 2021=5 (65px), 2022=11 (143px) -->
    <rect x="256" y="175" width="20" height="65" rx="2" fill="#2563eb"/>
    <text x="266" y="170" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1d4ed8">5</text>
    <rect x="278" y="97" width="20" height="143" rx="2" fill="#f59e0b"/>
    <text x="288" y="92" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#b45309">11</text>
    <!-- G5 [36;38): 2021=6 (78px), 2022=8 (104px) -->
    <rect x="314" y="162" width="20" height="78" rx="2" fill="#2563eb"/>
    <text x="324" y="157" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1d4ed8">6</text>
    <rect x="336" y="136" width="20" height="104" rx="2" fill="#f59e0b"/>
    <text x="346" y="131" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#b45309">8</text>
    <!-- G6 [38;40): 2021=9 (117px), 2022=2 (26px) -->
    <rect x="372" y="123" width="20" height="117" rx="2" fill="#2563eb"/>
    <text x="382" y="118" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1d4ed8">9</text>
    <rect x="394" y="214" width="20" height="26" rx="2" fill="#f59e0b"/>
    <text x="404" y="209" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#b45309">2</text>

    <!-- Nhãn trục hoành -->
    <text x="74" y="255" text-anchor="middle" font-size="10.5" fill="#1e293b">28</text>
    <text x="132" y="255" text-anchor="middle" font-size="10.5" fill="#1e293b">30</text>
    <text x="190" y="255" text-anchor="middle" font-size="10.5" fill="#1e293b">32</text>
    <text x="248" y="255" text-anchor="middle" font-size="10.5" fill="#1e293b">34</text>
    <text x="306" y="255" text-anchor="middle" font-size="10.5" fill="#1e293b">36</text>
    <text x="364" y="255" text-anchor="middle" font-size="10.5" fill="#1e293b">38</text>
    <text x="422" y="255" text-anchor="middle" font-size="10.5" fill="#1e293b">40</text>

    <!-- Chú giải màu -->
    <rect x="92" y="58" width="12" height="12" rx="2" fill="#2563eb"/>
    <text x="109" y="68" font-size="11" font-weight="bold" fill="#1e40af">Tháng 6/2021 (Trải 2 đỉnh)</text>
    <rect x="260" y="58" width="12" height="12" rx="2" fill="#f59e0b"/>
    <text x="277" y="68" font-size="11" font-weight="bold" fill="#b45309">Tháng 6/2022 (Tập trung [34;38))</text>

    <!-- Khung nhận xét phải -->
    <rect x="476" y="48" width="226" height="232" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.2"/>
    <text x="589" y="74" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#166534">BÀI TOÁN THỰC TIỄN (TR. 75)</text>
    <line x1="494" y1="84" x2="684" y2="84" stroke="#bbf7d0" stroke-width="1"/>
    <text x="492" y="106" font-size="11.5" font-weight="bold" fill="#1e293b">• Nhìn biên (2022):</text>
    <text x="498" y="124" font-size="11" fill="#334155">Trải từ [28; 30) đến [38; 40)</text>
    <text x="498" y="141" font-size="11" fill="#b45309" font-weight="bold">⇒ Biên rộng hơn (12°C &gt; 10°C)</text>
    <text x="492" y="168" font-size="11.5" font-weight="bold" fill="#1e293b">• Nhìn 50% lõi (2021):</text>
    <text x="498" y="186" font-size="11" fill="#334155">Ngày mát và ngày nắng gắt</text>
    <text x="498" y="203" font-size="11" fill="#2563eb" font-weight="bold">chia đều 2 cực (ΔQ lớn hơn!)</text>
    <rect x="492" y="218" width="194" height="48" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
    <text x="589" y="238" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">Cần cả R và ΔQ để nhìn</text>
    <text x="589" y="255" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">trọn vẹn bức tranh dữ liệu!</text>
  </svg>
</div>`,
    illustrationCaption: "Biểu đồ cột ghép so sánh sự phân tán nhiệt độ cao nhất tháng 6/2021 và tháng 6/2022 tại Hà Nội (SGK tr. 75)",
    question: "Quan sát bảng số liệu tháng 6/2021 và tháng 6/2022, vì sao nhóm $[28; 30)$ có tần số bằng $0$ trong năm $2021$ lại ảnh hưởng trực tiếp tới phạm vi nhiệt độ quan sát được?",
    audioScript: "Chào mừng các em đến với tình huống mở đầu của Bài 9 sách giáo khoa Kết nối tri thức trang 75. Quan sát biểu đồ và bảng số liệu nhiệt độ cao nhất mỗi ngày trong tháng Sáu năm 2021 và năm 2022 tại Hà Nội. Nhìn thoáng qua, năm 2022 có nhiệt độ trải từ 28 đến 40 độ C, rộng hơn so với khoảng từ 30 đến 40 độ C của năm 2021 vì năm 2021 không có ngày nào dưới 30 độ C. Nhưng nếu nhìn kỹ vào phân bố bên trong, năm 2022 có tới 19 ngày tập trung sát nhau từ 34 đến 38 độ C, trong khi năm 2021 lại tản ra hai đầu. Vậy thước đo nào đo độ rộng hai biên, và thước đo nào đo độ phân tán vùng trung tâm? Chúng ta cùng giải mã qua Mục 1 và Mục 2 nhé!",
    audioUrl: "assets/audio/b12_9_hook.mp3",
    buttonLabel: "Nghe thầy Sáng giảng bài toán dẫn nhập",
    voiceLabel: "Giọng đọc AI của ThS. Lương Thanh Sáng",
    checkpoints: [
      {
        id: "poi-12-9-hook-1",
        time: 0.35,
        title: "Điểm dừng 1 (35%): Nhóm biên có tần số bằng 0",
        question: "Trong bảng số liệu tháng 6/2021, đầu mút trái thực sự của nhóm đầu tiên có chứa dữ liệu là bao nhiêu độ C?",
        options: [
          "$28^\\circ\\text{C}$",
          "$30^\\circ\\text{C}$",
          "$32^\\circ\\text{C}$",
          "$40^\\circ\\text{C}$"
        ],
        correctIndex: 1,
        explain: "Chính xác! Vì nhóm $[28; 30)$ có tần số bằng $0$ (không có ngày nào) nên nhóm đầu tiên thực sự có dữ liệu là $[30; 32)$, có đầu mút trái bằng $30^\\circ\\text{C}$."
      },
      {
        id: "poi-12-9-hook-2",
        time: 0.70,
        title: "Điểm dừng 2 (70%): Quan sát sự tập trung vùng trung tâm",
        question: "Trong hai mẫu số liệu Hà Nội 2021 và 2022, mẫu nào có phần lớn số ngày tập trung quanh khoảng trung tâm $[34; 38)$ hơn?",
        options: [
          "Tháng 6/2021",
          "Tháng 6/2022",
          "Hai năm tập trung y hệt nhau",
          "Không thể nhận xét từ bảng"
        ],
        correctIndex: 1,
        explain: "Đúng rồi! Tháng 6/2022 có $11 + 8 = 19$ trên tổng $30$ ngày rơi vào $[34; 38)$, tập trung hơn hẳn so với $5 + 6 = 11$ ngày của năm 2021."
      }
    ],
    bridge: "Hãy cùng Thầy Sáng bước vào khám phá Mục 1: Khoảng biến thiên ngay sau đây!"
  },

  sections: [
    // =====================================================================================
    // MỤC 1: KHOẢNG BIẾN THIÊN (TÁCH RIÊNG 1a, 1b — MỖI MỤC CON ĐỘC LẬP 100%)
    // =====================================================================================
    {
      num: "1",
      title: "KHOẢNG BIẾN THIÊN",
      subsections: [
        // ---------------------------------------------------------------------------------
        // TIỂU MỤC 1a
        // ---------------------------------------------------------------------------------
        {
          key: "a",
          title: "Khái niệm và Công thức tính Khoảng biến thiên",
          summary: "Công thức khoảng biến thiên R = a_{k+1} - a_1, quy tắc loại nhóm biên có tần số bằng 0 và bất đẳng thức R >= R_gốc.",
          audioScript: "Chúng ta bắt đầu Tiểu mục 1a: Khái niệm và công thức tính Khoảng biến thiên. Xét mẫu số liệu ghép nhóm gồm k nhóm từ a 1 đến a k cộng 1, trong đó tần số nhóm đầu m 1 lớn hơn 0 và tần số nhóm cuối m k lớn hơn 0. Khi đó, Khoảng biến thiên của mẫu số liệu ghép nhóm, kí hiệu là R in hoa, bằng hiệu giữa đầu mút phải của nhóm cuối cùng trừ đầu mút trái của nhóm đầu tiên có chứa dữ liệu, tức là R bằng a k cộng 1 trừ a 1. Thầy lưu ý một cái bẫy rất hay gặp trong đề thi: nếu nhóm đầu tiên hoặc nhóm cuối cùng ghi trên bảng có tần số bằng 0, ta bắt buộc phải bỏ qua nhóm đó, chỉ tính theo hai nhóm biên thực sự có dữ liệu. Ngoài ra, do giá trị nhỏ nhất của mẫu gốc lớn hơn hoặc bằng a 1 và giá trị lớn nhất nhỏ hơn a k cộng 1, nên ta luôn có bất đẳng thức R lớn hơn hoặc bằng R gốc.",
          audioUrl: "assets/audio/b12_9_sec1a.mp3",
          buttonLabel: "Nghe thầy Sáng giảng mục 1a",
          contentHtml: `
            <div class="sub-theory-block" style="text-align: justify;">
              <p><strong style="color: #1d4ed8;">1. Bảng 3.1 – Mẫu số liệu ghép nhóm tổng quát (SGK tr. 76):</strong></p>
              <div class="stat-table-wrapper" style="overflow-x:auto; margin:10px 0;">
                <table style="width:100%; max-width:600px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;">
                  <tr style="background:#eff6ff; color:#1e3a8a;">
                    <th style="border:1px solid #cbd5e1; padding:8px;">Nhóm</th>
                    <th style="border:1px solid #cbd5e1; padding:8px;">$[a_1; a_2)$</th>
                    <th style="border:1px solid #cbd5e1; padding:8px;">$\\dots$</th>
                    <th style="border:1px solid #cbd5e1; padding:8px;">$[a_i; a_{i+1})$</th>
                    <th style="border:1px solid #cbd5e1; padding:8px;">$\\dots$</th>
                    <th style="border:1px solid #cbd5e1; padding:8px;">$[a_k; a_{k+1})$</th>
                  </tr>
                  <tr>
                    <td style="border:1px solid #cbd5e1; padding:8px; font-weight:700;">Tần số</td>
                    <td style="border:1px solid #cbd5e1; padding:8px;">$m_1$</td>
                    <td style="border:1px solid #cbd5e1; padding:8px;">$\\dots$</td>
                    <td style="border:1px solid #cbd5e1; padding:8px;">$m_i$</td>
                    <td style="border:1px solid #cbd5e1; padding:8px;">$\\dots$</td>
                    <td style="border:1px solid #cbd5e1; padding:8px;">$m_k$</td>
                  </tr>
                </table>
              </div>
              <p style="font-size:0.95rem;">Trong đó $m_1 > 0$, $m_k > 0$ và $n = m_1 + m_2 + \\dots + m_k$ là cỡ mẫu.</p>

              <div style="background: #eff6ff; border-left: 4px solid #2563eb; padding: 14px 18px; border-radius: 10px; margin: 14px 0;">
                <p style="margin: 0 0 8px 0;"><strong style="color: #1e40af;">2. Định nghĩa &amp; Công thức Khoảng biến thiên (SGK tr. 76):</strong></p>
                <p style="margin: 4px 0;">Khoảng biến thiên của mẫu số liệu ghép nhóm trên là hiệu số giữa đầu mút phải của nhóm cuối cùng và đầu mút trái của nhóm đầu tiên có chứa dữ liệu:</p>
                <div style="text-align: center; font-size: 1.12rem; font-weight: 700; color: #1d4ed8; margin: 8px 0;">$$R = a_{k+1} - a_1$$</div>
                <p style="margin: 8px 0 4px 0; color: #b45309;"><strong>Lưu ý sống còn từ Thầy Sáng:</strong> Nếu nhóm đầu hoặc nhóm cuối có tần số bằng $0$ thì <strong>bỏ qua nhóm đó</strong>, lấy theo hai nhóm biên thực sự có tần số dương.</p>
                <p style="margin: 4px 0 0 0; color: #15803d;"><strong>Liên hệ với mẫu gốc (Câu hỏi SGK tr. 76):</strong> Vì $a_1 \\le x_{\\min} \\le x_{\\max} < a_{k+1}$ nên luôn có $R = a_{k+1} - a_1 > x_{\\max} - x_{\\min} = R_{\\text{gốc}}$ (viết gọn là $R \\ge R_{\\text{gốc}}$).</p>
              </div>

              <div class="tikz-svg-wrap" style="text-align: center; margin: 16px 0;">
                <svg viewBox="0 0 680 175" style="max-width: 660px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1.5px solid #cbd5e1; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);">
                  <defs>
                    <marker id="arr-b9-1a-axis" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
                    </marker>
                    <marker id="arr-b9-1a-span" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
                    </marker>
                  </defs>
                  <rect x="0" y="0" width="680" height="32" rx="10" fill="#f8fafc"/>
                  <text x="340" y="21" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e3a8a">MINH HỌA TRỤC SỐ: R = a_{k+1} − a₁ VÀ BẤT ĐẲNG THỨC R &gt; R_gốc</text>

                  <!-- Khoảng biến thiên R ghép nhóm -->
                  <line x1="92" y1="54" x2="588" y2="54" stroke="#2563eb" stroke-width="2.4" marker-start="url(#arr-b9-1a-span)" marker-end="url(#arr-b9-1a-span)"/>
                  <rect x="242" y="42" width="196" height="22" rx="6" fill="#eff6ff" stroke="#93c5fd"/>
                  <text x="340" y="57" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1d4ed8">R = a_{k+1} − a₁ (Ghép nhóm)</text>

                  <!-- Trục số -->
                  <line x1="40" y1="106" x2="640" y2="106" stroke="#1e293b" stroke-width="2" marker-end="url(#arr-b9-1a-axis)"/>
                  <!-- Các vạch chia -->
                  <line x1="90" y1="96" x2="90" y2="116" stroke="#2563eb" stroke-width="2.5"/>
                  <line x1="195" y1="98" x2="195" y2="114" stroke="#475569" stroke-width="1.5"/>
                  <line x1="300" y1="98" x2="300" y2="114" stroke="#475569" stroke-width="1.5"/>
                  <line x1="485" y1="98" x2="485" y2="114" stroke="#475569" stroke-width="1.5"/>
                  <line x1="590" y1="96" x2="590" y2="116" stroke="#2563eb" stroke-width="2.5"/>

                  <text x="90" y="132" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#2563eb">a₁</text>
                  <text x="195" y="132" text-anchor="middle" font-size="12" fill="#475569">a₂</text>
                  <text x="300" y="132" text-anchor="middle" font-size="12" fill="#475569">a₃</text>
                  <text x="392" y="100" text-anchor="middle" font-size="14" font-weight="bold" fill="#64748b">• • •</text>
                  <text x="485" y="132" text-anchor="middle" font-size="12" fill="#475569">a_k</text>
                  <text x="590" y="132" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#2563eb">a_{k+1}</text>

                  <!-- R gốc nằm bên trong -->
                  <circle cx="122" cy="106" r="4.5" fill="#16a34a"/>
                  <circle cx="556" cy="106" r="4.5" fill="#16a34a"/>
                  <line x1="122" y1="150" x2="556" y2="150" stroke="#16a34a" stroke-width="2"/>
                  <line x1="122" y1="112" x2="122" y2="150" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="3 3"/>
                  <line x1="556" y1="112" x2="556" y2="150" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="3 3"/>
                  <text x="122" y="166" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#15803d">x_min</text>
                  <text x="556" y="166" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#15803d">x_max</text>
                  <text x="340" y="165" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#15803d">R_gốc = x_max − x_min &lt; R</text>
                </svg>
              </div>
            </div>
          `,
          workedExample: {
            title: "Ví dụ mẫu (Ví dụ 1 SGK tr. 76)",
            problem: "Thống kê thời gian sử dụng mạng xã hội trong ngày của các bạn Tổ 1, Tổ 2 lớp 12A, được kết quả như bảng sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:580px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:7px;\">Thời gian sử dụng (phút)</th><th style=\"border:1px solid #cbd5e1; padding:7px;\">$[0; 10)$</th><th style=\"border:1px solid #cbd5e1; padding:7px;\">$[10; 30)$</th><th style=\"border:1px solid #cbd5e1; padding:7px;\">$[30; 60)$</th><th style=\"border:1px solid #cbd5e1; padding:7px;\">$[60; 90)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:7px; font-weight:700;\">Số học sinh Tổ 1</td><td style=\"border:1px solid #cbd5e1; padding:7px;\">2</td><td style=\"border:1px solid #cbd5e1; padding:7px;\">4</td><td style=\"border:1px solid #cbd5e1; padding:7px;\">3</td><td style=\"border:1px solid #cbd5e1; padding:7px;\">1</td></tr><tr><td style=\"border:1px solid #cbd5e1; padding:7px; font-weight:700;\">Số học sinh Tổ 2</td><td style=\"border:1px solid #cbd5e1; padding:7px;\">5</td><td style=\"border:1px solid #cbd5e1; padding:7px;\">1</td><td style=\"border:1px solid #cbd5e1; padding:7px;\">3</td><td style=\"border:1px solid #cbd5e1; padding:7px;\">0</td></tr></table></div>Tìm khoảng biến thiên cho thời gian sử dụng mạng xã hội của học sinh mỗi tổ và giải thích ý nghĩa.",
            solution: `
              <p>Gọi $R_1, R_2$ tương ứng là khoảng biến thiên của mẫu số liệu ghép nhóm về thời gian sử dụng mạng xã hội trong ngày của các bạn Tổ 1 và Tổ 2.</p>
              <ul style="margin: 6px 0 8px 20px;">
                <li><strong>Tổ 1:</strong> Nhóm đầu có tần số dương là $[0; 10)$, nhóm cuối có tần số dương là $[60; 90)$ (tần số $1 > 0$), nên $R_1 = 90 - 0 = 90$ (phút).</li>
                <li><strong>Tổ 2:</strong> Nhóm $[60; 90)$ có tần số bằng $0$ nên ta bỏ qua; nhóm cuối thực sự có dữ liệu là $[30; 60)$ (tần số $3 > 0$), nên $R_2 = 60 - 0 = 60$ (phút).</li>
              </ul>
              <p style="margin-bottom: 0;"><strong>Kết luận:</strong> Do $R_1 > R_2$ ($90 > 60$) nên thời gian sử dụng mạng xã hội trong ngày của học sinh Tổ 1 phân tán hơn học sinh Tổ 2.</p>
            `,
            teacherGuidance: "Đây chính là cái bẫy kinh điển trong đề thi: thấy cột cuối ghi $[60; 90)$ liền vội lấy $90 - 0 = 90$ cho cả Tổ 2 mà quên kiểm tra xem tần số của nhóm $[60; 90)$ có dương hay không!"
          },
          practiceProblem: {
            title: "Bài Luyện tập tương tự (Luyện tập 1 SGK tr. 77)",
            problem: "Thời gian hoàn thành bài kiểm tra môn Toán của các bạn trong lớp 12C được cho trong bảng sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:560px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:7px;\">Thời gian (phút)</th><th style=\"border:1px solid #cbd5e1; padding:7px;\">$[25; 30)$</th><th style=\"border:1px solid #cbd5e1; padding:7px;\">$[30; 35)$</th><th style=\"border:1px solid #cbd5e1; padding:7px;\">$[35; 40)$</th><th style=\"border:1px solid #cbd5e1; padding:7px;\">$[40; 45)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:7px; font-weight:700;\">Số học sinh</td><td style=\"border:1px solid #cbd5e1; padding:7px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:7px;\">16</td><td style=\"border:1px solid #cbd5e1; padding:7px;\">4</td><td style=\"border:1px solid #cbd5e1; padding:7px;\">2</td></tr></table></div>a) Tính khoảng biến thiên $R$ cho mẫu số liệu ghép nhóm trên.<br>b) Nếu biết học sinh hoàn thành bài kiểm tra sớm nhất mất $27$ phút và muộn nhất mất $43$ phút thì khoảng biến thiên của mẫu số liệu gốc là bao nhiêu?",
            hint: "Câu a) kiểm tra hai nhóm biên đều có tần số dương ($8 > 0$ và $2 > 0$). Câu b) tính $R_{\\text{gốc}} = x_{\\max} - x_{\\min}$.",
            solution: `
              <p><strong>a)</strong> Cả hai nhóm biên $[25; 30)$ và $[40; 45)$ đều có tần số dương ($m_1 = 8 > 0$, $m_4 = 2 > 0$). Do đó khoảng biến thiên của mẫu số liệu ghép nhóm là:</p>
              <p>$$R = 45 - 25 = 20 \\text{ (phút)}.$$</p>
              <p><strong>b)</strong> Với $x_{\\min} = 27$ và $x_{\\max} = 43$, khoảng biến thiên của mẫu số liệu gốc là:</p>
              <p>$$R_{\\text{gốc}} = 43 - 27 = 16 \\text{ (phút)}.$$</p>
              <p style="margin-bottom: 0;"><em>Nhận xét:</em> Đúng với lí thuyết, $R = 20 > 16 = R_{\\text{gốc}}$.</p>
            `
          },
          checkpoints: [
            {
              id: "poi-12-9-1a-1",
              time: 0.35,
              title: "Điểm dừng 1 (35%): Công thức Khoảng biến thiên",
              question: "Cho mẫu số liệu ghép nhóm gồm các nhóm $[10; 20), [20; 30), [30; 40), [40; 50)$ có tần số tương ứng là $3, 8, 5, 4$. Khoảng biến thiên $R$ bằng bao nhiêu?",
              options: [
                "$10$",
                "$30$",
                "$40$",
                "$50$"
              ],
              correctIndex: 2,
              explain: "Tuyệt vời! Cả hai nhóm đầu và cuối đều có tần số dương nên $R = 50 - 10 = 40$."
            },
            {
              id: "poi-12-9-1a-2",
              time: 0.70,
              title: "Điểm dừng 2 (70%): Nhóm biên có tần số bằng 0",
              question: "Điểm thi thử được chia vào các nhóm $[0; 2), [2; 4), [4; 6), [6; 8), [8; 10)$ với tần số $0, 5, 18, 12, 5$. Khoảng biến thiên $R$ của mẫu ghép nhóm này là:",
              options: [
                "$10$",
                "$8$",
                "$6$",
                "$2$"
              ],
              correctIndex: 1,
              explain: "Chính xác! Vì nhóm $[0; 2)$ có tần số $0$, nhóm đầu tiên thực sự có dữ liệu là $[2; 4)$, nên $R = 10 - 2 = 8$."
            }
          ]
        },

        // ---------------------------------------------------------------------------------
        // TIỂU MỤC 1b
        // ---------------------------------------------------------------------------------
        {
          key: "b",
          title: "Ý nghĩa và Hạn chế của Khoảng biến thiên trước giá trị ngoại lai",
          summary: "R đo mức độ phân tán tổng thể và dễ bị kéo dãn bởi một vài giá trị bất thường (ngoại lai) ở hai đầu biên.",
          audioScript: "Bây giờ chúng ta sang Tiểu mục 1b: Ý nghĩa và hạn chế của Khoảng biến thiên. Về ý nghĩa, khoảng biến thiên R của mẫu số liệu ghép nhóm dùng để xấp xỉ khoảng biến thiên của mẫu gốc và đo mức độ phân tán chung của toàn bộ dữ liệu. Giá trị R càng lớn thì mẫu số liệu được coi là càng phân tán. Tuy nhiên, hạn chế lớn nhất của khoảng biến thiên là chỉ sử dụng hai đầu mút ngoài cùng mà bỏ qua toàn bộ phân bố ở các nhóm giữa. Vì thế, chỉ cần xuất hiện một học sinh hay một số liệu ngoại lai nằm tách biệt hẳn ở hai đầu biên, khoảng biến thiên R lập tức bị kéo dãn bất thường và không còn phản ánh đúng độ đồng đều của đa số phần tử. Để khắc phục nhược điểm này, ta sẽ tìm hiểu Khoảng tứ phân vị ở Mục 2.",
          audioUrl: "assets/audio/b12_9_sec1b.mp3",
          buttonLabel: "Nghe thầy Sáng giảng mục 1b",
          contentHtml: `
            <div class="sub-theory-block" style="text-align: justify;">
              <p><strong style="color: #16a34a;">1. Ý nghĩa của Khoảng biến thiên (SGK tr. 76):</strong></p>
              <ul style="margin: 6px 0 12px 20px; line-height: 1.7;">
                <li>Khoảng biến thiên $R$ của mẫu số liệu ghép nhóm <strong>xấp xỉ</strong> khoảng biến thiên của mẫu số liệu gốc.</li>
                <li>Khoảng biến thiên được dùng để <strong>đo mức độ phân tán</strong> của mẫu số liệu ghép nhóm: $R$ càng lớn thì mẫu số liệu càng phân tán.</li>
              </ul>

              <div style="background: #fffbeb; border-left: 4px solid #f59e0b; padding: 14px 18px; border-radius: 10px; margin: 14px 0;">
                <p style="margin: 0 0 8px 0;"><strong style="color: #b45309;">2. Hạn chế cốt lõi – Nhạy cảm với Giá trị ngoại lai:</strong></p>
                <p style="margin: 4px 0;">Do $R = a_{k+1} - a_1$ chỉ phụ thuộc vào nhóm đầu và nhóm cuối có dữ liệu, nên chỉ cần <strong>1 giá trị bất thường (rất nhỏ hoặc rất lớn)</strong> xuất hiện ở biên:</p>
                <ul style="margin: 6px 0 0 20px; line-height: 1.65;">
                  <li>$R$ bị kéo rộng đột ngột, làm sai lệch cảm nhận về độ đồng đều của đại đa số phần tử.</li>
                  <li>Hai mẫu có phân bố bên trong rất khác nhau nhưng nếu có cùng hai nhóm biên thì $R$ lại bằng nhau hoàn toàn!</li>
                </ul>
              </div>

              <div class="tikz-svg-wrap" style="text-align: center; margin: 16px 0;">
                <svg viewBox="0 0 680 205" style="max-width: 660px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1.5px solid #cbd5e1; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);">
                  <rect x="0" y="0" width="680" height="32" rx="10" fill="#fffbeb"/>
                  <text x="340" y="21" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#92400e">TÁC ĐỘNG CỦA GIÁ TRỊ NGOẠI LAI ĐỐI VỚI KHOẢNG BIẾN THIÊN R (MINH HỌA BÀI 3.3 SGK)</text>

                  <!-- Lớp 12B đồng đều -->
                  <text x="26" y="64" font-size="12" font-weight="bold" fill="#15803d">Lớp 12B (42 HS):</text>
                  <line x1="160" y1="60" x2="640" y2="60" stroke="#94a3b8" stroke-width="1.5"/>
                  <rect x="310" y="48" width="290" height="24" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
                  <text x="455" y="64" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#166534">42 HS tập trung từ 155 đến 175 cm ⇒ R = 20 cm</text>

                  <!-- Lớp 12A có 1 ngoại lai -->
                  <text x="26" y="132" font-size="12" font-weight="bold" fill="#dc2626">Lớp 12A (43 HS):</text>
                  <line x1="160" y1="128" x2="640" y2="128" stroke="#94a3b8" stroke-width="1.5"/>
                  <!-- Ngoại lai -->
                  <rect x="175" y="116" width="68" height="24" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
                  <text x="209" y="132" text-anchor="middle" font-size="10.8" font-weight="bold" fill="#b91c1c">1 HS [145;150)</text>
                  <!-- Nhóm trống [150;155) -->
                  <rect x="243" y="118" width="67" height="20" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-dasharray="3 2"/>
                  <text x="276" y="132" text-anchor="middle" font-size="10" fill="#64748b">0 HS</text>
                  <!-- Cụm chính -->
                  <rect x="310" y="116" width="290" height="24" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
                  <text x="455" y="132" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e40af">42 HS còn lại từ 155 đến 175 cm</text>

                  <!-- Thước R của 12A -->
                  <line x1="175" y1="158" x2="600" y2="158" stroke="#dc2626" stroke-width="2.2"/>
                  <line x1="175" y1="146" x2="175" y2="164" stroke="#dc2626" stroke-width="2"/>
                  <line x1="600" y1="146" x2="600" y2="164" stroke="#dc2626" stroke-width="2"/>
                  <text x="388" y="176" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#dc2626">R_12A = 175 − 145 = 30 cm (bị kéo dãn bởi duy nhất 1 giá trị ngoại lai!)</text>

                  <!-- Thước chung bên dưới -->
                  <text x="175" y="196" text-anchor="middle" font-size="10.5" fill="#475569">145</text>
                  <text x="243" y="196" text-anchor="middle" font-size="10.5" fill="#475569">150</text>
                  <text x="310" y="196" text-anchor="middle" font-size="10.5" fill="#475569">155</text>
                  <text x="600" y="196" text-anchor="middle" font-size="10.5" fill="#475569">175 (cm)</text>
                </svg>
              </div>
            </div>
          `,
          workedExample: {
            title: "Ví dụ mẫu (Phân tích Bài 3.3 SGK tr. 79)",
            problem: "Bảng sau cho biết chiều cao (cm) của học sinh hai lớp 12A và 12B:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:620px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:6px;\">Chiều cao (cm)</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[145; 150)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[150; 155)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[155; 160)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[160; 165)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[165; 170)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[170; 175)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Lớp 12A</td><td style=\"border:1px solid #cbd5e1; padding:6px; color:#dc2626; font-weight:700;\">1</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">0</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">15</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">12</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">10</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">5</td></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Lớp 12B</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">0</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">0</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">17</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">10</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">9</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">6</td></tr></table></div>Hãy tính khoảng biến thiên chiều cao của hai lớp và giải thích vì sao không nên chỉ dùng khoảng biến thiên để so sánh độ phân tán giữa hai lớp này?",
            solution: `
              <p><strong>1. Khoảng biến thiên của hai lớp:</strong></p>
              <ul style="margin: 6px 0 8px 20px;">
                <li>Lớp 12A có nhóm đầu chứa dữ liệu là $[145; 150)$ (tần số $1 > 0$) và nhóm cuối $[170; 175)$: $R_{12A} = 175 - 145 = 30\\text{ (cm)}$.</li>
                <li>Lớp 12B có hai nhóm đầu tần số $0$, nhóm đầu thực sự là $[155; 160)$: $R_{12B} = 175 - 155 = 20\\text{ (cm)}$.</li>
              </ul>
              <p style="margin-bottom: 0;"><strong>2. Phân tích hạn chế của $R$:</strong> Dù $R_{12A} = 30 > R_{12B} = 20$, nhưng thực chất sự chênh lệch này <strong>chỉ do duy nhất $1$ học sinh</strong> lớp 12A cao ở khoảng $[145; 150)$ (giá trị ngoại lai) gây ra, còn $42$ học sinh còn lại phân bố rất giống lớp 12B. Do đó, dùng khoảng biến thiên ở đây sẽ dễ đánh giá sai lệch; ta cần dùng <strong>khoảng tứ phân vị $\\Delta_Q$</strong>.</p>
            `,
            teacherGuidance: "Mỗi khi thấy một bảng số liệu có ô tần số nhỏ lẻ (như $1$) nằm cách biệt hẳn bởi các ô có tần số $0$, hãy lập tức nghĩ tới giá trị ngoại lai và kiểm tra thêm $\\Delta_Q$!"
          },
          practiceProblem: {
            title: "Bài Luyện tập tương tự (Bài 1.2 & 1.3 Chuyên đề Thầy Sáng tr. 2)",
            problem: "1) Một bảng ghép nhóm chiều cao (cm) gồm các nhóm $[150; 155), [155; 160), [160; 165), [165; 170)$ có tần số của lớp 12B là $0, 10, 18, 6$. Tìm khoảng biến thiên $R$ của chiều cao lớp 12B.<br>2) Biết học sinh nhanh nhất hoàn thành bài chạy hết $12{,}4$ giây và chậm nhất hết $18{,}1$ giây. Nếu ghép nhóm kết quả chạy theo các khoảng $[12; 14), [14; 16), [16; 18), [18; 20)$, hãy so sánh $R$ của mẫu ghép nhóm và $R_{\\text{gốc}}$.",
            hint: "Câu 1 bỏ qua nhóm $[150; 155)$ vì tần số bằng $0$. Câu 2 tính riêng $R = 20 - 12$ và $R_{\\text{gốc}} = 18{,}1 - 12{,}4$.",
            solution: `
              <p><strong>1)</strong> Vì nhóm $[150; 155)$ có tần số bằng $0$ nên nhóm đầu tiên có dữ liệu là $[155; 160)$. Do đó:</p>
              <p>$$R = 170 - 155 = 15\\text{ (cm)}.$$</p>
              <p><strong>2)</strong> Với các khoảng $[12; 14),\\dots, [18; 20)$ đều có dữ liệu ở hai biên ($12{,}4 \\in [12; 14)$ và $18{,}1 \\in [18; 20)$):</p>
              <p>$$R = 20 - 12 = 8\\text{ (giây)} > R_{\\text{gốc}} = 18{,}1 - 12{,}4 = 5{,}7\\text{ (giây)}.$$</p>
            `
          },
          checkpoints: [
            {
              id: "poi-12-9-1b-1",
              time: 0.35,
              title: "Điểm dừng 1 (35%): Bất đẳng thức với mẫu gốc",
              question: "Với một mẫu số liệu ghép nhóm bất kỳ có hai nhóm biên đều chứa dữ liệu, mối quan hệ đúng giữa $R$ (ghép nhóm) và $R_{\\text{gốc}}$ (mẫu gốc) là gì?",
              options: [
                "$R < R_{\\text{gốc}}$",
                "$R \\ge R_{\\text{gốc}}$",
                "Luôn có $R = R_{\\text{gốc}}$",
                "Không thể so sánh được"
              ],
              correctIndex: 1,
              explain: "Chính xác! Vì $a_1 \\le x_{\\min}$ và $x_{\\max} < a_{k+1}$ nên khoảng biến thiên ghép nhóm luôn lớn hơn hoặc bằng khoảng biến thiên mẫu gốc."
            },
            {
              id: "poi-12-9-1b-2",
              time: 0.70,
              title: "Điểm dừng 2 (70%): Nhược điểm của Khoảng biến thiên",
              question: "Nhược điểm chính của khoảng biến thiên $R$ khi đo mức độ phân tán là gì?",
              options: [
                "Tính toán quá phức tạp",
                "Chỉ dùng được khi các nhóm có độ dài khác nhau",
                "Rất nhạy cảm (dễ bị sai lệch) khi mẫu có giá trị ngoại lai ở biên",
                "Luôn cho kết quả bằng 0"
              ],
              correctIndex: 2,
              explain: "Chuẩn xác! Chỉ cần một giá trị ngoại lai ở rất xa cũng đủ kéo dãn $R$ lên rất lớn dù phần lớn dữ liệu nằm sát nhau."
            }
          ]
        }
      ]
    },

    // -----------------------------------------------------------------------------------
    // MỤC 2: KHOẢNG TỨ PHÂN VỊ (GỒM 3 TIỂU MỤC 2a, 2b, 2c TÁCH BIỆT ĐỘC LẬP)
    // -----------------------------------------------------------------------------------
    {
      num: "2",
      title: "KHOẢNG TỨ PHÂN VỊ",
      subsections: [
        // ---------------------------------------------------------------------------------
        // TIỂU MỤC 2a
        // ---------------------------------------------------------------------------------
        {
          key: "a",
          title: "Công thức Tứ phân vị $Q_1, Q_2, Q_3$ và Khoảng tứ phân vị $\\Delta_Q$",
          summary: "Quy trình 3 bước xác định nhóm chứa tứ phân vị, nội suy $Q_1, Q_3$ và tính $\\Delta_Q = Q_3 - Q_1$.",
          audioScript: "Chào mừng các em đến với Mục 2, Tiểu mục 2a: Công thức Tứ phân vị và Khoảng tứ phân vị. Để khắc phục nhược điểm nhạy cảm với giá trị ngoại lai của khoảng biến thiên, các nhà thống kê dùng Khoảng tứ phân vị, ký hiệu là delta Q, bằng Q 3 trừ Q 1. Ta thực hiện 3 bước chuẩn. Bước 1: Tính cỡ mẫu n và lập hàng tần số tích lũy để xác định nhóm chứa tứ phân vị thứ r, với r bằng 1, 2, 3, sao cho tần số tích lũy tại nhóm đó lần đầu lớn hơn hoặc bằng r nhân n chia 4. Bước 2: Áp dụng công thức nội suy tuyến tính: Q r bằng đầu mút trái a p cộng với phân số có tử số là r nhân n chia 4 trừ tổng tần số các nhóm đứng trước, mẫu số là tần số m p của nhóm chứa Q r, rồi nhân với độ dài nhóm a p cộng 1 trừ a p. Bước 3: Tính delta Q bằng Q 3 trừ Q 1. Lưu ý trên bảng tần số ta phải kiểm tra kỹ điều kiện lớn hơn hoặc bằng r nhân n chia 4 để chọn đúng nhóm, tuyệt đối không nhầm với tổng tần số tích lũy của chính nhóm đó.",
          audioUrl: "assets/audio/b12_9_sec2a.mp3",
          buttonLabel: "Nghe thầy Sáng giảng mục 2a",
          contentHtml: `
            <div class="sub-theory-block" style="text-align: justify;">
              <div style="background: #eff6ff; border-left: 4px solid #2563eb; padding: 14px 18px; border-radius: 10px; margin-bottom: 14px;">
                <p style="margin: 0 0 8px 0;"><strong style="color: #1d4ed8;">1. Công thức Tứ phân vị thứ $r$ ($r \\in \\{1; 2; 3\\}$):</strong></p>
                <p style="margin: 4px 0;">Giả sử mẫu có cỡ $n = m_1 + m_2 + \\dots + m_k$. Nhóm $\\left[a_p; a_{p+1}\\right)$ là <strong>nhóm đầu tiên</strong> có tần số tích lũy lớn hơn hoặc bằng $\\dfrac{r \\cdot n}{4}$, tức là:</p>
                <p style="text-align: center; margin: 8px 0;">$$m_1 + \\dots + m_{p-1} < \\dfrac{r \\cdot n}{4} \\le m_1 + \\dots + m_p.$$</p>
                <p style="margin: 4px 0;">Khi đó, tứ phân vị thứ $r$ của mẫu số liệu ghép nhóm được xác định bởi công thức nội suy:</p>
                <div style="background: #ffffff; border: 1.5px solid #93c5fd; border-radius: 8px; padding: 10px; margin: 8px 0; text-align: center;">
                  $$Q_r = a_p + \\dfrac{\\dfrac{r \\cdot n}{4} - \\left(m_1 + \\dots + m_{p-1}\\right)}{m_p} \\cdot \\left(a_{p+1} - a_p\\right) \\quad (r = 1, 2, 3).$$
                </div>
                <p style="margin: 6px 0 0 0; font-size: 0.94rem; color: #334155;"><em>Mẹo:</em> Nếu $p = 1$ (nhóm đầu tiên đã thỏa) thì quy ước tổng tần số đứng trước $m_1 + \\dots + m_{p-1} = 0$.</p>
              </div>

              <div style="background: #f0fdf4; border-left: 4px solid #16a34a; padding: 14px 18px; border-radius: 10px; margin: 14px 0;">
                <p style="margin: 0 0 6px 0;"><strong style="color: #15803d;">2. Định nghĩa Khoảng tứ phân vị $\\Delta_Q$ (SGK tr. 77):</strong></p>
                <p style="margin: 4px 0;"><strong>Khoảng tứ phân vị</strong> của mẫu số liệu ghép nhóm, ký hiệu là $\\Delta_Q$, là hiệu số giữa tứ phân vị thứ ba $Q_3$ và tứ phân vị thứ nhất $Q_1$ của mẫu số liệu đó:</p>
                <p style="text-align: center; font-size: 1.1rem; font-weight: 700; color: #15803d; margin: 6px 0 0 0;">$$\\Delta_Q = Q_3 - Q_1.$$</p>
              </div>

              <div class="tikz-svg-wrap" style="text-align: center; margin: 16px 0;">
                <svg viewBox="0 0 680 230" style="max-width: 660px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1.5px solid #cbd5e1; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);">
                  <rect x="0" y="0" width="680" height="32" rx="10" fill="#eff6ff"/>
                  <text x="340" y="21" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e3a8a">CẤU TRÚC CHIA 4 PHẦN BẰNG NHAU &amp; ĐƯỜNG CONG TẦN SỐ TÍCH LŨY (OGIVE)</text>

                  <!-- Trục tọa độ Ogive bên trái -->
                  <line x1="70" y1="175" x2="360" y2="175" stroke="#1e293b" stroke-width="1.8"/>
                  <line x1="70" y1="175" x2="70" y2="48" stroke="#1e293b" stroke-width="1.8"/>
                  <text x="366" y="179" font-size="11" font-weight="bold" fill="#1e293b">x</text>
                  <text x="55" y="54" font-size="11" font-weight="bold" fill="#1e293b">cf</text>

                  <!-- Đường gióng Q1, Q2, Q3 -->
                  <line x1="70" y1="145" x2="155" y2="145" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 3"/>
                  <line x1="155" y1="145" x2="155" y2="175" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/>
                  <text x="64" y="149" text-anchor="end" font-size="10.5" font-weight="bold" fill="#2563eb">n/4</text>

                  <line x1="70" y1="115" x2="215" y2="115" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="4 3"/>
                  <line x1="215" y1="115" x2="215" y2="175" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="4 3"/>
                  <text x="64" y="119" text-anchor="end" font-size="10.5" font-weight="bold" fill="#d97706">2n/4</text>

                  <line x1="70" y1="85" x2="280" y2="85" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="4 3"/>
                  <line x1="280" y1="85" x2="280" y2="175" stroke="#16a34a" stroke-width="1.6" stroke-dasharray="4 3"/>
                  <text x="64" y="89" text-anchor="end" font-size="10.5" font-weight="bold" fill="#16a34a">3n/4</text>

                  <line x1="70" y1="55" x2="340" y2="55" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
                  <text x="64" y="59" text-anchor="end" font-size="10.5" font-weight="bold" fill="#475569">n</text>

                  <!-- Đường gấp khúc Ogive -->
                  <polyline points="85,175 130,158 180,132 245,98 300,72 340,55" fill="none" stroke="#1e293b" stroke-width="2.4"/>
                  <circle cx="155" cy="145" r="4.5" fill="#2563eb"/>
                  <circle cx="215" cy="115" r="4.5" fill="#f59e0b"/>
                  <circle cx="280" cy="85" r="4.5" fill="#16a34a"/>

                  <text x="155" y="191" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563eb">Q₁</text>
                  <text x="215" y="191" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#d97706">Q₂</text>
                  <text x="280" y="191" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#16a34a">Q₃</text>

                  <!-- Khoảng delta Q dưới trục -->
                  <line x1="155" y1="205" x2="280" y2="205" stroke="#16a34a" stroke-width="2.4"/>
                  <line x1="155" y1="199" x2="155" y2="211" stroke="#16a34a" stroke-width="2"/>
                  <line x1="280" y1="199" x2="280" y2="211" stroke="#16a34a" stroke-width="2"/>
                  <text x="218" y="221" text-anchor="middle" font-size="11" font-weight="bold" fill="#15803d">Δ_Q = Q₃ − Q₁ (50% giữa)</text>

                  <!-- Thanh phân bố 4x25% bên phải -->
                  <text x="520" y="64" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">PHÂN CHIA MẪU ĐÃ SẮP XẾP</text>
                  <rect x="395" y="80" width="62" height="36" fill="#e2e8f0" stroke="#64748b"/>
                  <rect x="457" y="80" width="63" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
                  <rect x="520" y="80" width="63" height="36" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
                  <rect x="583" y="80" width="62" height="36" fill="#e2e8f0" stroke="#64748b"/>

                  <text x="426" y="102" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">25%</text>
                  <text x="488" y="102" text-anchor="middle" font-size="11" font-weight="bold" fill="#1d4ed8">25%</text>
                  <text x="551" y="102" text-anchor="middle" font-size="11" font-weight="bold" fill="#15803d">25%</text>
                  <text x="614" y="102" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">25%</text>

                  <text x="457" y="133" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563eb">Q₁</text>
                  <text x="520" y="133" text-anchor="middle" font-size="11" font-weight="bold" fill="#d97706">Q₂</text>
                  <text x="583" y="133" text-anchor="middle" font-size="11" font-weight="bold" fill="#16a34a">Q₃</text>

                  <rect x="395" y="150" width="250" height="58" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
                  <text x="520" y="170" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e293b">Quy tắc 3 bước tính nhanh:</text>
                  <text x="520" y="186" text-anchor="middle" font-size="10.5" fill="#334155">1) Tìm n và tần số tích lũy cf_i</text>
                  <text x="520" y="200" text-anchor="middle" font-size="10.5" fill="#334155">2) Chọn nhóm đầu cf_i &gt;= r.n/4 -&gt; nội suy</text>
                </svg>
              </div>
            </div>
          `,
          workedExample: {
            title: "Ví dụ mẫu (Ví dụ 2 SGK tr. 77–78)",
            problem: "Thời gian chờ khám bệnh của các bệnh nhân tại phòng khám $X$ được cho trong bảng sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:560px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:6px;\">Thời gian (phút)</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[0; 5)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[5; 10)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[10; 15)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[15; 20)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Số bệnh nhân</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">3</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">12</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">15</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">8</td></tr></table></div>a) Tìm khoảng tứ phân vị của mẫu số liệu ghép nhóm này.<br>b) Biết phòng khám $Y$ có khoảng tứ phân vị bằng $9{,}23$. Thời gian chờ ở phòng khám nào phân tán hơn?",
            solution: `
              <p><strong>a)</strong> Cỡ mẫu là $n = 3 + 12 + 15 + 8 = 38$. Tần số tích lũy lần lượt là $3; 15; 30; 38$.</p>
              <ul style="margin: 6px 0 8px 20px; line-height: 1.7;">
                <li><strong>Tìm $Q_1$:</strong> Ta có $\\dfrac{n}{4} = \\dfrac{38}{4} = 9{,}5$. Nhóm đầu tiên có tần số tích lũy $\\ge 9{,}5$ là $[5; 10)$ (vì $3 < 9{,}5 \\le 15$). Suy ra:
                $$Q_1 = 5 + \\dfrac{9{,}5 - 3}{12} \\cdot 5 = \\dfrac{185}{24} \\approx 7{,}71.$$</li>
                <li><strong>Tìm $Q_3$:</strong> Ta có $\\dfrac{3n}{4} = \\dfrac{3 \\cdot 38}{4} = 28{,}5$. Nhóm đầu tiên có tần số tích lũy $\\ge 28{,}5$ là $[10; 15)$ (vì $15 < 28{,}5 \\le 30$). Suy ra:
                $$Q_3 = 10 + \\dfrac{28{,}5 - 15}{15} \\cdot 5 = 14{,}5.$$</li>
                <li><strong>Khoảng tứ phân vị:</strong> $\\Delta_Q = Q_3 - Q_1 = 14{,}5 - \\dfrac{185}{24} = \\dfrac{163}{24} \\approx 6{,}79$ (phút).</li>
              </ul>
              <p style="margin-bottom: 0;"><strong>b) So sánh:</strong> Do $\\Delta_{Q(X)} \\approx 6{,}79 < 9{,}23 = \\Delta_{Q(Y)}$ nên thời gian chờ khám bệnh tại <strong>phòng khám $Y$</strong> phân tán hơn phòng khám $X$.</p>
            `,
            teacherGuidance: "Chú ý khi tính hiệu $\\Delta_Q = Q_3 - Q_1$, các em giữ dạng phân số $\\dfrac{163}{24}$ trước khi làm tròn cuối cùng để không bị sai số do làm tròn kép!"
          },
          practiceProblem: {
            title: "Bài Luyện tập tương tự (Luyện tập 2 SGK tr. 78)",
            problem: "Một người ghi lại thời gian đàm thoại của một số cuộc gọi cho kết quả như bảng sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:560px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:6px;\">Thời gian $t$ (phút)</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$0 \\le t < 1$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$1 \\le t < 2$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$2 \\le t < 3$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$3 \\le t < 4$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$4 \\le t < 5$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Số cuộc gọi</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">17</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">25</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">20</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">10</td></tr></table></div>Tính khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm).",
            hint: "Tính $n = 80$, rồi tìm $\\dfrac{n}{4} = 20$ và $\\dfrac{3n}{4} = 60$ để xác định nhóm chứa $Q_1, Q_3$.",
            solution: `
              <p>Cỡ mẫu $n = 8 + 17 + 25 + 20 + 10 = 80$. Tần số tích lũy lần lượt là $8; 25; 50; 70; 80$.</p>
              <p>Ta có $\\dfrac{n}{4} = 20 \\in (8; 25]$ nên $Q_1$ thuộc nhóm $[1; 2)$:
              $$Q_1 = 1 + \\dfrac{20 - 8}{17} \\cdot 1 = \\dfrac{29}{17} \\approx 1{,}71.$$</p>
              <p>Ta có $\\dfrac{3n}{4} = 60 \\in (50; 70]$ nên $Q_3$ thuộc nhóm $[3; 4)$:
              $$Q_3 = 3 + \\dfrac{60 - 50}{20} \\cdot 1 = 3{,}5.$$</p>
              <p>Vậy $\\Delta_Q = Q_3 - Q_1 = 3{,}5 - \\dfrac{29}{17} = \\dfrac{61}{34} \\approx 1{,}79$ (phút).</p>
            `
          },
          checkpoints: [
            {
              id: "poi-12-9-2a-1",
              time: 0.35,
              title: "Điểm dừng 1 (35%): Định nghĩa Khoảng tứ phân vị",
              question: "Công thức định nghĩa Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu ghép nhóm là gì?",
              options: [
                "$\\Delta_Q = Q_2 - Q_1$",
                "$\\Delta_Q = Q_3 - Q_1$",
                "$\\Delta_Q = Q_3 - Q_2$",
                "$\\Delta_Q = \\dfrac{Q_3 - Q_1}{2}$"
              ],
              correctIndex: 1,
              explain: "Tuyệt vời! Khoảng tứ phân vị luôn là hiệu giữa tứ phân vị thứ ba $Q_3$ và tứ phân vị thứ nhất $Q_1$: $\\Delta_Q = Q_3 - Q_1$."
            },
            {
              id: "poi-12-9-2a-2",
              time: 0.70,
              title: "Điểm dừng 2 (70%): Chọn nhóm chứa $Q_1$",
              question: "Mẫu số liệu cỡ $n = 40$ có các tần số tích lũy lần lượt là $4; 12; 26; 36; 40$. Nhóm nào chứa tứ phân vị thứ nhất $Q_1$?",
              options: [
                "Nhóm 1 (tần số tích lũy 4)",
                "Nhóm 2 (tần số tích lũy 12)",
                "Nhóm 3 (tần số tích lũy 26)",
                "Nhóm 4 (tần số tích lũy 36)"
              ],
              correctIndex: 1,
              explain: "Chính xác! Vì $\\dfrac{n}{4} = 10$ và nhóm 2 là nhóm đầu tiên có tần số tích lũy $12 \\ge 10$ (trong khi nhóm 1 mới đạt $4 < 10$)."
            }
          ]
        },

        // ---------------------------------------------------------------------------------
        // TIỂU MỤC 2b
        // ---------------------------------------------------------------------------------
        {
          key: "b",
          title: "Ý nghĩa đo phân tán trung tâm & Khả năng chống giá trị ngoại lai",
          summary: "$\\Delta_Q$ đo độ phân tán của 50% số liệu ở giữa, không bị ảnh hưởng bởi ngoại lai và giúp phát hiện ngoại lai.",
          audioScript: "Chúng ta tiếp tục sang Tiểu mục 2b: Ý nghĩa của Khoảng tứ phân vị và khả năng chống giá trị ngoại lai. Vì delta Q bằng Q 3 trừ Q 1 chỉ phụ thuộc vào nửa giữa gồm năm mươi phần trăm số liệu của mẫu sau khi sắp xếp tăng dần, nên nó không hề bị thay đổi bởi một vài giá trị quá nhỏ hoặc quá lớn bất thường ở hai đầu mút. Do đó, khi mẫu số liệu có giá trị ngoại lai khiến khoảng biến thiên R bị kéo dãn sai lệch, khoảng tứ phân vị delta Q là thước đo trung thực và ổn định hơn nhiều để so sánh độ đồng đều. Ngoài ra, trong thống kê thực hành, người ta dùng công thức Q 1 trừ 1 phẩy 5 delta Q và Q 3 cộng 1 phẩy 5 delta Q làm hai rào chắn để nhận diện giá trị bất thường nằm ngoài đoạn này.",
          audioUrl: "assets/audio/b12_9_sec2b.mp3",
          buttonLabel: "Nghe thầy Sáng giảng mục 2b",
          contentHtml: `
            <div class="sub-theory-block" style="text-align: justify;">
              <p><strong style="color: #2563eb;">1. Ý nghĩa của Khoảng tứ phân vị $\\Delta_Q$ (SGK tr. 77):</strong></p>
              <ul style="margin: 6px 0 12px 20px; line-height: 1.7;">
                <li>Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu ghép nhóm <strong>xấp xỉ</strong> khoảng tứ phân vị của mẫu số liệu gốc.</li>
                <li>Là thước đo <strong>độ phân tán của nửa giữa ($50\\%$ số liệu trung tâm)</strong>: $\\Delta_Q$ càng lớn thì dữ liệu tập trung ở vùng giữa càng phân tán (kém đồng đều).</li>
              </ul>

              <div style="background: #f0fdf4; border-left: 4px solid #16a34a; padding: 14px 18px; border-radius: 10px; margin: 14px 0;">
                <p style="margin: 0 0 8px 0;"><strong style="color: #15803d;">2. Khả năng chống nhiễu &amp; Phát hiện Giá trị ngoại lai:</strong></p>
                <ul style="margin: 4px 0 0 20px; line-height: 1.7;">
                  <li><strong>Không bị ảnh hưởng bởi ngoại lai:</strong> Vì $Q_1, Q_3$ nằm ở vị trí $25\\%$ và $75\\%$ nên một số ít giá trị cực đại/cực tiểu bất thường ở hai đầu biên hầu như không làm $\\Delta_Q$ biến động.</li>
                  <li><strong>Quy tắc phát hiện ngoại lai (Mở rộng thực hành):</strong> Một giá trị $x$ được xem là <strong>giá trị bất thường (ngoại lai)</strong> nếu nó rơi ra ngoài hai hàng rào:
                  $$x < Q_1 - 1{,}5\\Delta_Q \\quad \\text{hoặc} \\quad x > Q_3 + 1{,}5\\Delta_Q.$$</li>
                </ul>
              </div>

              <div class="tikz-svg-wrap" style="text-align: center; margin: 16px 0;">
                <svg viewBox="0 0 680 195" style="max-width: 660px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1.5px solid #cbd5e1; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);">
                  <rect x="0" y="0" width="680" height="32" rx="10" fill="#f0fdf4"/>
                  <text x="340" y="21" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#166534">BIỂU ĐỒ HỘP (BOX-PLOT): BẢO VỆ NỬA GIỮA 50% TRƯỚC GIÁ TRỊ NGOẠI LAI</text>

                  <!-- Trục số -->
                  <line x1="50" y1="138" x2="635" y2="138" stroke="#64748b" stroke-width="1.5"/>
                  <polygon points="635,134 644,138 635,142" fill="#64748b"/>

                  <!-- Ngoại lai bên trái -->
                  <circle cx="88" cy="88" r="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
                  <text x="88" y="68" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#dc2626">Ngoại lai x*</text>
                  <line x1="88" y1="95" x2="88" y2="138" stroke="#dc2626" stroke-width="1" stroke-dasharray="3 3"/>

                  <!-- Rào trái và râu trái -->
                  <line x1="165" y1="58" x2="165" y2="122" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 3"/>
                  <text x="165" y="155" text-anchor="middle" font-size="10" font-weight="bold" fill="#b45309">Q₁ − 1,5Δ_Q</text>
                  <line x1="205" y1="88" x2="290" y2="88" stroke="#1e293b" stroke-width="2"/>
                  <line x1="205" y1="74" x2="205" y2="102" stroke="#1e293b" stroke-width="2"/>

                  <!-- Hộp Q1..Q3 -->
                  <rect x="290" y="62" width="160" height="52" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/>
                  <line x1="365" y1="62" x2="365" y2="114" stroke="#d97706" stroke-width="2.8"/>
                  <text x="370" y="52" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1d4ed8">50% dữ liệu giữa (Δ_Q = Q₃ − Q₁)</text>

                  <!-- Râu phải và rào phải -->
                  <line x1="450" y1="88" x2="535" y2="88" stroke="#1e293b" stroke-width="2"/>
                  <line x1="535" y1="74" x2="535" y2="102" stroke="#1e293b" stroke-width="2"/>
                  <line x1="575" y1="58" x2="575" y2="122" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 3"/>
                  <text x="575" y="155" text-anchor="middle" font-size="10" font-weight="bold" fill="#b45309">Q₃ + 1,5Δ_Q</text>

                  <text x="290" y="155" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563eb">Q₁</text>
                  <text x="365" y="155" text-anchor="middle" font-size="11" font-weight="bold" fill="#d97706">Q₂</text>
                  <text x="450" y="155" text-anchor="middle" font-size="11" font-weight="bold" fill="#16a34a">Q₃</text>

                  <text x="340" y="180" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">Giá trị ngoại lai x* chỉ làm biến dạng R, KHÔNG làm xê dịch hộp [Q₁; Q₃].</text>
                </svg>
              </div>
            </div>
          `,
          workedExample: {
            title: "Ví dụ mẫu (Bài 3.2 SGK tr. 79 – So sánh khi hai mẫu có cùng $\\bar{x}$ và $R$)",
            problem: "Thu nhập theo tháng (triệu đồng) của người lao động ở hai nhà máy A và B được cho như bảng sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:600px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:6px;\">Thu nhập (tr.đồng)</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[5; 8)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[8; 11)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[11; 14)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[14; 17)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[17; 20)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Nhà máy A</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">20</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">35</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">45</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">35</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">20</td></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px;\"><strong>Nhà máy B</strong></td><td style=\"border:1px solid #cbd5e1; padding:6px;\">17</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">23</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">30</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">23</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">17</td></tr></table></div>Tính thu nhập trung bình ở hai nhà máy. Dựa vào khoảng tứ phân vị $\\Delta_Q$, hãy xác định thu nhập ở nhà máy nào biến động nhiều hơn?",
            solution: `
              <p><strong>1. Thu nhập trung bình:</strong> Do tần số hai nhà máy đều đối xứng qua nhóm giữa $[11; 14)$ (giá trị đại diện $12{,}5$) nên:
              $$\\bar{x}_A = \\bar{x}_B = 12{,}5\\text{ (triệu đồng)}.$$
              (Cũng dễ thấy khoảng biến thiên đều là $R_A = R_B = 20 - 5 = 15$).</p>
              <p><strong>2. Khoảng tứ phân vị của Nhà máy A ($n_A = 155$, tích lũy $20; 55; 100; 135; 155$):</strong></p>
              <ul style="margin: 4px 0 8px 20px;">
                <li>$\\dfrac{155}{4} = 38{,}75 \\Rightarrow Q_{1A} = 8 + \\dfrac{38{,}75 - 20}{35} \\cdot 3 = \\dfrac{269}{28} \\approx 9{,}61$.</li>
                <li>$\\dfrac{3 \\cdot 155}{4} = 116{,}25 \\Rightarrow Q_{3A} = 14 + \\dfrac{116{,}25 - 100}{35} \\cdot 3 = \\dfrac{431}{28} \\approx 15{,}39$.</li>
                <li>Suy ra $\\Delta_{Q_A} = \\dfrac{431 - 269}{28} = \\dfrac{81}{14} \\approx 5{,}79$ (triệu đồng).</li>
              </ul>
              <p><strong>3. Khoảng tứ phân vị của Nhà máy B ($n_B = 110$, tích lũy $17; 40; 70; 93; 110$):</strong></p>
              <ul style="margin: 4px 0 8px 20px;">
                <li>$\\dfrac{110}{4} = 27{,}5 \\Rightarrow Q_{1B} = 8 + \\dfrac{27{,}5 - 17}{23} \\cdot 3 = \\dfrac{431}{46} \\approx 9{,}37$.</li>
                <li>$\\dfrac{3 \\cdot 110}{4} = 82{,}5 \\Rightarrow Q_{3B} = 14 + \\dfrac{82{,}5 - 70}{23} \\cdot 3 = \\dfrac{719}{46} \\approx 15{,}63$.</li>
                <li>Suy ra $\\Delta_{Q_B} = \\dfrac{719 - 431}{46} = \\dfrac{144}{23} \\approx 6{,}26$ (triệu đồng).</li>
              </ul>
              <p style="margin-bottom: 0;"><strong>Kết luận:</strong> Mặc dù hai nhà máy có cùng trung bình ($12{,}5$) và cùng khoảng biến thiên ($15$), nhưng $\\Delta_{Q_B} \\approx 6{,}26 > 5{,}79 \\approx \\Delta_{Q_A}$ nên thu nhập ở <strong>Nhà máy B biến động nhiều hơn</strong>.</p>
            `,
            teacherGuidance: "Bài 3.2 SGK là minh chứng kinh điển: khi $\\bar{x}$ bằng nhau và $R$ cũng bằng nhau, chính $\\Delta_Q$ phân biệt được độ đồng đều thực chất bên trong mẫu!"
          },
          practiceProblem: {
            title: "Bài Luyện tập tương tự (Bài 2.2 Chuyên đề Thầy Sáng tr. 3)",
            problem: "Bảng thống kê chiều cao (cm) của $50$ học sinh khối 12:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:600px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:6px;\">Chiều cao (cm)</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[150; 155)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[155; 160)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[160; 165)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[165; 170)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[170; 175)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Số học sinh</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">5</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">12</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">18</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">10</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">5</td></tr></table></div>a) Tính khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu trên.<br>b) Nếu một học sinh có chiều cao $182\\text{ cm}$ chuyển vào lớp thì chiều cao đó có phải giá trị ngoại lai hay không? Vì sao?",
            hint: "Tính $Q_1, Q_3, \\Delta_Q$ rồi kiểm tra điều kiện $x > Q_3 + 1{,}5\\Delta_Q$.",
            solution: `
              <p><strong>a)</strong> Với $n = 50$, tần số tích lũy là $5; 17; 35; 45; 50$.</p>
              <p>$\\dfrac{n}{4} = 12{,}5 \\Rightarrow Q_1 = 155 + \\dfrac{12{,}5 - 5}{12} \\cdot 5 = 158{,}125\\text{ (cm)}$.</p>
              <p>$\\dfrac{3n}{4} = 37{,}5 \\Rightarrow Q_3 = 165 + \\dfrac{37{,}5 - 35}{10} \\cdot 5 = 166{,}25\\text{ (cm)}$.</p>
              <p>Suy ra $\\Delta_Q = 166{,}25 - 158{,}125 = 8{,}125\\text{ (cm)}$.</p>
              <p><strong>b)</strong> Ngưỡng trên phát hiện ngoại lai là:
              $$Q_3 + 1{,}5\\Delta_Q = 166{,}25 + 1{,}5 \\cdot 8{,}125 = 178{,}4375\\text{ (cm)}.$$
              Vì $182 > 178{,}4375$ nên chiều cao $182\\text{ cm}$ là một <strong>giá trị ngoại lai</strong>.</p>
            `
          },
          checkpoints: [
            {
              id: "poi-12-9-2b-1",
              time: 0.35,
              title: "Điểm dừng 1 (35%): Tỷ lệ dữ liệu trong đoạn $[Q_1; Q_3]$",
              question: "Khoảng tứ phân vị $\\Delta_Q$ phản ánh mức độ phân tán của khoảng bao nhiêu phần trăm số liệu nằm ở phần giữa của mẫu đã sắp xếp?",
              options: [
                "25%",
                "50%",
                "75%",
                "100%"
              ],
              correctIndex: 1,
              explain: "Chính xác! Từ $Q_1$ (mốc 25%) đến $Q_3$ (mốc 75%) chứa đúng $50\\%$ số liệu ở phần trung tâm của mẫu."
            },
            {
              id: "poi-12-9-2b-2",
              time: 0.70,
              title: "Điểm dừng 2 (70%): Tiêu chí phát hiện ngoại lai",
              question: "Theo quy tắc hộp, một giá trị $x$ nằm phía trên bị xem là giá trị ngoại lai (bất thường) khi nào?",
              options: [
                "$x > Q_3 + \\Delta_Q$",
                "$x > Q_3 + 1{,}5\\Delta_Q$",
                "$x > Q_2 + R$",
                "$x > 2Q_3$"
              ],
              correctIndex: 1,
              explain: "Chuẩn xác! Hai hàng rào nhận diện ngoại lai là $x < Q_1 - 1{,}5\\Delta_Q$ hoặc $x > Q_3 + 1{,}5\\Delta_Q$."
            }
          ]
        },

        // ---------------------------------------------------------------------------------
        // TIỂU MỤC 2c
        // ---------------------------------------------------------------------------------
        {
          key: "c",
          title: "Kỹ thuật bấm máy Casio fx-580VN X & Vinacal 680EX Plus (Cảnh báo lỗi $c_i$)",
          summary: "Cách nhập giá trị đại diện $c_i$, đọc nhanh $Q_1, Q_3$ và phòng tránh sai số rời rạc trên Casio 580.",
          audioScript: "Bây giờ thầy hướng dẫn các em Tiểu mục 2c: Kỹ thuật sử dụng máy tính cầm tay Casio fx 580 VN X và Vinacal 680 EX Plus để tính nhanh và kiểm tra chéo bài toán Thống kê ghép nhóm. Trên máy Vinacal 680 EX Plus có sẵn chức năng nội suy mẫu ghép nhóm, các em bật thống kê 1 biến, nhập trung điểm nhóm c i vào cột X và tần số m i vào cột Freq, rồi bấm OPTN chọn phân tích, kết quả Q 1, Q 2, Q 3 sẽ ra chính xác từng số lẻ. Tuy nhiên, thầy đặc biệt cảnh báo đối với máy Casio fx 580 VN X: khi các em nhập giá trị đại diện c i vào cột X, máy chỉ hiểu dữ liệu rời rạc tại các điểm c i chứ không nội suy liên tục trên từng đoạn a p đến a p cộng 1! Do đó trên Casio 580, giá trị trung bình x ngang là đúng hoàn toàn, còn Q 1 và Q 3 chỉ là ước lượng để kiểm tra xem ta chọn đúng nhóm hay chưa, sau đó các em bắt buộc phải bấm công thức nội suy để lấy kết quả đúng chuẩn sách giáo khoa.",
          audioUrl: "assets/audio/b12_9_sec2c.mp3",
          buttonLabel: "Nghe thầy Sáng giảng mục 2c",
          contentHtml: `
            <div class="sub-theory-block" style="text-align: justify;">
              <p><strong style="color: #7c3aed;">1. Quy trình chuẩn nhập bảng tần số ghép nhóm vào máy tính:</strong></p>
              <ul style="margin: 6px 0 12px 20px; line-height: 1.7;">
                <li><strong>Bước 1 (Bật cột tần số):</strong> <code>SHIFT</code> $\\to$ <code>MENU</code> $\\to$ xuống <code>3: Statistics</code> $\\to$ chọn <code>1: On</code>.</li>
                <li><strong>Bước 2 (Vào chế độ thống kê 1 biến):</strong> <code>MENU</code> $\\to$ <code>6</code> $\\to$ <code>1: 1-Variable</code>.</li>
                <li><strong>Bước 3 (Nhập liệu):</strong> Cột <code>x</code> nhập giá trị đại diện $c_i = \\dfrac{a_i + a_{i+1}}{2}$; cột <code>Freq</code> nhập tần số $m_i$. Bấm <code>AC</code> rồi chọn <code>OPTN</code> $\\to$ <code>2: 1-Variable Calc</code>.</li>
              </ul>

              <div style="background: #fef2f2; border-left: 4px solid #dc2626; padding: 14px 18px; border-radius: 10px; margin: 14px 0;">
                <p style="margin: 0 0 6px 0;"><strong style="color: #b91c1c;">2. Cảnh báo sống còn cho máy Casio fx-580VN X (Lỗi hiểu nhầm $c_i$):</strong></p>
                <p style="margin: 4px 0;">Máy <strong>Casio fx-580VN X</strong> coi cột <code>x</code> (giá trị đại diện $c_i$) là số liệu <em>rời rạc</em> tại các điểm giữa chứ <strong>không thực hiện nội suy tuyến tính</strong> trên các khoảng $[a_p; a_{p+1})$.</p>
                <ul style="margin: 6px 0 0 20px; line-height: 1.65;">
                  <li>Giá trị trung bình $\\bar{x}$, phương sai $s^2$, độ lệch chuẩn $s$ và cỡ mẫu $n$: dùng trực tiếp kết quả máy được.</li>
                  <li>Với $Q_1, Q_2, Q_3$: <strong>KHÔNG chép kết quả trên màn hình Casio 580</strong> vào đáp số thi! Chỉ dùng máy 580 để dò xem $Q_1, Q_3$ rơi vào nhóm nào, sau đó nhập công thức nội suy vào màn hình tính toán thường (<code>MENU 1</code>).</li>
                  <li><em>Mẹo bấm nhanh nội suy (<code>MENU 1</code>):</em> Nhập biểu thức <code>A + ((k*N/4 - C)/M)*D</code> rồi dùng phím <code>CALC</code> thế số $A=a_p, C=\\text{tần số tích lũy trước}, M=m_p, D=a_{p+1}-a_p$ siêu nhanh và chuẩn $100\\%$!</li>
                </ul>
              </div>

              <div class="tikz-svg-wrap" style="text-align: center; margin: 16px 0;">
                <svg viewBox="0 0 680 185" style="max-width: 660px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1.5px solid #cbd5e1; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);">
                  <rect x="0" y="0" width="680" height="32" rx="10" fill="#f5f3ff"/>
                  <text x="340" y="21" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#5b21b6">SO SÁNH QUY TRÌNH BẤM MÁY TRÁNH BẪY RỜI RẠC HÓA $c_i$</text>

                  <!-- Nhánh trái: Rời rạc (Bẫy) -->
                  <rect x="24" y="48" width="296" height="120" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
                  <text x="172" y="70" text-anchor="middle" font-size="12" font-weight="bold" fill="#b91c1c">CÁCH BẤM SAI TRÊN CASIO 580</text>
                  <text x="172" y="92" text-anchor="middle" font-size="11" fill="#334155">Nhập c_i vào MENU 6-1 rồi đọc</text>
                  <text x="172" y="108" text-anchor="middle" font-size="11" fill="#334155">thẳng Q1, Q3 từ bảng 1-Var Calc</text>
                  <rect x="52" y="122" width="240" height="32" rx="6" fill="#fee2e2" stroke="#ef4444"/>
                  <text x="172" y="142" text-anchor="middle" font-size="11" font-weight="bold" fill="#991b1b">Ra giá trị c_i làm tròn (SAI ĐÁP SỐ!)</text>

                  <!-- Nhánh phải: Chuẩn CALC -->
                  <rect x="360" y="48" width="296" height="120" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/>
                  <text x="508" y="70" text-anchor="middle" font-size="12" font-weight="bold" fill="#15803d">CÁCH BẤM CHUẨN 100% (CALC)</text>
                  <text x="508" y="92" text-anchor="middle" font-size="11" fill="#334155">MENU 1 nhập: A + ((rN/4 - C)/M)*D</text>
                  <text x="508" y="108" text-anchor="middle" font-size="11" fill="#334155">Bấm CALC cho r=1 và r=3, rồi trừ nhau</text>
                  <rect x="388" y="122" width="240" height="32" rx="6" fill="#dcfce7" stroke="#22c55e"/>
                  <text x="508" y="142" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Chính xác tuyệt đối đến từng phân số!</text>
                </svg>
              </div>
            </div>
          `,
          workedExample: {
            title: "Ví dụ mẫu (Ví dụ 2 Chuyên đề Thầy Sáng tr. 6–7)",
            problem: "Điểm thi khảo sát môn Toán của $50$ học sinh:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:560px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:6px;\">Điểm số</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[40; 50)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[50; 60)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[60; 70)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[70; 80)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[80; 90)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Số học sinh</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">6</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">12</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">18</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">9</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">5</td></tr></table></div>Thực hiện bấm máy tính (và đối chiếu công thức nội suy) để tính khoảng tứ phân vị $\\Delta_Q$.",
            solution: `
              <p><strong>1. Nếu bấm nhầm trực tiếp cột $c_i$ trên Casio fx-580VN X:</strong></p>
              <p>Nhập $x = \\{45; 55; 65; 75; 85\\}$ và $\\text{Freq} = \\{6; 12; 18; 9; 5\\}$, máy 580 sẽ báo $Q_1 = 55$, $Q_3 = 75 \\Rightarrow Q_3 - Q_1 = 20$ (<strong>Kết quả SAI</strong> do coi số liệu tập trung tại trung điểm nhóm!).</p>
              <p><strong>2. Bấm chuẩn theo hàm nội suy (<code>CALC</code> trên <code>MENU 1</code>):</strong></p>
              <ul style="margin: 6px 0 8px 20px; line-height: 1.7;">
                <li>Tần số tích lũy: $6; 18; 36; 45; 50$. Độ rộng nhóm $D = 10$.</li>
                <li>Với $r = 1$: $\\dfrac{n}{4} = 12{,}5 \\in (6; 18] \\Rightarrow$ nhóm $[50; 60)$, nhập $A=50, C=6, M=12, D=10$:
                $$Q_1 = 50 + \\dfrac{12{,}5 - 6}{12} \\cdot 10 = \\dfrac{665}{12} \\approx 55{,}42.$$</li>
                <li>Với $r = 3$: $\\dfrac{3n}{4} = 37{,}5 \\in (36; 45] \\Rightarrow$ nhóm $[70; 80)$, nhập $A=70, C=36, M=9, D=10$:
                $$Q_3 = 70 + \\dfrac{37{,}5 - 36}{9} \\cdot 10 = \\dfrac{215}{3} \\approx 71{,}67.$$</li>
                <li>Trừ trực tiếp trên máy: $\\Delta_Q = \\dfrac{215}{3} - \\dfrac{665}{12} = \\dfrac{65}{4} = 16{,}25$.</li>
              </ul>
              <p style="margin-bottom: 0;"><em>Chênh lệch giữa bấm nhầm rời rạc ($20$) và bấm chuẩn nội suy ($16{,}25$) là rất lớn ($3{,}75$ điểm)!</em></p>
            `,
            teacherGuidance: "Chỉ mất 15 giây dùng phím `CALC` với công thức `A + ((K - C)/M)*D` là các em tránh được $100\\%$ bẫy rời rạc hóa trên Casio 580!"
          },
          practiceProblem: {
            title: "Bài Luyện tập tương tự (Bài 1 thực hành bấm máy – Chuyên đề tr. 7)",
            problem: "Sử dụng kỹ thuật phím <code>CALC</code> trên máy tính cầm tay để tìm $Q_1, Q_3$ và khoảng tứ phân vị $\\Delta_Q$ (chính xác dạng phân số và số thập phân) của bảng chiều cao $40$ học sinh:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:520px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:6px;\">Chiều cao (cm)</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[150; 155)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[155; 160)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[160; 165)$</th><th style=\"border:1px solid #cbd5e1; padding:6px;\">$[165; 170)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px; font-weight:700;\">Số học sinh</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">5</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">12</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">15</td><td style=\"border:1px solid #cbd5e1; padding:6px;\">8</td></tr></table></div>",
            hint: "Cỡ mẫu $n = 40 \\Rightarrow \\dfrac{n}{4} = 10$ và $\\dfrac{3n}{4} = 30$. Tần số tích lũy lần lượt là $5; 17; 32; 40$.",
            solution: `
              <p>Với $n = 40$, độ dài mỗi nhóm $D = 5$. Tần số tích lũy: $5; 17; 32; 40$.</p>
              <p><strong>1)</strong> $\\dfrac{n}{4} = 10 \\in (5; 17] \\Rightarrow$ nhóm $[155; 160)$, bấm <code>CALC</code> với $A=155, K=10, C=5, M=12, D=5$:
              $$Q_1 = 155 + \\dfrac{10 - 5}{12} \\cdot 5 = \\dfrac{1885}{12} \\approx 157{,}08\\text{ (cm)}.$$</p>
              <p><strong>2)</strong> $\\dfrac{3n}{4} = 30 \\in (17; 32] \\Rightarrow$ nhóm $[160; 165)$, bấm <code>CALC</code> với $A=160, K=30, C=17, M=15, D=5$:
              $$Q_3 = 160 + \\dfrac{30 - 17}{15} \\cdot 5 = \\dfrac{493}{3} \\approx 164{,}33\\text{ (cm)}.$$</p>
              <p><strong>3)</strong> Khoảng tứ phân vị: $\\Delta_Q = \\dfrac{493}{3} - \\dfrac{1885}{12} = \\dfrac{29}{4} = 7{,}25\\text{ (cm)}$.</p>
            `
          },
          checkpoints: [
            {
              id: "poi-12-9-2c-1",
              time: 0.35,
              title: "Điểm dừng 1 (35%): Cảnh báo máy Casio fx-580VN X",
              question: "Khi nhập giá trị đại diện $c_i$ vào tính năng Thống kê $1$ biến trên máy Casio fx-580VN X, đại lượng nào sau đây KHÔNG cho ra đúng kết quả nội suy ghép nhóm theo chuẩn SGK?",
              options: [
                "Số trung bình cộng $\\bar{x}$",
                "Cỡ mẫu $n$",
                "Các tứ phân vị $Q_1, Q_3$",
                "Phương sai $s^2$"
              ],
              correctIndex: 2,
              explain: "Chính xác! Casio 580VN X hiểu cột $x$ là số liệu rời rạc tại $c_i$, nên $Q_1, Q_3$ cần phải tính bằng công thức nội suy thay vì chép trực tiếp từ màn hình 1-Variable Calc."
            },
            {
              id: "poi-12-9-2c-2",
              time: 0.70,
              title: "Điểm dừng 2 (70%): Biểu thức CALC nội suy",
              question: "Trong biểu thức bấm nhanh $Q_r = A + \\dfrac{K - C}{M} \\cdot D$, ký hiệu $C$ tương ứng với đại lượng nào?",
              options: [
                "Tần số của nhóm chứa $Q_r$",
                "Độ dài nhóm chứa $Q_r$",
                "Tổng tần số tích lũy của các nhóm đứng ngay trước nhóm chứa $Q_r$",
                "Giá trị đại diện của nhóm đầu tiên"
              ],
              correctIndex: 2,
              explain: "Chuẩn xác! $C = m_1 + \\dots + m_{p-1}$ là tổng tần số tích lũy đứng trước nhóm chứa $Q_r$, còn $M = m_p$ là tần số của chính nhóm đó."
            }
          ]
        }
      ]
    }
  ],

  // -------------------------------------------------------------------------------------
  // CHỐT KIẾN THỨC THEN CHỐT & GIẢI QUYẾT TÌNH HUỐNG MỞ ĐẦU (VẬN DỤNG SGK TR. 78)
  // -------------------------------------------------------------------------------------
  realworldWrapup: {
    title: "Chốt kiến thức & Giải mã Tình huống mở đầu: Tháng 6 nào ở Hà Nội nắng nóng thất thường hơn?",
    recap: "Giải trọn vẹn bài toán nhiệt độ Hà Nội tháng 6/2021 và 6/2022 bằng cả R và ΔQ: phát hiện nghịch lý giữa khoảng biến thiên và khoảng tứ phân vị.",
    audioScript: "Bây giờ chúng ta cùng giải trọn vẹn bài toán Vận dụng ở Tình huống mở đầu về nhiệt độ cao nhất trong ngày tại Hà Nội vào tháng Sáu năm 2021 và năm 2022. Xét Khoảng biến thiên: Ở tháng Sáu năm 2021, nhóm đầu tiên có tần số là 0 nên ta phải bỏ qua, nhóm thực sự có dữ liệu là từ 30 đến 32 độ, vậy khoảng biến thiên R năm 2021 bằng 40 trừ 30 bằng 10 độ C. Còn tháng Sáu năm 2022, cả hai đầu mút đều có dữ liệu, nên R năm 2022 bằng 40 trừ 28 bằng 12 độ C. Nếu chỉ nhìn vào R, ta tưởng tháng Sáu năm 2022 biến động nhiều hơn. Nhưng khi tính tiếp Khoảng tứ phân vị delta Q: năm 2021 có delta Q bằng 119 phần 24, xấp xỉ 4 phẩy 96 độ C; trong khi năm 2022 có delta Q bằng 27 phần 8, tức là 3 phẩy 375 độ C! Như vậy, một kết luận rất thú vị được rút ra: xét tổng thể hai đầu mút biên thì năm 2022 có biên độ lớn hơn, nhưng xét phần nửa giữa gồm năm mươi phần trăm số ngày điển hình thì tháng Sáu năm 2021 lại phân tán hơn hẳn so với năm 2022!",
    audioUrl: "assets/audio/b12_9_wrapup.mp3",
    buttonLabel: "Nghe thầy Sáng chốt kiến thức",
    contentHtml: `
      <div class="tikz-svg-wrap" style="text-align: center; margin: 14px 0;">
        <svg viewBox="0 0 680 215" style="max-width: 660px; width: 100%; height: auto; display: block; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1.5px solid #cbd5e1; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);">
          <rect x="0" y="0" width="680" height="32" rx="10" fill="#ecfeff"/>
          <text x="340" y="21" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#0e7490">ĐỐI CHIẾU HAI THƯỚC ĐO PHÂN TÁN: THÁNG 6/2021 vs THÁNG 6/2022 TẠI HÀ NỘI</text>

          <!-- Trục nhiệt độ chung -->
          <line x1="70" y1="158" x2="620" y2="158" stroke="#475569" stroke-width="1.6"/>
          <text x="90" y="176" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#475569">28°C</text>
          <text x="175" y="176" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#475569">30°C</text>
          <text x="260" y="176" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#475569">32°C</text>
          <text x="345" y="176" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#475569">34°C</text>
          <text x="430" y="176" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#475569">36°C</text>
          <text x="515" y="176" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#475569">38°C</text>
          <text x="600" y="176" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#475569">40°C</text>

          <!-- Năm 2021 -->
          <text x="26" y="74" font-size="11.5" font-weight="bold" fill="#1d4ed8">6/2021:</text>
          <line x1="175" y1="70" x2="600" y2="70" stroke="#93c5fd" stroke-width="4"/>
          <rect x="318" y="54" width="211" height="32" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>
          <text x="424" y="74" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e40af">Δ_Q ≈ 4,96°C (rộng hơn!)</text>
          <text x="175" y="48" font-size="10" font-weight="bold" fill="#2563eb">R₂₀₂₁ = 10°C (từ 30°C)</text>

          <!-- Năm 2022 -->
          <text x="26" y="128" font-size="11.5" font-weight="bold" fill="#d97706">6/2022:</text>
          <line x1="90" y1="124" x2="600" y2="124" stroke="#fcd34d" stroke-width="4"/>
          <rect x="313" y="108" width="144" height="32" rx="5" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.2"/>
          <text x="385" y="128" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">Δ_Q = 3,375°C</text>
          <text x="90" y="102" font-size="10" font-weight="bold" fill="#b45309">R₂₀₂₂ = 12°C (rộng hơn do ngày mát 28-30°C)</text>

          <text x="340" y="200" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f766e">Ghi nhớ vàng: R xét 2 đầu biên (R₂₀₂₂ &gt; R₂₀₂₁), còn Δ_Q xét 50% vùng giữa (Δ_Q,₂₀₂₁ &gt; Δ_Q,₂₀₂₂)!</text>
        </svg>
      </div>
    `,
    solution: `
      <div class="wrapup-box" style="text-align: justify;">
        <p><strong style="color: #0e7490;">Giải trọn vẹn bài toán Vận dụng (SGK tr. 78):</strong></p>
        <div class="stat-table-wrapper" style="overflow-x:auto; margin:10px 0;">
          <table style="width:100%; border-collapse:collapse; text-align:center; border:1px solid #94a3b8; background:#fff;">
            <tr style="background:#f1f5f9;">
              <th style="border:1px solid #cbd5e1; padding:7px;">Số đặc trưng ($n = 30$)</th>
              <th style="border:1px solid #cbd5e1; padding:7px; color:#1d4ed8;">Tháng 6/2021</th>
              <th style="border:1px solid #cbd5e1; padding:7px; color:#b45309;">Tháng 6/2022</th>
              <th style="border:1px solid #cbd5e1; padding:7px;">So sánh</th>
            </tr>
            <tr>
              <td style="border:1px solid #cbd5e1; padding:7px; font-weight:700;">Khoảng biến thiên ($R$)</td>
              <td style="border:1px solid #cbd5e1; padding:7px;">$40 - 30 = 10^\\circ\\text{C}$<br><small>(vì $[28; 30)$ có tần số $0$)</small></td>
              <td style="border:1px solid #cbd5e1; padding:7px;">$40 - 28 = 12^\\circ\\text{C}$</td>
              <td style="border:1px solid #cbd5e1; padding:7px; font-weight:700; color:#b45309;">$R_{2022} > R_{2021}$</td>
            </tr>
            <tr>
              <td style="border:1px solid #cbd5e1; padding:7px; font-weight:700;">$Q_1$ ($\\dfrac{n}{4} = 7{,}5$)</td>
              <td style="border:1px solid #cbd5e1; padding:7px;">$32 + \\dfrac{7{,}5 - 2}{8} \\cdot 2 = 33{,}375$</td>
              <td style="border:1px solid #cbd5e1; padding:7px;">$32 + \\dfrac{7{,}5 - 5}{4} \\cdot 2 = 33{,}25$</td>
              <td style="border:1px solid #cbd5e1; padding:7px;">Tương đương nhau</td>
            </tr>
            <tr>
              <td style="border:1px solid #cbd5e1; padding:7px; font-weight:700;">$Q_3$ ($\\dfrac{3n}{4} = 22{,}5$)</td>
              <td style="border:1px solid #cbd5e1; padding:7px;">$38 + \\dfrac{22{,}5 - 21}{9} \\cdot 2 = \\dfrac{115}{3} \\approx 38{,}33$</td>
              <td style="border:1px solid #cbd5e1; padding:7px;">$36 + \\dfrac{22{,}5 - 20}{8} \\cdot 2 = 36{,}625$</td>
              <td style="border:1px solid #cbd5e1; padding:7px;">$Q_{3,2021} > Q_{3,2022}$</td>
            </tr>
            <tr style="background:#f8fafc;">
              <td style="border:1px solid #cbd5e1; padding:7px; font-weight:700;">Khoảng tứ phân vị ($\\Delta_Q$)</td>
              <td style="border:1px solid #cbd5e1; padding:7px; font-weight:700; color:#1d4ed8;">$\\dfrac{119}{24} \\approx 4{,}96^\\circ\\text{C}$</td>
              <td style="border:1px solid #cbd5e1; padding:7px; font-weight:700; color:#b45309;">$3{,}375^\\circ\\text{C}$</td>
              <td style="border:1px solid #cbd5e1; padding:7px; font-weight:700; color:#1d4ed8;">$\\Delta_{Q,2021} > \\Delta_{Q,2022}$</td>
            </tr>
          </table>
        </div>
        <p style="margin: 8px 0 0 0;"><strong>Kết luận sư phạm:</strong> Theo <em>khoảng biến thiên</em>, tháng 6/2022 có biên độ dao động rộng hơn ($12 > 10$) do có 2 ngày mát ở $[28; 30)$. Tuy nhiên theo <em>khoảng tứ phân vị</em>, nhiệt độ tháng 6/2021 lại phân tán nhiều hơn ($4{,}96 > 3{,}375$) vì $50\\%$ số ngày điển hình trải rộng hơn.</p>
      </div>
    `,
    checkpoints: [
      {
        id: "poi-12-9-wrap-1",
        time: 0.35,
        title: "Điểm dừng 1 (35%): Bắt lỗi nhóm đầu bằng 0",
        question: "Trong bảng số liệu nhiệt độ tháng 6/2021 của Hà Nội, vì sao khoảng biến thiên $R_{2021}$ bằng $10^\\circ\\text{C}$ chứ không phải $12^\\circ\\text{C}$?",
        options: [
          "Vì nhiệt độ không vượt quá 38 độ C",
          "Vì nhóm đầu tiên $[28; 30)$ có tần số bằng 0 nên nhóm đầu có dữ liệu là $[30; 32)$",
          "Vì cỡ mẫu n = 30 là số chẵn",
          "Vì $Q_3 - Q_1 = 10$"
        ],
        correctIndex: 1,
        explain: "Xuất sắc! Luôn kiểm tra tần số hai nhóm biên trước khi lấy $a_{k+1} - a_1$: nhóm $[28; 30)$ có $0$ ngày nên đầu mút trái thực sự là $30$."
      },
      {
        id: "poi-12-9-wrap-2",
        time: 0.70,
        title: "Điểm dừng 2 (70%): Đối chiếu kết luận R và ΔQ",
        question: "Từ kết quả phân tích Hà Nội tháng 6/2021 và 6/2022, khẳng định nào sau đây đúng?",
        options: [
          "Tháng 6/2022 có khoảng biến thiên lớn hơn nhưng khoảng tứ phân vị lại nhỏ hơn tháng 6/2021",
          "Tháng 6/2022 luôn phân tán hơn ở cả R lẫn ΔQ",
          "Cả hai tháng có khoảng tứ phân vị bằng nhau",
          "Khoảng biến thiên luôn nhỏ hơn khoảng tứ phân vị"
        ],
        correctIndex: 0,
        explain: "Hoàn hảo! $R_{2022} = 12 > 10 = R_{2021}$, trong khi $\\Delta_{Q,2022} = 3{,}375 < 4{,}96 \\approx \\Delta_{Q,2021}$."
      }
    ]
  },

  // -------------------------------------------------------------------------------------
  // PHẦN IV: BÀI TẬP TRẮC NGHIỆM CỦNG CỐ CHUẨN CẤU TRÚC ĐỀ THI 2026 BỘ GD&ĐT
  // (Đáp án Phần I phân bổ đều B - C - A - D - B - C; Đầy đủ 3 Dạng thức + similarVariation)
  // -------------------------------------------------------------------------------------
  examFormatPractice: {
    part1MultipleChoice: [
      {
        id: "q-12-9-mc1",
        num: 1,
        question: "Một mẫu số liệu ghép nhóm gồm các nhóm $[40; 50), [50; 60), [60; 70), [70; 80), [80; 90)$ với tần số tương ứng là $0; 8; 15; 11; 0$. Khoảng biến thiên $R$ của mẫu số liệu ghép nhóm này bằng bao nhiêu?",
        options: [
          "A. $50$",
          "B. $30$",
          "C. $40$",
          "D. $20$"
        ],
        correctIndex: 1,
        correctAnswer: "B",
        hint: "Bỏ qua hai nhóm biên $[40; 50)$ và $[80; 90)$ vì chúng đều có tần số bằng $0$!",
        solution: "Nhóm đầu tiên chứa dữ liệu là $[50; 60)$ (tần số $8 > 0$) và nhóm cuối cùng chứa dữ liệu là $[70; 80)$ (tần số $11 > 0$). Do đó: $$R = 80 - 50 = 30.$$ Chọn <strong>B</strong>.",
        similarVariation: {
          question: "Một mẫu số liệu ghép nhóm gồm các nhóm $[10; 20), [20; 30), [30; 40), [40; 50), [50; 60)$ có tần số tương ứng là $0; 0; 12; 14; 0$. Khoảng biến thiên $R$ bằng bao nhiêu?",
          options: [
            "A. $50$",
            "B. $20$",
            "C. $30$",
            "D. $40$"
          ],
          correctIndex: 1,
          correctAnswer: "B",
          hint: "Chỉ tính từ nhóm $[30; 40)$ đến hết nhóm $[40; 50)$ vì hai biên và nhóm $[20; 30)$ đều có tần số $0$.",
          solution: "Nhóm đầu có dữ liệu là $[30; 40)$, nhóm cuối có dữ liệu là $[40; 50)$. Vậy $R = 50 - 30 = 20$. Chọn <strong>B</strong>."
        }
      },
      {
        id: "q-12-9-mc2",
        num: 2,
        question: "Khảo sát quãng đường đi bộ mỗi ngày (km) của $40$ người cao tuổi cho trong bảng sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:8px 0;\"><table style=\"width:100%; max-width:520px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:5px;\">Quãng đường (km)</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[0; 2)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[2; 4)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[4; 6)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[6; 8)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[8; 10)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:5px; font-weight:700;\">Số người</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">4</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">14</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">10</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">4</td></tr></table></div>Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu ghép nhóm trên bằng:",
        options: [
          "A. $3{,}1$",
          "B. $3{,}5$",
          "C. $3{,}3$",
          "D. $2{,}8$"
        ],
        correctIndex: 2,
        correctAnswer: "C",
        hint: "Với $n = 40$, tìm $\\dfrac{n}{4} = 10$ và $\\dfrac{3n}{4} = 30$, lập cột tần số tích lũy $4; 12; 26; 36; 40$.",
        solution: "Tần số tích lũy là $4; 12; 26; 36; 40$.<br>• $\\dfrac{n}{4} = 10 \\Rightarrow Q_1 = 2 + \\dfrac{10 - 4}{8} \\cdot 2 = 3{,}5$.<br>• $\\dfrac{3n}{4} = 30 \\Rightarrow Q_3 = 6 + \\dfrac{30 - 26}{10} \\cdot 2 = 6{,}8$.<br>• Vậy $\\Delta_Q = 6{,}8 - 3{,}5 = 3{,}3$. Chọn <strong>C</strong>.",
        similarVariation: {
          question: "Thay đổi số liệu bảng trên thành tần số $3; 9; 16; 8; 4$ (cỡ mẫu $n = 40$) trên cùng các nhóm $[0; 2), [2; 4), [4; 6), [6; 8), [8; 10)$. Khoảng tứ phân vị $\\Delta_Q$ lúc này xấp xỉ:",
          options: [
            "A. $3{,}30$",
            "B. $3{,}56$",
            "C. $2{,}94$",
            "D. $6{,}50$"
          ],
          correctIndex: 2,
          correctAnswer: "C",
          hint: "Tần số tích lũy mới là $3; 12; 28; 36; 40$. Tiếp tục nội suy tại $10$ và $30$.",
          solution: "$Q_1 = 2 + \\dfrac{10 - 3}{9} \\cdot 2 = \\dfrac{32}{9} \\approx 3{,}556$; $Q_3 = 6 + \\dfrac{30 - 28}{8} \\cdot 2 = 6{,}5$. Suy ra $\\Delta_Q = \\dfrac{53}{18} \\approx 2{,}94$. Chọn <strong>C</strong>."
        }
      },
      {
        id: "q-12-9-mc3",
        num: 3,
        question: "Bảng dưới đây thống kê thời gian sử dụng điện thoại (giờ/tuần) của $40$ học sinh:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:8px 0;\"><table style=\"width:100%; max-width:500px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:5px;\">Thời gian (giờ)</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[10; 15)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[15; 20)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[20; 25)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[25; 30)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:5px; font-weight:700;\">Số học sinh</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">5</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">11</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">14</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">10</td></tr></table></div>Giá trị của khoảng tứ phân vị $\\Delta_Q$ (làm tròn đến hàng phần trăm) là:",
        options: [
          "A. $7{,}73$",
          "B. $8{,}15$",
          "C. $7{,}25$",
          "D. $6{,}88$"
        ],
        correctIndex: 0,
        correctAnswer: "A",
        hint: "Tần số tích lũy lần lượt là $5; 16; 30; 40$. Chú ý $\\dfrac{3n}{4} = 30$ khớp đúng biên phải của nhóm $[20; 25)$.",
        solution: "Với $n = 40$:<br>• $\\dfrac{n}{4} = 10 \\in (5; 16] \\Rightarrow Q_1 = 15 + \\dfrac{10 - 5}{11} \\cdot 5 = \\dfrac{190}{11} \\approx 17{,}273$.<br>• $\\dfrac{3n}{4} = 30 \\in (16; 30] \\Rightarrow Q_3 = 20 + \\dfrac{30 - 16}{14} \\cdot 5 = 25$.<br>• $\\Delta_Q = 25 - \\dfrac{190}{11} = \\dfrac{85}{11} \\approx 7{,}73$. Chọn <strong>A</strong>.",
        similarVariation: {
          question: "Nếu đổi tần số các nhóm $[10; 15), [15; 20), [20; 25), [25; 30)$ thành $4; 12; 16; 8$ ($n = 40$) thì $\\Delta_Q$ bằng:",
          options: [
            "A. $6{,}875$",
            "B. $7{,}73$",
            "C. $7{,}25$",
            "D. $8{,}05$"
          ],
          correctIndex: 0,
          correctAnswer: "A",
          hint: "Tần số tích lũy mới là $4; 16; 32; 40$. Tính $Q_1, Q_3$ tại vị trí $10$ và $30$.",
          solution: "$Q_1 = 15 + \\dfrac{10 - 4}{12} \\cdot 5 = 17{,}5$; $Q_3 = 20 + \\dfrac{30 - 16}{16} \\cdot 5 = 24{,}375$. Suy ra $\\Delta_Q = 24{,}375 - 17{,}5 = 6{,}875$. Chọn <strong>A</strong>."
        }
      },
      {
        id: "q-12-9-mc4",
        num: 4,
        question: "Thống kê điểm thi thử của $50$ học sinh theo các nhóm $[20; 25), [25; 30), [30; 35), [35; 40), [40; 45)$ có tần số tương ứng là $4; 10; 15; 12; 9$. Khoảng tứ phân vị $\\Delta_Q$ gần nhất với giá trị nào dưới đây?",
        options: [
          "A. $8{,}75$",
          "B. $10{,}15$",
          "C. $9{,}72$",
          "D. $9{,}29$"
        ],
        correctIndex: 3,
        correctAnswer: "D",
        hint: "Với $n = 50$, $\\dfrac{n}{4} = 12{,}5$ và $\\dfrac{3n}{4} = 37{,}5$. Lập bảng tích lũy $4; 14; 29; 41; 50$.",
        solution: "Ta có:<br>• $Q_1 = 25 + \\dfrac{12{,}5 - 4}{10} \\cdot 5 = 29{,}25$.<br>• $Q_3 = 35 + \\dfrac{37{,}5 - 29}{12} \\cdot 5 = \\dfrac{925}{24} \\approx 38{,}5417$.<br>• $\\Delta_Q = \\dfrac{925}{24} - 29{,}25 = \\dfrac{223}{24} \\approx 9{,}29$. Chọn <strong>D</strong>.",
        similarVariation: {
          question: "Thay đổi tần số $50$ học sinh ở bảng trên thành $5; 11; 14; 12; 8$. Giá trị $\\Delta_Q$ lúc này gần nhất với:",
          options: [
            "A. $9{,}29$",
            "B. $8{,}95$",
            "C. $10{,}12$",
            "D. $9{,}72$"
          ],
          correctIndex: 3,
          correctAnswer: "D",
          hint: "Tần số tích lũy mới: $5; 16; 30; 42; 50$. Nội suy tại $12{,}5$ và $37{,}5$.",
          solution: "$Q_1 = 25 + \\dfrac{12{,}5 - 5}{11} \\cdot 5 = \\dfrac{625}{22} \\approx 28{,}409$; $Q_3 = 35 + \\dfrac{37{,}5 - 30}{12} \\cdot 5 = 38{,}125$. Suy ra $\\Delta_Q = \\dfrac{855}{88} \\approx 9{,}72$. Chọn <strong>D</strong>."
        }
      },
      {
        id: "q-12-9-mc5",
        num: 5,
        question: "Cho mẫu số liệu ghép nhóm thời gian tự học (giờ/tuần) của $50$ sinh viên:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:8px 0;\"><table style=\"width:100%; max-width:500px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:5px;\">Thời gian (giờ)</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[2; 4)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[4; 6)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[6; 8)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[8; 10)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:5px; font-weight:700;\">Số sinh viên</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">5</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">12</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">18</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">15</td></tr></table></div>Giá trị của $\\Delta_Q$ (làm tròn đến hàng phần trăm) là:",
        options: [
          "A. $2{,}74$",
          "B. $3{,}08$",
          "C. $3{,}33$",
          "D. $3{,}58$"
        ],
        correctIndex: 1,
        correctAnswer: "B",
        hint: "Tần số tích lũy là $5; 17; 35; 50$, tìm $Q_1$ tại $12{,}5$ và $Q_3$ tại $37{,}5$.",
        solution: "• $Q_1 = 4 + \\dfrac{12{,}5 - 5}{12} \\cdot 2 = 5{,}25$.<br>• $Q_3 = 8 + \\dfrac{37{,}5 - 35}{15} \\cdot 2 = \\dfrac{25}{3} \\approx 8{,}333$.<br>• $\\Delta_Q = \\dfrac{25}{3} - 5{,}25 = \\dfrac{37}{12} \\approx 3{,}08$. Chọn <strong>B</strong>.",
        similarVariation: {
          question: "Nếu tần số các nhóm $[2; 4), [4; 6), [6; 8), [8; 10)$ của $50$ sinh viên là $4; 10; 20; 16$ thì $\\Delta_Q$ bằng:",
          options: [
            "A. $3{,}08$",
            "B. $2{,}74$",
            "C. $2{,}95$",
            "D. $3{,}25$"
          ],
          correctIndex: 1,
          correctAnswer: "B",
          hint: "Tần số tích lũy mới là $4; 14; 34; 50$. Lưu ý $12{,}5 \\le 14$ và $37{,}5 > 34$.",
          solution: "$Q_1 = 4 + \\dfrac{12{,}5 - 4}{10} \\cdot 2 = 5{,}7$; $Q_3 = 8 + \\dfrac{37{,}5 - 34}{16} \\cdot 2 = 8{,}4375$. Vậy $\\Delta_Q = 2{,}7375 \\approx 2{,}74$. Chọn <strong>B</strong>."
        }
      },
      {
        id: "q-12-9-mc6",
        num: 6,
        question: "Cho mẫu số liệu ghép nhóm gồm các nhóm $[5; 10), [10; 15), [15; 20), [20; 25)$ có tần số tương ứng là $3; 9; 15; 13$ ($n = 40$). Nếu thực hiện bấm máy tính tìm tứ phân vị theo giá trị đại diện $c_i$ trên Casio fx-580VN X rồi so sánh với công thức nội suy đúng, kết luận nào đúng về $\\Delta_Q$ đúng?",
        options: [
          "A. $\\Delta_Q = 7{,}50$",
          "B. $\\Delta_Q = 7{,}08$",
          "C. $\\Delta_Q = \\dfrac{850}{117} \\approx 7{,}26$",
          "D. $\\Delta_Q = 10$"
        ],
        correctIndex: 2,
        correctAnswer: "C",
        hint: "Tần số tích lũy là $3; 12; 27; 40$. Tính $Q_1, Q_3$ bằng công thức nội suy để tránh bẫy Casio 580 ra $7{,}5$ hoặc $10$.",
        solution: "Bằng công thức nội suy chuẩn:<br>• $Q_1 = 10 + \\dfrac{10 - 3}{9} \\cdot 5 = \\dfrac{125}{9} \\approx 13{,}89$.<br>• $Q_3 = 20 + \\dfrac{30 - 27}{13} \\cdot 5 = \\dfrac{275}{13} \\approx 21{,}15$.<br>• $\\Delta_Q = \\dfrac{275}{13} - \\dfrac{125}{9} = \\dfrac{850}{117} \\approx 7{,}26$. Chọn <strong>C</strong>.",
        similarVariation: {
          question: "Thay đổi tần số trên các nhóm $[5; 10), [10; 15), [15; 20), [20; 25)$ thành $4; 8; 16; 12$ ($n = 40$). Giá trị $\\Delta_Q$ đúng theo nội suy là:",
          options: [
            "A. $7{,}26$",
            "B. $10{,}00$",
            "C. $\\dfrac{85}{12} \\approx 7{,}08$",
            "D. $6{,}50$"
          ],
          correctIndex: 2,
          correctAnswer: "C",
          hint: "Tần số tích lũy mới là $4; 12; 28; 40$. Tính chính xác phân số của $Q_3 - Q_1$.",
          solution: "$Q_1 = 10 + \\dfrac{10 - 4}{8} \\cdot 5 = \\dfrac{55}{4} = 13{,}75$; $Q_3 = 20 + \\dfrac{30 - 28}{12} \\cdot 5 = \\dfrac{125}{6}$. Suy ra $\\Delta_Q = \\dfrac{125}{6} - \\dfrac{55}{4} = \\dfrac{85}{12} \\approx 7{,}08$. Chọn <strong>C</strong>."
        }
      }
    ],

    part2TrueFalse: [
      {
        id: "q-12-9-tf1",
        num: 1,
        prompt: "Thống kê điểm kiểm tra của hai tổ A và B thu được bảng sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:8px 0;\"><table style=\"width:100%; max-width:500px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:5px;\">Khoảng điểm</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[10; 15)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[15; 20)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[20; 25)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[25; 30)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:5px; font-weight:700;\">Tổ A ($n=25$)</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">0</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">5</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">12</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">8</td></tr><tr><td style=\"border:1px solid #cbd5e1; padding:5px; font-weight:700;\">Tổ B ($n=30$)</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">4</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">9</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">10</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">7</td></tr></table></div>Xét tính đúng sai của các khẳng định sau:",
        hint: "Chú ý nhóm $[10; 15)$ ở Tổ A có tần số $0$ khi tìm $R_A$, sau đó tính $Q_1, Q_3$ và $\\Delta_Q$ cho từng tổ.",
        items: [
          { label: "a", statement: "Khoảng biến thiên điểm kiểm tra của Tổ A là $R_A = 15$.", isTrue: true, explain: "<strong>Đúng.</strong> Vì nhóm $[10; 15)$ có tần số $0$, nhóm đầu chứa dữ liệu của Tổ A là $[15; 20)$ nên $R_A = 30 - 15 = 15$." },
          { label: "b", statement: "Khoảng biến thiên của Tổ B bằng $R_B = 20$.", isTrue: true, explain: "<strong>Đúng.</strong> Tổ B có cả 4 nhóm đều có tần số dương nên $R_B = 30 - 10 = 20$." },
          { label: "c", statement: "Tứ phân vị thứ nhất của Tổ A là $Q_{1A} = \\dfrac{985}{48} \\approx 20{,}52$.", isTrue: true, explain: "<strong>Đúng.</strong> $\\dfrac{25}{4} = 6{,}25 \\in (5; 17] \\Rightarrow Q_{1A} = 20 + \\dfrac{6{,}25 - 5}{12} \\cdot 5 = \\dfrac{985}{48} \\approx 20{,}52$." },
          { label: "d", statement: "Theo khoảng tứ phân vị $\\Delta_Q$, điểm của Tổ A phân tán hơn điểm của Tổ B.", isTrue: false, explain: "<strong>Sai.</strong> Ta có $\\Delta_{Q_A} = \\dfrac{535}{96} \\approx 5{,}57 < 7{,}81 \\approx \\dfrac{281}{36} = \\Delta_{Q_B}$, nên điểm của Tổ B phân tán hơn Tổ A." }
        ],
        similarVariation: {
          prompt: "Đổi số liệu Tổ A thành $0; 6; 14; 10$ ($n=30$) và Tổ B thành $5; 10; 12; 3$ ($n=30$) trên cùng các khoảng $[10; 15), [15; 20), [20; 25), [25; 30)$. Xét các khẳng định sau:",
          hint: "Kiểm tra lại nhóm có tần số $0$ ở Tổ A và tính $\\Delta_Q$ ở hai tổ mới ($\\Delta_{Q_A} = \\dfrac{40}{7}$, $\\Delta_{Q_B} = \\dfrac{55}{8}$).",
          items: [
            { label: "a", statement: "Khoảng biến thiên của Tổ A vẫn là $15$ còn Tổ B là $20$.", isTrue: true, explain: "<strong>Đúng.</strong> Tổ A bắt đầu từ $[15; 20)$, Tổ B bắt đầu từ $[10; 15)$." },
            { label: "b", statement: "Tứ phân vị thứ ba của Tổ B là $Q_{3B} = 23{,}125$.", isTrue: true, explain: "<strong>Đúng.</strong> $\\dfrac{90}{4} = 22{,}5 \\in (15; 27] \\Rightarrow Q_{3B} = 20 + \\dfrac{22{,}5 - 15}{12} \\cdot 5 = 23{,}125$." },
            { label: "c", statement: "Khoảng tứ phân vị của Tổ A nhỏ hơn $5{,}5$.", isTrue: false, explain: "<strong>Sai.</strong> $\\Delta_{Q_A} = 26{,}25 - \\dfrac{575}{28} = \\dfrac{40}{7} \\approx 5{,}71 > 5{,}5$." },
            { label: "d", statement: "Khoảng tứ phân vị của Tổ B là $\\Delta_{Q_B} = 6{,}875$, lớn hơn của Tổ A.", isTrue: true, explain: "<strong>Đúng.</strong> $Q_{1B} = 16{,}25 \\Rightarrow \\Delta_{Q_B} = 23{,}125 - 16{,}25 = 6{,}875 > 5{,}71$." }
          ]
        }
      },
      {
        id: "q-12-9-tf2",
        num: 2,
        prompt: "Thời gian chạy $5\\text{ km}$ (phút) của $40$ vận động viên được ghép nhóm ở bảng sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:8px 0;\"><table style=\"width:100%; max-width:520px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:5px;\">Thời gian (phút)</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[40; 50)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[50; 60)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[60; 70)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[70; 80)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[80; 90)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:5px; font-weight:700;\">Số VĐV</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">3</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">15</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">10</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">4</td></tr></table></div>Xét tính đúng sai của các khẳng định sau:",
        hint: "Tính $Q_1, Q_3, \\Delta_Q$, rồi kiểm tra thêm rào chắn phát hiện giá trị ngoại lai $Q_1 - 1{,}5\\Delta_Q$ và $Q_3 + 1{,}5\\Delta_Q$.",
        items: [
          { label: "a", statement: "Tứ phân vị thứ nhất $Q_1 = 58{,}75$ (phút).", isTrue: true, explain: "<strong>Đúng.</strong> $\\dfrac{40}{4} = 10 \\in (3; 11] \\Rightarrow Q_1 = 50 + \\dfrac{10 - 3}{8} \\cdot 10 = 58{,}75$." },
          { label: "b", statement: "Tứ phân vị thứ ba $Q_3 = 75$ (phút).", isTrue: false, explain: "<strong>Sai.</strong> $\\dfrac{3 \\cdot 40}{4} = 30 \\in (26; 36] \\Rightarrow Q_3 = 70 + \\dfrac{30 - 26}{10} \\cdot 10 = 74$." },
          { label: "c", statement: "Khoảng tứ phân vị của mẫu số liệu là $\\Delta_Q = 15{,}25$ (phút).", isTrue: true, explain: "<strong>Đúng.</strong> $\\Delta_Q = Q_3 - Q_1 = 74 - 58{,}75 = 15{,}25$." },
          { label: "d", statement: "Một vận động viên chạy hết $102$ phút không phải là giá trị ngoại lai.", isTrue: false, explain: "<strong>Sai.</strong> Ngưỡng trên phát hiện ngoại lai là $Q_3 + 1{,}5\\Delta_Q = 74 + 1{,}5 \\cdot 15{,}25 = 96{,}875$. Vì $102 > 96{,}875$ nên $102$ phút là một <strong>giá trị ngoại lai</strong>." }
        ],
        similarVariation: {
          prompt: "Thay đổi tần số $40$ vận động viên ở bảng trên thành $4; 10; 12; 8; 6$. Xét tính đúng sai của các khẳng định sau:",
          hint: "Tần số tích lũy mới là $4; 14; 26; 34; 40$, khi đó $Q_1 = 56, Q_3 = 75$.",
          items: [
            { label: "a", statement: "Tứ phân vị thứ nhất $Q_1 = 56$ (phút).", isTrue: true, explain: "<strong>Đúng.</strong> $\\dfrac{40}{4} = 10 \\in (4; 14] \\Rightarrow Q_1 = 50 + \\dfrac{10 - 4}{10} \\cdot 10 = 56$." },
            { label: "b", statement: "Tứ phân vị thứ ba $Q_3 = 75$ (phút).", isTrue: true, explain: "<strong>Đúng.</strong> $\\dfrac{3 \\cdot 40}{4} = 30 \\in (26; 34] \\Rightarrow Q_3 = 70 + \\dfrac{30 - 26}{8} \\cdot 10 = 75$." },
            { label: "c", statement: "Khoảng tứ phân vị của mẫu số liệu là $\\Delta_Q = 19$ (phút).", isTrue: true, explain: "<strong>Đúng.</strong> $\\Delta_Q = 75 - 56 = 19$." },
            { label: "d", statement: "Một vận động viên chạy hết $25$ phút là giá trị ngoại lai vì $25 < Q_1 - 1{,}5\\Delta_Q$.", isTrue: true, explain: "<strong>Đúng.</strong> Ngưỡng dưới là $56 - 1{,}5 \\cdot 19 = 27{,}5$. Do $25 < 27{,}5$ nên $25$ là giá trị ngoại lai." }
          ]
        }
      },
      {
        id: "q-12-9-tf3",
        num: 3,
        prompt: "Khảo sát thời gian hoàn thành một bài toán (giờ) ở hai nhóm X và Y ($n_X = n_Y = 40$) thu được bảng sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:8px 0;\"><table style=\"width:100%; max-width:500px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:5px;\">Thời gian (giờ)</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[1; 2)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[2; 3)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[3; 4)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[4; 5)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:5px; font-weight:700;\">Nhóm X</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">6</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">14</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">12</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">8</td></tr><tr><td style=\"border:1px solid #cbd5e1; padding:5px; font-weight:700;\">Nhóm Y</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">3</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">7</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">20</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">10</td></tr></table></div>Xét tính đúng sai của các khẳng định sau:",
        hint: "Với $n = 40$, $\\dfrac{n}{4} = 10$ và $\\dfrac{3n}{4} = 30$. Chú ý Nhóm Y có tần số tích lũy rất đẹp là $3; 10; 30; 40$!",
        items: [
          { label: "a", statement: "Khoảng biến thiên của cả hai nhóm X và Y đều bằng $4$ (giờ).", isTrue: true, explain: "<strong>Đúng.</strong> Cả hai nhóm đều có $m_1 > 0, m_4 > 0$ nên $R_X = R_Y = 5 - 1 = 4$." },
          { label: "b", statement: "Khoảng tứ phân vị của Nhóm Y là $\\Delta_{Q_Y} = 1$ (giờ).", isTrue: true, explain: "<strong>Đúng.</strong> Với Nhóm Y, tích lũy $3; 10; 30; 40 \\Rightarrow Q_{1Y} = 3, Q_{3Y} = 4 \\Rightarrow \\Delta_{Q_Y} = 4 - 3 = 1$." },
          { label: "c", statement: "Khoảng tứ phân vị của Nhóm X là $\\Delta_{Q_X} = \\dfrac{65}{42} \\approx 1{,}55$ (giờ).", isTrue: true, explain: "<strong>Đúng.</strong> $Q_{1X} = 2 + \\dfrac{10-6}{14} = \\dfrac{16}{7}$; $Q_{3X} = 3 + \\dfrac{30-20}{12} = \\dfrac{23}{6} \\Rightarrow \\Delta_{Q_X} = \\dfrac{23}{6} - \\dfrac{16}{7} = \\dfrac{65}{42} \\approx 1{,}55$." },
          { label: "d", statement: "Thời gian làm bài của Nhóm Y phân tán hơn Nhóm X.", isTrue: false, explain: "<strong>Sai.</strong> Vì $\\Delta_{Q_Y} = 1 < 1{,}55 \\approx \\Delta_{Q_X}$ nên Nhóm Y đồng đều hơn, còn Nhóm X phân tán hơn." }
        ],
        similarVariation: {
          prompt: "Thay đổi Nhóm X thành $5; 15; 10; 10$ và Nhóm Y thành $2; 8; 20; 10$ ($n = 40$) trên cùng các nhóm $[1; 2), [2; 3), [3; 4), [4; 5)$. Xét các khẳng định sau:",
          hint: "Kiểm tra lại $Q_{1X}, Q_{3X}$ ở Nhóm X ($Q_{1X} = \\dfrac{7}{3}, Q_{3X} = 4$) và Nhóm Y ($\\Delta_{Q_Y} = 1$).",
          items: [
            { label: "a", statement: "Hai nhóm vẫn có cùng khoảng biến thiên $R = 4$.", isTrue: true, explain: "<strong>Đúng.</strong> Cả hai nhóm đều có các tần số biên dương nên $R = 5 - 1 = 4$." },
            { label: "b", statement: "Tứ phân vị thứ ba của Nhóm X là $Q_{3X} = 4$ (giờ).", isTrue: true, explain: "<strong>Đúng.</strong> $\\dfrac{3 \\cdot 40}{4} = 30$ khớp đúng biên phải nhóm $[3; 4)$ nên $Q_{3X} = 4$." },
            { label: "c", statement: "Khoảng tứ phân vị của Nhóm X là $\\Delta_{Q_X} = \\dfrac{5}{3}$ (giờ).", isTrue: true, explain: "<strong>Đúng.</strong> $Q_{1X} = 2 + \\dfrac{10-5}{15} = \\dfrac{7}{3} \\Rightarrow \\Delta_{Q_X} = 4 - \\dfrac{7}{3} = \\dfrac{5}{3}$." },
            { label: "d", statement: "Hai nhóm có khoảng tứ phân vị bằng nhau.", isTrue: false, explain: "<strong>Sai.</strong> $\\Delta_{Q_X} = \\dfrac{5}{3} \\approx 1{,}67 > 1 = \\Delta_{Q_Y}$." }
          ]
        }
      },
      {
        id: "q-12-9-tf4",
        num: 4,
        prompt: "Bảng số liệu ghép nhóm chiều cao (cm) của $50$ nam sinh lớp 12:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:8px 0;\"><table style=\"width:100%; max-width:540px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:5px;\">Chiều cao (cm)</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[155; 160)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[160; 165)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[165; 170)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[170; 175)$</th><th style=\"border:1px solid #cbd5e1; padding:5px;\">$[175; 180)$</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:5px; font-weight:700;\">Số học sinh</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">4</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">11</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">18</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">12</td><td style=\"border:1px solid #cbd5e1; padding:5px;\">5</td></tr></table></div>Xét tính đúng sai của các khẳng định sau:",
        hint: "Tần số tích lũy: $4; 15; 33; 45; 50$. Với $n = 50$ ta có $\\dfrac{n}{4} = 12{,}5$; $\\dfrac{n}{2} = 25$; $\\dfrac{3n}{4} = 37{,}5$.",
        items: [
          { label: "a", statement: "Nếu dùng Casio fx-580VN X nhập giá trị đại diện $c_i$ vào chế độ 1-Variable thì máy sẽ cho ra $Q_1 = 162{,}5$ và $Q_3 = 172{,}5$.", isTrue: true, explain: "<strong>Đúng.</strong> Vì tại điểm dữ liệu rời rạc thứ $13$ rơi vào $162{,}5$ và thứ $38$ rơi vào $172{,}5$, khiến hiệu sai lệch bằng $10\\text{ cm}$." },
          { label: "b", statement: "Giá trị đúng của $Q_1$ theo công thức nội suy là $163{,}86\\text{ cm}$ (làm tròn đến hàng phần trăm).", isTrue: true, explain: "<strong>Đúng.</strong> $Q_1 = 160 + \\dfrac{12{,}5 - 4}{11} \\cdot 5 = \\dfrac{3605}{22} \\approx 163{,}86$." },
          { label: "c", statement: "Giá trị đúng của $Q_3$ là $171{,}875\\text{ cm}$.", isTrue: true, explain: "<strong>Đúng.</strong> $Q_3 = 170 + \\dfrac{37{,}5 - 33}{12} \\cdot 5 = 171{,}875$." },
          { label: "d", statement: "Khoảng tứ phân vị $\\Delta_Q$ làm tròn đến hàng phần trăm bằng $8{,}50\\text{ cm}$.", isTrue: false, explain: "<strong>Sai.</strong> $\\Delta_Q = 171{,}875 - \\dfrac{3605}{22} = \\dfrac{705}{88} \\approx 8{,}01\\text{ cm}$." }
        ],
        similarVariation: {
          prompt: "Đổi tần số bảng chiều cao $50$ nam sinh trên thành $5; 10; 20; 10; 5$. Xét tính đúng sai của các khẳng định sau:",
          hint: "Tần số tích lũy đối xứng: $5; 15; 35; 45; 50$. Tính tại $12{,}5$ và $37{,}5$.",
          items: [
            { label: "a", statement: "Khoảng biến thiên của mẫu số liệu là $R = 25\\text{ cm}$.", isTrue: true, explain: "<strong>Đúng.</strong> $R = 180 - 155 = 25$." },
            { label: "b", statement: "Tứ phân vị thứ nhất $Q_1 = 163{,}75\\text{ cm}$.", isTrue: true, explain: "<strong>Đúng.</strong> $Q_1 = 160 + \\dfrac{12{,}5 - 5}{10} \\cdot 5 = 163{,}75$." },
            { label: "c", statement: "Tứ phân vị thứ ba $Q_3 = 171{,}25\\text{ cm}$.", isTrue: true, explain: "<strong>Đúng.</strong> $Q_3 = 170 + \\dfrac{37{,}5 - 35}{10} \\cdot 5 = 171{,}25$." },
            { label: "d", statement: "Khoảng tứ phân vị $\\Delta_Q$ bằng $8{,}5\\text{ cm}$.", isTrue: false, explain: "<strong>Sai.</strong> $\\Delta_Q = 171{,}25 - 163{,}75 = 7{,}5\\text{ cm}$." }
          ]
        }
      }
    ],

    part3ShortAnswer: [
      {
        id: "q-12-9-sa1",
        num: 1,
        question: "Biểu đồ cột dưới đây biểu diễn nhiệt độ cao nhất trong $30$ ngày tại một trạm quan trắc:<div class=\"tikz-svg-wrap\" style=\"text-align:center; margin:10px 0;\"><svg viewBox=\"0 0 560 205\" style=\"max-width:520px; width:100%; height:auto; display:block; margin:0 auto; background:#fff; border:1px solid #cbd5e1; border-radius:10px;\"><rect x=\"0\" y=\"0\" width=\"560\" height=\"26\" rx=\"8\" fill=\"#eff6ff\"/><text x=\"280\" y=\"17\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#1e3a8a\">BIỂU ĐỒ NHIỆT ĐỘ 30 NGÀY (ĐỘ C)</text><line x1=\"55\" y1=\"168\" x2=\"520\" y2=\"168\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"55\" y1=\"168\" x2=\"55\" y2=\"38\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"85\" y=\"135\" width=\"58\" height=\"33\" fill=\"#3b82f6\" rx=\"3\"/><text x=\"114\" y=\"129\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#1e293b\">3</text><rect x=\"170\" y=\"91\" width=\"58\" height=\"77\" fill=\"#2563eb\" rx=\"3\"/><text x=\"199\" y=\"85\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#1e293b\">7</text><rect x=\"255\" y=\"58\" width=\"58\" height=\"110\" fill=\"#1d4ed8\" rx=\"3\"/><text x=\"284\" y=\"52\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#1e293b\">10</text><rect x=\"340\" y=\"102\" width=\"58\" height=\"66\" fill=\"#2563eb\" rx=\"3\"/><text x=\"369\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#1e293b\">6</text><rect x=\"425\" y=\"124\" width=\"58\" height=\"44\" fill=\"#3b82f6\" rx=\"3\"/><text x=\"454\" y=\"118\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#1e293b\">4</text><text x=\"114\" y=\"184\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">[26;28)</text><text x=\"199\" y=\"184\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">[28;30)</text><text x=\"284\" y=\"184\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">[30;32)</text><text x=\"369\" y=\"184\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">[32;34)</text><text x=\"454\" y=\"184\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">[34;36)</text></svg></div>Hãy tính khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu trên (nhập kết quả làm tròn đến hàng phần trăm, dùng dấu chấm `.` hoặc dấu phẩy `,`).",
        prompt: "Nhập giá trị $\\Delta_Q$ làm tròn đến hàng phần trăm:",
        correctAnswer: "3.55",
        unit: "°C",
        hint: "Đọc tần số từ các cột: $3; 7; 10; 6; 4$ ($n = 30$). Tính $Q_1$ tại $7{,}5$ và $Q_3$ tại $22{,}5$.",
        solution: "Từ biểu đồ có $n = 30$, tần số tích lũy là $3; 10; 20; 26; 30$.<br>• $\\dfrac{n}{4} = 7{,}5 \\in (3; 10] \\Rightarrow Q_1 = 28 + \\dfrac{7{,}5 - 3}{7} \\cdot 2 = \\dfrac{205}{7} \\approx 29{,}286$.<br>• $\\dfrac{3n}{4} = 22{,}5 \\in (20; 26] \\Rightarrow Q_3 = 32 + \\dfrac{22{,}5 - 20}{6} \\cdot 2 = \\dfrac{197}{6} \\approx 32{,}833$.<br>• $\\Delta_Q = \\dfrac{197}{6} - \\dfrac{205}{7} = \\dfrac{149}{42} \\approx 3{,}55$.",
        similarVariation: {
          question: "Nếu số ngày ở $5$ cột $[26;28), [28;30), [30;32), [32;34), [34;36)$ lần lượt là $4; 8; 11; 5; 2$ ($n = 30$), hãy tính khoảng tứ phân vị $\\Delta_Q$ (làm tròn đến hàng phần trăm).",
          prompt: "Nhập $\\Delta_Q$ làm tròn đến hàng phần trăm:",
          correctAnswer: "3.03",
          unit: "°C",
          hint: "Tần số tích lũy mới là $4; 12; 23; 28; 30$. Nội suy tại $7{,}5$ và $22{,}5$.",
          solution: "$Q_1 = 28 + \\dfrac{7{,}5 - 4}{8} \\cdot 2 = 28{,}875$; $Q_3 = 30 + \\dfrac{22{,}5 - 12}{11} \\cdot 2 = \\dfrac{351}{11} \\approx 31{,}909$. Suy ra $\\Delta_Q = \\dfrac{267}{88} \\approx 3{,}03$."
        }
      },
      {
        id: "q-12-9-sa2",
        num: 2,
        question: "Cho đường gấp khúc tần số tích lũy (Ogive) thời gian hoàn thành bài thi (phút) của $40$ học sinh với các đầu mút $0; 5; 10; 15; 20$:<div class=\"tikz-svg-wrap\" style=\"text-align:center; margin:10px 0;\"><svg viewBox=\"0 0 560 205\" style=\"max-width:520px; width:100%; height:auto; display:block; margin:0 auto; background:#fff; border:1px solid #cbd5e1; border-radius:10px;\"><rect x=\"0\" y=\"0\" width=\"560\" height=\"26\" rx=\"8\" fill=\"#f0fdf4\"/><text x=\"280\" y=\"17\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#166534\">ĐƯỜNG CONG TẦN SỐ TÍCH LŨY (OGIVE) – CỠ MẪU n = 40</text><line x1=\"65\" y1=\"166\" x2=\"505\" y2=\"166\" stroke=\"#334155\" stroke-width=\"1.5\"/><line x1=\"65\" y1=\"166\" x2=\"65\" y2=\"38\" stroke=\"#334155\" stroke-width=\"1.5\"/><polyline points=\"95,166 190,152 285,117 380,54 475,46\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2.6\"/><circle cx=\"95\" cy=\"166\" r=\"4\" fill=\"#15803d\"/><circle cx=\"190\" cy=\"152\" r=\"4\" fill=\"#15803d\"/><circle cx=\"285\" cy=\"117\" r=\"4\" fill=\"#15803d\"/><circle cx=\"380\" cy=\"54\" r=\"4\" fill=\"#15803d\"/><circle cx=\"475\" cy=\"46\" r=\"4\" fill=\"#15803d\"/><text x=\"190\" y=\"142\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#15803d\">(5; 4)</text><text x=\"285\" y=\"107\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#15803d\">(10; 14)</text><text x=\"370\" y=\"46\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#15803d\">(15; 32)</text><text x=\"475\" y=\"38\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#15803d\">(20; 40)</text><text x=\"95\" y=\"182\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">0</text><text x=\"190\" y=\"182\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">5</text><text x=\"285\" y=\"182\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">10</text><text x=\"380\" y=\"182\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">15</text><text x=\"475\" y=\"182\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">20 (phút)</text></svg></div>Dựa vào các điểm tích lũy trên hình, hãy tính khoảng tứ phân vị $\\Delta_Q$ (làm tròn đến hàng phần trăm).",
        prompt: "Nhập giá trị $\\Delta_Q$ làm tròn đến hàng phần trăm:",
        correctAnswer: "6.44",
        unit: "phút",
        hint: "Từ các mốc $(5; 4), (10; 14), (15; 32), (20; 40)$, suy ra tần số từng nhóm lần lượt là $4; 10; 18; 8$.",
        solution: "Từ biểu đồ Ogive ta có tần số từng nhóm $[0;5), [5;10), [10;15), [15;20)$ là $4; 10; 18; 8$ ($n=40$).<br>• $\\dfrac{n}{4} = 10 \\in (4; 14] \\Rightarrow Q_1 = 5 + \\dfrac{10 - 4}{10} \\cdot 5 = 8$.<br>• $\\dfrac{3n}{4} = 30 \\in (14; 32] \\Rightarrow Q_3 = 10 + \\dfrac{30 - 14}{18} \\cdot 5 = \\dfrac{130}{9} \\approx 14{,}444$.<br>• $\\Delta_Q = \\dfrac{130}{9} - 8 = \\dfrac{58}{9} \\approx 6{,}44$ (phút).",
        similarVariation: {
          question: "Thay đổi đường Ogive thành các mốc tích lũy $(5; 5), (10; 16), (15; 32), (20; 40)$ (cỡ mẫu $n = 40$). Tính khoảng tứ phân vị $\\Delta_Q$ làm tròn đến hàng phần trăm.",
          prompt: "Nhập $\\Delta_Q$ làm tròn đến hàng phần trăm:",
          correctAnswer: "7.10",
          unit: "phút",
          hint: "Tần số từng nhóm là $5; 11; 16; 8$. Tính $Q_1, Q_3$ tại vị trí $10$ và $30$.",
          solution: "$Q_1 = 5 + \\dfrac{10 - 5}{11} \\cdot 5 = \\dfrac{80}{11} \\approx 7{,}273$; $Q_3 = 10 + \\dfrac{30 - 16}{16} \\cdot 5 = 14{,}375$. Vậy $\\Delta_Q = \\dfrac{625}{88} \\approx 7{,}10$ (phút)."
        }
      },
      {
        id: "q-12-9-sa3",
        num: 3,
        question: "<em>(Bài 3.1 SGK tr. 78–79)</em> Thống kê số thẻ vàng của $20$ câu lạc bộ giải Ngoại hạng Anh mùa 2021–2022 cho dãy số liệu: $101; 79; 79; 78; 75; 73; 68; 67; 67; 63; 63; 61; 60; 59; 57; 55; 55; 50; 47; 42$. Khi ghép nhóm dãy số liệu thành các nhóm có độ dài bằng nhau với nhóm đầu tiên là $[40; 50)$, khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu ghép nhóm thu được bằng bao nhiêu?",
        prompt: "Nhập giá trị chính xác của $\\Delta_Q$ (dạng số nguyên):",
        correctAnswer: "16",
        unit: "thẻ",
        hint: "Đếm số liệu vào từng khoảng: $[40;50), [50;60), [60;70), [70;80), [80;90), [90;100), [100;110)$ rồi tính $\\Delta_Q$.",
        solution: "Ghép nhóm thu được bảng tần số trên $[40; 50), [50; 60), [60; 70), [70; 80), [80; 90), [90; 100), [100; 110)$ lần lượt là $2; 5; 7; 5; 0; 0; 1$ ($n = 20$, tích lũy $2; 7; 14; 19; 19; 19; 20$).<br>• $\\dfrac{n}{4} = 5 \\in (2; 7] \\Rightarrow Q_1 = 50 + \\dfrac{5 - 2}{5} \\cdot 10 = 56$.<br>• $\\dfrac{3n}{4} = 15 \\in (14; 19] \\Rightarrow Q_3 = 70 + \\dfrac{15 - 14}{5} \\cdot 10 = 72$.<br>• Vậy $\\Delta_Q = 72 - 56 = 16$ (so với mẫu gốc là $74 - 56 = 18$).",
        similarVariation: {
          question: "<em>(Biến thể Bài 3.1 SGK)</em> Với chính $20$ câu lạc bộ Ngoại hạng Anh trên, tính <strong>khoảng biến thiên $R$</strong> của mẫu số liệu ghép nhóm bắt đầu từ $[40; 50)$ (độ dài $10$).",
          prompt: "Nhập giá trị chính xác của $R$:",
          correctAnswer: "70",
          unit: "thẻ",
          hint: "Nhóm nhỏ nhất chứa $42$ là $[40; 50)$, còn nhóm lớn nhất chứa $101$ là $[100; 110)$.",
          solution: "Nhóm đầu chứa dữ liệu là $[40; 50)$ (chứa $42, 47$) và nhóm cuối chứa dữ liệu là $[100; 110)$ (chứa $101$). Do đó $R = 110 - 40 = 70$ (trong khi mẫu gốc $R_{\\text{gốc}} = 101 - 42 = 59$)."
        }
      }
    ]
  }
};

