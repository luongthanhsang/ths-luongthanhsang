/**
 * BỘ 3 ĐỀ ÔN TẬP CUỐI KÌ I (MÃ ĐỀ: TK1) - NĂM HỌC 2026 - 2027
 * Khối 10, Khối 11, Khối 12 - ThS. Lương Thanh Sáng (THPT Nguyễn Văn Thoại, An Giang)
 * Tích hợp đầy đủ SVG chuẩn TikZ, bảng tần số ghép nhóm, đáp án & lời giải chi tiết MathJax.
 */

// ==================== SVG CHO ĐỀ TOÁN 10 - CK1 - TK1 ====================

const SVG_TK1_10_C8 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 185" class="tikz-svg" style="max-width: 300px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <defs>
    <marker id="arr-tk1-10-c8" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Đường AC nét đứt -->
  <line x1="48" y1="62" x2="270" y2="50" stroke="#2563eb" stroke-width="2" stroke-dasharray="6,4"/>
  <!-- AB và BC có mũi tên -->
  <line x1="48" y1="62" x2="146" y2="145" stroke="#1e293b" stroke-width="2.2" marker-end="url(#arr-tk1-10-c8)"/>
  <line x1="146" y1="145" x2="270" y2="50" stroke="#1e293b" stroke-width="2.2" marker-end="url(#arr-tk1-10-c8)"/>
  <!-- Góc 120° tại B -->
  <path d="M 127,129 A 25,25 0 0 1 166,130" fill="none" stroke="#dc2626" stroke-width="1.6"/>
  <text x="147" y="114" font-family="Times New Roman, serif" font-size="13" font-weight="bold" text-anchor="middle" fill="#dc2626">120°</text>
  <!-- Độ dài 7 km và 8 km -->
  <text x="80" y="116" font-family="'Be Vietnam Pro', sans-serif" font-size="12.5" font-weight="600" text-anchor="end" fill="#0f172a">7 km</text>
  <text x="218" y="112" font-family="'Be Vietnam Pro', sans-serif" font-size="12.5" font-weight="600" text-anchor="start" fill="#0f172a">8 km</text>
  <!-- Điểm A, B, C -->
  <circle cx="48" cy="62" r="4" fill="#2563eb"/>
  <text x="38" y="54" font-family="Times New Roman, serif" font-size="15" font-weight="bold" font-style="italic" text-anchor="end" fill="#0f172a">A</text>
  <circle cx="146" cy="145" r="4" fill="#2563eb"/>
  <text x="146" y="167" font-family="Times New Roman, serif" font-size="15" font-weight="bold" font-style="italic" text-anchor="middle" fill="#0f172a">B</text>
  <circle cx="270" cy="50" r="4" fill="#2563eb"/>
  <text x="281" y="45" font-family="Times New Roman, serif" font-size="15" font-weight="bold" font-style="italic" text-anchor="start" fill="#0f172a">C</text>
</svg>`;

const SVG_TK1_10_C9 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80" class="tikz-svg" style="max-width: 290px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <line x1="40" y1="48" x2="280" y2="48" stroke="#1e293b" stroke-width="2.4"/>
  <circle cx="40" cy="48" r="4.5" fill="#1e293b"/>
  <text x="40" y="30" font-family="Times New Roman, serif" font-size="16" font-weight="bold" font-style="italic" text-anchor="middle" fill="#0f172a">A</text>
  <circle cx="200" cy="48" r="4.5" fill="#dc2626"/>
  <text x="200" y="30" font-family="Times New Roman, serif" font-size="16" font-weight="bold" font-style="italic" text-anchor="middle" fill="#dc2626">B</text>
  <circle cx="280" cy="48" r="4.5" fill="#1e293b"/>
  <text x="280" y="30" font-family="Times New Roman, serif" font-size="16" font-weight="bold" font-style="italic" text-anchor="middle" fill="#0f172a">C</text>
</svg>`;

const SVG_TK1_10_C14 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 190" class="tikz-svg" style="max-width: 295px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <defs>
    <marker id="arr-tk1-10-c14-b" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563eb"/>
    </marker>
    <marker id="arr-tk1-10-c14-r" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- Hình bình hành nét đứt -->
  <line x1="150" y1="36" x2="275" y2="92" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5,4"/>
  <line x1="170" y1="154" x2="275" y2="92" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5,4"/>
  <!-- F1, F2, F -->
  <line x1="45" y1="98" x2="150" y2="36" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-tk1-10-c14-b)"/>
  <line x1="45" y1="98" x2="170" y2="154" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-tk1-10-c14-b)"/>
  <line x1="45" y1="98" x2="275" y2="92" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arr-tk1-10-c14-r)"/>
  <!-- Góc 60° -->
  <path d="M 69,84 A 28,28 0 0 1 71,109" fill="none" stroke="#16a34a" stroke-width="1.6"/>
  <text x="92" y="114" font-family="Times New Roman, serif" font-size="13" font-weight="bold" fill="#16a34a">60°</text>
  <!-- Nhãn -->
  <circle cx="45" cy="98" r="4" fill="#1e293b"/>
  <text x="31" y="102" font-family="Times New Roman, serif" font-size="15" font-weight="bold" font-style="italic" text-anchor="end" fill="#0f172a">O</text>
  <text x="95" y="50" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" fill="#2563eb">F₁</text>
  <text x="102" y="156" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" fill="#2563eb">F₂</text>
  <text x="285" y="96" font-family="Times New Roman, serif" font-size="15" font-weight="bold" font-style="italic" fill="#dc2626">F</text>
</svg>`;

const SVG_TK1_10_C15 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" class="tikz-svg" style="max-width: 300px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <defs>
    <marker id="arr-tk1-10-axis" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#475569"/>
    </marker>
    <marker id="arr-tk1-10-pq" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563eb"/>
    </marker>
    <marker id="arr-tk1-10-f" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- Trục tọa độ: origin at (48, 165), scale x=22px, y=22px -->
  <line x1="20" y1="165" x2="300" y2="165" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-tk1-10-axis)"/>
  <line x1="48" y1="205" x2="48" y2="18" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-tk1-10-axis)"/>
  <text x="296" y="180" font-family="Times New Roman, serif" font-size="13" font-style="italic" fill="#334155">x</text>
  <text x="36" y="25" font-family="Times New Roman, serif" font-size="13" font-style="italic" fill="#334155">y</text>
  <circle cx="48" cy="165" r="3" fill="#334155"/>
  <text x="36" y="158" font-family="Times New Roman, serif" font-size="12.5" font-style="italic" fill="#334155">O</text>
  <!-- P(2;-1) => (92, 187), Q(10;5) => (268, 55), F=(30;40)=>dir(92+72, 187-96)=(164,91) -->
  <line x1="92" y1="165" x2="92" y2="187" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="48" y1="187" x2="92" y2="187" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="268" y1="165" x2="268" y2="55" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="48" y1="55" x2="268" y2="55" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <!-- Nhãn số trên trục -->
  <text x="92" y="158" font-family="Times New Roman, serif" font-size="12" text-anchor="middle" fill="#334155">2</text>
  <text x="268" y="180" font-family="Times New Roman, serif" font-size="12" text-anchor="middle" fill="#334155">10</text>
  <text x="41" y="191" font-family="Times New Roman, serif" font-size="12" text-anchor="end" fill="#334155">-1</text>
  <text x="41" y="59" font-family="Times New Roman, serif" font-size="12" text-anchor="end" fill="#334155">5</text>
  <!-- Vectơ PQ và F -->
  <line x1="92" y1="187" x2="268" y2="55" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-tk1-10-pq)"/>
  <line x1="92" y1="187" x2="168" y2="85" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-tk1-10-f)"/>
  <circle cx="92" cy="187" r="3.8" fill="#1e293b"/>
  <text x="98" y="202" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" fill="#0f172a">P</text>
  <circle cx="268" cy="55" r="3.8" fill="#2563eb"/>
  <text x="275" y="51" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" fill="#2563eb">Q</text>
  <text x="155" y="78" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="end" fill="#dc2626">F</text>
</svg>`;

const SVG_TK1_10_P2_C2 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 200" class="tikz-svg" style="max-width: 265px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <!-- Đường chéo nét đứt -->
  <line x1="42" y1="34" x2="238" y2="166" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,4"/>
  <line x1="238" y1="34" x2="42" y2="166" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,4"/>
  <!-- Hình chữ nhật -->
  <rect x="42" y="34" width="196" height="132" fill="none" stroke="#1e293b" stroke-width="2.2"/>
  <!-- Góc vuông tại A -->
  <polyline points="42,50 58,50 58,34" fill="none" stroke="#1e293b" stroke-width="1.3"/>
  <!-- Điểm -->
  <circle cx="42" cy="34" r="3.8" fill="#1e293b"/><text x="32" y="28" font-family="Times New Roman, serif" font-size="15" font-weight="bold" font-style="italic" text-anchor="end" fill="#0f172a">A</text>
  <circle cx="238" cy="34" r="3.8" fill="#1e293b"/><text x="247" y="28" font-family="Times New Roman, serif" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a">B</text>
  <circle cx="238" cy="166" r="3.8" fill="#1e293b"/><text x="247" y="178" font-family="Times New Roman, serif" font-size="15" font-weight="bold" font-style="italic" fill="#0f172a">C</text>
  <circle cx="42" cy="166" r="3.8" fill="#1e293b"/><text x="32" y="178" font-family="Times New Roman, serif" font-size="15" font-weight="bold" font-style="italic" text-anchor="end" fill="#0f172a">D</text>
  <circle cx="140" cy="100" r="3.8" fill="#dc2626"/><text x="140" y="86" font-family="Times New Roman, serif" font-size="15" font-weight="bold" font-style="italic" text-anchor="middle" fill="#dc2626">O</text>
</svg>`;

const SVG_TK1_10_P2_C3_SOL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 230" class="tikz-svg" style="max-width: 300px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <defs>
    <marker id="arr-tk1-10-p2c3" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Origin (45, 195), scale 13px/unit -->
  <!-- Miền nghiệm O(45,195), M1(45,65), M2(149,117), M3(201,195) -->
  <polygon points="45,195 45,65 149,117 201,195" fill="rgba(11, 83, 69, 0.16)" stroke="none"/>
  <line x1="20" y1="195" x2="295" y2="195" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-tk1-10-p2c3)"/>
  <line x1="45" y1="215" x2="45" y2="18" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-tk1-10-p2c3)"/>
  <text x="292" y="210" font-family="Times New Roman, serif" font-size="13" font-style="italic" fill="#334155">x</text>
  <text x="33" y="25" font-family="Times New Roman, serif" font-size="13" font-style="italic" fill="#334155">y</text>
  <!-- Hai đường biên x+2y=20 (0,10)->(15,2.5) and 3x+2y=36 (2,15)->(12,0) -->
  <line x1="45" y1="65" x2="240" y2="162.5" stroke="#0b5345" stroke-width="2"/>
  <line x1="71" y1="18" x2="201" y2="195" stroke="#2563eb" stroke-width="2"/>
  <line x1="149" y1="195" x2="149" y2="117" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="45" y1="117" x2="149" y2="117" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="149" y="210" font-family="Times New Roman, serif" font-size="11.5" text-anchor="middle" fill="#334155">8</text>
  <text x="38" y="121" font-family="Times New Roman, serif" font-size="11.5" text-anchor="end" fill="#334155">6</text>
  <circle cx="45" cy="195" r="3.5" fill="#0f172a"/><text x="35" y="210" font-family="Times New Roman, serif" font-size="12" font-weight="bold" font-style="italic" text-anchor="end">O</text>
  <circle cx="45" cy="65" r="4" fill="#0b5345"/><text x="52" y="58" font-family="Times New Roman, serif" font-size="12" font-weight="bold" fill="#0b5345">M₁(0;10)</text>
  <circle cx="149" cy="117" r="4.2" fill="#dc2626"/><text x="157" y="113" font-family="Times New Roman, serif" font-size="12" font-weight="bold" fill="#dc2626">M₂(8;6)</text>
  <circle cx="201" cy="195" r="4" fill="#2563eb"/><text x="206" y="187" font-family="Times New Roman, serif" font-size="12" font-weight="bold" fill="#2563eb">M₃(12;0)</text>
</svg>`;

const SVG_TK1_10_P3_C1_SOL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 75" class="tikz-svg" style="max-width: 320px; height: auto; display: block; margin: 10px auto; background: #ffffff; border-radius: 6px; border: 1px solid #cbd5e1;">
  <defs>
    <marker id="arr-tk1-10-num" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1e293b"/>
    </marker>
  </defs>
  <line x1="20" y1="36" x2="318" y2="36" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-tk1-10-num)"/>
  <!-- [-2; 4) -> -2 at 110, 4 at 250 -->
  <line x1="110" y1="36" x2="250" y2="36" stroke="#0b5345" stroke-width="3.2"/>
  <!-- Gạch bỏ phần ngoài -->
  <g stroke="#94a3b8" stroke-width="1.3">
    <line x1="34" y1="42" x2="40" y2="30"/><line x1="48" y1="42" x2="54" y2="30"/><line x1="62" y1="42" x2="68" y2="30"/><line x1="76" y1="42" x2="82" y2="30"/><line x1="90" y1="42" x2="96" y2="30"/>
    <line x1="262" y1="42" x2="268" y2="30"/><line x1="276" y1="42" x2="282" y2="30"/><line x1="290" y1="42" x2="296" y2="30"/>
  </g>
  <text x="110" y="42" font-family="Times New Roman, serif" font-size="22" font-weight="bold" text-anchor="middle" fill="#0b5345">[</text>
  <text x="250" y="42" font-family="Times New Roman, serif" font-size="22" font-weight="bold" text-anchor="middle" fill="#0b5345">)</text>
  <text x="110" y="62" font-family="Times New Roman, serif" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">-2</text>
  <text x="250" y="62" font-family="Times New Roman, serif" font-size="13" font-weight="bold" text-anchor="middle" fill="#0f172a">4</text>
</svg>`;

const SVG_TK1_10_P3_C3 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 215" class="tikz-svg" style="max-width: 320px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <defs>
    <marker id="arr-tk1-10-wind" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- Mặt đất -->
  <line x1="20" y1="164" x2="320" y2="164" stroke="#1e293b" stroke-width="2"/>
  <!-- Trụ điện gió AB + cánh quạt -->
  <line x1="56" y1="164" x2="56" y2="44" stroke="#0f172a" stroke-width="3.8"/>
  <line x1="56" y1="44" x2="84" y2="28" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round"/>
  <line x1="56" y1="44" x2="28" y2="28" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round"/>
  <line x1="56" y1="44" x2="56" y2="76" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="56" cy="44" r="4" fill="#0f172a"/>
  <!-- Ký hiệu vuông góc tại A -->
  <polyline points="56,150 70,150 70,164" fill="none" stroke="#1e293b" stroke-width="1.3"/>
  <!-- Tia ngắm CB và DB -->
  <line x1="142" y1="164" x2="56" y2="44" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,4"/>
  <line x1="286" y1="164" x2="56" y2="44" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,4"/>
  <!-- Cung góc 60° và 45° -->
  <path d="M 119,164 A 23,23 0 0 1 129,145" fill="none" stroke="#dc2626" stroke-width="1.5"/>
  <text x="108" y="156" font-family="Times New Roman, serif" font-size="12" font-weight="bold" text-anchor="end" fill="#dc2626">60°</text>
  <path d="M 260,164 A 26,26 0 0 1 265,153" fill="none" stroke="#dc2626" stroke-width="1.5"/>
  <text x="242" y="158" font-family="Times New Roman, serif" font-size="12" font-weight="bold" text-anchor="end" fill="#dc2626">45°</text>
  <!-- Kích thước CD = 50m -->
  <line x1="142" y1="188" x2="286" y2="188" stroke="#dc2626" stroke-width="1.5" marker-start="url(#arr-tk1-10-wind)" marker-end="url(#arr-tk1-10-wind)"/>
  <rect x="195" y="179" width="38" height="16" fill="#ffffff"/>
  <text x="214" y="192" font-family="'Be Vietnam Pro', sans-serif" font-size="12" font-weight="700" text-anchor="middle" fill="#dc2626">50 m</text>
  <!-- Nhãn điểm -->
  <circle cx="56" cy="164" r="3.5" fill="#1e293b"/><text x="56" y="182" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="middle">A</text>
  <text x="36" y="49" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="end">B</text>
  <circle cx="142" cy="164" r="3.5" fill="#1e293b"/><text x="142" y="181" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="middle">C</text>
  <circle cx="286" cy="164" r="3.5" fill="#1e293b"/><text x="286" y="181" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="middle">D</text>
</svg>`;

