# 🎮 Kho Mini Game Vui Nhộn

Bộ sưu tập web mini-game thuần **HTML5, CSS3 và Vanilla JavaScript** (không cần cài đặt thư viện hay bước build), đi kèm trang **Dashboard** (`index.html`) giúp lọc theo số người chơi và chuyển đổi game nhanh chóng. Cả 5 game đều chia sẻ chung ngôn ngữ thiết kế arcade sáng sủa (thanh Top Bar đồng bộ 3 nút **`← · 🔊 · ❓`**, Hero Banner mẹo nhanh, hộp thoại **`📖 Cách Chơi`** rõ ràng và favicon vector SVG riêng trên từng tab trình duyệt), tổng hợp âm thanh trực tiếp bằng **Web Audio API** và lưu tiến trình/kỷ lục cục bộ qua `localStorage`.

> 📋 Xem lịch sử cập nhật chi tiết tại [CHANGELOG.md](./CHANGELOG.md).

---

## 🕹️ Danh sách Mini Game

### 1. 🐹 Đập Chuột Chũi Đồng Cỏ (`games/whack-a-mole/`)
- **Thể loại:** 1 người chơi · Phản xạ · Chiến thuật Bùa & Sưu tầm · Hỗ trợ cả Desktop & Mobile
- **4 chế độ chơi × 3 mức độ khó (`🌱 Dễ · ⚡ Trung Bình · 🔥 Cao`):**
  - **👑 Đấu Trùm (60s):** 60 giây kịch tính kèm sự kiện bản đồ, thử thách Đố nhanh phản xạ và 15 giây cuối quyết đấu Trùm bản địa (đổi hố né đòn, gồng phản công phá chiêu & Khiên Gai phản đòn).
  - **⚔️ Liên Đấu 6 Trùm — Đấu Trường Sinh Tử (`Boss Rush v2`):** Chinh phục liên tiếp **6 Trùm Hệ Sinh Thái** (kết màn **🌋 Hỏa Long Vương Dung Nham**) với **4 Tim sinh tử ❤️**, **Khóa Pha 50% HP**, **Vòng Canh Nhịp ⚡ PARRY**, tương tác bàn chơi đa tầng (**🧙‍♂️ Hộ Vệ hồi máu**, **💣 Bom hẹn giờ**, **🔢 Phá Ấn thứ tự ①→②→③**, **🔥 Ô Dung Nham Cháy**), **🔥 Thanh Nộ Làm Chậm Thời Gian (Overdrive ×2 HP)**, chọn **Thẻ Cường Hóa & 4 Thẻ Giao Kèo Rủi Ro (kiểu Hades)** giữa mỗi ải, chấm hạng **`S+ / S / A / B`** và nổ **Rương Vàng Quán Quân**!
  - **❤️ Sinh Tồn (3 ❤️):** Vô tận với 3 tim, tốc độ co giãn mượt theo độ khó cùng chu kỳ Sự kiện bản đồ, Đố nhanh, Đảo Luật 15s và Mini-Boss hồi tim định kỳ.
  - **⚡ Siêu Tốc (30s):** Thú trồi thụt siêu tốc độ, cao trào **10s cuối Siêu Xung (`x2` vàng)** mỗi cú đập chuẩn.
- **Cửa Hàng (`11 loại búa` · `9 bản đồ` · `4 Bùa Bổ Trợ`):**
  - **🎒 4 Bùa Bổ Trợ chiến thuật (mang tối đa 2 loại/ván, mua lẻ `×1` hoặc gói `×3` giảm 13%):** *🛡️ Bùa Hộ Mệnh* (đỡ trọn 1 lỗi đập nhầm đầu tiên), *🧲 Nam Châm Hoàng Kim* (`+60%` Chuột Vàng cả ván & `+1 🪙` mỗi cú đập trong `20s` đầu), *⏳ Đồng Hồ Sinh Lực* (`+10s` hoặc `+1 ❤️` ở Sinh Tồn) và *💥 Bom Sấm Sét* (kích hoạt nút nổi hoặc phím `Space` quét sạch chuột, giải phạt, phá Khiên & gây `3 HP` + choáng Trùm `1.4s`).
  - **11 loại búa** (kèm thần binh mới **🐉 Búa Hỏa Long Dung Nham** với 3 skin *🌋 Xích Viêm Long · 💙 Lam Viêm Long · 💜 Tử Long Nham* & 3 tuyệt kỹ nâng cấp *🌋 Địa Chấn Dung Nham → ☄️ Thiên Thạch Hỏa Long → 🐉 Hỏa Long Giáng Thế*; tổng **8/11 búa có bộ Skin ngoại trang** kèm hiệu ứng hạt riêng) và **9 bản đồ** (kèm bản đồ mới **🌋 Núi Lửa Dung Nham** có Đêm Dung Nham Tím, bộ Quái Thú Nham Thạch & Trùm **👑 Hỏa Long Vương**).
