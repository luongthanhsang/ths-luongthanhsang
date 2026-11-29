# -*- coding: utf-8 -*-
"""
Tạo 8 file audio MP3 (vi-VN-NamMinhNeural) cho Bài 1 Lớp 12: Tính đơn điệu và cực trị của hàm số
Đồng thời đo thời lượng chính xác qua Chrome Headless và đóng gói Base64 cache vào js/b12-1-audio-cache.js.
"""

import asyncio
import base64
import json
import os
import shutil
import subprocess
import edge_tts

VOICE = "vi-VN-NamMinhNeural"
AUDIO_DIR = "assets/audio"
os.makedirs(AUDIO_DIR, exist_ok=True)

SCRIPTS = {
    "b12_1_welcome.mp3": (
        "Thầy Lương Thanh Sáng thân ái chào tất cả các em học sinh lớp 12! "
        "Hôm nay chúng ta chính thức mở đầu chương trình Giải tích lớp 12 với bài học nền tảng nhưng vô cùng thú vị: "
        "Tính đơn điệu và cực trị của hàm số. "
        "Từ việc dự đoán thời điểm một vật chuyển động đảo chiều, thiết kế nhịp cầu vòm pa ra bon sao cho chịu lực tối ưu, "
        "cho đến bài toán tối đa hóa lợi nhuận sản xuất của doanh nghiệp, "
        "tất cả đều xoay quanh đạo hàm, chiều biến thiên và các điểm cực trị. "
        "Thầy tin rằng với từng ví dụ trực quan, bảng biến thiên mạch lạc và câu hỏi tương tác ngay trong bài giảng, "
        "các em sẽ làm chủ hoàn toàn chuyên đề trọng tâm này. Chúng ta cùng bắt đầu nhé!"
    ),
    "b12_1_goals.mp3": (
        "Phần 2. Mục tiêu và yêu cầu cần đạt của Bài 1: Tính đơn điệu và cực trị của hàm số. "
        "Sau khi hoàn thành bài học này, các em cần đạt được 4 mục tiêu trọng tâm chuẩn chương trình giáo dục phổ thông 2018. "
        "Thứ nhất, hiểu và sử dụng thành thạo dấu của đạo hàm cùng bảng biến thiên để xác định các khoảng đồng biến, nghịch biến của hàm số. "
        "Thứ hai, phân biệt rạch ròi điểm cực trị của hàm số, giá trị cực trị và điểm cực trị của đồ thị, "
        "đồng thời áp dụng đúng điều kiện đủ đổi dấu của đạo hàm khi tìm cực trị. "
        "Thứ ba, vận dụng đạo hàm vào các bài toán thực tế như khảo sát chiều chuyển động và bài toán tối ưu. "
        "Thứ tư, phát triển năng lực số khi biết sử dụng phần mềm vẽ đồ thị như GeoGebra để kiểm chứng tính đơn điệu và cực trị."
    ),
    "b12_1_hook.mp3": (
        "Chào mừng các em đến với tình huống mở đầu của Bài 1 theo Hình 1 chấm 1 sách giáo khoa Kết nối tri thức. "
        "Một chất điểm chuyển động thẳng có phương trình quãng đường s của t bằng t mũ 3 trừ 9 t bình cộng 15 t, với t lớn hơn hoặc bằng 0. "
        "Khi nhìn vào đồ thị, từ 0 đến 1 giây đường cong đi lên đạt đỉnh tại 7 mét; "
        "từ 1 đến 5 giây đường cong đi xuống tận âm 25 mét; rồi từ 5 giây trở đi lại tăng mạnh. "
        "Để giải thích chính xác bằng đại số mà không cần vẽ hình, "
        "ta chỉ cần xét dấu của đạo hàm s phẩy của t, chính là vận tốc tức thời v của t. "
        "Hãy cùng thầy khám phá quy luật kỳ diệu này ở Mục 1 và Mục 2 nhé!"
    ),
    "b12_1_sec1a.mp3": (
        "Chúng ta bắt đầu Tiểu mục 1a: Khái niệm tính đơn điệu của hàm số. "
        "Trước hết, hàm số y bằng f của x xác định trên khoảng K được gọi là đồng biến trên K "
        "nếu với mọi x 1 nhỏ hơn x 2 thuộc K ta có f của x 1 nhỏ hơn f của x 2, tức là đồ thị đi lên từ trái sang phải. "
        "Ngược lại, hàm số nghịch biến trên K nếu x 1 nhỏ hơn x 2 kéo theo f của x 1 lớn hơn f của x 2, đồ thị đi xuống từ trái sang phải. "
        "Để xét nhanh mà không cần lấy hai điểm bất kỳ, Định lí về dấu đạo hàm khẳng định: "
        "nếu đạo hàm f phẩy của x lớn hơn 0 với mọi x thuộc K thì hàm số đồng biến trên K; "
        "nếu f phẩy của x nhỏ hơn 0 với mọi x thuộc K thì hàm số nghịch biến trên K. "
        "Đặc biệt chú ý định lí mở rộng: khi f phẩy của x lớn hơn hoặc bằng 0 trên K và chỉ bằng 0 tại một số hữu hạn điểm "
        "thì hàm số vẫn đồng biến trên K, tương tự với f phẩy của x nhỏ hơn hoặc bằng 0. "
        "Cuối cùng, với những hàm như y bằng trị tuyệt đối của x không có đạo hàm tại x bằng 0, "
        "ta vẫn xét được tính đơn điệu bằng định nghĩa trên từng nhánh."
    ),
    "b12_1_sec1b.mp3": (
        "Bây giờ chúng ta sang Tiểu mục 1b: Sử dụng bảng biến thiên để xét tính đơn điệu của hàm số. "
        "Đây là kỹ năng giải bài tập quan trọng nhất trong toàn bộ chuyên đề khảo sát hàm số. "
        "Quy trình chuẩn của chúng ta gồm đúng bốn bước. "
        "Bước 1: Tìm tập xác định của hàm số, đặc biệt lưu ý mẫu số phải khác 0 ở hàm phân thức. "
        "Bước 2: Tính đạo hàm cấp một f phẩy của x và tìm tất cả các điểm thuộc tập xác định mà tại đó f phẩy của x bằng 0 hoặc đạo hàm không xác định. "
        "Bước 3: Sắp xếp các điểm tìm được theo thứ tự tăng dần từ trái sang phải và lập bảng biến thiên gồm ba dòng: x, f phẩy của x và f của x. "
        "Ở dòng f phẩy của x ta điền dấu cộng hoặc trừ; ở dòng f của x ta vẽ mũi tên đi lên với dấu cộng và đi xuống với dấu trừ. "
        "Bước 4: Dựa vào các khoảng mang dấu cộng và dấu trừ để kết luận khoảng đồng biến, khoảng nghịch biến. "
        "Thầy nhắc một lỗi sai kinh điển cần tránh: tuyệt đối không dùng ký hiệu hợp giữa hai khoảng đơn điệu bị tách bởi điểm gián đoạn!"
    ),
    "b12_1_sec2a.mp3": (
        "Chào mừng các em đến với Tiểu mục 2a: Khái niệm cực trị của hàm số. "
        "Quan sát một ngọn đồi hay một thung lũng trên đồ thị, phần nhô cao nhất xung quanh một vùng lân cận được gọi là điểm cực đại, "
        "còn phần trũng thấp nhất trong vùng lân cận được gọi là điểm cực tiểu. "
        "Cụ thể theo định nghĩa sách giáo khoa trang 9: x 0 được gọi là điểm cực đại của hàm số f "
        "nếu tồn tại một khoảng chứa x 0 sao cho f của x nhỏ hơn f của x 0 với mọi x khác x 0 trong khoảng đó; "
        "tương tự, x 0 là điểm cực tiểu nếu f của x lớn hơn f của x 0 trong một khoảng chứa x 0. "
        "Điều các em đặc biệt hay bị bẫy trong đề thi là phân biệt ba tên gọi: "
        "Điểm cực đại của hàm số là hoành độ x 0; Giá trị cực đại hay cực đại là tung độ y bằng f của x 0; "
        "còn Điểm cực đại của đồ thị hàm số phải là một cặp tọa độ M 0 mở ngoặc x 0 chấm phẩy f của x 0 đóng ngoặc. "
        "Cuối cùng hãy nhớ: cực trị chỉ mang tính chất địa phương, "
        "nên đôi khi giá trị cực tiểu ở vùng này vẫn có thể lớn hơn giá trị cực đại ở một vùng khác!"
    ),
    "b12_1_sec2b.mp3": (
        "Bây giờ thầy trò ta cùng đến với Tiểu mục 2b: Cách tìm cực trị của hàm số bằng đạo hàm. "
        "Dựa vào bảng biến thiên, các em dễ dàng nhận thấy một quy luật tự nhiên theo Định lí trang 10 sách giáo khoa: "
        "Giả sử hàm số f liên tục trên khoảng mở từ a đến b chứa điểm x 0 và có đạo hàm trên khoảng này trừ có thể tại x 0. "
        "Khi x đi qua x 0: nếu f phẩy của x đổi dấu từ dương sang âm, đồ thị đang đi lên chuyển sang đi xuống nên x 0 là điểm cực đại; "
        "ngược lại, nếu f phẩy của x đổi dấu từ âm sang dương, đồ thị đang đi xuống chuyển sang đi lên nên x 0 là điểm cực tiểu. "
        "Còn nếu f phẩy của x bằng 0 tại x 0 nhưng không đổi dấu, chẳng hạn như hàm số y bằng x mũ 3 tại x bằng 0, "
        "thì x 0 hoàn toàn không phải là điểm cực trị. "
        "Ngoài ra với hàm có đạo hàm cấp hai, nếu f phẩy tại x 0 bằng 0 và f hai phẩy tại x 0 nhỏ hơn 0 thì x 0 là điểm cực đại; "
        "còn nếu f hai phẩy tại x 0 lớn hơn 0 thì x 0 là điểm cực tiểu."
    ),
    "b12_1_wrapup.mp3": (
        "Qua bài học hôm nay, các em đã có trong tay hai công cụ cực kỳ sắc bén của Giải tích 12: "
        "bảng biến thiên để xét tính đơn điệu và quy tắc đổi dấu đạo hàm để tìm cực trị. "
        "Áp dụng ngay vào bài toán chất điểm mở đầu s của t bằng t mũ 3 trừ 9 t bình cộng 15 t: "
        "lấy đạo hàm ta thu được vận tốc v của t bằng 3 t bình trừ 18 t cộng 15, triệt tiêu tại t bằng 1 và t bằng 5. "
        "Từ đó chất điểm chuyển động theo chiều dương trên khoảng 0 đến 1 và từ 5 đến dương vô cùng, "
        "còn trong khoảng từ 1 đến 5 giây thì chuyển động ngược chiều âm trong tổng cộng 4 giây; "
        "đồng thời hai thời điểm đổi chiều đúng bằng điểm cực đại t bằng 1 giây tại vị trí 7 mét và điểm cực tiểu t bằng 5 giây tại vị trí âm 25 mét. "
        "Bây giờ hãy cùng thầy chinh phục Phần 4 luyện tập theo chuẩn đề thi 2026 nhé!"
    )
}