// ==================== ĐỀ TOÁN 10 - ÔN TẬP CUỐI KÌ I (MÃ ĐỀ: TK1) ====================
const EXAM_10_CK1_TK1 = {
  id: "10_CK1_TK1",
  config: {
    title: "Đề Ôn Tập Cuối Kì I - Mã Đề TK1 (Toán 10)",
    school: "Trường THPT Nguyễn Văn Thoại - Sở GD&ĐT An Giang",
    schoolYear: "2026 - 2027",
    teacher: "ThS. Lương Thanh Sáng (Tổ trưởng chuyên môn)",
    timeLimitMinutes: 90,
    totalQuestions: 22,
    maxScore: 10.0,
    grade: "10",
    modes: {
      all: { time: 90, label: "90 phút (Cả đề thi: 22 câu - 10.0 điểm)", count: 22 },
      part1: { time: 45, label: "45 phút (Phần I: 16 câu trắc nghiệm - 4.0 điểm)", count: 16 },
      part2: { time: 25, label: "25 phút (Phần II: 3 câu Đúng / Sai - 3.0 điểm)", count: 3 },
      part3: { time: 20, label: "20 phút (Phần III: 3 câu Tự luận - 3.0 điểm)", count: 3 }
    }
  },

  part1: [
    {
      id: 1,
      part: "I",
      grade: "10",
      topic: "Tập hợp & các tập con của tập số thực",
      question: "Cho tập hợp $A = \\{x \\in \\mathbb{R} \\mid -3 < x \\le 5\\}$. Viết lại tập hợp $A$ dưới dạng khoảng, đoạn hoặc nửa khoảng ta được",
      svg: "",
      options: [
        { id: "A", text: "$(-3; 5)$." },
        { id: "B", text: "$[-3; 5)$." },
        { id: "C", text: "$(-3; 5]$." },
        { id: "D", text: "$[-3; 5]$." }
      ],
      correctAnswer: "C",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Tập hợp $A = \\{x \\in \\mathbb{R} \\mid -3 < x \\le 5\\}$ gồm các số thực lớn hơn $-3$ và nhỏ hơn hoặc bằng $5$, nên được viết dưới dạng nửa khoảng là $(-3; 5]$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn C.</strong></p>
</div>`
    },
    {
      id: 2,
      part: "I",
      grade: "10",
      topic: "Các phép toán trên tập hợp",
      question: "Cho hai tập hợp $A = (-2; 4]$ và $B = [1; 7)$. Tập hợp $A \\cap B$ là",
      svg: "",
      options: [
        { id: "A", text: "$[1; 4]$." },
        { id: "B", text: "$(-2; 7)$." },
        { id: "C", text: "$(-2; 1)$." },
        { id: "D", text: "$(4; 7)$." }
      ],
      correctAnswer: "A",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Ta có $A = (-2; 4]$ và $B = [1; 7)$. Phần giao của hai tập hợp là các số thực vừa thuộc $A$ vừa thuộc $B$, tức là $1 \\le x \\le 4$. Vậy $A \\cap B = [1; 4]$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn A.</strong></p>
</div>`
    },
    {
      id: 3,
      part: "I",
      grade: "10",
      topic: "Bài toán thực tế đếm phần tử tập hợp (Biểu đồ Ven)",
      question: "Hưởng ứng ngày hội chuyển đổi số của nhà trường, lớp $10\\text{A}$ có $45$ học sinh tham gia khảo sát hai kỹ năng công nghệ: lập trình Python và thiết kế mô hình 3D. Kết quả có $28$ học sinh thành thạo lập trình Python, $22$ học sinh thành thạo thiết kế mô hình 3D và $6$ học sinh chưa thành thạo cả hai kỹ năng trên. Số học sinh lớp $10\\text{A}$ thành thạo cả hai kỹ năng là",
      svg: "",
      options: [
        { id: "A", text: "$5$." },
        { id: "B", text: "$11$." },
        { id: "C", text: "$17$." },
        { id: "D", text: "$39$." }
      ],
      correctAnswer: "B",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Gọi $P$ là tập hợp các học sinh thành thạo lập trình Python và $D$ là tập hợp các học sinh thành thạo thiết kế mô hình 3D.</p>
  <p>Số học sinh thành thạo ít nhất một trong hai kỹ năng là: $$n(P \\cup D) = 45 - 6 = 39.$$</p>
  <p>Số học sinh thành thạo cả hai kỹ năng là: $$n(P \\cap D) = n(P) + n(D) - n(P \\cup D) = 28 + 22 - 39 = 11.$$</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn B.</strong></p>
</div>`
    },
    {
      id: 4,
      part: "I",
      grade: "10",
      topic: "Nhận dạng bất phương trình bậc nhất hai ẩn",
      question: "Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?",
      svg: "",
      options: [
        { id: "A", text: "$x^2 + y > 1$." },
        { id: "B", text: "$2x + 3y^2 \\le 5$." },
        { id: "C", text: "$\\dfrac{1}{x} - 2y < 4$." },
        { id: "D", text: "$3x - 5y \\ge 7$." }
      ],
      correctAnswer: "D",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Bất phương trình bậc nhất hai ẩn $x, y$ có dạng tổng quát $ax + by \\le c$ (hoặc $<, >, \\ge$) với $a, b$ không đồng thời bằng $0$. Do đó $3x - 5y \\ge 7$ là bất phương trình bậc nhất hai ẩn.</p>
  <p>(Các phương án A, B chứa $x^2, y^2$; phương án C chứa $\\dfrac{1}{x}$ nên không phải bậc nhất).</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn D.</strong></p>
</div>`
    },
    {
      id: 5,
      part: "I",
      grade: "10",
      topic: "Nghiệm của bất phương trình bậc nhất hai ẩn",
      question: "Cặp số nào sau đây là một nghiệm của bất phương trình $3x - 2y + 4 > 0$?",
      svg: "",
      options: [
        { id: "A", text: "$(0; 2)$." },
        { id: "B", text: "$(-2; 1)$." },
        { id: "C", text: "$(1; 2)$." },
        { id: "D", text: "$(-1; 3)$." }
      ],
      correctAnswer: "C",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <ul>
    <li>Với $(0; 2)$: $3\\cdot 0 - 2\\cdot 2 + 4 = 0 \\not> 0$ (loại).</li>
    <li>Với $(-2; 1)$: $3(-2) - 2\\cdot 1 + 4 = -4 \\not> 0$ (loại).</li>
    <li>Với $(1; 2)$: $3\\cdot 1 - 2\\cdot 2 + 4 = 3 > 0$ (thỏa mãn).</li>
    <li>Với $(-1; 3)$: $3(-1) - 2\\cdot 3 + 4 = -5 \\not> 0$ (loại).</li>
  </ul>
  <p><em>Lưu ý bẫy đề thi:</em> Bất phương trình có dấu $>$ (nghiêm ngặt) nên $(0; 2)$ làm vế trái bằng $0$ không phải nghiệm.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn C.</strong></p>
</div>`
    },
    {
      id: 6,
      part: "I",
      grade: "10",
      topic: "Định lí côsin trong tam giác",
      question: "Cho tam giác $ABC$ có độ dài ba cạnh $BC = a$, $AC = b$, $AB = c$. Đẳng thức nào sau đây đúng?",
      svg: "",
      options: [
        { id: "A", text: "$a^2 = b^2 + c^2 - 2bc\\cos A$." },
        { id: "B", text: "$a^2 = b^2 + c^2 + 2bc\\cos A$." },
        { id: "C", text: "$a^2 = b^2 + c^2 - bc\\cos A$." },
        { id: "D", text: "$a^2 = b^2 - c^2 - 2bc\\cos A$." }
      ],
      correctAnswer: "A",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Theo định lí côsin trong tam giác $ABC$, ta có: $a^2 = b^2 + c^2 - 2bc\\cos A$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn A.</strong></p>
</div>`
    },
    {
      id: 7,
      part: "I",
      grade: "10",
      topic: "Tính độ dài cạnh tam giác bằng định lí côsin",
      question: "Cho tam giác $ABC$ có $AB = 5$, $AC = 8$ và $\\widehat{BAC} = 60^\\circ$. Độ dài cạnh $BC$ bằng",
      svg: "",
      options: [
        { id: "A", text: "$9$." },
        { id: "B", text: "$7$." },
        { id: "C", text: "$\\sqrt{129}$." },
        { id: "D", text: "$\\sqrt{39}$." }
      ],
      correctAnswer: "B",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Áp dụng định lí côsin trong tam giác $ABC$:</p>
  $$BC^2 = AB^2 + AC^2 - 2\\cdot AB\\cdot AC\\cdot\\cos\\widehat{BAC} = 5^2 + 8^2 - 2\\cdot 5\\cdot 8\\cdot\\cos 60^\\circ = 25 + 64 - 40 = 49.$$
  <p>Suy ra $BC = 7$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn B.</strong></p>
</div>`
    },
    {
      id: 8,
      part: "I",
      grade: "10",
      topic: "Ứng dụng hệ thức lượng tam giác (Flycam nông nghiệp)",
      question: "Một thiết bị bay không người lái (flycam) nông nghiệp xuất phát từ trạm điều khiển $A$ bay thẳng đến vị trí $B$ cách $A$ một khoảng $7\\text{ km}$. Tại $B$, flycam chuyển hướng bay thẳng đến vị trí $C$ cách $B$ một khoảng $8\\text{ km}$ sao cho $\\widehat{ABC} = 120^\\circ$ (tham khảo hình vẽ bên). Khoảng cách theo đường chim bay từ trạm $A$ đến vị trí $C$ bằng",
      svg: SVG_TK1_10_C8,
      options: [
        { id: "A", text: "$15\\text{ km}$." },
        { id: "B", text: "$\\sqrt{57}\\text{ km}$." },
        { id: "C", text: "$12\\text{ km}$." },
        { id: "D", text: "$13\\text{ km}$." }
      ],
      correctAnswer: "D",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Xét tam giác $ABC$ có $AB = 7\\text{ km}$, $BC = 8\\text{ km}$ và $\\widehat{ABC} = 120^\\circ$. Áp dụng định lí côsin:</p>
  $$AC^2 = AB^2 + BC^2 - 2\\cdot AB\\cdot BC\\cdot\\cos\\widehat{ABC} = 7^2 + 8^2 - 2\\cdot 7\\cdot 8\\cdot\\left(-\\dfrac{1}{2}\\right) = 49 + 64 + 56 = 169.$$
  <p>Suy ra $AC = \\sqrt{169} = 13\\text{ (km)}$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn D.</strong></p>
</div>`
    },
    {
      id: 9,
      part: "I",
      grade: "10",
      topic: "Tích của một số với một vectơ",
      question: "Cho điểm $B$ nằm trên đoạn thẳng $AC$ sao cho $BA = 2BC$ (như hình vẽ bên). Hệ số $k$ thỏa mãn $\\overrightarrow{BA} = k\\overrightarrow{BC}$ là",
      svg: SVG_TK1_10_C9,
      options: [
        { id: "A", text: "$k = -2$." },
        { id: "B", text: "$k = 2$." },
        { id: "C", text: "$k = -\\dfrac{1}{2}$." },
        { id: "D", text: "$k = \\dfrac{1}{2}$." }
      ],
      correctAnswer: "A",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Vì $B$ nằm trên đoạn thẳng $AC$ nên hai tia $BA$ và $BC$ đối nhau, suy ra hai vectơ $\\overrightarrow{BA}$ và $\\overrightarrow{BC}$ ngược hướng. Lại có độ dài $BA = 2BC$ nên $\\overrightarrow{BA} = -2\\overrightarrow{BC}$. Vậy $k = -2$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn A.</strong></p>
</div>`
    },
    {
      id: 10,
      part: "I",
      grade: "10",
      topic: "Tọa độ của vectơ theo các vectơ đơn vị",
      question: "Trong mặt phẳng tọa độ $Oxy$, cho vectơ $\\vec{u} = 3\\vec{i} - 5\\vec{j}$. Tọa độ của vectơ $\\vec{u}$ là",
      svg: "",
      options: [
        { id: "A", text: "$(-3; 5)$." },
        { id: "B", text: "$(-5; 3)$." },
        { id: "C", text: "$(3; -5)$." },
        { id: "D", text: "$(3; 5)$." }
      ],
      correctAnswer: "C",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Theo định nghĩa tọa độ vectơ trong mặt phẳng $Oxy$: $\\vec{u} = x\\vec{i} + y\\vec{j} \\Leftrightarrow \\vec{u} = (x; y)$. Với $\\vec{u} = 3\\vec{i} - 5\\vec{j}$, ta có $\\vec{u} = (3; -5)$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn C.</strong></p>
</div>`
    },
    {
      id: 11,
      part: "I",
      grade: "10",
      topic: "Phép toán tọa độ hai vectơ trong Oxy",
      question: "Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{u} = (2; -3)$ và $\\vec{v} = (-1; 4)$. Tọa độ của vectơ $\\vec{u} - \\vec{v}$ là",
      svg: "",
      options: [
        { id: "A", text: "$(1; 1)$." },
        { id: "B", text: "$(3; -7)$." },
        { id: "C", text: "$(-3; 7)$." },
        { id: "D", text: "$(3; 1)$." }
      ],
      correctAnswer: "B",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Ta có $\\vec{u} - \\vec{v} = (2 - (-1);\\; -3 - 4) = (3; -7)$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn B.</strong></p>
</div>`
    },
    {
      id: 12,
      part: "I",
      grade: "10",
      topic: "Tích vô hướng của hai vectơ theo tọa độ",
      question: "Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{a} = (3; -4)$ và $\\vec{b} = (2; 1)$. Tích vô hướng $\\vec{a}\\cdot\\vec{b}$ bằng",
      svg: "",
      options: [
        { id: "A", text: "$10$." },
        { id: "B", text: "$-2$." },
        { id: "C", text: "$5$." },
        { id: "D", text: "$2$." }
      ],
      correctAnswer: "D",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Tích vô hướng của hai vectơ $\\vec{a} = (3; -4)$ và $\\vec{b} = (2; 1)$ là:</p>
  $$\\vec{a}\\cdot\\vec{b} = 3\\cdot 2 + (-4)\\cdot 1 = 6 - 4 = 2.$$
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn D.</strong></p>
</div>`
    },
    {
      id: 13,
      part: "I",
      grade: "10",
      topic: "Góc giữa hai vectơ trong Oxy",
      question: "Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{u} = (1; 3)$ và $\\vec{v} = (-2; -1)$. Góc giữa hai vectơ $\\vec{u}$ và $\\vec{v}$ bằng",
      svg: "",
      options: [
        { id: "A", text: "$135^\\circ$." },
        { id: "B", text: "$45^\\circ$." },
        { id: "C", text: "$60^\\circ$." },
        { id: "D", text: "$120^\\circ$." }
      ],
      correctAnswer: "A",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Ta có:</p>
  $$\\cos(\\vec{u}, \\vec{v}) = \\dfrac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}|\\cdot|\\vec{v}|} = \\dfrac{1\\cdot(-2) + 3\\cdot(-1)}{\\sqrt{1^2 + 3^2}\\cdot\\sqrt{(-2)^2 + (-1)^2}} = \\dfrac{-5}{\\sqrt{10}\\cdot\\sqrt{5}} = \\dfrac{-5}{5\\sqrt{2}} = -\\dfrac{\\sqrt{2}}{2}.$$
  <p>Do đó $(\\vec{u}, \\vec{v}) = 135^\\circ$. <em>Lưu ý bẫy đề thi:</em> Do $\\vec{u}\\cdot\\vec{v} < 0$ nên góc là góc tù ($135^\\circ$), tránh nhầm sang $45^\\circ$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn A.</strong></p>
</div>`
    },
    {
      id: 14,
      part: "I",
      grade: "10",
      topic: "Ứng dụng tổng hợp lực của vectơ (Vật lý)",
      question: "Để giữ ổn định một phao quan trắc chất lượng nước tự động tại vị trí $O$ trên sông Hậu, người ta neo phao bằng hai dây cáp tạo với nhau một góc $60^\\circ$ với hai lực kéo $\\vec{F}_1, \\vec{F}_2$ có độ lớn lần lượt là $F_1 = 30\\text{ N}$ và $F_2 = 50\\text{ N}$ (tham khảo hình vẽ bên). Độ lớn của hợp lực $\\vec{F} = \\vec{F}_1 + \\vec{F}_2$ tác dụng lên phao bằng",
      svg: SVG_TK1_10_C14,
      options: [
        { id: "A", text: "$80\\text{ N}$." },
        { id: "B", text: "$10\\sqrt{19}\\text{ N}$." },
        { id: "C", text: "$20\\text{ N}$." },
        { id: "D", text: "$70\\text{ N}$." }
      ],
      correctAnswer: "D",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Bình phương vô hướng hợp lực $\\vec{F} = \\vec{F}_1 + \\vec{F}_2$:</p>
  $$|\\vec{F}|^2 = F_1^2 + F_2^2 + 2F_1F_2\\cos(\\vec{F}_1, \\vec{F}_2) = 30^2 + 50^2 + 2\\cdot 30\\cdot 50\\cdot\\cos 60^\\circ = 900 + 2500 + 1500 = 4900.$$
  <p>Vậy độ lớn hợp lực là $|\\vec{F}| = \\sqrt{4900} = 70\\text{ N}$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn D.</strong></p>
</div>`
    },
    {
      id: 15,
      part: "I",
      grade: "10",
      topic: "Ứng dụng tích vô hướng tính công cơ học",
      question: "Trong mặt phẳng tọa độ $Oxy$ (đơn vị trên mỗi trục là mét), một tàu tự hành di chuyển thẳng từ vị trí $P(2; -1)$ đến vị trí $Q(10; 5)$ dưới tác dụng của lực đẩy không đổi $\\vec{F} = (30; 40)$ (đơn vị: Newton, tham khảo hình vẽ bên). Công $A$ sinh bởi lực $\\vec{F}$ (tính theo công thức $A = \\vec{F}\\cdot\\overrightarrow{PQ}$, đơn vị: Jun) khi tàu đi từ $P$ đến $Q$ bằng",
      svg: SVG_TK1_10_C15,
      options: [
        { id: "A", text: "$500\\text{ J}$." },
        { id: "B", text: "$240\\text{ J}$." },
        { id: "C", text: "$480\\text{ J}$." },
        { id: "D", text: "$360\\text{ J}$." }
      ],
      correctAnswer: "C",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Ta có $\\overrightarrow{PQ} = (10 - 2;\\; 5 - (-1)) = (8; 6)$. Công sinh bởi lực $\\vec{F} = (30; 40)$ là:</p>
  $$A = \\vec{F}\\cdot\\overrightarrow{PQ} = 30\\cdot 8 + 40\\cdot 6 = 240 + 240 = 480\\text{ (J)}.$$
  <p><em>Lưu ý bẫy đề thi:</em> Hai vectơ $\\vec{F} = (30; 40)$ và $\\overrightarrow{PQ} = (8; 6)$ không cùng hướng nên $A \\ne |\\vec{F}|\\cdot|\\overrightarrow{PQ}| = 500\\text{ J}$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn C.</strong></p>
</div>`
    },
    {
      id: 16,
      part: "I",
      grade: "10",
      topic: "Khoảng tứ phân vị của mẫu số liệu không ghép nhóm",
      question: "Thống kê số lượng sách được bạn đọc mượn mỗi ngày tại thư viện một trường THPT trong $15$ ngày liên tiếp ta thu được mẫu số liệu sau:<br><div style=\"text-align:center; font-weight:600; margin:8px 0; color:#0f172a;\">$24;\\; 15;\\; 31;\\; 18;\\; 12;\\; 29;\\; 22;\\; 16;\\; 33;\\; 19;\\; 27;\\; 14;\\; 36;\\; 20;\\; 25.$</div>Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu trên bằng",
      svg: "",
      options: [
        { id: "A", text: "$11$." },
        { id: "B", text: "$13$." },
        { id: "C", text: "$15$." },
        { id: "D", text: "$22$." }
      ],
      correctAnswer: "B",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Sắp xếp $n = 15$ số liệu theo thứ tự không giảm:</p>
  $$12;\\; 14;\\; 15;\\; 16;\\; 18;\\; 19;\\; 20;\\; 22;\\; 24;\\; 25;\\; 27;\\; 29;\\; 31;\\; 33;\\; 36.$$
  <ul>
    <li>Vì $n = 15$ lẻ nên trung vị là số liệu thứ $8$: $Q_2 = 22$.</li>
    <li>Nửa dãy trái gồm $7$ số liệu: $12;\\; 14;\\; 15;\\; \\mathbf{16};\\; 18;\\; 19;\\; 20 \\Rightarrow Q_1 = 16$.</li>
    <li>Nửa dãy phải gồm $7$ số liệu: $24;\\; 25;\\; 27;\\; \\mathbf{29};\\; 31;\\; 33;\\; 36 \\Rightarrow Q_3 = 29$.</li>
  </ul>
  <p>Khoảng tứ phân vị là $\\Delta_Q = Q_3 - Q_1 = 29 - 16 = 13$. (Bấm Casio fx-580VN X: MENU 6 $\\to$ 1-Variable $\\to$ OPTN $\\to$ 1-Variable Calc).</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn B.</strong></p>
</div>`
    }
  ],

  part2: [
    {
      id: 17,
      part: "II",
      grade: "10",
      topic: "Tọa độ điểm, trọng tâm và góc trong mặt phẳng Oxy",
      question: "Trong mặt phẳng tọa độ $Oxy$, cho tam giác $ABC$ có tọa độ các đỉnh là $A(1; 2)$, $B(4; 8)$ và $C(7; -1)$. Xét tính đúng sai của các khẳng định sau:",
      svg: "",
      items: [
        {
          id: "a",
          text: "Tọa độ của vectơ $\\overrightarrow{AB}$ là $(3; 6)$.",
          correct: true,
          explanation: "Đúng. $\\overrightarrow{AB} = (4 - 1;\\; 8 - 2) = (3; 6)$."
        },
        {
          id: "b",
          text: "Tọa độ trọng tâm của tam giác $ABC$ là $G(4; 2)$.",
          correct: false,
          explanation: "Sai. $G\\left(\\dfrac{1 + 4 + 7}{3};\\; \\dfrac{2 + 8 - 1}{3}\\right) = G(4; 3) \\ne (4; 2)$."
        },
        {
          id: "c",
          text: "Số đo góc $\\widehat{BAC}$ bằng $90^\\circ$.",
          correct: true,
          explanation: "Đúng. $\\overrightarrow{AB} = (3; 6)$, $\\overrightarrow{AC} = (6; -3) \\Rightarrow \\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 18 - 18 = 0 \\Rightarrow \\widehat{BAC} = 90^\\circ$."
        },
        {
          id: "d",
          text: "Điểm $M(4; -7)$ thỏa mãn hệ thức $\\overrightarrow{MA} + \\overrightarrow{MC} = \\overrightarrow{MB}$.",
          correct: true,
          explanation: "Đúng. $\\overrightarrow{MA} + \\overrightarrow{MC} = (-3; 9) + (3; 6) = (0; 15) = \\overrightarrow{MB}$."
        }
      ],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <ul>
    <li><strong>a) Đúng:</strong> $\\overrightarrow{AB} = (4 - 1;\\; 8 - 2) = (3; 6)$.</li>
    <li><strong>b) Sai:</strong> $G\\left(\\dfrac{1 + 4 + 7}{3};\\; \\dfrac{2 + 8 + (-1)}{3}\\right) = G(4; 3) \\ne (4; 2)$.</li>
    <li><strong>c) Đúng:</strong> $\\overrightarrow{AB} = (3; 6)$, $\\overrightarrow{AC} = (7 - 1;\\; -1 - 2) = (6; -3)$. Vì $\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 3\\cdot 6 + 6\\cdot(-3) = 0$ nên $\\overrightarrow{AB} \\perp \\overrightarrow{AC} \\Rightarrow \\widehat{BAC} = 90^\\circ$.</li>
    <li><strong>d) Đúng:</strong> Với $M(4; -7)$ ta có $\\overrightarrow{MA} = (-3; 9)$, $\\overrightarrow{MC} = (3; 6)$, $\\overrightarrow{MB} = (0; 15) \\Rightarrow \\overrightarrow{MA} + \\overrightarrow{MC} = (0; 15) = \\overrightarrow{MB}$.</li>
  </ul>
  <p class="final-answer">$\\Rightarrow$ <strong>Đáp án: a) Đúng; b) Sai; c) Đúng; d) Đúng.</strong></p>