- **Hồ sơ & Thành tích:** Lưu tối đa **5 hồ sơ người chơi** (6 ảnh đại diện), **27 huy hiệu** và bảng thống kê chi tiết.

### 2. 👑 Đường Đua Tứ Quý — Giải Cứu Công Chúa (`games/duong-dua-tu-quy/`)
- **Thể loại:** 1 người chơi / Đấu Bot AI / 2 người chơi chia màn hình · Đua vượt chướng ngại 4 mùa
- **Bố cục màn hình linh hoạt:** Mặc định **chia ngang 50/50 (Trên / Dưới)** với HUD 1 hàng gọn cho tầm nhìn ngang rộng gấp đôi, đi kèm nút chuyển nhanh **`⬓ Ngang` ↔ `◫ Dọc`** ngay trên thanh công cụ.
- **3 kiểu chơi:**
  - **👥 2 Người chơi:** Đấu trực tiếp trên cùng bàn phím (`W/A/S/D` cho P1 và `↑/←/↓/→` cho P2).
  - **🤖 Đấu Bot AI:** Người chơi điều khiển bằng **phím mũi tên** (`↑/←/↓/→`) đấu với Bot 3 cấp độ (**Dễ**, **Vừa**, **Khó**) biết né hố nham thạch, nhảy kép qua ống hoa ăn thịt, trượt chui dầm gạch, né cầu lửa rơi và chủ động nhặt vật phẩm.
  - **👤 1 Người chơi (Solo):** Chơi đơn toàn màn hình kèm lưu kỷ lục cá nhân theo từng chế độ.
- **3 chế độ thi đấu:**
  - **⚔️ Sinh Tồn:** 3 tim (hỗ trợ nửa tim), trụ lại lâu nhất để chiến thắng.
  - **⏱️ Đua 60s:** Không bị loại, chạm chướng ngại vật chỉ bị trừ món ăn và chậm nhẹ — ghi điểm cao nhất trong 60 giây.
  - **🏰 Đua 500m:** Kèm thanh tiến độ trực tiếp, chạm Lâu Đài `500m` trước để giải cứu Công Chúa.
- **4 linh thú theo 4 mùa** *(mỗi thẻ chọn hiển thị trực tiếp khung cảnh 4 mùa động)*:
  - 🌸 **Thỏ** (Xuân · 🥕 Cà rốt) · ☀️ **Vịt** (Hạ · 🌽 Bắp) · 🍁 **Sóc** (Thu · 🌰 Hạt dẻ) · ❄️ **Cánh cụt** (Đông · 🐟 Cá)
- **Cơ chế & Hiệu ứng nổi bật:**
  - Giao diện sảnh đồng bộ 3 nút góc phải (`← · 🔊 · ❓` mở hộp thoại **📖 Cách Chơi**), thanh chọn kiểu chơi & chế độ 2 hàng cố định không nhảy UI; nhân vật hoạt ảnh mượt (squash & stretch, bước chạy elip, chớp mắt, lộn vòng 360° khi nhảy kép).
  - **Trượt tiến về phía trước (`S` / `↓`):** Nhân vật ngả người đá chân trượt lướt chui dầm gạch, để lại **vết trượt trên mặt cỏ/tuyết**, bụi bắn và vệt gió tốc độ.
  - 4 cấp độ tăng tốc dần kèm chu kỳ **Ngày / Đêm**; ống cống rắn bắt buộc phải nhảy qua (bị kẹt đẩy ra khỏi màn hình là loại ngay).
  - **Cân bằng vật phẩm:** Gom đủ **15 món yêu thích → 🛡️ Khiên**, đủ **30 món → 🚀 Bắn Tên Lửa** sang đối thủ (hoặc thưởng `+5 món` + tăng tốc ở chế độ Solo). Chỉ ăn **❤️ Trái Tim** rơi ra từ ô `?` (kèm hiệu ứng tim bay, nảy đất & đài phun tim) mới hồi máu!
  - Phím tắt: `P` / `Esc` tạm dừng, `M` bật/tắt âm thanh, `Enter` / `Space` bắt đầu hoặc đấu lại nhanh.