def split_sentences(text, max_len=420):
    import re
    parts = [p.strip() for p in re.split(r'(?<=[.!?])\s+', text.strip()) if p.strip()]
    chunks, cur = [], ""
    for p in parts:
        if len(cur) + len(p) + 1 <= max_len:
            cur = (cur + " " + p).strip()
        else:
            if cur:
                chunks.append(cur)
            cur = p
    if cur:
        chunks.append(cur)
    return chunks


async def generate_file(filename, text):
    filepath = os.path.join(AUDIO_DIR, filename)
    if os.path.exists(filepath) and os.path.getsize(filepath) > 10000:
        print(f"Skipping existing valid: {filename} ({os.path.getsize(filepath):,} bytes)", flush=True)
        return True

    chunks = split_sentences(text, 240)
    part_bytes = []
    for c_idx, chunk_text in enumerate(chunks, 1):
        tmp_path = f"{filepath}.part{c_idx}.mp3"
        ok_chunk = False
        for attempt in range(1, 11):
            print(f"Generating {filename} chunk {c_idx}/{len(chunks)} ({len(chunk_text)} chars, Attempt {attempt})...", flush=True)
            try:
                communicate = edge_tts.Communicate(chunk_text, VOICE)
                await asyncio.wait_for(communicate.save(tmp_path), timeout=15.0)
                if os.path.exists(tmp_path) and os.path.getsize(tmp_path) > 1000:
                    with open(tmp_path, "rb") as fp:
                        part_bytes.append(fp.read())
                    os.remove(tmp_path)
                    ok_chunk = True
                    break
            except Exception as e:
                print(f"  -> Error {filename} chunk {c_idx}: {type(e).__name__}: {e}", flush=True)
            if os.path.exists(tmp_path):
                os.remove(tmp_path)
            await asyncio.sleep(1.5)
        if not ok_chunk:
            return False
        await asyncio.sleep(1.0)

    with open(filepath, "wb") as out_fp:
        for b in part_bytes:
            out_fp.write(b)
    size = os.path.getsize(filepath)
    print(f"  -> OK: {filename} ({size:,} bytes)", flush=True)
    return size > 5000