</div>`
    },
    {
      id: 18,
      part: "II",
      grade: "10",
      topic: "Phép toán vectơ và tích vô hướng trong hình chữ nhật",
      question: "Cho hình chữ nhật $ABCD$ tâm $O$ có độ dài các cạnh $AB = 6$, $AD = 8$ (như hình vẽ bên). Xét tính đúng sai của các khẳng định sau:",
      svg: SVG_TK1_10_P2_C2,
      items: [
        {
          id: "a",
          text: "Vectơ $\\overrightarrow{DC}$ cùng hướng với vectơ $\\overrightarrow{AB}$.",
          correct: true,
          explanation: "Đúng. $ABCD$ là hình chữ nhật nên $DC \\parallel AB$ và hai vectơ $\\overrightarrow{DC}, \\overrightarrow{AB}$ cùng hướng."
        },
        {
          id: "b",
          text: "$\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$.",
          correct: true,
          explanation: "Đúng. Theo quy tắc hình bình hành, $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$."
        },
        {
          id: "c",
          text: "$|\\overrightarrow{AB} - \\overrightarrow{AD}| = 2$.",
          correct: false,
          explanation: "Sai. $|\\overrightarrow{AB} - \\overrightarrow{AD}| = |\\overrightarrow{DB}| = \\sqrt{6^2 + 8^2} = 10 \\ne 2$."
        },
        {
          id: "d",
          text: "$\\overrightarrow{AC}\\cdot\\overrightarrow{BD} = -28$.",
          correct: false,
          explanation: "Sai. $\\overrightarrow{AC}\\cdot\\overrightarrow{BD} = (\\overrightarrow{AD} + \\overrightarrow{AB})\\cdot(\\overrightarrow{AD} - \\overrightarrow{AB}) = AD^2 - AB^2 = 64 - 36 = 28 \\ne -28$."
        }
      ],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <ul>
    <li><strong>a) Đúng:</strong> Vì $ABCD$ là hình chữ nhật nên $DC \\parallel AB$ và hai vectơ $\\overrightarrow{DC}, \\overrightarrow{AB}$ cùng hướng.</li>
    <li><strong>b) Đúng:</strong> Theo quy tắc hình bình hành, $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$.</li>
    <li><strong>c) Sai:</strong> Ta có $\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB}$. Độ dài đường chéo $DB = \\sqrt{AB^2 + AD^2} = \\sqrt{6^2 + 8^2} = 10 \\ne 2$.</li>
    <li><strong>d) Sai:</strong> Ta có $\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{AD}$ và $\\overrightarrow{BD} = \\overrightarrow{AD} - \\overrightarrow{AB}$. Do $\\overrightarrow{AB}\\perp\\overrightarrow{AD}$ nên $\\overrightarrow{AC}\\cdot\\overrightarrow{BD} = AD^2 - AB^2 = 8^2 - 6^2 = 28 \\ne -28$.</li>
  </ul>
  <p class="final-answer">$\\Rightarrow$ <strong>Đáp án: a) Đúng; b) Đúng; c) Sai; d) Sai.</strong></p>
</div>`
    },
    {
      id: 19,
      part: "II",
      grade: "10",
      topic: "Hệ bất phương trình bậc nhất hai ẩn & bài toán tối ưu sản xuất",
      question: "Một hợp tác xã nông nghiệp thông minh tại An Giang dự định sản xuất hai loại phân bón hữu cơ vi sinh: loại $A$ và loại $B$. Để sản xuất $1\\text{ tấn}$ phân bón loại $A$ cần $2\\text{ giờ}$ máy trộn và $3\\text{ giờ}$ máy đóng gói; để sản xuất $1\\text{ tấn}$ phân bón loại $B$ cần $4\\text{ giờ}$ máy trộn và $2\\text{ giờ}$ máy đóng gói. Mỗi tuần, máy trộn hoạt động tối đa $40\\text{ giờ}$ và máy đóng gói hoạt động tối đa $36\\text{ giờ}$. Lợi nhuận thu được khi bán $1\\text{ tấn}$ phân bón loại $A$ là $3\\text{ triệu đồng}$, bán $1\\text{ tấn}$ phân bón loại $B$ là $4\\text{ triệu đồng}$. Gọi $x, y$ (tấn) lần lượt là khối lượng phân bón loại $A$ và loại $B$ sản xuất trong tuần ($x \\ge 0, y \\ge 0$). Xét tính đúng sai của các khẳng định sau:",
      svg: "",
      items: [
        {
          id: "a",
          text: "Tổng lợi nhuận thu được trong tuần của hợp tác xã là $F(x; y) = 3x + 4y$ (triệu đồng).",
          correct: true,
          explanation: "Đúng. Lợi nhuận bán $x$ tấn loại A và $y$ tấn loại B là $F(x; y) = 3x + 4y$ (triệu đồng)."
        },
        {
          id: "b",
          text: "Hệ bất phương trình biểu thị các điều kiện ràng buộc đối với $x, y$ là $\\begin{cases} x + 2y \\le 20 \\\\ 3x + 2y \\le 36 \\\\ x \\ge 0 \\\\ y \\ge 0. \\end{cases}$",
          correct: true,
          explanation: "Đúng. Máy trộn $2x + 4y \\le 40 \\Leftrightarrow x + 2y \\le 20$; máy đóng gói $3x + 2y \\le 36$; $x \\ge 0, y \\ge 0$."
        },
        {
          id: "c",
          text: "Hợp tác xã có thể sản xuất $7\\text{ tấn}$ phân bón loại $A$ và $8\\text{ tấn}$ phân bón loại $B$ trong một tuần.",
          correct: false,
          explanation: "Sai. Thay $x = 7, y = 8$: $7 + 2\\cdot 8 = 23 > 20$ (vi phạm điều kiện máy trộn)."
        },
        {
          id: "d",
          text: "Lợi nhuận tối đa hợp tác xã có thể thu được trong một tuần là $48\\text{ triệu đồng}$.",
          correct: true,
          explanation: "Đúng. Miền nghiệm tứ giác $OM_1M_2M_3$ có đỉnh $M_2(8; 6)$ cho $F_{\\max} = 3\\cdot 8 + 4\\cdot 6 = 48$ triệu đồng."
        }
      ],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <ul>
    <li><strong>a) Đúng:</strong> Lợi nhuận bán $x$ tấn loại $A$ và $y$ tấn loại $B$ là $F(x; y) = 3x + 4y$ (triệu đồng).</li>
    <li><strong>b) Đúng:</strong> Thời gian máy trộn $2x + 4y \\le 40 \\Leftrightarrow x + 2y \\le 20$; thời gian máy đóng gói $3x + 2y \\le 36$, cùng $x \\ge 0, y \\ge 0$.</li>
    <li><strong>c) Sai:</strong> Với $(7; 8)$ ta có $7 + 2\\cdot 8 = 23 > 20$ nên không khả thi.</li>
    <li><strong>d) Đúng:</strong> Miền nghiệm là tứ giác $OM_1M_2M_3$ với $O(0; 0) \\Rightarrow F = 0$; $M_1(0; 10) \\Rightarrow F = 40$; $M_2(8; 6) \\Rightarrow F = 48$; $M_3(12; 0) \\Rightarrow F = 36$. Vậy lợi nhuận tối đa là $48\\text{ triệu đồng}$.</li>
  </ul>
  ${SVG_TK1_10_P2_C3_SOL}
  <p class="final-answer">$\\Rightarrow$ <strong>Đáp án: a) Đúng; b) Đúng; c) Sai; d) Đúng.</strong></p>
</div>`
    }
  ],

  part3: [
    {
      id: 20,
      part: "III",
      grade: "10",
      topic: "Các phép toán tập hợp & biểu diễn trên trục số",
      type: "essay",
      maxScore: 1.0,
      question: "Cho hai tập hợp $A = [-4; 2)$ và $B = \\{x \\in \\mathbb{R} \\mid -3 \\le 2x + 1 < 9\\}$.<br>a) Viết lại tập hợp $B$ dưới dạng đoạn, khoảng hoặc nửa khoảng và biểu diễn tập hợp $B$ lên trục số.<br>b) Xác định tập hợp $A \\setminus B$.",
      svg: "",
      rubric: [
        {
          id: "step1",
          points: 0.25,
          label: "Giải bất phương trình kép -3 <= 2x + 1 < 9 tìm ra -2 <= x < 4",
          keywords: ["-4 <= 2x", "-4 ≤ 2x", "-2 <= x", "-2 ≤ x", "-4 \\le 2x", "-2 \\le x"]
        },
        {
          id: "step2",
          points: 0.25,
          label: "Viết tập hợp B = [-2; 4) và biểu diễn chính xác lên trục số",
          keywords: ["b = [-2; 4)", "b=[-2;4)", "[-2; 4)", "[-2;4)"]
        },
        {
          id: "step3",
          points: 0.25,
          label: "Áp dụng định nghĩa hiệu hai tập hợp: phần tử thuộc A nhưng không thuộc B",
          keywords: ["a \\ b", "a\\b", "a \\setminus b", "thuộc a", "hiệu"]
        },
        {
          id: "step4",
          points: 0.25,
          label: "Kết luận chính xác A \\ B = [-4; -2)",
          keywords: ["[-4; -2)", "[-4;-2)"]
        }
      ],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng (1,0 điểm):</strong>
  <ul>
    <li><strong>a) (0,5 điểm):</strong> Giải bất phương trình kép:
      $$-3 \\le 2x + 1 < 9 \\Leftrightarrow -4 \\le 2x < 8 \\Leftrightarrow -2 \\le x < 4.$$
      Vậy $B = [-2; 4)$. Biểu diễn tập hợp $B$ trên trục số (phần không bị gạch chéo):
      ${SVG_TK1_10_P3_C1_SOL}
    </li>
    <li><strong>b) (0,5 điểm):</strong> Ta có $A = [-4; 2)$ và $B = [-2; 4)$. Tập hợp $A \\setminus B$ gồm các phần tử thuộc $A$ nhưng không thuộc $B$:
      $$A \\setminus B = [-4; 2) \\setminus [-2; 4) = [-4; -2).$$
    </li>
  </ul>
</div>`
    },
    {
      id: 21,
      part: "III",
      grade: "10",
      topic: "Số trung bình, phương sai và độ lệch chuẩn",
      type: "essay",
      maxScore: 1.0,
      question: "Số lượng đơn hàng nông sản sạch đặt mua trực tuyến mỗi ngày của một hợp tác xã tại An Giang trong $6$ ngày liên tiếp được thống kê như sau (đơn vị: đơn hàng):<br><div style=\"text-align:center; font-weight:600; margin:8px 0;\">$20;\\quad 23;\\quad 25;\\quad 25;\\quad 28;\\quad 29.$</div>a) Tính số trung bình của mẫu số liệu trên.<br>b) Tính phương sai và độ lệch chuẩn của mẫu số liệu trên.",
      svg: "",
      rubric: [
        {
          id: "step1",
          points: 0.25,
          label: "Tính đúng số trung bình x̄ = 150/6 = 25 (đơn hàng)",
          keywords: ["x̄ = 25", "\\bar{x} = 25", "= 25", "150/6", "25"]
        },
        {
          id: "step2",
          points: 0.25,
          label: "Viết đúng công thức phương sai s² = 1/6 * tổng (xi - 25)²",
          keywords: ["(20-25)", "(20 - 25)", "25 + 4 + 0", "54/6", "s^2", "s²"]
        },
        {
          id: "step3",
          points: 0.25,
          label: "Tính ra giá trị phương sai s² = 9",
          keywords: ["s^2 = 9", "s² = 9", "s2 = 9", "= 9"]
        },
        {
          id: "step4",
          points: 0.25,
          label: "Tính chính xác độ lệch chuẩn s = √9 = 3 (đơn hàng)",
          keywords: ["s = 3", "s=3", "√9 = 3", "độ lệch chuẩn là 3", "độ lệch chuẩn bằng 3"]
        }
      ],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng (1,0 điểm):</strong>
  <ul>
    <li><strong>a) (0,5 điểm):</strong> Số trung bình của mẫu số liệu ($n = 6$) là:
      $$\\bar{x} = \\dfrac{20 + 23 + 25 + 25 + 28 + 29}{6} = \\dfrac{150}{6} = 25\\text{ (đơn hàng)}.$$
    </li>
    <li><strong>b) (0,5 điểm):</strong> Phương sai của mẫu số liệu là:
      $$s^2 = \\dfrac{1}{6}\\Big[(20 - 25)^2 + (23 - 25)^2 + (25 - 25)^2 + (25 - 25)^2 + (28 - 25)^2 + (29 - 25)^2\\Big] = \\dfrac{25 + 4 + 0 + 0 + 9 + 16}{6} = \\dfrac{54}{6} = 9.$$
      Độ lệch chuẩn của mẫu số liệu là: $s = \\sqrt{s^2} = \\sqrt{9} = 3$ (đơn hàng).
    </li>
  </ul>
</div>`
    },
    {
      id: 22,
      part: "III",
      grade: "10",
      topic: "Đo chiều cao vật thể trong thực tế (Định lí sin)",
      type: "essay",
      maxScore: 1.0,
      question: "Để đo chiều cao $AB$ của một trụ điện gió tại vùng ven biển Đồng bằng sông Cửu Long (với $A$ là chân trụ nằm trên mặt đất bằng phẳng, $B$ là đỉnh trụ), một kỹ sư chọn hai điểm quan sát $C$ và $D$ thẳng hàng với $A$ sao cho $C$ nằm giữa $A$ và $D$, khoảng cách $CD = 50\\text{ m}$. Tại mặt đất, kỹ sư đo được các góc nâng lần lượt là $\\widehat{ACB} = 60^\\circ$ và $\\widehat{ADB} = 45^\\circ$ (tham khảo hình vẽ bên).<br>a) Tính độ dài đoạn thẳng $BC$ (làm tròn kết quả đến hàng phần mười theo đơn vị mét; không làm tròn các kết quả trung gian).<br>b) Tính chiều cao $AB$ của trụ điện gió (làm tròn kết quả đến hàng phần mười theo đơn vị mét).",
      svg: SVG_TK1_10_P3_C3,
      rubric: [
        {
          id: "step1",
          points: 0.25,
          label: "Tính góc CBD = 60° - 45° = 15° (góc ngoài tam giác BCD)",
          keywords: ["15°", "15^\\circ", "cbd = 15", "60 - 45", "60° - 45°"]
        },
        {
          id: "step2",
          points: 0.25,
          label: "Áp dụng định lí sin trong ΔBCD: BC = 50·sin45° / sin15° ≈ 136,6 m",
          keywords: ["136,6", "136.6", "50(√3+1)", "50(\\sqrt{3}+1)", "định lí sin"]
        },
        {
          id: "step3",
          points: 0.25,
          label: "Xét tam giác ABC vuông tại A: AB = BC · sin 60°",
          keywords: ["bc.sin60", "bc * sin", "sin 60", "sin60"]
        },
        {
          id: "step4",
          points: 0.25,
          label: "Tính đúng chiều cao AB = 25(3 + √3) ≈ 118,3 m",
          keywords: ["118,3", "118.3", "25(3+√3)"]
        }
      ],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng (1,0 điểm):</strong>
  <ul>
    <li><strong>a) (0,5 điểm):</strong> Vì $\\widehat{ACB} = 60^\\circ$ là góc ngoài tại đỉnh $C$ của tam giác $BCD$, nên:
      $$\\widehat{CBD} = \\widehat{ACB} - \\widehat{ADB} = 60^\\circ - 45^\\circ = 15^\\circ.$$
      Áp dụng định lí sin trong tam giác $BCD$:
      $$\\dfrac{BC}{\\sin\\widehat{ADB}} = \\dfrac{CD}{\\sin\\widehat{CBD}} \\implies BC = \\dfrac{50\\cdot\\sin 45^\\circ}{\\sin 15^\\circ} = 50(\\sqrt{3} + 1) \\approx 136{,}6\\text{ (m)}.$$
    </li>
    <li><strong>b) (0,5 điểm):</strong> Xét tam giác $ABC$ vuông tại $A$, ta có:
      $$AB = BC\\cdot\\sin\\widehat{ACB} = \\dfrac{50\\cdot\\sin 45^\\circ}{\\sin 15^\\circ}\\cdot\\sin 60^\\circ = 25(3 + \\sqrt{3}) \\approx 118{,}3\\text{ (m)}.$$
      Vậy chiều cao của trụ điện gió xấp xỉ $118{,}3\\text{ m}$.
    </li>
  </ul>
</div>`
    }
  ]
};

// ==================== SVG CHO ĐỀ TOÁN 11 - CK1 - TK1 ====================

const SVG_TK1_11_C12 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" class="tikz-svg" style="max-width: 220px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <!-- Hình vuông 1: A1(30,30), B1(210,30), C1(210,210), D1(30,210) -->
  <polygon points="30,30 210,30 210,210 30,210" fill="rgba(37, 99, 235, 0.05)" stroke="#1e293b" stroke-width="2"/>
  <!-- Hình vuông 2: (120,30), (210,120), (120,210), (30,120) -->
  <polygon points="120,30 210,120 120,210 30,120" fill="rgba(37, 99, 235, 0.08)" stroke="#2563eb" stroke-width="1.8"/>
  <!-- Hình vuông 3: (165,75), (165,165), (75,165), (75,75) -->
  <polygon points="165,75 165,165 75,165 75,75" fill="rgba(14, 165, 233, 0.1)" stroke="#0284c7" stroke-width="1.6"/>
  <!-- Hình vuông 4: (120,75), (165,120), (120,165), (75,120) -->
  <polygon points="120,75 165,120 120,165 75,120" fill="rgba(22, 163, 74, 0.1)" stroke="#16a34a" stroke-width="1.4"/>
  <!-- Hình vuông 5 -->
  <polygon points="142.5,97.5 142.5,142.5 97.5,142.5 97.5,97.5" fill="none" stroke="#dc2626" stroke-width="1.2"/>
  <circle cx="30" cy="30" r="3.5" fill="#1e293b"/><text x="20" y="24" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" text-anchor="end">A₁</text>
  <circle cx="210" cy="30" r="3.5" fill="#1e293b"/><text x="218" y="24" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic">B₁</text>
  <circle cx="210" cy="210" r="3.5" fill="#1e293b"/><text x="218" y="222" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic">C₁</text>
  <circle cx="30" cy="210" r="3.5" fill="#1e293b"/><text x="20" y="222" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" text-anchor="end">D₁</text>
</svg>`;

const SVG_TK1_11_C13 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220" class="tikz-svg" style="max-width: 280px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <!-- Đáy HBH: A(95,130), B(42,190), C(192,190), D(245,130), O(143.5,160), S(128,28) -->
  <!-- Cạnh khuất nét đứt -->
  <line x1="95" y1="130" x2="42" y2="190" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,4"/>
  <line x1="95" y1="130" x2="245" y2="130" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,4"/>
  <line x1="95" y1="130" x2="128" y2="28" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,4"/>
  <line x1="95" y1="130" x2="192" y2="190" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,4"/>
  <line x1="42" y1="190" x2="245" y2="130" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,4"/>
  <!-- Giao tuyến SO -->
  <line x1="128" y1="28" x2="143.5" y2="160" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
  <!-- Cạnh nhìn thấy nét liền -->
  <line x1="42" y1="190" x2="192" y2="190" stroke="#1e293b" stroke-width="2"/>
  <line x1="192" y1="190" x2="245" y2="130" stroke="#1e293b" stroke-width="2"/>
  <line x1="128" y1="28" x2="42" y2="190" stroke="#1e293b" stroke-width="2"/>
  <line x1="128" y1="28" x2="192" y2="190" stroke="#1e293b" stroke-width="2"/>
  <line x1="128" y1="28" x2="245" y2="130" stroke="#1e293b" stroke-width="2"/>
  <!-- Đỉnh -->
  <circle cx="128" cy="28" r="3.8" fill="#2563eb"/><text x="128" y="18" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="middle" fill="#2563eb">S</text>
  <circle cx="95" cy="130" r="3.3" fill="#1e293b"/><text x="82" y="128" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="end">A</text>
  <circle cx="42" cy="190" r="3.5" fill="#1e293b"/><text x="31" y="202" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="end">B</text>
  <circle cx="192" cy="190" r="3.5" fill="#1e293b"/><text x="200" y="204" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic">C</text>
  <circle cx="245" cy="130" r="3.5" fill="#1e293b"/><text x="255" y="133" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic">D</text>
  <circle cx="143.5" cy="160" r="3.5" fill="#dc2626"/><text x="143" y="177" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="middle" fill="#dc2626">O</text>
</svg>`;

const SVG_TK1_11_C14 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 215" class="tikz-svg" style="max-width: 280px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <!-- Đáy hình thang AD // BC: A(42,140), D(258,140), B(88,188), C(196,188), S(130,28) -->
  <line x1="42" y1="140" x2="258" y2="140" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,4"/>
  <line x1="42" y1="140" x2="88" y2="188" stroke="#1e293b" stroke-width="2"/>
  <line x1="88" y1="188" x2="196" y2="188" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="196" y1="188" x2="258" y2="140" stroke="#1e293b" stroke-width="2"/>
  <line x1="130" y1="28" x2="42" y2="140" stroke="#1e293b" stroke-width="2"/>
  <line x1="130" y1="28" x2="88" y2="188" stroke="#1e293b" stroke-width="2"/>
  <line x1="130" y1="28" x2="196" y2="188" stroke="#1e293b" stroke-width="2"/>
  <line x1="130" y1="28" x2="258" y2="140" stroke="#1e293b" stroke-width="2"/>
  <circle cx="130" cy="28" r="3.8" fill="#dc2626"/><text x="130" y="18" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="middle" fill="#dc2626">S</text>
  <circle cx="42" cy="140" r="3.5" fill="#1e293b"/><text x="30" y="143" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="end">A</text>
  <circle cx="88" cy="188" r="3.5" fill="#1e293b"/><text x="80" y="203" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="end">B</text>
  <circle cx="196" cy="188" r="3.5" fill="#1e293b"/><text x="204" y="203" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic">C</text>
  <circle cx="258" cy="140" r="3.5" fill="#1e293b"/><text x="268" y="143" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic">D</text>
</svg>`;

// 4 hình biểu diễn lăng trụ ABC.A'B'C' cho Câu 15 (chỉ Hình B đúng: AC nét đứt, mọi cạnh khác nét liền)
const SVG_TK1_11_C15_A = `<svg viewBox="0 0 140 120" width="132" height="112" style="display:inline-block; vertical-align:middle; margin: 4px; background:#fff; border:1px solid #e2e8f0; border-radius:6px;">
  <line x1="22" y1="88" x2="62" y2="106" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="62" y1="106" x2="112" y2="88" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="22" y1="88" x2="112" y2="88" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="34" y1="22" x2="74" y2="40" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="74" y1="40" x2="124" y2="22" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="34" y1="22" x2="124" y2="22" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="22" y1="88" x2="34" y2="22" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="62" y1="106" x2="74" y2="40" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="112" y1="88" x2="124" y2="22" stroke="#1e293b" stroke-width="1.8"/>
  <text x="10" y="92" font-family="Times New Roman, serif" font-size="11" font-style="italic">A</text>
  <text x="62" y="117" font-family="Times New Roman, serif" font-size="11" font-style="italic" text-anchor="middle">B</text>
  <text x="116" y="92" font-family="Times New Roman, serif" font-size="11" font-style="italic">C</text>
  <text x="20" y="20" font-family="Times New Roman, serif" font-size="11" font-style="italic">A'</text>
  <text x="76" y="34" font-family="Times New Roman, serif" font-size="11" font-style="italic">B'</text>
  <text x="125" y="20" font-family="Times New Roman, serif" font-size="11" font-style="italic">C'</text>