### 3. ⚖️ Tháp Bập Bênh — Wobbly Stack (`games/thap-bap-benh/`)
- **Thể loại:** 1 người chơi / 2 người đối kháng luân phiên / Đấu Bot AI · Vật lý cân bằng & căn nhịp 1 chạm · Hỗ trợ cả Desktop & Mobile
- **3 chế độ chơi rõ ràng:**
  - **👤 Solo Vô Tận:** 1 người chơi với 3 tim, đua kỷ lục điểm số & chiều cao tầng (lưu cục bộ trên `localStorage`).
  - **⚔️ 2P Đối Kháng:** 2 người chơi thay phiên thả khối trên cùng một bệ bập bênh kiểu Jenga (chọn **1 Ván Nhanh** hoặc **3 Ván (Thắng 2)**), có đồng hồ đếm ngược mỗi lượt, đặt tên người chơi tùy chọn và **Thử Thách Vui Sau Trận** ngẫu nhiên.
  - **🤖 Đấu Với Bot:** 1 người đấu luân phiên với Bot AI tự tính toán mô-men lực để cân bằng bệ và tương tác bằng bong bóng thoại vui nhộn.
- **3 độ khó & 10 vật thể phân nhóm trọng lượng chiến thuật:**
  - **Độ khó:** `🌱 Dễ (Trẻ em)` · `⚡ Chuẩn` · `🔥 Hỗn Loạn` (thêm hiệu ứng gió thổi đẩy tháp & tốc độ cần cẩu nhanh hơn).
  - **🪶 Nhóm Nhẹ (`☁️ Gối Mây`, `🍞 Bánh Mì`, `🧸 Gấu Bông`):** Rơi chậm êm (riêng Gối Mây lơ lửng như lông vũ), bản rộng để mở nền an toàn.
  - **⚖️ Nhóm Vừa (`🎁 Hộp Quà`, `🎂 Bánh Kem`, `📦 Thùng Gỗ`):** Cân bằng dễ kiểm soát, Bánh Kem cao giúp leo tầng nhanh.
  - **🏋️ Nhóm Nặng (`🐱 Mèo Mập`, `🍉 Dưa Hấu`, `🪨 Tạ Sắt 10T`):** Rơi mạnh, tạo lực nghiêng lớn để kéo ngược bệ cứu nguy hoặc gài bẫy đối thủ 2P.
  - **✨ Đặc Biệt (`👑 Vương Miện Vàng`):** Xuất hiện định kỳ, thả trúng giúp kéo bệ ổn định gần `0°` và nhân đôi điểm (`×2`).
- **Trải nghiệm & Điều khiển:**
  - Giao diện Lobby toàn màn hình kèm mẹo nhanh ở đầu trang, nhãn trọng lượng gắn trực tiếp trên cần cẩu và gợi ý thông minh tự ẩn trong vài lượt đầu.
  - Bầu trời chuyển cảnh mượt theo chiều cao tháp: *Đồng Cỏ Nắng Sớm → Hoàng Hôn Rực Rỡ → Đêm Sao Lấp Lánh → Ngoài Vũ Trụ*.
  - Điều khiển **1 chạm**: chạm màn hình / click chuột / bấm nút **THẢ KHỐI!**, hoặc dùng phím bàn phím (P1: `Space`/`W`/`A`/`S`, P2: `Enter`/`↑`/`↓`/`L`, `P`/`Esc` tạm dừng).