def measure_durations(file_paths):
    abs_list = [os.path.abspath(p).replace("\\", "/") for p in file_paths]
    html = """<!DOCTYPE html><html><body><div id="res"></div><script>
const files = %s;
const results = {};
let pending = files.length;
files.forEach(f => {
  const a = new Audio(f);
  a.addEventListener('loadedmetadata', () => {
    results[f] = Math.round(a.duration * 100) / 100;
    pending--;
    if (pending === 0) document.getElementById('res').textContent = JSON.stringify(results);
  });
  a.addEventListener('error', () => {
    results[f] = 20.0;
    pending--;
    if (pending === 0) document.getElementById('res').textContent = JSON.stringify(results);
  });
});
</script></body></html>""" % json.dumps(abs_list)

    temp_html = "scripts/temp_b12_1_dur.html"
    with open(temp_html, "w", encoding="utf-8") as f:
        f.write(html)

    chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
    file_url = "file:///" + os.path.abspath(temp_html).replace("\\", "/")
    res = subprocess.run(
        [chrome_path, "--headless=new", "--allow-file-access-from-files", "--virtual-time-budget=5000", "--dump-dom", file_url],
        capture_output=True, text=True, timeout=20
    )
    try:
        os.remove(temp_html)
    except Exception:
        pass

    dom = res.stdout
    start = dom.find('<div id="res">')
    end = dom.find("</div>", start)
    final_durs = {}
    if start != -1 and end != -1:
        dur_map = json.loads(dom[start + len('<div id="res">'):end])
        for rel in file_paths:
            abs_p = os.path.abspath(rel).replace("\\", "/")
            final_durs[rel] = dur_map.get(abs_p, 20.0)
    else:
        final_durs = {rel: 20.0 for rel in file_paths}
    return final_durs