</svg>`;

const SVG_TK1_11_C15_B = `<svg viewBox="0 0 140 120" width="132" height="112" style="display:inline-block; vertical-align:middle; margin: 4px; background:#fff; border:1px solid #e2e8f0; border-radius:6px;">
  <line x1="22" y1="88" x2="62" y2="106" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="62" y1="106" x2="112" y2="88" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="22" y1="88" x2="112" y2="88" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,3"/>
  <line x1="34" y1="22" x2="74" y2="40" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="74" y1="40" x2="124" y2="22" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="34" y1="22" x2="124" y2="22" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="22" y1="88" x2="34" y2="22" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="62" y1="106" x2="74" y2="40" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="112" y1="88" x2="124" y2="22" stroke="#1e293b" stroke-width="1.8"/>
  <text x="10" y="92" font-family="Times New Roman, serif" font-size="11" font-style="italic">A</text>
  <text x="62" y="117" font-family="Times New Roman, serif" font-size="11" font-style="italic" text-anchor="middle">B</text>
  <text x="116" y="92" font-family="Times New Roman, serif" font-size="11" font-style="italic">C</text>
  <text x="20" y="20" font-family="Times New Roman, serif" font-size="11" font-style="italic">A'</text>
  <text x="76" y="34" font-family="Times New Roman, serif" font-size="11" font-style="italic">B'</text>
  <text x="125" y="20" font-family="Times New Roman, serif" font-size="11" font-style="italic">C'</text>
</svg>`;

const SVG_TK1_11_C15_C = `<svg viewBox="0 0 140 120" width="132" height="112" style="display:inline-block; vertical-align:middle; margin: 4px; background:#fff; border:1px solid #e2e8f0; border-radius:6px;">
  <line x1="22" y1="88" x2="62" y2="106" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="62" y1="106" x2="112" y2="88" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="22" y1="88" x2="112" y2="88" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,3"/>
  <line x1="34" y1="22" x2="74" y2="40" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="74" y1="40" x2="124" y2="22" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="34" y1="22" x2="124" y2="22" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,3"/>
  <line x1="22" y1="88" x2="34" y2="22" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="62" y1="106" x2="74" y2="40" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,3"/>
  <line x1="112" y1="88" x2="124" y2="22" stroke="#1e293b" stroke-width="1.8"/>
  <text x="10" y="92" font-family="Times New Roman, serif" font-size="11" font-style="italic">A</text>
  <text x="62" y="117" font-family="Times New Roman, serif" font-size="11" font-style="italic" text-anchor="middle">B</text>
  <text x="116" y="92" font-family="Times New Roman, serif" font-size="11" font-style="italic">C</text>
  <text x="20" y="20" font-family="Times New Roman, serif" font-size="11" font-style="italic">A'</text>
  <text x="76" y="34" font-family="Times New Roman, serif" font-size="11" font-style="italic">B'</text>
  <text x="125" y="20" font-family="Times New Roman, serif" font-size="11" font-style="italic">C'</text>
</svg>`;

const SVG_TK1_11_C15_D = `<svg viewBox="0 0 140 120" width="132" height="112" style="display:inline-block; vertical-align:middle; margin: 4px; background:#fff; border:1px solid #e2e8f0; border-radius:6px;">
  <line x1="22" y1="88" x2="62" y2="106" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,3"/>
  <line x1="62" y1="106" x2="112" y2="88" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,3"/>
  <line x1="22" y1="88" x2="112" y2="88" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="34" y1="22" x2="74" y2="40" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="74" y1="40" x2="124" y2="22" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="34" y1="22" x2="124" y2="22" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="22" y1="88" x2="34" y2="22" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="62" y1="106" x2="74" y2="40" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="112" y1="88" x2="124" y2="22" stroke="#1e293b" stroke-width="1.8"/>
  <text x="10" y="92" font-family="Times New Roman, serif" font-size="11" font-style="italic">A</text>
  <text x="62" y="117" font-family="Times New Roman, serif" font-size="11" font-style="italic" text-anchor="middle">B</text>
  <text x="116" y="92" font-family="Times New Roman, serif" font-size="11" font-style="italic">C</text>
  <text x="20" y="20" font-family="Times New Roman, serif" font-size="11" font-style="italic">A'</text>
  <text x="76" y="34" font-family="Times New Roman, serif" font-size="11" font-style="italic">B'</text>
  <text x="125" y="20" font-family="Times New Roman, serif" font-size="11" font-style="italic">C'</text>
</svg>`;

const SVG_TK1_11_P2_C2 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 230" class="tikz-svg" style="max-width: 295px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <!-- S(130,28), A(95,126), B(42,190), C(200,190), D(253,126), O(147.5,158) -->
  <!-- M=mid(SA)=(112.5,77), N=mid(SD)=(191.5,77), P=mid(BC)=(121,190), G=centroid(SBC)=(124,136) -->
  <line x1="95" y1="126" x2="42" y2="190" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,4"/>
  <line x1="95" y1="126" x2="253" y2="126" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,4"/>
  <line x1="95" y1="126" x2="130" y2="28" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,4"/>
  <line x1="95" y1="126" x2="200" y2="190" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>
  <line x1="42" y1="190" x2="253" y2="126" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- M, N, O mặt phẳng (OMN) nét đứt -->
  <polygon points="147.5,158 112.5,77 191.5,77" fill="rgba(37, 99, 235, 0.12)" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4,3"/>
  <!-- SP trên mặt SBC -->
  <line x1="130" y1="28" x2="121" y2="190" stroke="#16a34a" stroke-width="1.4"/>
  <!-- Cạnh ngoài nét liền -->
  <line x1="42" y1="190" x2="200" y2="190" stroke="#1e293b" stroke-width="2"/>
  <line x1="200" y1="190" x2="253" y2="126" stroke="#1e293b" stroke-width="2"/>
  <line x1="130" y1="28" x2="42" y2="190" stroke="#1e293b" stroke-width="2"/>
  <line x1="130" y1="28" x2="200" y2="190" stroke="#1e293b" stroke-width="2"/>
  <line x1="130" y1="28" x2="253" y2="126" stroke="#1e293b" stroke-width="2"/>
  <!-- Điểm & nhãn -->
  <circle cx="130" cy="28" r="3.8" fill="#0f172a"/><text x="130" y="18" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="middle">S</text>
  <circle cx="95" cy="126" r="3.2" fill="#0f172a"/><text x="82" y="124" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="end">A</text>
  <circle cx="42" cy="190" r="3.5" fill="#0f172a"/><text x="31" y="202" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="end">B</text>
  <circle cx="200" cy="190" r="3.5" fill="#0f172a"/><text x="208" y="202" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic">C</text>
  <circle cx="253" cy="126" r="3.5" fill="#0f172a"/><text x="263" y="129" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic">D</text>
  <circle cx="147.5" cy="158" r="3.3" fill="#2563eb"/><text x="157" y="166" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" fill="#2563eb">O</text>
  <circle cx="112.5" cy="77" r="3.5" fill="#2563eb"/><text x="98" y="75" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" text-anchor="end" fill="#2563eb">M</text>
  <circle cx="191.5" cy="77" r="3.5" fill="#2563eb"/><text x="202" y="75" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" fill="#2563eb">N</text>
  <circle cx="121" cy="190" r="3.5" fill="#16a34a"/><text x="121" y="208" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" text-anchor="middle" fill="#16a34a">P</text>
  <circle cx="124" cy="136" r="3.8" fill="#dc2626"/><text x="135" y="139" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" fill="#dc2626">G</text>
</svg>`;

const SVG_TK1_11_P3_C3 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 225" class="tikz-svg" style="max-width: 295px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <!-- Đáy hình thang AB // CD, AB=2CD: A(42,140), B(262,140), I=mid(AB)=(152,140), D(82,190), C(192,190) -->
  <!-- O = AC cap BD: A(42,140)->C(192,190), B(262,140)->D(82,190) => O(142,173.3) -->
  <!-- S(118,28), K on SB with KB = 2KS => K = (118 + (262-118)/3, 28 + (140-28)/3) = (166, 65.3) -->
  <line x1="42" y1="140" x2="262" y2="140" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,4"/>
  <line x1="42" y1="140" x2="192" y2="190" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,4"/>
  <line x1="262" y1="140" x2="82" y2="190" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,4"/>
  <line x1="152" y1="140" x2="192" y2="190" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,4"/>
  <line x1="142" y1="173" x2="166" y2="65" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
  <!-- Nét liền -->
  <line x1="42" y1="140" x2="82" y2="190" stroke="#1e293b" stroke-width="2"/>
  <line x1="82" y1="190" x2="192" y2="190" stroke="#1e293b" stroke-width="2"/>
  <line x1="192" y1="190" x2="262" y2="140" stroke="#1e293b" stroke-width="2"/>
  <line x1="118" y1="28" x2="42" y2="140" stroke="#1e293b" stroke-width="2"/>
  <line x1="118" y1="28" x2="82" y2="190" stroke="#1e293b" stroke-width="2"/>
  <line x1="118" y1="28" x2="192" y2="190" stroke="#1e293b" stroke-width="2"/>
  <line x1="118" y1="28" x2="262" y2="140" stroke="#1e293b" stroke-width="2"/>
  <!-- Nhãn -->
  <circle cx="118" cy="28" r="3.8" fill="#0f172a"/><text x="118" y="18" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="middle">S</text>
  <circle cx="42" cy="140" r="3.5" fill="#0f172a"/><text x="30" y="143" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="end">A</text>
  <circle cx="262" cy="140" r="3.5" fill="#0f172a"/><text x="272" y="143" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic">B</text>
  <circle cx="192" cy="190" r="3.5" fill="#0f172a"/><text x="200" y="205" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic">C</text>
  <circle cx="82" cy="190" r="3.5" fill="#0f172a"/><text x="74" y="205" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="end">D</text>
  <circle cx="152" cy="140" r="3.5" fill="#2563eb"/><text x="155" y="132" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" fill="#2563eb">I</text>
  <circle cx="142" cy="173" r="3.5" fill="#dc2626"/><text x="139" y="186" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" text-anchor="middle" fill="#dc2626">O</text>
  <circle cx="166" cy="65" r="3.8" fill="#dc2626"/><text x="176" y="61" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" fill="#dc2626">K</text>