### 4. 🧠 Bẫy Não 3 Giây — Stroop Battle (`games/bay-nao-3-giay/`)
- **Thể loại:** 1 người chơi / 2 người đối kháng chia màn hình & phím · Phản xạ siêu tốc & đánh lừa thị giác · Hỗ trợ cả Desktop & Mobile
- **3 chế độ chơi (lưới 3 cột gọn gàng trên mọi màn hình):**
  - **⏱️ Solo 60 Giây:** Chạy đua trả lời đúng nhiều nhất trong 60 giây, thưởng **⚡ Siêu Tốc**, chuỗi Combo lên **🔥 FEVER ×4**, lưu kỷ lục điểm cục bộ (`localStorage`).
  - **❤️ Solo Sinh Tồn (3 Mạng):** Vô tận với thanh thời gian mỗi câu rút ngắn dần theo độ khó, lưu kỷ lục số câu vượt qua.
  - **⚔️ 2P Đối Kháng (`Đua 10 Điểm` / `Đua 15 Điểm`):** Hai người cùng nhìn một câu hỏi — ai bấm đúng trước ăn điểm; **bấm sai bị phủ băng `🧊 ĐÓNG BĂNG 1,5 giây`**, kèm tùy chọn tên người chơi và **Thử Thách Vui Sau Trận**.
- **6 kiểu câu hỏi bẫy não xoay vòng (`3 độ khó`: Dễ / Chuẩn / Siêu Lú):**
  - **🎨 Màu & Chữ:** Chọn Màu chữ, Nghĩa chữ hoặc **📦 Màu nền thẻ** (`🔴 ĐỎ · 🔵 XANH · 🟡 VÀNG · 🟣 TÍM`).
  - **🧭 Mũi Tên & Hướng:** Chọn theo Mũi tên, Chữ, hoặc thẻ tím **`🔄 ĐẢO NGƯỢC MŨI TÊN / CHỮ`**.
  - **🔢 Đếm Số Lượng:** Hiện dãy số lặp (ví dụ `3 3 3 3`) → đếm số lượng chữ số (`4`) hay đọc giá trị số (`3`).
  - **🔷 Hình Khối & Tên:** Hình vẽ (`⭕ 🟥 🔺 ⭐`) đánh lừa với tên hình khác.
  - **🐾 Con Vật & Tiếng Kêu:** Hình con vật (`🐱 🐶 🐸 🦆`) xen lẫn tên gọi hoặc tiếng kêu (`GÂU GÂU`, `MEO MEO`, `ỘP ỘP`, `QUẠC QUẠC`).
  - **🔍 Cỡ Chữ vs Giá Trị:** 4 con số với cỡ chữ chênh lệch mạnh → chọn Giá trị lớn/nhỏ nhất hay Số in cỡ to/nhỏ nhất.
- **Chế độ `🔄 Đối Mặt` công bằng 100% & Điều khiển:**
  - Khi bật **`🔄 Đối Mặt`** ở chế độ 2P (trên điện thoại/máy tính bảng), hệ thống nhân đôi thẻ câu hỏi ở giữa: **thẻ trên xoay 180° hướng về P2**, **thẻ dưới hướng xuôi về P1** (đồng bộ thanh thời gian, phản hồi & rung thẻ) để 2 người ngồi đối diện đọc công bằng như nhau.
  - Phím bấm: **1P** dùng `W A S D`, `↑ ← ↓ →`, `1–4` hoặc chạm trực tiếp; **2P** chia đôi **P1 (`W A S D`)** vs **P2 (`↑ ← ↓ →` / `I J K L`)** hoặc chạm cảm ứng đa điểm đồng thời.