async def main():
    print("=== TẠO 8 FILE AUDIO MP3 CHO BÀI 1 LỚP 12 (vi-VN-NamMinhNeural) ===", flush=True)
    for fname, txt in SCRIPTS.items():
        ok = await generate_file(fname, txt)
        if not ok:
            raise RuntimeError(f"Failed generating {fname}")
        await asyncio.sleep(1.0)

    rel_paths = [f"assets/audio/{fname}" for fname in SCRIPTS.keys()]
    durations = measure_durations(rel_paths)
    print("\nMeasured durations:", flush=True)
    for k, v in durations.items():
        print(f'  "{k}": {v},', flush=True)

    cache = {}
    for rel in rel_paths:
        with open(rel, "rb") as fp:
            b64 = base64.b64encode(fp.read()).decode("utf-8")
        data_uri = f"data:audio/mpeg;base64,{b64}"
        cache[rel] = data_uri
        cache[os.path.basename(rel)] = data_uri

    cache_js = (
        "// Audio Cache Base64 - Bài 1 Lớp 12: Tính đơn điệu và cực trị của hàm số\n"
        "// ThS. Lương Thanh Sáng - THPT Nguyễn Văn Thoại\n"
        "window.B12_1_AUDIO_CACHE = " + json.dumps(cache, ensure_ascii=False) + ";\n"
        "if (typeof window !== 'undefined') window.AUDIO_CACHE = Object.assign(window.AUDIO_CACHE || {}, window.B12_1_AUDIO_CACHE);\n"
    )

    with open("js/b12-1-audio-cache.js", "w", encoding="utf-8") as f:
        f.write(cache_js)

    os.makedirs("BAN_CAP_NHAT_NETLIFY/js", exist_ok=True)
    os.makedirs("BAN_CAP_NHAT_NETLIFY/assets/audio", exist_ok=True)
    shutil.copy2("js/b12-1-audio-cache.js", "BAN_CAP_NHAT_NETLIFY/js/b12-1-audio-cache.js")
    for rel in rel_paths:
        shutil.copy2(rel, os.path.join("BAN_CAP_NHAT_NETLIFY", rel))

    with open("scripts/b12_1_durations.json", "w", encoding="utf-8") as f:
        json.dump(durations, f, indent=2)

    print(f"\nDONE! Saved js/b12-1-audio-cache.js ({os.path.getsize('js/b12-1-audio-cache.js'):,} bytes) & synced to BAN_CAP_NHAT_NETLIFY.", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