</svg>`;

// ==================== ĐỀ TOÁN 11 - ÔN TẬP CUỐI KÌ I (MÃ ĐỀ: TK1) ====================
const EXAM_11_CK1_TK1 = {
  id: "11_CK1_TK1",
  config: {
    title: "Đề Ôn Tập Cuối Kì I - Mã Đề TK1 (Toán 11)",
    school: "Trường THPT Nguyễn Văn Thoại - Sở GD&ĐT An Giang",
    schoolYear: "2026 - 2027",
    teacher: "ThS. Lương Thanh Sáng (Tổ trưởng chuyên môn)",
    timeLimitMinutes: 90,
    totalQuestions: 22,
    maxScore: 10.0,
    grade: "11",
    modes: {
      all: { time: 90, label: "90 phút (Cả đề thi: 22 câu - 10.0 điểm)", count: 22 },
      part1: { time: 45, label: "45 phút (Phần I: 16 câu trắc nghiệm - 4.0 điểm)", count: 16 },
      part2: { time: 25, label: "25 phút (Phần II: 3 câu Đúng / Sai - 3.0 điểm)", count: 3 },
      part3: { time: 20, label: "20 phút (Phần III: 3 câu Tự luận - 3.0 điểm)", count: 3 }
    }
  },

  part1: [
    {
      id: 1,
      part: "I",
      grade: "11",
      topic: "Giá trị lượng giác của góc lượng giác",
      question: "Cho góc lượng giác $\\alpha = \\dfrac{11\\pi}{6}$. Giá trị của $\\sin\\alpha$ bằng",
      svg: "",
      options: [
        { id: "A", text: "$\\dfrac{1}{2}$." },
        { id: "B", text: "$-\\dfrac{1}{2}$." },
        { id: "C", text: "$\\dfrac{\\sqrt{3}}{2}$." },
        { id: "D", text: "$-\\dfrac{\\sqrt{3}}{2}$." }
      ],
      correctAnswer: "B",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Ta có $\\sin\\dfrac{11\\pi}{6} = \\sin\\left(2\\pi - \\dfrac{\\pi}{6}\\right) = -\\sin\\dfrac{\\pi}{6} = -\\dfrac{1}{2}$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn B.</strong></p>
</div>`
    },
    {
      id: 2,
      part: "I",
      grade: "11",
      topic: "Tính chẵn lẻ của hàm số lượng giác",
      question: "Hàm số nào sau đây là hàm số chẵn trên tập xác định của nó?",
      svg: "",
      options: [
        { id: "A", text: "$y = \\sin x$." },
        { id: "B", text: "$y = \\tan x$." },
        { id: "C", text: "$y = \\cos 2x$." },
        { id: "D", text: "$y = \\cot x$." }
      ],
      correctAnswer: "C",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Hàm số $y = \\cos 2x$ có tập xác định $D = \\mathbb{R}$ là tập đối xứng, và với mọi $x \\in \\mathbb{R}$ ta có $f(-x) = \\cos(-2x) = \\cos 2x = f(x)$ nên là hàm số chẵn (các hàm $\\sin x, \\tan x, \\cot x$ đều là hàm số lẻ).</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn C.</strong></p>
</div>`
    },
    {
      id: 3,
      part: "I",
      grade: "11",
      topic: "Công thức cộng lượng giác",
      question: "Với mọi góc lượng giác $\\alpha$ và $\\beta$, đẳng thức nào sau đây đúng?",
      svg: "",
      options: [
        { id: "A", text: "$\\cos(\\alpha - \\beta) = \\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta$." },
        { id: "B", text: "$\\cos(\\alpha - \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$." },
        { id: "C", text: "$\\sin(\\alpha - \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta$." },
        { id: "D", text: "$\\cos 2\\alpha = \\sin^2\\alpha - \\cos^2\\alpha$." }
      ],
      correctAnswer: "A",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Theo công thức cộng lượng giác: $\\cos(\\alpha - \\beta) = \\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta$. (Phương án D sai vì $\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha$).</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn A.</strong></p>
</div>`
    },
    {
      id: 4,
      part: "I",
      grade: "11",
      topic: "Công thức nghiệm phương trình lượng giác cơ bản",
      question: "Nghiệm của phương trình $\\cos x = \\cos\\alpha$ (với $k \\in \\mathbb{Z}$) là",
      svg: "",
      options: [
        { id: "A", text: "$x = \\alpha + k\\pi$." },
        { id: "B", text: "$x = \\alpha + k2\\pi$ hoặc $x = \\pi - \\alpha + k2\\pi$." },
        { id: "C", text: "$x = \\pm\\alpha + k2\\pi$." },
        { id: "D", text: "$x = \\pm\\alpha + k\\pi$." }
      ],
      correctAnswer: "C",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Phương trình lượng giác cơ bản $\\cos x = \\cos\\alpha$ có các nghiệm là $x = \\pm\\alpha + k2\\pi\\ (k \\in \\mathbb{Z})$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn C.</strong></p>
</div>`
    },
    {
      id: 5,
      part: "I",
      grade: "11",
      topic: "Phương trình lượng giác sin x = m",
      question: "Tất cả các nghiệm của phương trình $\\sin x = \\dfrac{\\sqrt{3}}{2}$ (với $k \\in \\mathbb{Z}$) là",
      svg: "",
      options: [
        { id: "A", text: "$x = \\dfrac{\\pi}{3} + k2\\pi$ hoặc $x = \\dfrac{2\\pi}{3} + k2\\pi$." },
        { id: "B", text: "$x = \\pm\\dfrac{\\pi}{3} + k2\\pi$." },
        { id: "C", text: "$x = \\dfrac{\\pi}{6} + k2\\pi$ hoặc $x = \\dfrac{5\\pi}{6} + k2\\pi$." },
        { id: "D", text: "$x = \\dfrac{\\pi}{3} + k\\pi$ hoặc $x = \\dfrac{2\\pi}{3} + k\\pi$." }
      ],
      correctAnswer: "A",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Ta có $\\sin x = \\dfrac{\\sqrt{3}}{2} \\Leftrightarrow \\sin x = \\sin\\dfrac{\\pi}{3} \\Leftrightarrow x = \\dfrac{\\pi}{3} + k2\\pi$ hoặc $x = \\pi - \\dfrac{\\pi}{3} + k2\\pi = \\dfrac{2\\pi}{3} + k2\\pi\\ (k \\in \\mathbb{Z})$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn A.</strong></p>
</div>`
    },
    {
      id: 6,
      part: "I",
      grade: "11",
      topic: "Ứng dụng hàm số lượng giác vào thực tế (Thủy triều ĐBSCL)",
      question: "Tại một trạm quan trắc ven biển Đồng bằng sông Cửu Long, mực nước thủy triều $h(t)$ (đơn vị: mét) tại thời điểm $t$ giờ ($0 \\le t < 24$, tính từ $0$ giờ sáng) được mô hình hóa bởi hàm số $h(t) = 1{,}6 + 0{,}8\\sin\\left(\\dfrac{\\pi t}{6} - \\dfrac{\\pi}{3}\\right)$. Tàu cá chỉ cập cảng an toàn khi mực nước không thấp hơn $2\\text{ m}$. Tổng thời gian tàu cá cập cảng an toàn trong ngày đó bằng",
      svg: "",
      options: [
        { id: "A", text: "$4$ giờ." },
        { id: "B", text: "$6$ giờ." },
        { id: "C", text: "$8$ giờ." },
        { id: "D", text: "$12$ giờ." }
      ],
      correctAnswer: "C",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Tàu cá cập cảng an toàn khi:</p>
  $$h(t) \\ge 2 \\Leftrightarrow 1{,}6 + 0{,}8\\sin\\left(\\dfrac{\\pi t}{6} - \\dfrac{\\pi}{3}\\right) \\ge 2 \\Leftrightarrow \\sin\\left(\\dfrac{\\pi t}{6} - \\dfrac{\\pi}{3}\\right) \\ge \\dfrac{1}{2}.$$
  $$\\Leftrightarrow \\dfrac{\\pi}{6} + k2\\pi \\le \\dfrac{\\pi t}{6} - \\dfrac{\\pi}{3} \\le \\dfrac{5\\pi}{6} + k2\\pi \\Leftrightarrow 3 + 12k \\le t \\le 7 + 12k\\ (k \\in \\mathbb{Z}).$$
  <p>Trong một ngày với $t \\in [0; 24)$: với $k = 0$ được $3 \\le t \\le 7$ ($4$ giờ); với $k = 1$ được $15 \\le t \\le 19$ ($4$ giờ). Tổng thời gian là $4 + 4 = 8$ giờ.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn C.</strong></p>
</div>`
    },
    {
      id: 7,
      part: "I",
      grade: "11",
      topic: "Tính tăng, giảm của dãy số",
      question: "Trong các dãy số sau, dãy số nào là dãy số giảm?",
      svg: "",
      options: [
        { id: "A", text: "$1;\\; 3;\\; 5;\\; 7;\\; 9;\\; \\dots$" },
        { id: "B", text: "$2;\\; -4;\\; 8;\\; -16;\\; 32;\\; \\dots$" },
        { id: "C", text: "$1;\\; \\dfrac{1}{2};\\; \\dfrac{1}{4};\\; \\dfrac{1}{8};\\; \\dfrac{1}{16};\\; \\dots$" },
        { id: "D", text: "$3;\\; 3;\\; 3;\\; 3;\\; 3;\\; \\dots$" }
      ],
      correctAnswer: "C",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Dãy số $1;\\; \\dfrac{1}{2};\\; \\dfrac{1}{4};\\; \\dfrac{1}{8};\\; \\dfrac{1}{16};\\; \\dots$ có $u_{n+1} < u_n$ với mọi $n \\ge 1$ nên là dãy số giảm. (A là dãy tăng, B đan dấu không tăng không giảm, D là dãy không đổi).</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn C.</strong></p>
</div>`
    },
    {
      id: 8,
      part: "I",
      grade: "11",
      topic: "Công sai của cấp số cộng",
      question: "Cho cấp số cộng $(u_n)$ có $u_1 = 5$ và $u_2 = -2$. Công sai $d$ của cấp số cộng đã cho bằng",
      svg: "",
      options: [
        { id: "A", text: "$7$." },
        { id: "B", text: "$-7$." },
        { id: "C", text: "$3$." },
        { id: "D", text: "$-\\dfrac{2}{5}$." }
      ],
      correctAnswer: "B",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Công sai của cấp số cộng là $d = u_2 - u_1 = -2 - 5 = -7$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn B.</strong></p>
</div>`
    },
    {
      id: 9,
      part: "I",
      grade: "11",
      topic: "Tổng cấp số cộng trong bài toán thực tế (Giàn rau thủy canh)",
      question: "Một hệ thống giàn trồng rau thủy canh công nghệ cao gồm $15$ tầng từ trên xuống dưới. Tầng trên cùng đặt $12$ khay rau; từ tầng thứ hai trở đi, mỗi tầng phía dưới đặt nhiều hơn tầng liền trên đúng $4$ khay rau. Tổng số khay rau của cả hệ thống giàn đó là",
      svg: "",
      options: [
        { id: "A", text: "$600$ khay." },
        { id: "B", text: "$570$ khay." },
        { id: "C", text: "$630$ khay." },
        { id: "D", text: "$540$ khay." }
      ],
      correctAnswer: "A",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Số khay rau mỗi tầng lập thành một cấp số cộng gồm $15$ số hạng với $u_1 = 12, d = 4$:</p>
  $$S_{15} = \\dfrac{15}{2}\\big[2u_1 + (15 - 1)d\\big] = \\dfrac{15}{2}\\big(2\\cdot 12 + 14\\cdot 4\\big) = \\dfrac{15}{2}\\cdot 80 = 600\\text{ (khay)}.$$
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn A.</strong></p>
</div>`
    },
    {
      id: 10,
      part: "I",
      grade: "11",
      topic: "Giới hạn của dãy số",
      question: "Khẳng định nào sau đây <strong>sai</strong>?",
      svg: "",
      options: [
        { id: "A", text: "$\\lim\\dfrac{1}{n^3} = 0$." },
        { id: "B", text: "$\\lim\\left(\\dfrac{3}{4}\\right)^n = 0$." },
        { id: "C", text: "$\\lim c = c\\ (c \\in \\mathbb{R})$." },
        { id: "D", text: "$\\lim\\left(-\\dfrac{5}{4}\\right)^n = 0$." }
      ],
      correctAnswer: "D",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Công thức $\\lim q^n = 0$ chỉ đúng khi $|q| < 1$. Vì $\\left|-\\dfrac{5}{4}\\right| = \\dfrac{5}{4} > 1$ nên khẳng định $\\lim\\left(-\\dfrac{5}{4}\\right)^n = 0$ là sai.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn D.</strong></p>
</div>`
    },
    {
      id: 11,
      part: "I",
      grade: "11",
      topic: "Giới hạn của hàm số tại một điểm",
      question: "Giá trị của $\\lim\\limits_{x \\to -1}\\dfrac{x^2 - 3x + 2}{x + 3}$ bằng",
      svg: "",
      options: [
        { id: "A", text: "$1$." },
        { id: "B", text: "$2$." },
        { id: "C", text: "$3$." },
        { id: "D", text: "$0$." }
      ],
      correctAnswer: "C",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Hàm số xác định tại $x = -1$ nên:</p>
  $$\\lim\\limits_{x \\to -1}\\dfrac{x^2 - 3x + 2}{x + 3} = \\dfrac{(-1)^2 - 3(-1) + 2}{-1 + 3} = \\dfrac{6}{2} = 3.$$
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn C.</strong></p>
</div>`
    },
    {
      id: 12,
      part: "I",
      grade: "11",
      topic: "Tổng của cấp số nhân lùi vô hạn",
      question: "Một kiến trúc sư thiết kế họa tiết trang trí mặt tiền tòa nhà gồm vô hạn các hình vuông lồng nhau. Hình vuông thứ nhất $A_1B_1C_1D_1$ có cạnh bằng $4\\text{ m}$. Nối trung điểm bốn cạnh của hình vuông thứ nhất ta được hình vuông thứ hai $A_2B_2C_2D_2$; cứ tiếp tục quá trình đó đến vô hạn (tham khảo hình vẽ bên). Tổng diện tích của tất cả các hình vuông đó bằng",
      svg: SVG_TK1_11_C12,
      options: [
        { id: "A", text: "$24\\text{ m}^2$." },
        { id: "B", text: "$32\\text{ m}^2$." },
        { id: "C", text: "$48\\text{ m}^2$." },
        { id: "D", text: "$64\\text{ m}^2$." }
      ],
      correctAnswer: "B",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Hình vuông thứ nhất có cạnh $a_1 = 4\\text{ m} \\Rightarrow S_1 = 4^2 = 16\\text{ m}^2$. Mỗi lần nối trung điểm bốn cạnh, diện tích giảm đi một nửa nên dãy diện tích $(S_n)$ là cấp số nhân lùi vô hạn có $S_1 = 16, q = \\dfrac{1}{2}$.</p>
  $$S = \\dfrac{S_1}{1 - q} = \\dfrac{16}{1 - \\dfrac{1}{2}} = 32\\text{ m}^2.$$
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn B.</strong></p>
</div>`
    },
    {
      id: 13,
      part: "I",
      grade: "11",
      topic: "Giao tuyến của hai mặt phẳng trong không gian",
      question: "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$ (như hình vẽ bên). Giao tuyến của hai mặt phẳng $(SAC)$ và $(SBD)$ là đường thẳng nào sau đây?",
      svg: SVG_TK1_11_C13,
      options: [
        { id: "A", text: "$SO$." },
        { id: "B", text: "$SA$." },
        { id: "C", text: "$SC$." },
        { id: "D", text: "$AC$." }
      ],
      correctAnswer: "A",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Vì $O = AC \\cap BD$ nên $O \\in AC \\subset (SAC)$ và $O \\in BD \\subset (SBD)$. Lại có $S$ là điểm chung thứ hai của $(SAC)$ và $(SBD)$. Do đó giao tuyến là đường thẳng $SO$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn A.</strong></p>
</div>`
    },
    {
      id: 14,
      part: "I",
      grade: "11",
      topic: "Đường thẳng song song với mặt phẳng",
      question: "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với $AD \\parallel BC$ (như hình vẽ bên). Đường thẳng $BC$ song song với mặt phẳng nào sau đây?",
      svg: SVG_TK1_11_C14,
      options: [
        { id: "A", text: "$(SAB)$." },
        { id: "B", text: "$(SAD)$." },
        { id: "C", text: "$(SCD)$." },
        { id: "D", text: "$(ABCD)$." }
      ],
      correctAnswer: "B",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Ta có $BC \\not\\subset (SAD)$, $AD \\subset (SAD)$ và $BC \\parallel AD$ (do đáy $ABCD$ là hình thang). Suy ra $BC \\parallel (SAD)$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn B.</strong></p>
</div>`
    },
    {
      id: 15,
      part: "I",
      grade: "11",
      topic: "Quy tắc vẽ hình biểu diễn của hình lăng trụ tam giác",
      question: "Hình vẽ nào dưới đây biểu diễn <strong>đúng</strong> quy tắc vẽ hình biểu diễn của hình lăng trụ tam giác $ABC.A'B'C'$ (nét liền cho cạnh nhìn thấy, nét đứt cho cạnh bị che khuất)?",
      svg: "",
      options: [
        { id: "A", text: SVG_TK1_11_C15_A },
        { id: "B", text: SVG_TK1_11_C15_B },
        { id: "C", text: SVG_TK1_11_C15_C },
        { id: "D", text: SVG_TK1_11_C15_D }
      ],
      correctAnswer: "B",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Quan sát hình lăng trụ tam giác $ABC.A'B'C'$ theo góc nhìn từ trên xuống và từ trước vào: mặt đáy trên $A'B'C'$ cùng các mặt bên $ABB'A', BCC'B'$ đều nhìn thấy nên các cạnh $A'B', B'C', A'C', AA', BB', CC', AB, BC$ vẽ nét liền; riêng cạnh $AC$ ở đáy dưới phía sau bị che khuất nên phải vẽ nét đứt. Do đó chỉ có hình B vẽ đúng quy tắc.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn B.</strong></p>
</div>`
    },
    {
      id: 16,
      part: "I",
      grade: "11",
      topic: "Tứ phân vị thứ ba Q3 của mẫu số liệu ghép nhóm",
      question: "Để phân loại chi tiêu của khách hàng nhằm phát hành thẻ thành viên ưu đãi, một siêu thị tại An Giang thống kê hóa đơn mua sắm (đơn vị: nghìn đồng) của $80$ khách hàng vào cuối tuần thành bảng sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:650px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:8px;\">Mức chi tiêu (nghìn đồng)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[100; 200)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[200; 300)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[300; 400)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[400; 500)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[500; 600)</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:8px; font-weight:700;\">Số khách hàng</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">10</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">18</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">28</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">16</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">8</td></tr></table></div>Siêu thị tặng phiếu ưu đãi cho $25\\%$ khách hàng có mức chi tiêu cao nhất. Ngưỡng chi tiêu tối thiểu (tính theo tứ phân vị thứ ba $Q_3$) để nhận phiếu ưu đãi đó là",
      svg: "",
      options: [
        { id: "A", text: "$371$ nghìn đồng." },
        { id: "B", text: "$425$ nghìn đồng." },
        { id: "C", text: "$415$ nghìn đồng." },
        { id: "D", text: "$385$ nghìn đồng." }
      ],
      correctAnswer: "B",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Cỡ mẫu $n = 10 + 18 + 28 + 16 + 8 = 80$. Tần số tích lũy lần lượt là $10;\\; 28;\\; 56;\\; 72;\\; 80$.</p>
  <p>Vị trí của $Q_3$ là $\\dfrac{3n}{4} = \\dfrac{3\\cdot 80}{4} = 60$. Vì $56 < 60 \\le 72$ nên nhóm chứa $Q_3$ là $[400; 500)$:</p>
  $$Q_3 = 400 + \\dfrac{60 - 56}{16}\\cdot(500 - 400) = 400 + \\dfrac{4}{16}\\cdot 100 = 425\\text{ (nghìn đồng)}.$$
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn B.</strong></p>
</div>`
    }
  ],

  part2: [
    {
      id: 17,
      part: "II",
      grade: "11",
      topic: "Các số đặc trưng đo xu thế trung tâm mẫu số liệu ghép nhóm",
      question: "Một trường THPT khảo sát thời gian tự học tại nhà mỗi ngày (đơn vị: phút) của $80$ học sinh khối 11 và thu được bảng tần số ghép nhóm sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:650px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:8px;\">Thời gian (phút)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[30; 60)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[60; 90)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[90; 120)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[120; 150)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[150; 180)</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:8px; font-weight:700;\">Số học sinh</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">16</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">28</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">20</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">8</td></tr></table></div>Xét tính đúng sai của các khẳng định sau:",
      svg: "",
      items: [
        {
          id: "a",
          text: "Giá trị đại diện của nhóm $[90; 120)$ là $105$ và độ dài của mỗi nhóm bằng $30$.",
          correct: true,
          explanation: "Đúng. Giá trị đại diện là $(90 + 120)/2 = 105$, độ dài $h = 120 - 90 = 30$."
        },
        {
          id: "b",
          text: "Tần số tích lũy của nhóm $[120; 150)$ bằng $52$.",
          correct: false,
          explanation: "Sai. $cf_4 = 8 + 16 + 28 + 20 = 72 \\ne 52$ ($52$ là $cf_3$)."
        },
        {
          id: "c",
          text: "Mốt của mẫu số liệu ghép nhóm trên bằng $108$.",
          correct: true,
          explanation: "Đúng. $M_o = 90 + \\dfrac{28 - 16}{(28 - 16) + (28 - 20)}\\cdot 30 = 90 + \\dfrac{12}{20}\\cdot 30 = 108$."
        },
        {
          id: "d",
          text: "Tứ phân vị thứ ba của mẫu số liệu ghép nhóm trên bằng $135$.",
          correct: false,
          explanation: "Sai. $Q_3 = 120 + \\dfrac{60 - 52}{20}\\cdot 30 = 132 \\ne 135$."
        }
      ],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Cỡ mẫu $n = 80$, tần số tích lũy các nhóm lần lượt: $cf_1 = 8;\\; cf_2 = 24;\\; cf_3 = 52;\\; cf_4 = 72;\\; cf_5 = 80$.</p>
  <ul>
    <li><strong>a) Đúng:</strong> Giá trị đại diện nhóm $[90; 120)$ là $\\dfrac{90 + 120}{2} = 105$; độ dài mỗi nhóm $h = 30$.</li>
    <li><strong>b) Sai:</strong> Tần số tích lũy nhóm $[120; 150)$ là $cf_4 = 72$ ($52$ là của nhóm $[90; 120)$).</li>
    <li><strong>c) Đúng:</strong> Nhóm có tần số lớn nhất là $[90; 120)$ ($n_m = 28, n_{m-1} = 16, n_{m+1} = 20$): $M_o = 90 + \\dfrac{28 - 16}{12 + 8}\\cdot 30 = 108$.</li>
    <li><strong>d) Sai:</strong> Vị trí $Q_3$ là $\\dfrac{3n}{4} = 60 \\in [120; 150) \\Rightarrow Q_3 = 120 + \\dfrac{60 - 52}{20}\\cdot 30 = 132 \\ne 135$.</li>
  </ul>
  <p class="final-answer">$\\Rightarrow$ <strong>Đáp án: a) Đúng; b) Sai; c) Đúng; d) Sai.</strong></p>
</div>`
    },
    {
      id: 18,
      part: "II",
      grade: "11",
      topic: "Quan hệ song song trong không gian (Hai mặt phẳng song song & giao điểm)",
      question: "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N$ lần lượt là trung điểm của các cạnh $SA, SD$; $P$ là trung điểm của cạnh $BC$; $G$ là trọng tâm tam giác $SBC$ (như hình vẽ bên). Xét tính đúng sai của các khẳng định sau:",
      svg: SVG_TK1_11_P2_C2,
      items: [
        {
          id: "a",
          text: "Điểm $O$ thuộc cả hai mặt phẳng $(SAC)$ và $(SBD)$.",
          correct: true,
          explanation: "Đúng. $O = AC \\cap BD$ nên $O \\in AC \\subset (SAC)$ và $O \\in BD \\subset (SBD)$."
        },
        {
          id: "b",
          text: "Đường thẳng $MN$ song song với đường thẳng $BD$.",
          correct: false,
          explanation: "Sai. $MN$ là đường trung bình $\\triangle SAD$ nên $MN \\parallel AD \\parallel BC$ (chéo nhau với $BD$)."
        },
        {
          id: "c",
          text: "Mặt phẳng $(OMN)$ song song với mặt phẳng $(SBC)$.",
          correct: true,
          explanation: "Đúng. $OM \\parallel SC$ và $ON \\parallel SB$ nên $(OMN) \\parallel (SBC)$."
        },
        {
          id: "d",
          text: "Giao điểm $J$ của đường thẳng $MG$ với mặt phẳng $(ABCD)$ nằm trên đường thẳng $AP$ và thỏa mãn $P$ là trung điểm của đoạn thẳng $AJ$.",
          correct: true,
          explanation: "Đúng. Kẻ $PE \\parallel SA\\ (E \\in MG)$ có $PE/MA = PE/MS = GP/GS = 1/2 \\Rightarrow JP/JA = 1/2$."
        }
      ],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <ul>
    <li><strong>a) Đúng:</strong> $O = AC \\cap BD \\Rightarrow O \\in (SAC) \\cap (SBD)$.</li>
    <li><strong>b) Sai:</strong> $MN$ là đường trung bình $\\triangle SAD \\Rightarrow MN \\parallel AD \\parallel BC$, nên $MN$ và $BD$ chéo nhau.</li>
    <li><strong>c) Đúng:</strong> $OM \\parallel SC \\subset (SBC)$ và $ON \\parallel SB \\subset (SBC)$, với $OM \\cap ON = O$, suy ra $(OMN) \\parallel (SBC)$.</li>
    <li><strong>d) Đúng:</strong> Xét $(SAP)$ có $M \\in SA, G \\in SP \\Rightarrow MG \\subset (SAP)$ và $(SAP) \\cap (ABCD) = AP \\Rightarrow J = MG \\cap AP$. Kẻ $PE \\parallel SA\\ (E \\in MG)$, ta có $\\dfrac{PE}{MS} = \\dfrac{GP}{GS} = \\dfrac{1}{2}$ và $MS = MA \\Rightarrow \\dfrac{PE}{MA} = \\dfrac{1}{2} \\Rightarrow \\dfrac{JP}{JA} = \\dfrac{1}{2}$. Vì $J$ nằm trên tia đối của tia $PA$ nên $P$ là trung điểm $AJ$.</li>
  </ul>
  <p class="final-answer">$\\Rightarrow$ <strong>Đáp án: a) Đúng; b) Sai; c) Đúng; d) Đúng.</strong></p>