### 5. 🏪 Cửa Hàng Hay Quên — Spot the Swap (`games/cua-hang-hay-quen/`)
- **Thể loại:** Trí nhớ hình ảnh & quan sát nhanh · 1 người / 2 người đua bấm / Team Meeting (2 đội) · Hỗ trợ cả Desktop & Mobile
- **Cách chơi:** Khung cảnh cửa hàng minh họa dễ thương xuất hiện trong **5 giây** (tùy chỉnh `🌱 Dễ 6s` / `⚡ Chuẩn 5s` / `🔥 Tinh Mắt 4s`) với **8–15 đồ vật** xếp trên kệ. Sau đó **màn rèm đóng lại 1 giây** rồi mở ra kèm **1–3 thay đổi tinh quái**:
  - **👻 Biến Mất:** Một món biến mất hoàn toàn để lại khoảng trống (hiện bóng mờ khi tìm ra).
  - **🎨 Đổi Màu:** Một món lén đổi sang bảng màu hoàn toàn mới.
  - **🙃 Xoay Ngược:** Một món bị lộn ngược 180° trồng cây chuối.
  - **🎭 Kẻ Giả Mạo:** Một nhân vật lạ mặt (*Vịt Kính Râm, UFO, Ếch Hoàng Tử, Bạch Tuộc Hồng, Bé Ma Đeo Nơ, Robot, Chuối Ngầu, Cáo Ninja*) lẻn vào chỗ trống hoặc đánh tráo một món cũ!
- **5 khung cảnh vector minh họa & 44 đồ vật SVG tùy biến:** *🧋 Quán Trà Sữa Mèo Ú*, *💻 Bàn Làm Việc Sáng Tạo*, *🌻 Khu Vườn Nắng Sớm*, *🥐 Tiệm Bánh Ngọt Pháp*, *📚 Hiệu Sách Cổ Tích*.
- **3 chế độ chơi (lưới 3 cột gọn gàng trên mọi màn hình):**
  - **👤 Solo Thử Thách:** Tìm hết điểm khác biệt trước khi hết giờ, số đồ vật (`8→15`) và độ tinh vi tăng dần theo màn, có 3 mạng, chuỗi Combo nhân điểm, nút **`👀 Hé Rèm`** (2 lần/ván) và lưu kỷ lục cục bộ (`localStorage`).
  - **⚡ 2P Đua Bấm Nhanh:** Hai khung cảnh đồng bộ song song trên cùng màn hình — ai chạm/bấm đúng điểm đổi trước ăn điểm ngay, bấm bừa bị trừ `-35đ` và choáng `0,85s`! Hỗ trợ chạm trực tiếp trên tablet/điện thoại và bàn phím trên laptop (**P1:** `W A S D + Space`, **P2:** `↑ ← ↓ → + Enter`).
  - **🎤 Team Meeting (2 Đội Hô Đáp Án):** Một sân chơi siêu lớn để share màn hình họp nhóm, tự động bật **số thứ tự ô `1–15`**, thanh chọn nhanh **`🟠 Đội 1 (Q)`** / **`🔵 Đội 2 (P)`** (đúng `+điểm`, hô sai `-40đ`), nút **`🔄 Xem Cảnh Gốc`** so sánh trước/sau cuối mỗi vòng và **Thử Thách Vui Sau Trận**.

---

## 📁 Cấu trúc thư mục