</div>`
    },
    {
      id: 19,
      part: "II",
      grade: "11",
      topic: "Cấp số nhân trong bài toán thực tế (Nuôi cấy vi tảo An Giang)",
      question: "Trong một dự án khởi nghiệp nuôi cấy vi tảo công nghệ cao làm nguyên liệu sinh học tại An Giang, ở tuần đầu tiên (ứng với $n = 1$), khối lượng tảo thu hoạch đạt $u_1 = 16\\text{ kg}$. Nhờ tối ưu hóa dinh dưỡng trong giai đoạn mở rộng, kể từ tuần thứ hai trở đi, khối lượng tảo thu hoạch ở mỗi tuần đều gấp $1{,}5$ lần so với tuần liền trước (gọi $u_n$ là khối lượng tảo thu hoạch ở tuần thứ $n$, đơn vị: kg). Xét tính đúng sai của các khẳng định sau:",
      svg: "",
      items: [
        {
          id: "a",
          text: "Công thức số hạng tổng quát của dãy số $(u_n)$ là $u_n = 16 \\cdot (1{,}5)^{n-1}\\text{ (kg)}$ với mọi $n \\ge 1$.",
          correct: true,
          explanation: "Đúng. $(u_n)$ là cấp số nhân có $u_1 = 16, q = 1{,}5 \\Rightarrow u_n = 16\\cdot (1{,}5)^{n-1}$."
        },
        {
          id: "b",
          text: "Ở tuần thứ $4$, khối lượng tảo thu hoạch được là $54\\text{ kg}$.",
          correct: true,
          explanation: "Đúng. $u_4 = 16\\cdot (1{,}5)^3 = 16\\cdot \\dfrac{27}{8} = 54\\text{ kg}$."
        },
        {
          id: "c",
          text: "Tuần thứ $5$ là tuần đầu tiên có khối lượng tảo thu hoạch trong tuần vượt quá $100\\text{ kg}$.",
          correct: false,
          explanation: "Sai. $u_5 = 54\\cdot 1{,}5 = 81\\text{ kg} < 100\\text{ kg}$; phải đến tuần thứ $6$ ($u_6 = 121{,}5\\text{ kg}$) mới vượt quá $100\\text{ kg}$."
        },
        {
          id: "d",
          text: "Tổng khối lượng tảo thu hoạch được trong $5$ tuần đầu tiên bằng $211\\text{ kg}$.",
          correct: true,
          explanation: "Đúng. $S_5 = 16\\cdot\\dfrac{(1{,}5)^5 - 1}{1{,}5 - 1} = 32\\cdot\\left(\\dfrac{243}{32} - 1\\right) = 211\\text{ kg}$."
        }
      ],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <ul>
    <li><strong>a) Đúng:</strong> $(u_n)$ là cấp số nhân với $u_1 = 16, q = 1{,}5 \\Rightarrow u_n = 16\\cdot(1{,}5)^{n-1}$.</li>
    <li><strong>b) Đúng:</strong> $u_4 = 16\\cdot(1{,}5)^3 = 54\\text{ kg}$.</li>
    <li><strong>c) Sai:</strong> $u_5 = 54\\cdot 1{,}5 = 81\\text{ kg} < 100\\text{ kg}$ và $u_6 = 81\\cdot 1{,}5 = 121{,}5\\text{ kg} > 100\\text{ kg}$ (tuần thứ $6$).</li>
    <li><strong>d) Đúng:</strong> $S_5 = \\dfrac{16((1{,}5)^5 - 1)}{1{,}5 - 1} = 243 - 32 = 211\\text{ kg}$.</li>
  </ul>
  <p class="final-answer">$\\Rightarrow$ <strong>Đáp án: a) Đúng; b) Đúng; c) Sai; d) Đúng.</strong></p>
</div>`
    }
  ],

  part3: [
    {
      id: 20,
      part: "III",
      grade: "11",
      topic: "Giải phương trình lượng giác",
      type: "essay",
      maxScore: 1.0,
      question: "Giải phương trình lượng giác sau:<br>$$2\\cos\\left(2x - \\dfrac{\\pi}{6}\\right) - \\sqrt{3} = 0.$$",
      svg: "",
      rubric: [
        {
          id: "step1",
          points: 0.25,
          label: "Biến đổi về cos(2x - π/6) = √3/2 = cos(π/6)",
          keywords: ["√3/2", "\\sqrt{3}/2", "cos(π/6)", "cos(\\pi/6)", "cos(pi/6)"]
        },
        {
          id: "step2",
          points: 0.25,
          label: "Viết hai họ nghiệm: 2x - π/6 = ±π/6 + k2π (k ∈ ℤ)",
          keywords: ["k2π", "k2pi", "2x - π/6", "2x-π/6", "2x - \\frac{\\pi}{6}"]
        },
        {
          id: "step3",
          points: 0.25,
          label: "Tìm ra nhánh nghiệm thứ nhất x = π/6 + kπ",
          keywords: ["x = π/6 + kπ", "π/6 + kπ", "\\frac{\\pi}{6} + k\\pi", "pi/6 + kpi"]
        },
        {
          id: "step4",
          points: 0.25,
          label: "Tìm ra nhánh nghiệm thứ hai x = kπ và nêu đúng điều kiện k ∈ ℤ",
          keywords: ["x = kπ", "x=kπ", "k\\pi", "kpi", "k ∈ z", "k \\in \\mathbb{z}"]
        }
      ],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng (1,0 điểm):</strong>
  <p>Ta biến đổi phương trình về dạng lượng giác cơ bản:</p>
  $$2\\cos\\left(2x - \\dfrac{\\pi}{6}\\right) - \\sqrt{3} = 0 \\Leftrightarrow \\cos\\left(2x - \\dfrac{\\pi}{6}\\right) = \\dfrac{\\sqrt{3}}{2} = \\cos\\dfrac{\\pi}{6}.$$
  $$\\Leftrightarrow \\left[\\begin{array}{l} 2x - \\dfrac{\\pi}{6} = \\dfrac{\\pi}{6} + k2\\pi \\\\[4pt] 2x - \\dfrac{\\pi}{6} = -\\dfrac{\\pi}{6} + k2\\pi \\end{array}\\right. \\Leftrightarrow \\left[\\begin{array}{l} 2x = \\dfrac{\\pi}{3} + k2\\pi \\\\[4pt] 2x = k2\\pi \\end{array}\\right. \\Leftrightarrow \\left[\\begin{array}{l} x = \\dfrac{\\pi}{6} + k\\pi \\\\[4pt] x = k\\pi \\end{array}\\right. \\quad (k \\in \\mathbb{Z}).$$
  <p>Vậy phương trình đã cho có các nghiệm là $x = \\dfrac{\\pi}{6} + k\\pi$ và $x = k\\pi\\ (k \\in \\mathbb{Z})$.</p>
</div>`
    },
    {
      id: 21,
      part: "III",
      grade: "11",
      topic: "Cấp số cộng trong bài toán thực tế (Chạy bộ gây quỹ học bổng)",
      type: "essay",
      maxScore: 1.0,
      question: "Trong chiến dịch chạy bộ gây quỹ học bổng hỗ trợ học sinh vùng khó khăn, ở ngày đầu tiên một nhóm tình nguyện viên chạy được quãng đường $5\\text{ km}$. Kể từ ngày thứ hai trở đi, mỗi ngày nhóm chạy tăng thêm $1{,}5\\text{ km}$ so với ngày liền trước. Giả sử cứ mỗi kilômét chạy được, nhà tài trợ ủng hộ $200\\,000\\text{ đồng}$ vào quỹ.<br>a) Tính số tiền quỹ nhóm quyên góp được trong ngày thứ $10$.<br>b) Để tổng số tiền quỹ quyên góp được sau cả chiến dịch đạt đúng $77\\,000\\,000\\text{ đồng}$ thì chiến dịch cần diễn ra trong bao nhiêu ngày?",
      svg: "",
      rubric: [
        {
          id: "step1",
          points: 0.25,
          label: "Tính quãng đường ngày thứ 10: u10 = 5 + 9·1,5 = 18,5 km",
          keywords: ["18,5", "18.5", "u10", "u_{10}"]
        },
        {
          id: "step2",
          points: 0.25,
          label: "Tính đúng số tiền ngày thứ 10: 18,5 × 200 000 = 3 700 000 đồng",
          keywords: ["3 700 000", "3.700.000", "3700000", "3,7 triệu"]
        },
        {
          id: "step3",
          points: 0.25,
          label: "Lập phương trình tổng quãng đường Sn = 77 000 000 / 200 000 = 385 km",
          keywords: ["385", "3n^2 + 17n - 1540", "1,5n^2 + 8,5n - 770"]
        },
        {
          id: "step4",
          points: 0.25,
          label: "Giải phương trình tìm đúng n = 20 ngày",
          keywords: ["20 ngày", "n = 20", "n=20"]
        }
      ],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng (1,0 điểm):</strong>
  <p>Gọi $u_n$ (km) là quãng đường nhóm chạy ở ngày thứ $n$. $(u_n)$ là cấp số cộng có $u_1 = 5$ và $d = 1{,}5$.</p>
  <ul>
    <li><strong>a) (0,5 điểm):</strong> Ngày thứ $10$: $u_{10} = u_1 + 9d = 5 + 9\\cdot 1{,}5 = 18{,}5\\text{ (km)}$. Số tiền quỹ ngày thứ $10$ là $18{,}5\\cdot 200\\,000 = 3\\,700\\,000\\text{ (đồng)}$.</li>
    <li><strong>b) (0,5 điểm):</strong> Tổng quãng đường cần chạy để đạt $77\\,000\\,000$ đồng là $S_n = \\dfrac{77\\,000\\,000}{200\\,000} = 385\\text{ (km)}$.
      $$\\dfrac{n}{2}\\big[10 + 1{,}5(n - 1)\\big] = 385 \\Leftrightarrow 3n^2 + 17n - 1540 = 0 \\Leftrightarrow \\left[\\begin{array}{l} n = 20\\text{ (nhận)} \\\\ n = -\\dfrac{77}{3}\\text{ (loại)} \\end{array}\\right.$$
      Vậy chiến dịch cần diễn ra trong $20$ ngày.
    </li>
  </ul>
</div>`
    },
    {
      id: 22,
      part: "III",
      grade: "11",
      topic: "Chứng minh đường thẳng song song với mặt phẳng",
      type: "essay",
      maxScore: 1.0,
      question: "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình thang với $AB \\parallel CD$ và $AB = 2CD$. Gọi $I$ là trung điểm của cạnh $AB$.<br>a) Chứng minh rằng đường thẳng $IC$ song song với mặt phẳng $(SAD)$.<br>b) Gọi $O$ là giao điểm của $AC$ và $BD$, $K$ là điểm nằm trên cạnh $SB$ sao cho $KB = 2KS$. Chứng minh rằng đường thẳng $OK$ song song với mặt phẳng $(SAD)$.",
      svg: SVG_TK1_11_P3_C3,
      rubric: [
        {
          id: "step1",
          points: 0.25,
          label: "Chứng minh AICD là hình bình hành (AI // CD và AI = CD = AB/2)",
          keywords: ["hình bình hành", "ai = cd", "ai // cd", "ai \\parallel cd"]
        },
        {
          id: "step2",
          points: 0.25,
          label: "Suy ra IC // AD => IC // (SAD)",
          keywords: ["ic // ad", "ic \\parallel ad", "ic // (sad)", "ic \\parallel (sad)"]
        },
        {
          id: "step3",
          points: 0.25,
          label: "Theo Thalès trong (ABCD): OB/OD = AB/CD = 2 = BK/KS",
          keywords: ["ob/od", "bo/od", "bk/ks", "kb/ks", "thalès", "ta-lét", "thales"]
        },
        {
          id: "step4",
          points: 0.25,
          label: "Theo Thalès đảo suy ra OK // SD => OK // (SAD)",
          keywords: ["ok // sd", "ok \\parallel sd", "ok // (sad)", "ok \\parallel (sad)"]
        }
      ],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng (1,0 điểm):</strong>
  <ul>
    <li><strong>a) (0,5 điểm):</strong> Vì $I$ là trung điểm $AB$ và $AB = 2CD$ nên $AI = \\dfrac{1}{2}AB = CD$. Lại có $AB \\parallel CD \\Rightarrow AI \\parallel CD$. Tứ giác $AICD$ là hình bình hành nên $IC \\parallel AD$. Vì $IC \\not\\subset (SAD), AD \\subset (SAD)$ nên $IC \\parallel (SAD)$.</li>
    <li><strong>b) (0,5 điểm):</strong> Trong $(ABCD)$, do $AB \\parallel CD$ nên theo định lí Thalès ta có $\\dfrac{OB}{OD} = \\dfrac{AB}{CD} = 2$. Trong $\\triangle SBD$, ta lại có $KB = 2KS \\Rightarrow \\dfrac{BK}{KS} = 2 = \\dfrac{OB}{OD}$. Theo định lí Thalès đảo suy ra $OK \\parallel SD$. Vì $OK \\not\\subset (SAD)$ và $SD \\subset (SAD)$ nên $OK \\parallel (SAD)$.</li>
  </ul>
</div>`
    }
  ]
};

// ==================== SVG CHO ĐỀ TOÁN 12 - CK1 - TK1 ====================

const SVG_TK1_12_C1 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 150" class="tikz-svg" style="max-width: 450px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <defs>
    <marker id="arr-tk1-12-bbt" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Khung bảng biến thiên -->
  <rect x="10" y="10" width="440" height="130" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="80" y1="10" x2="80" y2="140" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="10" y1="42" x2="450" y2="42" stroke="#1e293b" stroke-width="1.4"/>
  <line x1="10" y1="74" x2="450" y2="74" stroke="#1e293b" stroke-width="1.4"/>
  <!-- Cột tiêu đề -->
  <text x="45" y="31" font-family="Times New Roman, serif" font-size="15" font-weight="bold" font-style="italic" text-anchor="middle" fill="#0f172a">x</text>
  <text x="45" y="63" font-family="Times New Roman, serif" font-size="15" font-weight="bold" font-style="italic" text-anchor="middle" fill="#0f172a">f'(x)</text>
  <text x="45" y="112" font-family="Times New Roman, serif" font-size="15" font-weight="bold" font-style="italic" text-anchor="middle" fill="#0f172a">f(x)</text>
  <!-- Dòng x -->
  <text x="108" y="31" font-family="Times New Roman, serif" font-size="14" text-anchor="middle" fill="#0f172a">-∞</text>
  <text x="208" y="31" font-family="Times New Roman, serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#0f172a">-1</text>
  <text x="322" y="31" font-family="Times New Roman, serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#0f172a">1</text>
  <text x="422" y="31" font-family="Times New Roman, serif" font-size="14" text-anchor="middle" fill="#0f172a">+∞</text>
  <!-- Dòng f'(x) -->
  <text x="158" y="63" font-family="Times New Roman, serif" font-size="15" font-weight="bold" text-anchor="middle" fill="#16a34a">+</text>
  <text x="208" y="63" font-family="Times New Roman, serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#0f172a">0</text>
  <text x="265" y="63" font-family="Times New Roman, serif" font-size="16" font-weight="bold" text-anchor="middle" fill="#dc2626">−</text>
  <text x="322" y="63" font-family="Times New Roman, serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#0f172a">0</text>
  <text x="372" y="63" font-family="Times New Roman, serif" font-size="15" font-weight="bold" text-anchor="middle" fill="#16a34a">+</text>
  <!-- Dòng f(x) -->
  <text x="108" y="130" font-family="Times New Roman, serif" font-size="13.5" text-anchor="middle" fill="#0f172a">-∞</text>
  <text x="208" y="92" font-family="Times New Roman, serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#2563eb">3</text>
  <text x="322" y="130" font-family="Times New Roman, serif" font-size="14" font-weight="bold" text-anchor="middle" fill="#dc2626">-1</text>
  <text x="422" y="92" font-family="Times New Roman, serif" font-size="13.5" text-anchor="middle" fill="#0f172a">+∞</text>
  <!-- Mũi tên biến thiên -->
  <line x1="122" y1="123" x2="193" y2="91" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-tk1-12-bbt)"/>
  <line x1="222" y1="91" x2="306" y2="123" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-tk1-12-bbt)"/>
  <line x1="336" y1="123" x2="407" y2="91" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-tk1-12-bbt)"/>
</svg>`;

const SVG_TK1_12_C4 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 260" class="tikz-svg" style="max-width: 300px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <defs>
    <marker id="arr-tk1-12-c4" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Trục Oxy: O(110, 170), sx=32px, sy=18px -->
  <line x1="20" y1="170" x2="295" y2="170" stroke="#475569" stroke-width="1.4" marker-end="url(#arr-tk1-12-c4)"/>
  <line x1="110" y1="250" x2="110" y2="12" stroke="#475569" stroke-width="1.4" marker-end="url(#arr-tk1-12-c4)"/>
  <text x="292" y="185" font-family="Times New Roman, serif" font-size="13" font-style="italic" fill="#334155">x</text>
  <text x="98" y="20" font-family="Times New Roman, serif" font-size="13" font-style="italic" fill="#334155">y</text>
  <text x="98" y="184" font-family="Times New Roman, serif" font-size="12" font-style="italic" fill="#334155">O</text>
  <!-- TCĐ x=1 (X=142) & TCX y=x+1 (-2.5,-1.5)=>(30,197) to (4.5,5.5)=>(254,71) -->
  <line x1="142" y1="14" x2="142" y2="250" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5,4"/>
  <line x1="30" y1="197" x2="254" y2="71" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5,4"/>
  <!-- Gióng (2; 4) => (174, 98) -->
  <line x1="174" y1="170" x2="174" y2="98" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3,3"/>
  <line x1="110" y1="98" x2="174" y2="98" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3,3"/>
  <!-- Đồ thị y = x^2/(x-1) -->
  <path d="M 46,194 C 72,182 94,170 110,170 C 122,170 130,185 137,246" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <path d="M 147,14 C 153,75 162,98 174,98 C 194,98 220,84 246,70" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <!-- Nhãn tọa độ -->
  <circle cx="110" cy="170" r="3" fill="#2563eb"/>
  <circle cx="174" cy="98" r="3.5" fill="#dc2626"/>
  <text x="145" y="184" font-family="Times New Roman, serif" font-size="11.5" fill="#334155">1</text>
  <text x="174" y="184" font-family="Times New Roman, serif" font-size="11.5" text-anchor="middle" fill="#334155">2</text>
  <text x="103" y="156" font-family="Times New Roman, serif" font-size="11.5" text-anchor="end" fill="#334155">1</text>
  <text x="103" y="102" font-family="Times New Roman, serif" font-size="11.5" text-anchor="end" fill="#334155">4</text>
  <text x="78" y="165" font-family="Times New Roman, serif" font-size="11.5" text-anchor="middle" fill="#334155">-1</text>
</svg>`;

const SVG_TK1_12_C10 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 205" class="tikz-svg" style="max-width: 280px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <defs>
    <marker id="arr-tk1-12-c10" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- O(125, 130), scale 40px/unit => -1 at 85, 2 at 205 -->
  <line x1="25" y1="130" x2="275" y2="130" stroke="#475569" stroke-width="1.4" marker-end="url(#arr-tk1-12-c10)"/>
  <line x1="125" y1="190" x2="125" y2="18" stroke="#475569" stroke-width="1.4" marker-end="url(#arr-tk1-12-c10)"/>
  <text x="272" y="145" font-family="Times New Roman, serif" font-size="13" font-style="italic" fill="#334155">x</text>
  <text x="113" y="25" font-family="Times New Roman, serif" font-size="13" font-style="italic" fill="#334155">y</text>
  <text x="114" y="145" font-family="Times New Roman, serif" font-size="12" font-style="italic" fill="#334155">O</text>
  <!-- Đường cong bậc 3: cắt Ox tại x=-1 (85,130), cực đại quanh x=0 (125,68), tiếp xúc Ox tại x=2 (205,130) -->
  <path d="M 62,186 C 72,162 79,144 85,130 C 98,100 112,68 135,68 C 165,68 182,130 205,130 C 228,130 242,96 254,48" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <circle cx="85" cy="130" r="3.5" fill="#dc2626"/>
  <circle cx="205" cy="130" r="3.5" fill="#dc2626"/>
  <text x="82" y="147" font-family="Times New Roman, serif" font-size="12.5" font-weight="bold" text-anchor="end" fill="#0f172a">-1</text>
  <text x="205" y="148" font-family="Times New Roman, serif" font-size="12.5" font-weight="bold" text-anchor="middle" fill="#0f172a">2</text>
  <text x="212" y="54" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" fill="#2563eb">y = f'(x)</text>
</svg>`;

const SVG_TK1_12_P2_C3 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" class="tikz-svg" style="max-width: 295px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <defs>
    <marker id="arr-tk1-12-oxyz" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Trục Oxyz: O(95, 165) -->
  <line x1="95" y1="165" x2="36" y2="205" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-tk1-12-oxyz)"/>
  <line x1="95" y1="165" x2="292" y2="165" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-tk1-12-oxyz)"/>
  <line x1="95" y1="165" x2="95" y2="18" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-tk1-12-oxyz)"/>
  <text x="28" y="212" font-family="Times New Roman, serif" font-size="13" font-style="italic">x</text>
  <text x="295" y="178" font-family="Times New Roman, serif" font-size="13" font-style="italic">y</text>
  <text x="104" y="24" font-family="Times New Roman, serif" font-size="13" font-style="italic">z</text>
  <text x="86" y="159" font-family="Times New Roman, serif" font-size="12.5" font-style="italic">O</text>
  <!-- Cột A(142, 185) -> A'(142, 122), B(246, 178) -> B'(246, 52), C(145, 92), M(192, 182) -->
  <line x1="142" y1="185" x2="142" y2="122" stroke="#1e293b" stroke-width="2.4"/>
  <line x1="246" y1="178" x2="246" y2="52" stroke="#1e293b" stroke-width="2.4"/>
  <!-- Dây CA', CB', MA', MB' -->
  <line x1="145" y1="92" x2="142" y2="122" stroke="#16a34a" stroke-width="1.6" stroke-dasharray="4,3"/>
  <line x1="145" y1="92" x2="246" y2="52" stroke="#16a34a" stroke-width="1.6" stroke-dasharray="4,3"/>
  <line x1="192" y1="182" x2="142" y2="122" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="192" y1="182" x2="246" y2="52" stroke="#2563eb" stroke-width="1.8"/>
  <!-- Điểm -->
  <circle cx="142" cy="185" r="3.2" fill="#1e293b"/><text x="142" y="201" font-family="Times New Roman, serif" font-size="12.5" font-style="italic" text-anchor="middle">A</text>
  <circle cx="142" cy="122" r="3.8" fill="#2563eb"/><text x="131" y="121" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" text-anchor="end" fill="#2563eb">A'</text>
  <circle cx="246" cy="178" r="3.2" fill="#1e293b"/><text x="255" y="182" font-family="Times New Roman, serif" font-size="12.5" font-style="italic">B</text>
  <circle cx="246" cy="52" r="3.8" fill="#2563eb"/><text x="255" y="51" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" fill="#2563eb">B'</text>
  <circle cx="145" cy="92" r="3.5" fill="#16a34a"/><text x="136" y="88" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" text-anchor="end" fill="#16a34a">C</text>
  <circle cx="192" cy="182" r="3.8" fill="#dc2626"/><text x="192" y="200" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" text-anchor="middle" fill="#dc2626">M</text>
</svg>`;

const SVG_TK1_12_P3_C1 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 185" class="tikz-svg" style="max-width: 265px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <!-- Mặt đất AB, cột đèn AC=h -->
  <line x1="25" y1="145" x2="250" y2="145" stroke="#1e293b" stroke-width="2"/>
  <line x1="65" y1="145" x2="65" y2="34" stroke="#0f172a" stroke-width="3.5"/>
  <circle cx="65" cy="34" r="5" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
  <polyline points="65,131 79,131 79,145" fill="none" stroke="#1e293b" stroke-width="1.3"/>
  <line x1="65" y1="34" x2="225" y2="145" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,4"/>
  <!-- Góc alpha tại B -->
  <path d="M 197,145 A 28,28 0 0 1 202,129" fill="none" stroke="#dc2626" stroke-width="1.6"/>
  <text x="184" y="138" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" text-anchor="end" fill="#dc2626">α</text>
  <!-- Nhãn -->
  <circle cx="65" cy="145" r="3.5" fill="#1e293b"/><text x="65" y="164" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="middle">A</text>
  <text x="53" y="38" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="end">C</text>
  <circle cx="225" cy="145" r="3.5" fill="#1e293b"/><text x="225" y="164" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="middle">B</text>
  <text x="52" y="95" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic" text-anchor="end" fill="#0f172a">h</text>
  <text x="145" y="164" font-family="'Be Vietnam Pro', sans-serif" font-size="12.5" font-weight="700" text-anchor="middle" fill="#2563eb">8 m</text>
</svg>`;

const SVG_TK1_12_P3_C2 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 155" class="tikz-svg" style="max-width: 295px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <!-- Mặt cắt hình thang cân: đáy nhỏ 20cm từ x=105..205, y=120; hai mép x=60,y=45 và x=250,y=45 -->
  <polygon points="60,45 250,45 205,120 105,120" fill="rgba(56, 189, 248, 0.16)" stroke="none"/>
  <polyline points="60,45 105,120 205,120 250,45" fill="none" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round"/>
  <!-- Miệng máng nét đứt & gióng x, h -->
  <line x1="60" y1="45" x2="250" y2="45" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="5,4"/>
  <line x1="105" y1="45" x2="105" y2="120" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,3"/>
  <polyline points="105,57 117,57 117,45" fill="none" stroke="#dc2626" stroke-width="1.2"/>
  <text x="82" y="36" font-family="Times New Roman, serif" font-size="13.5" font-weight="bold" font-style="italic" text-anchor="middle" fill="#dc2626">x</text>
  <text x="115" y="88" font-family="Times New Roman, serif" font-size="13.5" font-weight="bold" font-style="italic" fill="#dc2626">h</text>
  <!-- Kích thước 20 cm -->
  <text x="72" y="92" font-family="'Be Vietnam Pro', sans-serif" font-size="11.5" font-weight="700" text-anchor="end" fill="#0f172a">20 cm</text>
  <text x="155" y="138" font-family="'Be Vietnam Pro', sans-serif" font-size="11.5" font-weight="700" text-anchor="middle" fill="#0f172a">20 cm</text>
  <text x="238" y="92" font-family="'Be Vietnam Pro', sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">20 cm</text>
</svg>`;

const SVG_TK1_12_P3_C4 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 185" class="tikz-svg" style="max-width: 280px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <defs>
    <marker id="arr-tk1-12-rad" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Mặt cầu phủ sóng tâm I(150, 102), R=62 -->
  <circle cx="150" cy="102" r="62" fill="rgba(59, 130, 246, 0.08)" stroke="#64748b" stroke-width="1.6"/>
  <ellipse cx="150" cy="102" rx="62" ry="18" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <!-- Bán kính R -->
  <line x1="150" y1="102" x2="195" y2="144" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="178" y="122" font-family="Times New Roman, serif" font-size="13" font-weight="bold" font-style="italic" fill="#dc2626">R</text>
  <!-- Quỹ đạo Flycam A -> B cắt mặt cầu -->
  <line x1="35" y1="54" x2="265" y2="96" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-tk1-12-rad)"/>
  <circle cx="150" cy="102" r="3.8" fill="#dc2626"/>
  <text x="148" y="120" font-family="Times New Roman, serif" font-size="13.5" font-weight="bold" font-style="italic" text-anchor="middle" fill="#dc2626">I</text>
  <circle cx="35" cy="54" r="3.5" fill="#1e293b"/>
  <text x="27" y="48" font-family="Times New Roman, serif" font-size="13.5" font-weight="bold" font-style="italic" text-anchor="end">A</text>
  <circle cx="265" cy="96" r="3.5" fill="#2563eb"/>
  <text x="274" y="99" font-family="Times New Roman, serif" font-size="13.5" font-weight="bold" font-style="italic" fill="#2563eb">B</text>
</svg>`;

const SVG_TK1_12_P3_C5 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 215" class="tikz-svg" style="max-width: 265px; height: auto; display: block; margin: 12px auto; background: #ffffff; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 2px 8px rgba(0,0,0,0.04);">
  <defs>
    <marker id="arr-tk1-12-f" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563eb"/>
    </marker>
    <marker id="arr-tk1-12-p" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- Khung trần ABC -->
  <polygon points="140,26 42,68 238,68" fill="rgba(148, 163, 184, 0.14)" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,3"/>
  <!-- 3 dây cáp SA, SB, SC -->
  <line x1="140" y1="140" x2="140" y2="26" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="140" y1="140" x2="42" y2="68" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="140" y1="140" x2="238" y2="68" stroke="#1e293b" stroke-width="1.8"/>
  <!-- Vectơ F1, F2, F3 -->
  <line x1="140" y1="140" x2="140" y2="75" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-tk1-12-f)"/>
  <line x1="140" y1="140" x2="86" y2="100" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-tk1-12-f)"/>
  <line x1="140" y1="140" x2="194" y2="100" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-tk1-12-f)"/>
  <!-- Trọng lực P -->
  <line x1="140" y1="140" x2="140" y2="196" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-tk1-12-p)"/>
  <!-- Đèn tại S -->
  <circle cx="140" cy="140" r="5" fill="#f59e0b" stroke="#0f172a" stroke-width="1.5"/>
  <text x="150" y="148" font-family="Times New Roman, serif" font-size="14" font-weight="bold" font-style="italic">S</text>
  <text x="148" y="24" font-family="Times New Roman, serif" font-size="13.5" font-weight="bold" font-style="italic">A</text>
  <text x="30" y="68" font-family="Times New Roman, serif" font-size="13.5" font-weight="bold" font-style="italic">B</text>
  <text x="246" y="68" font-family="Times New Roman, serif" font-size="13.5" font-weight="bold" font-style="italic">C</text>
  <text x="149" y="88" font-family="Times New Roman, serif" font-size="12.5" font-weight="bold" font-style="italic" fill="#2563eb">F₁</text>
  <text x="72" y="114" font-family="Times New Roman, serif" font-size="12.5" font-weight="bold" font-style="italic" fill="#2563eb">F₂</text>
  <text x="200" y="114" font-family="Times New Roman, serif" font-size="12.5" font-weight="bold" font-style="italic" fill="#2563eb">F₃</text>
  <text x="150" y="196" font-family="Times New Roman, serif" font-size="13.5" font-weight="bold" font-style="italic" fill="#dc2626">P</text>
</svg>`;

// ==================== ĐỀ TOÁN 12 - ÔN TẬP CUỐI KÌ I (MÃ ĐỀ: TK1) ====================
const EXAM_12_CK1_TK1 = {
  id: "12_CK1_TK1",
  config: {
    title: "Đề Ôn Tập Cuối Kì I - Mã Đề TK1 (Toán 12)",
    school: "Trường THPT Nguyễn Văn Thoại - Sở GD&ĐT An Giang",
    schoolYear: "2026 - 2027",
    teacher: "ThS. Lương Thanh Sáng (Tổ trưởng chuyên môn)",
    timeLimitMinutes: 90,
    totalQuestions: 22,
    maxScore: 10.0,
    grade: "12",
    modes: {
      all: { time: 90, label: "90 phút (Cả đề thi: 22 câu - 10.0 điểm)", count: 22 },
      part1: { time: 35, label: "35 phút (Phần I: 12 câu trắc nghiệm - 3.0 điểm)", count: 12 },
      part2: { time: 30, label: "30 phút (Phần II: 4 câu Đúng / Sai - 4.0 điểm)", count: 4 },
      part3: { time: 25, label: "25 phút (Phần III: 6 câu Trả lời ngắn - 3.0 điểm)", count: 6 }
    }
  },

  part1: [
    {
      id: 1,
      part: "I",
      grade: "12",
      topic: "Tính đơn điệu của hàm số từ bảng biến thiên",
      question: "Cho hàm số $y = f(x)$ có bảng biến thiên như sau:<br>Hàm số đã cho nghịch biến trên khoảng nào dưới đây?",
      svg: SVG_TK1_12_C1,
      options: [
        { id: "A", text: "$(-1; 1)$." },
        { id: "B", text: "$(-\\infty; -1)$." },
        { id: "C", text: "$(1; +\\infty)$." },
        { id: "D", text: "$(-1; 3)$." }
      ],
      correctAnswer: "A",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Dựa vào bảng biến thiên, trên khoảng $(-1; 1)$ ta thấy $f'(x) < 0$ nên hàm số nghịch biến trên $(-1; 1)$. (Chú ý $(-1; 3)$ là khoảng giá trị của $f(x)$, không phải khoảng biến $x$).</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn A.</strong></p>
</div>`
    },
    {
      id: 2,
      part: "I",
      grade: "12",
      topic: "Giá trị nhỏ nhất của hàm số trên đoạn",
      question: "Giá trị nhỏ nhất của hàm số $y = x^3 - 3x + 4$ trên đoạn $[0; 2]$ bằng",
      svg: "",
      options: [
        { id: "A", text: "$4$." },
        { id: "B", text: "$6$." },
        { id: "C", text: "$2$." },
        { id: "D", text: "$1$." }
      ],
      correctAnswer: "C",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Đạo hàm $y' = 3x^2 - 3 = 0 \\Leftrightarrow x = 1 \\in [0; 2]$ (loại $x = -1$). Ta có $y(0) = 4,\\; y(1) = 2,\\; y(2) = 6$. Vậy $\\min\\limits_{[0; 2]} y = 2$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn C.</strong></p>
</div>`
    },
    {
      id: 3,
      part: "I",
      grade: "12",
      topic: "Đường tiệm cận của đồ thị hàm phân thức",
      question: "Cho hàm số $y = \\dfrac{2x - 3}{x + 1}$. Phương trình đường tiệm cận ngang và đường tiệm cận đứng của đồ thị hàm số đã cho lần lượt là",
      svg: "",
      options: [
        { id: "A", text: "$y = 2$ và $x = -1$." },
        { id: "B", text: "$y = -3$ và $x = -1$." },
        { id: "C", text: "$y = 2$ và $x = 1$." },
        { id: "D", text: "$y = -1$ và $x = 2$." }
      ],
      correctAnswer: "A",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Hàm số $y = \\dfrac{2x - 3}{x + 1}$ có $\\lim\\limits_{x \\to \\pm\\infty} y = 2 \\Rightarrow$ tiệm cận ngang $y = 2$, và $\\lim\\limits_{x \\to -1^+} y = -\\infty \\Rightarrow$ tiệm cận đứng $x = -1$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn A.</strong></p>
</div>`
    },
    {
      id: 4,
      part: "I",
      grade: "12",
      topic: "Nhận dạng đồ thị hàm số phân thức bậc hai trên bậc nhất",
      question: "Đường cong trong hình vẽ bên dưới là đồ thị của hàm số phân thức hữu tỉ bậc hai trên bậc nhất nào?",
      svg: SVG_TK1_12_C4,
      options: [
        { id: "A", text: "$y = \\dfrac{x^2 - 2x}{x - 1}$." },
        { id: "B", text: "$y = \\dfrac{x^2}{x - 1}$." },
        { id: "C", text: "$y = \\dfrac{x^2 + 2}{x - 1}$." },
        { id: "D", text: "$y = \\dfrac{-x^2}{x - 1}$." }
      ],
      correctAnswer: "B",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Đồ thị có tiệm cận đứng $x = 1$, tiệm cận xiên $y = x + 1$, đi qua cực đại $O(0; 0)$ và cực tiểu $(2; 4)$. Hàm số thỏa mãn là $y = \\dfrac{x^2}{x - 1} = x + 1 + \\dfrac{1}{x - 1}$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn B.</strong></p>
</div>`
    },
    {
      id: 5,
      part: "I",
      grade: "12",
      topic: "Góc giữa hai vectơ trong không gian",
      question: "Cho hình lập phương $ABCD.A'B'C'D'$. Góc giữa hai vectơ $\\overrightarrow{AC}$ và $\\overrightarrow{A'D'}$ bằng",
      svg: "",
      options: [
        { id: "A", text: "$30^\\circ$." },
        { id: "B", text: "$60^\\circ$." },
        { id: "C", text: "$90^\\circ$." },
        { id: "D", text: "$45^\\circ$." }
      ],
      correctAnswer: "D",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Vì $ADD'A'$ là hình vuông nên $\\overrightarrow{A'D'} = \\overrightarrow{AD}$. Do đó $(\\overrightarrow{AC}, \\overrightarrow{A'D'}) = (\\overrightarrow{AC}, \\overrightarrow{AD}) = \\widehat{CAD} = 45^\\circ$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn D.</strong></p>
</div>`
    },
    {
      id: 6,
      part: "I",
      grade: "12",
      topic: "Hình chiếu vuông góc trong hệ trục tọa độ Oxyz",
      question: "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(3; -2; 5)$ lên mặt phẳng $(Oxy)$ có tọa độ là",
      svg: "",
      options: [
        { id: "A", text: "$(3; -2; 0)$." },
        { id: "B", text: "$(0; 0; 5)$." },
        { id: "C", text: "$(3; 0; 5)$." },
        { id: "D", text: "$(0; -2; 5)$." }
      ],
      correctAnswer: "A",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Hình chiếu vuông góc của $M(x_0; y_0; z_0)$ lên $(Oxy)$ là $(x_0; y_0; 0)$, suy ra $(3; -2; 0)$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn A.</strong></p>
</div>`
    },
    {
      id: 7,
      part: "I",
      grade: "12",
      topic: "Tích vô hướng của hai vectơ trong không gian Oxyz",
      question: "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (2; -1; 3)$ và $\\vec{v} = (1; -3; 2)$. Giá trị của tích vô hướng $\\vec{u}\\cdot\\vec{v}$ bằng",
      svg: "",
      options: [
        { id: "A", text: "$5$." },
        { id: "B", text: "$11$." },
        { id: "C", text: "$-1$." },
        { id: "D", text: "$7$." }
      ],
      correctAnswer: "B",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>$\\vec{u}\\cdot\\vec{v} = 2\\cdot 1 + (-1)\\cdot(-3) + 3\\cdot 2 = 2 + 3 + 6 = 11$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn B.</strong></p>
</div>`
    },
    {
      id: 8,
      part: "I",
      grade: "12",
      topic: "Khoảng biến thiên của mẫu số liệu ghép nhóm",
      question: "Thống kê thời gian tự học mỗi ngày (đơn vị: phút) của $40$ học sinh lớp $12\\text{A}$ ở bảng sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:650px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:8px;\">Thời gian (phút)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[30; 60)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[60; 90)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[90; 120)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[120; 150)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[150; 180)</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:8px; font-weight:700;\">Số học sinh</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">6</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">12</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">14</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">5</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">3</td></tr></table></div>Khoảng biến thiên của mẫu số liệu ghép nhóm trên là",
      svg: "",
      options: [
        { id: "A", text: "$120$." },
        { id: "B", text: "$150$." },
        { id: "C", text: "$30$." },
        { id: "D", text: "$140$." }
      ],
      correctAnswer: "B",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Khoảng biến thiên $R = 180 - 30 = 150$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn B.</strong></p>
</div>`
    },
    {
      id: 9,
      part: "I",
      grade: "12",
      topic: "Phương sai của mẫu số liệu ghép nhóm",
      question: "Khảo sát chiều cao (cm) của $40$ cây giống tại một vườn ươm, người ta thu được bảng ghép nhóm sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:650px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:8px;\">Chiều cao (cm)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[10; 20)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[20; 30)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[30; 40)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[40; 50)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[50; 60)</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:8px; font-weight:700;\">Số cây</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">4</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">16</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">4</td></tr></table></div>Phương sai của mẫu số liệu ghép nhóm trên bằng",
      svg: "",
      options: [
        { id: "A", text: "$120$." },
        { id: "B", text: "$10{,}95$." },
        { id: "C", text: "$35$." },
        { id: "D", text: "$100$." }
      ],
      correctAnswer: "A",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Giá trị đại diện là $15, 25, 35, 45, 55$; số trung bình $\\bar{x} = 35$. Phương sai:</p>
  $$s^2 = \\dfrac{4(15-35)^2 + 8(25-35)^2 + 16(35-35)^2 + 8(45-35)^2 + 4(55-35)^2}{40} = \\dfrac{4800}{40} = 120.$$
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn A.</strong></p>
</div>`
    },
    {
      id: 10,
      part: "I",
      grade: "12",
      topic: "Đếm số điểm cực trị từ đồ thị đạo hàm f'(x)",
      question: "Cho hàm số $y = f(x)$ có đạo hàm trên $\\mathbb{R}$ và đồ thị hàm số $y = f'(x)$ như hình vẽ bên dưới. Hàm số $y = f(x)$ có bao nhiêu điểm cực trị?",
      svg: SVG_TK1_12_C10,
      options: [
        { id: "A", text: "$3$." },
        { id: "B", text: "$2$." },
        { id: "C", text: "$1$." },
        { id: "D", text: "$0$." }
      ],
      correctAnswer: "C",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Từ đồ thị $y = f'(x)$, $f'(x) = 0$ tại $x = -1$ và $x = 2$. Qua $x = -1$, $f'(x)$ đổi dấu từ âm sang dương (là cực tiểu); tại $x = 2$ đồ thị chỉ tiếp xúc $Ox$ nên $f'(x)$ không đổi dấu. Vậy hàm số có đúng $1$ điểm cực trị.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn C.</strong></p>
</div>`
    },
    {
      id: 11,
      part: "I",
      grade: "12",
      topic: "Khoảng tứ phân vị mẫu số liệu ghép nhóm",
      question: "Bảng dưới đây thống kê mức lương (triệu đồng/tháng) của $40$ nhân viên tại một công ty công nghệ:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:650px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:8px;\">Mức lương</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[10; 14)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[14; 18)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[18; 22)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[22; 26)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[26; 30)</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:8px; font-weight:700;\">Số nhân viên</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">5</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">11</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">12</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">4</td></tr></table></div>Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm) bằng",
      svg: "",
      options: [
        { id: "A", text: "$6{,}18$." },
        { id: "B", text: "$7{,}18$." },
        { id: "C", text: "$8{,}15$." },
        { id: "D", text: "$16{,}00$." }
      ],
      correctAnswer: "B",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Cỡ mẫu $n = 40$; tần số tích lũy: $5;\\; 16;\\; 28;\\; 36;\\; 40$.</p>
  <ul>
    <li>$Q_1 = 14 + \\dfrac{10 - 5}{11}\\cdot 4 = \\dfrac{174}{11}$.</li>
    <li>$Q_3 = 22 + \\dfrac{30 - 28}{8}\\cdot 4 = 23$.</li>
  </ul>
  <p>Khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1 = 23 - \\dfrac{174}{11} = \\dfrac{79}{11} \\approx 7{,}18$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn B.</strong></p>
</div>`
    },
    {
      id: 12,
      part: "I",
      grade: "12",
      topic: "Độ lệch chuẩn của mẫu số liệu ghép nhóm",
      question: "Kết quả đo tốc độ (km/h) của $50$ xe ô tô đi qua một trạm kiểm tra trên cao tốc được thống kê ở bảng sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:650px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:8px;\">Tốc độ (km/h)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[70; 80)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[80; 90)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[90; 100)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[100; 110)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[110; 120)</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:8px; font-weight:700;\">Số xe</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">6</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">14</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">18</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">9</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">3</td></tr></table></div>Độ lệch chuẩn của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm) bằng",
      svg: "",
      options: [
        { id: "A", text: "$10{,}64$." },
        { id: "B", text: "$11{,}32$." },
        { id: "C", text: "$9{,}85$." },
        { id: "D", text: "$12{,}40$." }
      ],
      correctAnswer: "A",
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Số trung bình $\\bar{x} = \\dfrac{4640}{50} = 92{,}8$. Phương sai $s^2 = \\dfrac{436250}{50} - 92{,}8^2 = 113{,}16$. Độ lệch chuẩn $s = \\sqrt{113{,}16} \\approx 10{,}64$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Chọn A.</strong></p>
</div>`
    }
  ],

  part2: [
    {
      id: 1,
      part: "II",
      grade: "12",
      topic: "Khảo sát hàm phân thức bậc hai trên bậc nhất",
      question: "Cho hàm số $y = f(x) = \\dfrac{x^2 - 3x + 6}{x - 2}$ có đồ thị $(C)$. Xét tính đúng – sai của các khẳng định sau:",
      svg: "",
      items: [
        {
          id: "a",
          text: "Hàm số có đạo hàm $f'(x) = \\dfrac{x^2 - 4x}{(x - 2)^2}$ với mọi $x \\ne 2$ và đồng biến trên khoảng $(-\\infty; 0)$.",
          correct: true,
          explanation: "Đúng. $f'(x) = 1 - \\dfrac{4}{(x-2)^2} = \\dfrac{x^2-4x}{(x-2)^2} > 0\\ \\forall x \\in (-\\infty; 0)$."
        },
        {
          id: "b",
          text: "Giá trị cực đại của hàm số $y = f(x)$ bằng $5$.",
          correct: false,
          explanation: "Sai. Giá trị cực đại là $y_{\\text{CĐ}} = f(0) = -3$, còn $y_{\\text{CT}} = f(4) = 5$ là giá trị cực tiểu."
        },
        {
          id: "c",
          text: "Đường tiệm cận xiên của $(C)$ tạo với hai trục tọa độ một tam giác có diện tích bằng $\\dfrac{1}{2}$.",
          correct: true,
          explanation: "Đúng. Tiệm cận xiên $y = x - 1$ cắt $Ox, Oy$ tại $A(1;0), B(0;-1) \\Rightarrow S_{\\triangle OAB} = \\dfrac{1}{2}\\cdot 1\\cdot 1 = \\dfrac{1}{2}$."
        },
        {
          id: "d",
          text: "Đồ thị $(C)$ nhận điểm $I(2; 1)$ làm tâm đối xứng và cắt trục hoành tại hai điểm phân biệt.",
          correct: false,
          explanation: "Sai. $x^2 - 3x + 6 = 0$ có $\\Delta = -15 < 0$ (vô nghiệm) nên đồ thị không cắt trục hoành."
        }
      ],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Ta viết $f(x) = x - 1 + \\dfrac{4}{x - 2}$, TXĐ $D = \\mathbb{R} \\setminus \\{2\\}$.</p>
  <ul>
    <li><strong>a) Đúng:</strong> $f'(x) = \\dfrac{x^2 - 4x}{(x - 2)^2} > 0$ trên $(-\\infty; 0)$ nên hàm số đồng biến trên $(-\\infty; 0)$.</li>
    <li><strong>b) Sai:</strong> $y_{\\text{CĐ}} = f(0) = -3$, còn $5 = f(4)$ là giá trị cực tiểu.</li>
    <li><strong>c) Đúng:</strong> Tiệm cận xiên $y = x - 1$ cắt hai trục tại $(1; 0)$ và $(0; -1)$, tạo tam giác vuông diện tích $\\dfrac{1}{2}$.</li>
    <li><strong>d) Sai:</strong> Tâm đối xứng $I(2; 1)$ nhưng phương trình $x^2 - 3x + 6 = 0$ vô nghiệm nên không cắt $Ox$.</li>
  </ul>
  <p class="final-answer">$\\Rightarrow$ <strong>Đáp án: a) Đúng; b) Sai; c) Đúng; d) Sai.</strong></p>
</div>`
    },
    {
      id: 2,
      part: "II",
      grade: "12",
      topic: "Ứng dụng đạo hàm vào mô hình thực tế (Hàm lượng oxy trại tôm An Giang)",
      question: "Tại một trại nuôi tôm công nghệ cao ở An Giang, hàm lượng oxy hòa tan trong nước ao (mg/lít) suốt $12$ giờ ban ngày ($0 \\le t \\le 12$, tính từ $6$ giờ sáng ứng với $t = 0$) được mô hình hóa bởi $O(t) = \\dfrac{24t}{t^2 + 9} + 4$. Xét tính đúng sai của các khẳng định sau:",
      svg: "",
      items: [
        {
          id: "a",
          text: "Trên đoạn $[0; 12]$, đạo hàm $O'(t) = \\dfrac{24(9 - t^2)}{(t^2 + 9)^2}$ và lượng oxy hòa tan nhỏ nhất bằng $4\\text{ mg/lít}$.",
          correct: true,
          explanation: "Đúng. $O'(t) = \\dfrac{24(9 - t^2)}{(t^2 + 9)^2}$ và $\\min_{[0;12]} O(t) = O(0) = 4$ mg/lít."
        },
        {
          id: "b",
          text: "Hàm lượng oxy hòa tan đạt giá trị lớn nhất trong $12$ giờ khảo sát bằng $8\\text{ mg/lít}$ lúc $9$ giờ sáng ($t = 3$).",
          correct: true,
          explanation: "Đúng. $\\max_{[0;12]} O(t) = O(3) = \\dfrac{72}{18} + 4 = 8$ mg/lít (ứng với $6 + 3 = 9$ giờ sáng)."
        },
        {
          id: "c",
          text: "Tổng thời gian trong $12$ giờ đó hàm lượng oxy hòa tan đạt từ $7{,}2\\text{ mg/lít}$ trở lên là $4$ giờ.",
          correct: false,
          explanation: "Sai. $O(t) \\ge 7{,}2 \\Leftrightarrow t^2 - 7{,}5t + 9 \\le 0 \\Leftrightarrow 1{,}5 \\le t \\le 6$, tổng thời gian là $6 - 1{,}5 = 4{,}5$ giờ."
        },
        {
          id: "d",
          text: "Sau $t = 3$ giờ, tốc độ suy giảm oxy nhanh nhất (cực đại của $-O'(t)$) tại $t = 3\\sqrt{3}$ giờ với giá trị $\\dfrac{1}{3}\\text{ mg/lít/giờ}$.",
          correct: true,
          explanation: "Đúng. $g(t) = -O'(t) = \\dfrac{24(t^2-9)}{(t^2+9)^2}$ có $g'(t) = \\dfrac{48t(27-t^2)}{(t^2+9)^3} = 0 \\Leftrightarrow t = 3\\sqrt{3}$ và $g(3\\sqrt{3}) = \\dfrac{1}{3}$."
        }
      ],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <ul>
    <li><strong>a) Đúng:</strong> $O'(t) = \\dfrac{24(9 - t^2)}{(t^2 + 9)^2}$; $O(0) = 4, O(3) = 8, O(12) = \\dfrac{100}{17} \\approx 5{,}88 \\Rightarrow \\min = 4$.</li>
    <li><strong>b) Đúng:</strong> $O_{\\max} = O(3) = 8$ mg/lít lúc $9$ giờ sáng.</li>
    <li><strong>c) Sai:</strong> $O(t) \\ge 7{,}2 \\Leftrightarrow \\dfrac{24t}{t^2 + 9} \\ge 3{,}2 \\Leftrightarrow 1{,}5 \\le t \\le 6 \\Rightarrow 4{,}5\\text{ giờ} \\ne 4\\text{ giờ}$.</li>
    <li><strong>d) Đúng:</strong> Xét $g(t) = -O'(t)$ trên $[3; 12]$, cực đại tại $t = 3\\sqrt{3}$ với giá trị $\\dfrac{24\\cdot 18}{36^2} = \\dfrac{1}{3}$ mg/lít/giờ.</li>
  </ul>
  <p class="final-answer">$\\Rightarrow$ <strong>Đáp án: a) Đúng; b) Đúng; c) Sai; d) Đúng.</strong></p>