```text
mini-game/
├── index.html                  # Trang Dashboard chọn và lọc mini-game
├── styles.css                  # Giao diện Dashboard
├── games-catalog.js            # Danh mục metadata & ảnh bìa SVG của các game
├── README.md                   # Tài liệu giới thiệu dự án
├── CHANGELOG.md                # Lịch sử phiên bản & thay đổi
└── games/
    ├── whack-a-mole/           # Game 1: Đập Chuột Chũi Đồng Cỏ
    │   ├── index.html
    │   ├── style.css
    │   └── js/
    │       ├── config.js       # 4 chế độ, 11 búa & skin/kỹ năng, 9 môi trường, 4 bùa, 27 huy hiệu
    │       ├── sprites.js      # Vector SVG nhân vật, búa, khóm cỏ & đồng xu
    │       ├── particles.js    # Hệ thống Canvas FX 60fps & tuyệt kỹ búa
    │       ├── audio.js        # Âm thanh tổng hợp Web Audio API
    │       ├── storage.js      # Quản lý 5 hồ sơ người chơi (localStorage)
    │       └── game.js         # Vòng lặp game, AI spawn, UI & Cửa Hàng
    └── duong-dua-tu-quy/       # Game 2: Đường Đua Tứ Quý
        ├── index.html
        ├── styles.css
        └── js/
            ├── constants.js    # Cấu hình thế giới, 4 nhân vật, 3 chế độ, Bot
            ├── ai.js           # BotController AI (Dễ / Vừa / Khó)
            ├── storage.js      # Lưu kỷ lục Solo theo chế độ (localStorage)
            ├── audio.js        # Nhạc nền & hiệu ứng âm thanh Web Audio API
            ├── renderer.js     # Render Canvas nhân vật, 4 mùa & Ngày/Đêm
            ├── engine.js       # Vật lý, va chạm, chướng ngại vật & đối kháng
            └── main.js         # Điều phối giao diện, HUD, phím bấm & vòng lặp
    ├── thap-bap-benh/          # Game 3: Tháp Bập Bênh (Wobbly Stack)
    │   ├── index.html
    │   ├── style.css
    │   └── js/
    │       ├── blocks.js       # 10 vật thể vector biểu cảm, trọng lượng & tốc độ rơi
    │       ├── audio.js        # Âm thanh tổng hợp Web Audio API (va chạm, mèo kêu, sập tháp)
    │       └── game.js         # Engine vật lý bập bênh, Bot AI, 3 chế độ, gió & camera động
    ├── bay-nao-3-giay/         # Game 4: Bẫy Não 3 Giây (Stroop Battle)
    │   ├── index.html
    │   ├── style.css
    │   └── js/
    │       ├── questions.js    # Bộ sinh 6 kiểu câu hỏi bẫy não & thẻ Đảo Ngược
    │       ├── audio.js        # Âm thanh tổng hợp Web Audio API (combo, đóng băng, đảo ngược)
    │       └── game.js         # Điều phối Solo 60s, Sinh Tồn, 2P đóng băng 1,5s & chế độ Đối Mặt
    └── cua-hang-hay-quen/      # Game 5: Cửa Hàng Hay Quên (Spot the Swap)
        ├── index.html
        ├── style.css
        └── js/
            ├── items.js        # 36 đồ vật vector 3 bảng màu + 8 Kẻ Giả Mạo SVG
            ├── scenes.js       # 5 khung cảnh minh họa & bộ sinh vòng 8–15 món, 1–3 thay đổi
            ├── audio.js        # Âm thanh tổng hợp Web Audio API (rèm đóng/mở, chuông, tìm trúng)
            └── game.js         # Điều phối Solo, 2P Đua Bấm Nhanh, Team Meeting & So sánh Trước/Sau
```

---

## 🚀 Cách chạy

Không cần Node.js, npm hay công cụ build:

1. **Mở trực tiếp:** Nhấp đúp tệp `index.html` để mở bằng trình duyệt web bất kỳ.
2. **Hoặc chạy qua static server cục bộ** (khuyên dùng):
   ```bash
   python3 -m http.server 8765
   ```
   Sau đó truy cập `http://localhost:8765`.

---

## 🧩 Thêm Mini Game mới

1. Tạo thư mục game mới bên trong `games/<ten-game>/` (có `index.html` và nút quay lại `../../index.html`).
2. Khai báo thêm một mục tương ứng vào mảng `window.MINI_GAMES` trong `games-catalog.js`. Dashboard sẽ tự động hiển thị thẻ game và cập nhật bộ đếm.

---

## 🌐 Deploy GitHub Pages (Production & Staging)

Repo đi kèm 2 GitHub Actions workflow đẩy lên cùng nhánh `gh-pages`:

- **Production (`/`):** [`.github/workflows/deploy-production.yml`](./.github/workflows/deploy-production.yml) — tự động chạy khi push vào `master` (hoặc bấm tay `workflow_dispatch`), giữ nguyên thư mục `/staging/`.
- **Staging (`/staging/`):** [`.github/workflows/deploy-staging.yml`](./.github/workflows/deploy-staging.yml) — gắn với GitHub Environment `staging`, tự động chạy khi push nhánh `staging`, mở/cập nhật PR vào `master`, hoặc chạy tay từ bất kỳ nhánh nào.

> **Thiết lập 1 lần duy nhất trên GitHub:** Vào **Settings → Pages → Branch**, chọn nhánh **`gh-pages`** · **`/ (root)`** → **Save**, và đảm bảo **Settings → Environments → `staging`** cho phép deploy các nhánh bạn cần.