</div>`
    },
    {
      id: 3,
      part: "II",
      grade: "12",
      topic: "Hình chiếu, đối xứng, góc và cực trị khoảng cách trong Oxyz",
      question: "Trên mặt sân thượng tòa nhà, chọn hệ trục $Oxyz$ với mặt sàn trùng $(Oxy)$, trục $Oz$ hướng lên trời (đơn vị: mét). Hai cột ăng-ten thẳng đứng có đỉnh $A'(1; 2; 3)$, $B'(5; 8; 9)$; cảm biến đặt tại $C(0; 2; 4)$ (như hình bên). Xét tính đúng sai của các khẳng định sau:",
      svg: SVG_TK1_12_P2_C3,
      items: [
        {
          id: "a",
          text: "Hình chiếu vuông góc của $B'$ lên $(Oxz)$ là $H(5; 0; 9)$.",
          correct: true,
          explanation: "Đúng. Chiếu lên $(Oxz)$ cho tung độ $y = 0$, được $H(5; 0; 9)$."
        },
        {
          id: "b",
          text: "Điểm đối xứng với $A'$ qua trục $Oz$ là $K(1; -2; -3)$.",
          correct: false,
          explanation: "Sai. Đối xứng qua $Oz$ giữ nguyên $z$, đổi dấu $x, y$ nên phải là $(-1; -2; 3)$."
        },
        {
          id: "c",
          text: "Góc tạo bởi hai dây căng $CA'$ và $CB'$ bằng $90^\\circ$.",
          correct: true,
          explanation: "Đúng. $\\overrightarrow{CA'} = (1; 0; -1)$, $\\overrightarrow{CB'} = (5; 6; 5) \\Rightarrow \\overrightarrow{CA'}\\cdot\\overrightarrow{CB'} = 5 + 0 - 5 = 0$."
        },
        {
          id: "d",
          text: "Đặt bộ thu $M \\in (Oxy)$ sao cho tổng chiều dài cáp $MA' + MB'$ ngắn nhất thì độ dài tối thiểu đó bằng $14\\text{ m}$ tại $M(2; 3{,}5; 0)$.",
          correct: true,
          explanation: "Đúng. Lấy $A'_1(1; 2; -3)$ đối xứng $A'$ qua $(Oxy)$: $A'_1B' = \\sqrt{4^2 + 6^2 + 12^2} = 14$ m, giao với $(Oxy)$ tại $k = 1/4 \\Rightarrow M(2; 3{,}5; 0)$."
        }
      ],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <ul>
    <li><strong>a) Đúng:</strong> Chiếu $B'(5; 8; 9)$ lên $(Oxz)$ được $H(5; 0; 9)$.</li>
    <li><strong>b) Sai:</strong> Đối xứng của $A'(1; 2; 3)$ qua trục $Oz$ là $(-1; -2; 3)$.</li>
    <li><strong>c) Đúng:</strong> $\\overrightarrow{CA'}\\cdot\\overrightarrow{CB'} = 1\\cdot 5 + 0\\cdot 6 + (-1)\\cdot 5 = 0 \\Rightarrow \\widehat{A'CB'} = 90^\\circ$.</li>
    <li><strong>d) Đúng:</strong> $A'_1(1; 2; -3)$ đối xứng $A'$ qua $(Oxy)$. $\\min(MA' + MB') = A'_1B' = \\sqrt{4^2 + 6^2 + 12^2} = 14\\text{ m}$ tại $M = A'_1B' \\cap (Oxy) = (2; 3{,}5; 0)$.</li>
  </ul>
  <p class="final-answer">$\\Rightarrow$ <strong>Đáp án: a) Đúng; b) Sai; c) Đúng; d) Đúng.</strong></p>
</div>`
    },
    {
      id: 4,
      part: "II",
      grade: "12",
      topic: "Các số đặc trưng đo độ phân tán mẫu số liệu ghép nhóm",
      question: "Một trạm khí tượng thống kê lượng mưa ngày (mm) trong $40$ ngày có mưa tại địa phương thành bảng sau:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:650px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:8px;\">Lượng mưa (mm)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[10; 20)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[20; 30)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[30; 40)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[40; 50)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[50; 60)</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:8px; font-weight:700;\">Số ngày</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">4</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">10</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">14</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">4</td></tr></table></div>Xét tính đúng sai của các khẳng định sau:",
      svg: "",
      items: [
        {
          id: "a",
          text: "Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng $50\\text{ mm}$.",
          correct: true,
          explanation: "Đúng. $R = 60 - 10 = 50$ mm."
        },
        {
          id: "b",
          text: "Tứ phân vị thứ nhất của mẫu số liệu ghép nhóm trên là $Q_1 = 26$.",
          correct: true,
          explanation: "Đúng. $Q_1 = 20 + \\dfrac{10 - 4}{10}\\cdot 10 = 26$."
        },
        {
          id: "c",
          text: "Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng $18{,}5$.",
          correct: false,
          explanation: "Sai. $Q_3 = 40 + \\dfrac{30 - 28}{8}\\cdot 10 = 42{,}5 \\Rightarrow \\Delta_Q = 42{,}5 - 26 = 16{,}5 \\ne 18{,}5$."
        },
        {
          id: "d",
          text: "Phương sai của mẫu số liệu ghép nhóm trên bằng $124{,}75$.",
          correct: true,
          explanation: "Đúng. $\\bar{x} = 34{,}5 \\Rightarrow s^2 = \\dfrac{52600}{40} - 34{,}5^2 = 1315 - 1190{,}25 = 124{,}75$."
        }
      ],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <ul>
    <li><strong>a) Đúng:</strong> $R = 60 - 10 = 50$ mm.</li>
    <li><strong>b) Đúng:</strong> $cf = [4, 14, 28, 36, 40]$, $Q_1 = 20 + \\dfrac{10 - 4}{10}\\cdot 10 = 26$.</li>
    <li><strong>c) Sai:</strong> $Q_3 = 40 + \\dfrac{30 - 28}{8}\\cdot 10 = 42{,}5 \\Rightarrow \\Delta_Q = 42{,}5 - 26 = 16{,}5$.</li>
    <li><strong>d) Đúng:</strong> $\\bar{x} = 34{,}5$; $s^2 = 1315 - 1190{,}25 = 124{,}75$.</li>
  </ul>
  <p class="final-answer">$\\Rightarrow$ <strong>Đáp án: a) Đúng; b) Đúng; c) Sai; d) Đúng.</strong></p>
</div>`
    }
  ],

  part3: [
    {
      id: 1,
      part: "III",
      grade: "12",
      topic: "Bài toán cực trị ứng dụng thực tế (Cường độ chiếu sáng cột đèn)",
      question: "Bên một quảng trường, khoảng cách từ chân cột đèn $A$ đến tâm đài phun nước $B$ là $AB = 8\\text{ m}$. Người ta dựng cột đèn $AC$ vuông góc mặt đất có chiều cao $h\\text{ (m)}\\ (h > 0)$. Theo vật lý quang học, cường độ chiếu sáng tại $B$ xác định bởi $I = k\\dfrac{\\sin\\alpha}{BC^2}$ ($k > 0$ là hằng số, $\\alpha = \\widehat{CBA}$). Để cường độ chiếu sáng tại $B$ đạt cực đại, chiều cao $h$ của cột đèn bằng bao nhiêu mét (làm tròn kết quả đến hàng phần trăm)?",
      svg: SVG_TK1_12_P3_C1,
      correctAnswer: "5,66",
      acceptableAnswers: ["5,66", "5.66"],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Trong $\\triangle ABC$ vuông tại $A$: $BC^2 = h^2 + 64$ và $\\sin\\alpha = \\dfrac{h}{\\sqrt{h^2 + 64}}$. Suy ra $I(h) = k\\cdot\\dfrac{h}{(h^2 + 64)^{3/2}}$.</p>
  <p>Đạo hàm $f(h) = \\dfrac{h}{(h^2 + 64)^{3/2}}$ cho $f'(h) = \\dfrac{64 - 2h^2}{(h^2 + 64)^{5/2}} = 0 \\Leftrightarrow h = \\sqrt{32} = 4\\sqrt{2} \\approx 5{,}66\\text{ m}$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Đáp số: 5,66</strong></p>
</div>`
    },
    {
      id: 2,
      part: "III",
      grade: "12",
      topic: "Bài toán tối ưu thể tích máng nước",
      question: "Một xưởng cơ khí gò tấm tôn phẳng dài $4\\text{ m}$, rộng $60\\text{ cm}$ thành máng dẫn nước dài $4\\text{ m}$ bằng cách chia bề rộng làm $3$ phần bằng nhau ($20\\text{ cm}$) rồi bẻ hai mép lên đều nhau tạo mặt cắt hình thang cân (như hình vẽ). Để máng chứa được thể tích nước tối đa, chiều rộng miệng máng (đáy lớn hình thang) phải bằng bao nhiêu centimét?",
      svg: SVG_TK1_12_P3_C2,
      correctAnswer: "40",
      acceptableAnswers: ["40"],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Gọi $x\\ (0 < x < 20)$ là hình chiếu cạnh bên lên đáy lớn; đáy lớn là $20 + 2x$ và chiều cao $h = \\sqrt{400 - x^2}$.</p>
  <p>Diện tích mặt cắt $S(x) = (20 + x)\\sqrt{400 - x^2}$ có $S'(x) = \\dfrac{-2(x^2 + 10x - 200)}{\\sqrt{400 - x^2}} = 0 \\Leftrightarrow x = 10\\text{ cm}$. Khi đó miệng máng rộng $20 + 2\\cdot 10 = 40\\text{ cm}$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Đáp số: 40</strong></p>
</div>`
    },
    {
      id: 3,
      part: "III",
      grade: "12",
      topic: "Độ lệch chuẩn của mẫu số liệu ghép nhóm",
      question: "Bảng dưới đây thống kê tuổi thọ (đơn vị: giờ) của $40$ viên pin sạc dự phòng được kiểm nghiệm tại phòng thí nghiệm:<div class=\"stat-table-wrapper\" style=\"overflow-x:auto; margin:10px 0;\"><table style=\"width:100%; max-width:650px; border-collapse:collapse; margin:auto; text-align:center; border:1px solid #94a3b8; background:#fff;\"><tr style=\"background:#f1f5f9;\"><th style=\"border:1px solid #cbd5e1; padding:8px;\">Tuổi thọ (giờ)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[200; 250)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[250; 300)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[300; 350)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[350; 400)</th><th style=\"border:1px solid #cbd5e1; padding:8px;\">[400; 450)</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:8px; font-weight:700;\">Số viên pin</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">4</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">8</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">15</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">9</td><td style=\"border:1px solid #cbd5e1; padding:8px;\">4</td></tr></table></div>Tính độ lệch chuẩn của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến hàng phần mười).",
      svg: "",
      correctAnswer: "55,3",
      acceptableAnswers: ["55,3", "55.3"],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Giá trị đại diện là $225, 275, 325, 375, 425$. Số trung bình $\\bar{x} = \\dfrac{13050}{40} = 326{,}25$.</p>
  <p>Phương sai $s^2 = \\dfrac{4380000}{40} - 326{,}25^2 = 3060{,}9375 \\Rightarrow s = \\sqrt{3060{,}9375} \\approx 55{,}3$ (giờ).</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Đáp số: 55,3</strong></p>
</div>`
    },
    {
      id: 4,
      part: "III",
      grade: "12",
      topic: "Chuyển động thẳng đều và vùng phủ sóng Radar trong Oxyz",
      question: "Trong không gian $Oxyz$ (đơn vị: mét), mặt đất là $(Oxy)$, một trạm radar kiểm soát bay đặt tại điểm $I(100; 200; 50)$ có bán kính phủ sóng $R = 300\\text{ m}$. Một Flycam bay thẳng đều từ $A(-200; 200; 200)$ đến $B(400; 500; 50)$ với tốc độ $v = 15\\text{ m/s}$. Tính thời gian Flycam nằm trong vùng phủ sóng của trạm radar (đơn vị: giây, làm tròn đến hàng phần mười).",
      svg: SVG_TK1_12_P3_C4,
      correctAnswer: "33,8",
      acceptableAnswers: ["33,8", "33.8"],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>$\\overrightarrow{AB} = (600; 300; -150) \\Rightarrow AB = 150\\sqrt{21}\\text{ m}$ và $\\overrightarrow{IA} = (-300; 0; 150)$. Gọi $\\overrightarrow{AM} = u\\overrightarrow{AB}\\ (u \\in [0; 1])$:</p>
  $$IM \\le 300 \\Leftrightarrow 21u^2 - 18u + 1 \\le 0 \\Leftrightarrow \\dfrac{9 - \\sqrt{60}}{21} \\le u \\le \\dfrac{9 + \\sqrt{60}}{21}.$$
  <p>Quãng đường nằm trong vùng phủ sóng: $d = \\dfrac{2\\sqrt{60}}{21}\\cdot 150\\sqrt{21} = \\dfrac{600\\sqrt{35}}{7}\\text{ m}$. Thời gian $\\Delta t = \\dfrac{d}{15} = \\dfrac{40\\sqrt{35}}{7} \\approx 33{,}8\\text{ s}$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Đáp số: 33,8</strong></p>
</div>`
    },
    {
      id: 5,
      part: "III",
      grade: "12",
      topic: "Cân bằng lực ba dây cáp trong hệ trục Oxyz",
      question: "Trong không gian $Oxyz$ (đơn vị: mét), một đèn sân khấu nặng $P = 1500\\text{ N}$ được treo cố định tại $S(0; 0; 2)$ bằng ba sợi dây cáp không giãn nối đến các móc neo trên khung trần tại $A(4; 0; 5)$, $B(-2; 2; 3)$ và $C(-2; -2; 3)$. Biết hệ ở trạng thái cân bằng, hợp lực ba dây $\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3$ cân bằng với trọng lực $\\vec{P} = (0; 0; -1500)$. Tính tổng độ lớn lực căng $F_1 + F_2 + F_3$ của ba sợi dây cáp (đơn vị: Newton).",
      svg: SVG_TK1_12_P3_C5,
      correctAnswer: "3300",
      acceptableAnswers: ["3300", "3.300", "3 300"],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>$\\overrightarrow{SA} = (4; 0; 3) \\ (SA=5)$, $\\overrightarrow{SB} = (-2; 2; 1)\\ (SB=3)$, $\\overrightarrow{SC} = (-2; -2; 1)\\ (SC=3)$.</p>
  <p>Đặt $\\vec{F}_1 = k_1\\overrightarrow{SA},\\; \\vec{F}_2 = k_2\\overrightarrow{SB},\\; \\vec{F}_3 = k_3\\overrightarrow{SC}$ và $\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3 + \\vec{P} = \\vec{0}$, giải hệ được $k_1 = k_2 = k_3 = 300$.</p>
  <p>Suy ra $F_1 = 300\\cdot 5 = 1500\\text{ N}$, $F_2 = F_3 = 300\\cdot 3 = 900\\text{ N}$. Tổng lực căng: $1500 + 900 + 900 = 3300\\text{ N}$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Đáp số: 3300</strong></p>
</div>`
    },
    {
      id: 6,
      part: "III",
      grade: "12",
      topic: "Khoảng cách ngắn nhất giữa hai vật chuyển động trong Oxyz",
      question: "Trong không gian $Oxyz$ (đơn vị: mét), hai thiết bị bay không người lái (Drone) xuất phát cùng lúc tại thời điểm $t = 0$. Drone 1 xuất phát từ $A_1(10; 20; 30)$ bay thẳng đều với vectơ vận tốc $\\vec{v}_1 = (6; -1; 5)\\text{ (m/s)}$; Drone 2 xuất phát từ $A_2(22; 8; 48)$ bay thẳng đều với vectơ vận tốc $\\vec{v}_2 = (2; 1; 1)\\text{ (m/s)}$. Để đánh giá nguy cơ va chạm, hãy tính khoảng cách ngắn nhất giữa hai Drone trong quá trình bay với $t \\ge 0$ (đơn vị: mét).",
      svg: "",
      correctAnswer: "6",
      acceptableAnswers: ["6"],
      explanation: `
<div class="solution-step">
  <strong>Lời giải chi tiết từ ThS. Lương Thanh Sáng:</strong>
  <p>Tại thời điểm $t \\ge 0$, $M_1(10 + 6t;\\; 20 - t;\\; 30 + 5t)$ và $M_2(22 + 2t;\\; 8 + t;\\; 48 + t)$.</p>
  <p>$\\overrightarrow{M_1M_2} = (12 - 4t;\\; -12 + 2t;\\; 18 - 4t)$, nên:</p>
  $$M_1M_2^2 = (12 - 4t)^2 + (-12 + 2t)^2 + (18 - 4t)^2 = 36t^2 - 288t + 612 = 36(t - 4)^2 + 36 \\ge 36.$$
  <p>Khoảng cách ngắn nhất đạt tại $t = 4\\text{ s}$ và bằng $\\sqrt{36} = 6\\text{ m}$.</p>
  <p class="final-answer">$\\Rightarrow$ <strong>Đáp số: 6</strong></p>
</div>`
    }
  ]
};

// Đăng ký 3 bộ đề TK1 vào cơ sở dữ liệu Trắc nghiệm Online
if (typeof EXAMS_DATABASE !== "undefined") {
  EXAMS_DATABASE["10_CK1_TK1"] = EXAM_10_CK1_TK1;
  EXAMS_DATABASE["11_CK1_TK1"] = EXAM_11_CK1_TK1;
  EXAMS_DATABASE["12_CK1_TK1"] = EXAM_12_CK1_TK1;
}
if (typeof window !== "undefined") {
  window.EXAM_10_CK1_TK1 = EXAM_10_CK1_TK1;
  window.EXAM_11_CK1_TK1 = EXAM_11_CK1_TK1;
  window.EXAM_12_CK1_TK1 = EXAM_12_CK1_TK1;
}
