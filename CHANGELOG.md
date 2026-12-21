# Changelog

Tất cả các thay đổi đáng chú ý của dự án **Kho Mini Game Vui Nhộn** đều được ghi nhận tại tệp này.

Định dạng dựa trên [Keep a Changelog](https://keepachangelog.com/vi/1.1.0/).

---

## [1.13.1] - 2026-12-21 — Tối ưu Lobby Mobile, Chuẩn hóa Luồng Mua Skin & Nâng Cấp Toàn Diện Hiệu Ứng 15 Skin Búa

### Thay đổi & Cải tiến
- **Tối ưu giao diện Sảnh Đập Chuột Chũi cho Mobile & Desktop (`games/whack-a-mole/index.html`, `style.css`, `js/config.js`, `js/game.js`):**
  - Đưa nút **▶️ Bắt Đầu** lên **phía trên** khung chọn Búa / Bản đồ / Bùa để nhìn thấy ngay trên màn hình mobile mà không cần cuộn xuống; thêm khoảng thoáng hợp lý giữa nút Bắt Đầu và các thẻ trang bị.
  - Rút gọn nhãn nút chơi thành **`▶️ Bắt Đầu`** thống nhất cho mọi chế độ và độ khó.
  - Đổi tên độ khó: **`Trung Bình` → `Vừa`**, **`Cao` → `Khó`** để hiển thị gọn trong ô trên màn hình nhỏ.
  - Di chuyển nút **🛍️ Cửa Hàng** (kèm chấm đỏ báo đủ vàng) và **🏆 Thành Tích** lên thanh Top Bar cố định dạng nút icon nhỏ gọn (tự ẩn chữ trên mobile và thu gọn thanh tiêu đề để không tràn ngang).
  - Loại bỏ hero banner trùng lặp trong card lobby (`PHẢN XẠ VUI NHỘN...`, `4 chế độ`, tiêu đề lặp `Đập Chuột Chũi`, mô tả dài và dải mẹo phím tắt vô tác dụng trên mobile).
- **Cân đối Popup "Cách Chơi" & chi tiết mô tả từng chế độ (`index.html`, `js/game.js`):**
  - Rút gọn mục **4 Chế độ chơi** trong hộp thoại `?` đồng đều cho cả 4 chế độ (bỏ nhồi riêng chi tiết Liên Đấu, `PARRY`, `E`, `Space`), hướng người chơi chọn từng chế độ ở màn hình chính để xem luật.
  - Mở rộng mô tả khi chọn chế độ thành 2 dòng dễ đọc cho cả 4 chế độ × 3 độ khó, đổi thuật ngữ `Parry` sang **`Phản đòn đúng nhịp`**.
- **Chuẩn hóa luồng mua & xem thử Skin cho cả Búa và Bản đồ (Phương án A) (`js/game.js`, `style.css`):**
  - Mua búa luôn nhận **skin mặc định** (không còn chọn kèm miễn phí), các skin khác mua riêng — đồng bộ 100% với bản đồ (Ngày mặc định, Đêm mua riêng).
  - Đồng bộ hiển thị thẻ skin chưa sở hữu dạng viền nét đứt `.locked` kèm icon ổ khóa `🔒` cho cả bảng skin búa lẫn bảng khung cảnh bản đồ.
  - Thiết kế lại các nút mua ở footer bảng skin theo bố cục **2 dòng căn giữa** (tên vật phẩm phía trên, icon đồng vàng + giá tiền căn giữa phía dưới).
- **Nâng cấp ngoại hình (SVG) & hiệu ứng chiêu thức riêng biệt cho toàn bộ 15 Skin trả phí trên 8 Búa (`js/sprites.js`, `js/particles.js`):**
  - **Ngoại hình búa (`sprites.js`):** Bổ sung vương miện, sừng, vòng năng lượng, cánh hoa và hào quang riêng cho từng skin thay vì chỉ đổi màu.
  - **Hiệu ứng chiêu thức trực tiếp trong renderer gốc (`particles.js`, không chồng lớp thừa hay delay):**
    - **🐉 Búa Hỏa Long (3/3 skill):** Thay mới **cặp sừng, gai hàm, đôi cánh, dòng hơi thở, hố nứt & thiên thạch** cho cả **Lam Viêm Long** (sừng lưỡi sét, cánh vây bão điện, tia plasma sét, mũi giáo xanh) và **Tử Long Nham** (sừng lưỡi liềm quỷ vương, cánh hắc diện, tia hư không lõi đen xoắn tím, nanh tinh thể).
    - **🌌 Búa Vũ Trụ (3/3 skill):** Nâng cấp `galaxy_ring`, `black_hole` (đa giác méo trọng lực + gai xé không gian / vành nhật hoa 12 tia) và `supernova_pulsar` (nhát chém chữ X hắc ám / sao nhật hoa 8 cánh).
    - **🔥 Búa Phượng Hoàng (2/2 skill):** Nâng cấp `meteor_strike` (mũi giáo lông vũ băng / ngọc), `ground_eruption` & `fire_ring` (vương miện lửa băng 16 gai / sen ngọc bích 8 cánh viền vàng) và `phoenix_wings_rebirth` (cánh băng 5 tầng / cánh ngọc viền vàng + đài sen).
    - **⚡ Búa Sấm Sét (2/2 skill):** Nâng cấp `lightning` cột sét trời (bát giác Tesla tím / kiếm sét đỏ-vàng + gai chữ X) và `storm_vortex` (6 nhánh zigzag Tesla / 6 lưỡi liềm sấm đỏ).
    - **🌈 Búa Cầu Vồng (2/2 skill):** Nâng cấp `rainbow_arc` & `rainbow_halo` (dải lụa cực quang + sao cực Bắc / mặt trời lặn 9 tia nắng + lõi 16 gai).
    - **💎 Kim Cương (`diamond_burst`), ❄️ Băng Giá (`frost_mandala`), 🫧 Thủy Tinh (`aqua_ripple`):** Giác cắt bát giác hoàng gia / ngôi sao 6 cánh đen tuyền, cánh hoa tuyết-anh đào khía V và gợn sóng 5 thùy san hô hồng.
- Cập nhật cache-buster trong `games/whack-a-mole/index.html` (`style.css?v=75`, `config.js?v=69`, `sprites.js?v=68`, `particles.js?v=82`, `game.js?v=77`).

### Sửa lỗi
- **Sửa lỗi tự động mua ngay khi bấm vào thẻ Khung Cảnh Đêm chưa sở hữu (`js/game.js`):** Bổ sung chế độ xem thử và nút xác nhận mua riêng ở footer `openShopMapSkinSheet`, kể cả khi chưa đủ vàng vẫn xem thử được mà không bị trừ tiền nhầm.
- **Sửa lỗi thiếu thuộc tính `style` khi gọi cột sét trời `spawnThunderSkyStrike` (`js/particles.js`):** Giúp Skill 1 của Búa Sấm Sét hiển thị đúng hiệu ứng riêng theo từng skin.
- **Sửa lỗi thiếu `hue` cho hạt `bubble` (`js/particles.js`):** Thêm fallback `Number.isFinite(p.hue)` tránh lỗi `hsla(NaN, ...)` làm đứng hình vòng render canvas.

---

## [1.13.0] - 2026-12-20 — Đập Chuột Chũi v7.0 (Liên Đấu 6 Trùm, Núi Lửa & Búa Hỏa Long) + Đồng Bộ Giao Diện, Favicon & UX Toàn Kho Game

### Thêm mới
- **Bản đồ mới #9 — 🌋 Núi Lửa Dung Nham (`environments.js`, `sprites.js`, `particles.js`, `config.js`, `style.css`):**
  - Hiệu ứng **Nhiệt Huyết Dung Nham:** `x1.75` tổng vàng đập chuột + thưởng Combo `+2 🪙` ở mọi mốc (đánh đổi chuột nhanh `-25%`, đập nhầm `-2 🪙` thêm), kèm sự kiện định kỳ **🌋 Phun Trào Nham Thạch** (nhịp tăng mạnh + thưởng `+1 🪙`/cú đập chuẩn) và hạt tàn lửa 60fps bay lên.
  - Bổ sung 4 cụm đá bazan & khe dung nham tự nhiên (không vòm tròn), **Khung Cảnh Đêm (`💜 Dung Nham Tím`)** và bộ **🐾 Quái Thú Nham Thạch** gồm 7 tạo hình SVG mới (*Kỳ Nhông Lửa, Rồng Con Hoàng Kim, Khỉ Đột Lửa, Quạ Tro Tàn, Rùa Đá Gai, Bọ Nham Thạch* và Trùm riêng **👑 Hỏa Long Vương**).
- **Búa mới #11 — 🐉 Búa Hỏa Long Dung Nham (`10.800 🪙`) & 6 Skin Ngoại Trang mới cho 3 búa tầm trung (`sprites.js`, `particles.js`, `storage.js`, `game.js`):**
  - **🐉 Búa Hỏa Long Dung Nham:** Rèn từ đá Obsidian & Trái Tim Rồng với 3 skin (**🌋 Xích Viêm Long · 💙 Lam Viêm Long · 💜 Tử Long Nham**) và 3 tuyệt kỹ theo thứ tự nâng cấp: *🌋 Địa Chấn Dung Nham* (miệng núi lửa phun trào dòng dung nham & 6 tia nham thạch vòng cung, lan 2 chuột, `2 HP` Trùm, `+3 🪙`), *☄️ Thiên Thạch Hỏa Long* (`3.800 🪙`, `2 HP` Trùm, lan 3 chuột `+1 🪙`/con & giải phạt/choáng), và tuyệt kỹ tối thượng *🐉 Hỏa Long Giáng Thế* (`4.800 🪙`, `3 HP` Trùm, diệt sạch chuột `+1 🪙`/con & quét toàn bộ thú bạn, `×2` vàng cú đập, giải phạt, đầy Combo, `+12% 🔥 Nộ` trong Liên Đấu & `+1s`).
  - **Bổ sung & cân bằng bậc thang Skin kèm màu hạt FX riêng (2 skin ở bậc trung-sơ, 3 skin từ Kim Cương → Hỏa Long):**
    - **🫧 Búa Thủy Tinh:** thêm **`🪸 San Hô Hồng`** (`700 🪙`, đủ 2 skin).
    - **❄️ Búa Băng Giá:** thêm **`🌸 Tuyết Anh Đào`** (`1.000 🪙`, gọn 2 skin cùng bậc Thủy Tinh).
    - **💎 Búa Kim Cương Hoàng Gia:** thêm **`🌹 Hồng Ngọc`** & **`🖤 Hắc Kim Cương`** (`1.300 🪙`, đủ 3 skin).
    - **🌈 Búa Cầu Vồng:** thêm skin thứ 3 **`🌅 Hoàng Hôn`** (`1.500 🪙`, đủ 3 skin kèm dải cầu vồng & hào quang Hoàng Hôn).
- **Tab thứ 3 trong Cửa Hàng — 🎒 Bùa Bổ Trợ (`config.js`, `storage.js`, `game.js`, `style.css`):**
  - Bổ sung 4 vật phẩm chiến thuật (mua lẻ `×1` hoặc gói `×3` tiết kiệm `-13%`, lưu kho tối đa `9`/loại, mang tối đa `2` loại/ván qua thanh chọn nhanh ngay tại Sảnh hoặc trong Cửa Hàng):
    - **🛡️ Bùa Hộ Mệnh (`150 🪙`):** Miễn nhiễm hoàn toàn lần đập nhầm thú bạn đầu tiên (không mất vàng, tim, giờ, Combo, không dính phạt) và đỡ cả choáng khi lỡ đập trúng Khiên Gai của Trùm.
    - **🧲 Nam Châm Hoàng Kim (`200 🪙`):** Tăng `+60%` tỷ lệ xuất hiện Chuột Hoàng Kim suốt cả ván và cộng nóng `+1 🪙` mỗi cú đập chuẩn trong `20 giây` đầu.
    - **⏳ Đồng Hồ Sinh Lực (`180 🪙`):** Tự động thích ứng theo chế độ — cộng ngay `+10 giây` cho các chế độ tính giờ hoặc tăng `+1 ❤️` tối đa ở chế độ Sinh Tồn.
    - **💥 Bom Sấm Sét (`260 🪙`, kích hoạt chủ động 1 lần bằng nút nổi hoặc phím `Space`/`B`):** Hốt sạch mọi chuột mục tiêu trên sân (né thú bạn), xóa sạch choáng/che màn, phá tan cả Khiên Gai lẫn chiêu gồng của Trùm, gây `3 HP` sát thương & làm choáng Trùm `1.4s` (chỉ trừ kho khi thực sự bấm kích hoạt).
  - Hiển thị thanh trạng thái bùa đang hiệu lực (`.active-charms-bar`) và nút kích hoạt Bom Sấm Sét (`.btn-use-bomb`) ngay trong trận.
- **Chế độ chơi thứ 4 — ⚔️ Liên Đấu 6 Trùm — Đấu Trường Sinh Tử (`Boss Rush v2` Roguelite) (`config.js`, `game.js`, `audio.js`, `style.css`):**
  - **4 Tim Sinh Tử ❤️ (`4/4/3 ❤️`), Khóa Pha 50% HP & Vòng Canh Nhịp ⚡ PARRY:** Dính phản công Trùm, bom nổ, ô dung nham hoặc đập nhầm sẽ mất `1 ❤️` (hết tim thua ngay). Mọi Trùm đều có vạch khóa máu 50% bắt buộc chuyển Pha 2; khi Trùm gồng chiêu hiện vòng vàng thu nhỏ — đập đúng nhịp **⚡ PARRY NGAY!** phản ngay `+3 HP`, `+8 🪙`, choáng `2s` & `+35% 🔥 Nộ`.
  - **Tương tác bàn chơi đa tầng (không còn chỉ đập mặt Trùm):**
    - **🧙‍♂️ Hộ Vệ Hồi Máu:** nối tia xanh bơm `+1 HP/2.3s` cho Trùm → đập hạ trước để giật ngược `-1 HP` vào Trùm & `+20% 🔥 Nộ`.
    - **💣 Bom Hẹn Giờ (`3..2..1`):** đập gỡ trước khi nổ (`-1 ❤️`) để đá ngược bom vào Trùm (`-2 HP`, `+25% 🔥 Nộ`).
    - **🔢 Phá Ấn Điểm Yếu (`① → ② → ③`):** kích hoạt tại ngưỡng khóa 50% HP trên các ải 2, 4, 5, 6 — Trùm bất tử cho đến khi đập đúng thứ tự các ấn số để phá giáp (`-3 HP` + Trùm choáng nhận `×2` sát thương).
  - **6 Trùm Hệ Sinh Thái (bổ sung Trùm Cuối #6 🌋 Hỏa Long Vương Dung Nham):**
    1. **❄️ Vua Hải Cẩu Băng Giáp (*Giáp Băng 2 Lớp & Hộ Vệ Hồi Máu*)**
    2. **🌾 Vua Cá Chép Hóa Rồng (*Phân Thân Ảo Ảnh · Bom & Phá Ấn ①→③*)**
    3. **🏜️ Pharaoh Bọ Hung (*Lời Nguyền Bão Cát & Giải Ấn Cổ Ngữ + Hộ Vệ*)**
    4. **🌊 Vua Bạch Tuộc Kraken (*Sóng Ngầm Xáo Rạn · Mực Đen · Bom & Phá Ấn ①→③*)**
    5. **🌙 Đại Đế UFO Vũ Trụ (*Nhật Thực Trăng Máu · Laser & Phá Ấn ①→③*)**
    6. **🌋 Hỏa Long Vương Dung Nham (Trùm Cuối — *Đốt Cháy Ô Dung Nham cấm bấm -1 ❤️ · Bom · Hộ Vệ & Phá Ấn Cuối*)**
  - **🔥 Thanh Nộ Thợ Săn (Overdrive Bullet-Time — nút `#btn-overdrive` / phím `E`):** Đầy `100%` kích hoạt `4.5s` đóng băng đồng hồ, làm chậm Trùm/Bom `50%` & mọi cú đập Trùm gây **`×2 HP`**!
  - **Chọn 1 trong 3 Thẻ (2 Thẻ Cường Hóa + 1 Thẻ 🩸 Giao Kèo Rủi Ro kiểu Hades):** Thêm 4 Giao Kèo đỏ (*🩸 Huyết Tế Cuồng Chiến*, *⚡ Đấu Trường Cuồng Bạo*, *💀 Độc Cô Cầu Bại*, *🔥 Long Hồn Bùng Nổ*) đánh đổi rủi ro lấy sức mạnh lớn & `+30–50%` thưởng Vàng cuối trận.
  - **Chấm Hạng Cuối Trận (`🏆 S+ · 🌟 S · 🎖️ A · ⚔️ B`) & Rương Vàng Quán Quân:** Phá đảo 6/6 Trùm mở Rương (`+120/+180/+250 🪙`), thưởng tốc độ (`+2 🪙/s` dư), thưởng Hạng (`S+`: `+75 🪙`, `S`: `+45 🪙`, `A`: `+20 🪙`) và nhân thêm hệ số Giao Kèo.
- **Mở rộng thành tích & huy hiệu (`22 → 27` huy hiệu):**
  - Thêm 5 huy hiệu mới: **🎒 Chiến thuật gia**, **⚔️ Đột phá Liên Đấu**, **🏆 Đại Tướng 5 Hệ Sinh Thái**, **🌋 Chúa tể Núi Lửa**, **🐉 Kỵ sĩ Hỏa Long**; đồng thời cập nhật **🏅 Chinh phục 4 chế độ**, **🌍 Du hành vạn cảnh (9 bản đồ)** và **💎 Bậc thầy sưu tầm búa (11 búa)**.
- **Âm thanh tổng hợp mới (`audio.js`):** Thêm `playShieldBlock`, `playBombBlast`, `playStageClear`, `playParryClang`, `playOverdriveActivate`, `playBombDefuse`, `playSealStep` và `playLavaBurn`.

- **Đồng bộ Icon tab trình duyệt (Favicon vector SVG) cho toàn bộ 6 trang `index.html`:**
  - **Kho Mini Game (`index.html`):** Máy game cầm tay vector SVG sắc nét.
  - **Đập Chuột Chũi (`games/whack-a-mole/index.html`):** Chuột chũi đồng cỏ & búa mini.
  - **Bẫy Não 3 Giây (`games/bay-nao-3-giay/index.html`)** & **Cửa Hàng Hay Quên (`games/cua-hang-hay-quen/index.html`):** Nâng cấp từ emoji `<text>` lên vector SVG thuần (Bộ não & tia sét; Mái hiên cửa hàng & kính lúp), đồng bộ với **Đường Đua Tứ Quý** & **Tháp Bập Bênh**.
- **Đồng bộ Top Bar, Hero Banner & Hộp thoại `📖 Cách Chơi` trên toàn kho game:**
  - **Đập Chuột Chũi (`games/whack-a-mole/`):** Thêm thanh Top Bar cố định toàn chiều rộng (`← · 🔊 · ❓`), Hero Banner (nhãn màu, tiêu đề, mô tả & dải mẹo nhanh), hộp thoại **`📖 Cách Chơi Đập Chuột Chũi`**, bỏ trang chọn người chơi riêng để **vào thẳng Sảnh với người chơi mới chơi gần nhất**, đồng thời đưa khu vực **`👤 Người Chơi` (chuyển/tạo/xóa hồ sơ ngay tại chỗ)** sang cột phải phía trên lưới Con Vật `3×2` vừa khít 1 màn hình Desktop (`0px` scroll ở `1280×720` & `1440×800`).
  - **Đường Đua Tứ Quý (`games/duong-dua-tu-quy/`):** Đồng bộ thanh Top Bar cố định (`56px`, gộp âm thanh & nhạc nền vào duy nhất nút **`🔊`** → chuẩn 3 nút `← · 🔊 · ❓`), nâng cấp Sảnh sang **bố cục 2 cột rộng ngang không cuộn (`1240px`)** trên Desktop (cột trái: Hero + 2 hàng chọn chế độ không nhảy UI + nút `▶ BẮT ĐẦU`; cột phải: thẻ nhân vật P1 & P2 xếp 4 thẻ ngang gọn gàng) và bổ sung hộp thoại **`📖 Cách Chơi Đường Đua Tứ Quý`**.
  - **Cửa Hàng Hay Quên (`games/cua-hang-hay-quen/style.css`):** Chuyển lưới chọn chế độ chơi sang **3 cột căn giữa gọn gàng** ở mọi kích thước màn hình (thay vì rớt xuống 1 cột ở `≤ 960px`), đồng bộ với Tháp Bập Bênh & Bẫy Não 3 Giây.

### Thay đổi & Cải tiến
- Thiết kế riêng biệt hệ thống hiệu ứng hạt FX (`particles.js`) cho từng dòng búa: **❄️ Búa Băng Giá** dùng tinh thể hoa tuyết 6 cánh (`frost_mandala`) & mảnh băng (`ice_shard`), **🫧 Búa Thủy Tinh** dùng gợn nước thủy tinh theo skin (`aqua_ripple`), **💎 Búa Kim Cương** dùng bùng nổ giác cắt kim cương theo màu skin (`diamond_burst`), **🌈 Búa Cầu Vồng** hỗ trợ thêm dải màu & hào quang Hoàng Hôn (`sunset`), và **🐉 Búa Hỏa Long Dung Nham** sở hữu 3 đại chiêu riêng đẳng cấp thần thoại (*Vương miện lửa dung nham bùng nổ xòe rộng + 6 dòng nham thạch vòng cung*, *Mưa 5 thiên thạch bọc lửa + cột nấm núi lửa 16 tia*, *Hỏa Long trực diện dang cánh hoành tráng phun luồng lửa ngắn bán trong suốt*).
- Cập nhật lưới chọn chế độ chơi sang **4 cột (desktop)** / **2×2 cân đối (mobile)** và thêm thanh chọn Bùa 1 dòng siêu gọn ngay trên Sảnh để giữ gọn bố cục 1 màn hình.
- Cấu hình workflow Staging (`.github/workflows/deploy-staging.yml`) dùng môi trường `staging-preview` cho các Pull Request để không vướng luật bảo vệ branch của môi trường `staging`.
- Nâng cache-buster tài nguyên tĩnh (`whack-a-mole`: `?v=68–72`, `duong-dua-tu-quy`: `?v=15–17`, `cua-hang-hay-quen`: `?v=2`) và tối ưu bố cục responsive Desktop (`1280×720`, `1440×800`) & Mobile (`390×844`) không tràn ngang trên toàn bộ kho game (`games-catalog.js`, `README.md`).

### Sửa lỗi
- **Sửa lỗi thiếu hàm âm thanh khi Trùm phản công & bật Khiên Gai (`audio.js`):** Bổ sung `playHitBear()` và `playHitHedgehog()` ủy quyền sang `playHitWrong(...)`, tránh lỗi runtime khi Trùm thực thi đòn phản công hoặc dội Khiên Gai ở v6.1.

---

## [1.12.0] - 2026-12-18 — Game mới: Cửa Hàng Hay Quên (Spot the Swap)

### Thêm mới
- **Ra mắt mini-game thứ 5 — 🏪 Cửa Hàng Hay Quên (`games/cua-hang-hay-quen/`):**
  - **5 khung cảnh cửa hàng minh họa vector & 44 đồ vật SVG tùy biến (`js/items.js`, `js/scenes.js`):**
    - 5 khung cảnh đa tầng 3 kệ (15 vị trí): **🧋 Quán Trà Sữa Mèo Ú**, **💻 Bàn Làm Việc Sáng Tạo**, **🌻 Khu Vườn Nắng Sớm**, **🥐 Tiệm Bánh Ngọt Pháp**, **📚 Hiệu Sách Cổ Tích** (chọn xoay vòng ngẫu nhiên hoặc cố định).
    - **36 đồ vật kawaii vẽ tay bằng SVG** (mỗi món có 3 bảng màu độ tương phản rõ nét) + **8 Kẻ Giả Mạo hài hước** (*Vịt Kính Râm, Đĩa Bay UFO, Ếch Hoàng Tử, Bạch Tuộc Hồng, Bé Ma Đeo Nơ, Robot Tí Hon, Chuối Siêu Ngầu, Cáo Ninja*).
  - **Cơ chế ghi nhớ 5 giây → rèm đóng 1 giây → bắt 1–3 thay đổi tinh quái (`js/scenes.js`, `js/game.js`, `style.css`):**
    - 4 chiêu tráo đồ kết hợp đa dạng: **👻 Biến Mất** (giữ hitbox đồng nhất không lộ đáp án khi rê chuột, hiện bóng mờ khi tìm ra), **🎨 Đổi Màu**, **🙃 Xoay Ngược 180°**, và **🎭 Kẻ Giả Mạo** (trà trộn vào chỗ trống hoặc đánh tráo một món cũ).
    - Hiệu ứng màn rèm 2 cánh kẻ sọc đóng kín đúng `1 giây` kèm tiếng bước chân tráo đồ và chuông cửa khi mở rèm.
  - **3 chế độ chơi & 3 độ khó (`🌱 Dễ 6s / ⚡ Chuẩn 5s / 🔥 Tinh Mắt 4s`):**
    - **👤 Solo Thử Thách:** Leo màn tăng dần số lượng đồ vật (`8 → 15`) và số điểm thay đổi (`1 → 3`), 3 mạng `❤️`, thưởng Combo & Màn Hoàn Hảo, nút **`👀 Hé Rèm`** (2 lần/ván) và lưu kỷ lục cục bộ (`localStorage`).
    - **⚡ 2P Đua Bấm Nhanh:** Hai khung cảnh đồng bộ song song trên cùng màn hình (chạm trực tiếp đa điểm hoặc điều khiển bàn phím `W A S D + Space` vs `↑ ← ↓ → + Enter`). Ai chọn đúng trước ghi điểm ngay trên cả hai bảng, bấm bừa bị trừ `-35đ` và choáng `0,85s`.
    - **🎤 Team Meeting (2 Đội Hô Đáp Án):** Một khung cảnh lớn tối ưu cho màn hình share, tự động bật **nhãn số ô `1–15`** để cả nhóm hô đáp án; Host bấm `Q` (Đội 1) / `P` (Đội 2) rồi click ô số (đúng `+điểm`, sai `-40đ`), kèm nút **`🔄 Xem Cảnh Gốc`** so sánh trước/sau cuối mỗi vòng và **Thử Thách Vui Sau Trận**.
  - **Âm thanh tổng hợp Web Audio API (`js/audio.js`):** Đếm ngược giây cuối, hiệu ứng kéo rèm & tiếng rón rén tráo đồ, chuông mở cửa, chuỗi âm tìm trúng tăng cao độ, âm báo bấm nhầm & nhạc chiến thắng.
- **Tích hợp vào Dashboard Kho Mini Game (`games-catalog.js`, `README.md`):**
  - Thêm thẻ game **Cửa Hàng Hay Quên** kèm ảnh bìa vector SVG cửa hàng & màn rèm, hiển thị đầy đủ ở cả bộ lọc **👤 1 Người chơi** và **👥 2 Người chơi**.

---

## [1.11.0] - 2026-12-18 — Game mới: Bẫy Não 3 Giây (Stroop Battle)

### Thêm mới
- **Ra mắt mini-game thứ 4 — 🧠 Bẫy Não 3 Giây (`games/bay-nao-3-giay/`):**
  - **6 kiểu câu hỏi bẫy não xoay vòng (`js/questions.js`):**
    1. **🎨 Màu & Chữ:** Chọn Màu chữ, Nghĩa chữ và **📦 Màu nền thẻ** (`🔴 ĐỎ · 🔵 XANH · 🟡 VÀNG · 🟣 TÍM`).
    2. **🧭 Mũi Tên & Hướng:** Chọn Mũi tên, Chữ và thẻ tím **`🔄 ĐẢO NGƯỢC MŨI TÊN / CHỮ`**.
    3. **🔢 Đếm Số Lượng:** Dãy chữ số lặp (như `3 3 3 3`) đánh lừa giữa số lượng chữ số và giá trị số.
    4. **🔷 Hình Khối & Tên:** Biểu tượng hình học (`⭕ 🟥 🔺 ⭐`) mâu thuẫn với tên hình.
    5. **🐾 Con Vật & Tiếng Kêu:** Hình con vật (`🐱 🐶 🐸 🦆`) xen lẫn tên gọi hoặc tiếng kêu (`MEO MEO`, `GÂU GÂU`, `ỘP ỘP`, `QUẠC QUẠC`).
    6. **🔍 Cỡ Chữ vs Giá Trị:** 4 con số in cỡ chữ chênh lệch mạnh, yêu cầu phân biệt giá trị lớn/nhỏ nhất với kích thước in to/nhỏ nhất.
  - **3 chế độ chơi & 3 mức độ khó (`🌱 Dễ / ⚡ Chuẩn / 🔥 Siêu Lú`) (`index.html`, `js/game.js`):**
    - **⏱️ Solo 60 Giây:** Chạy đua điểm số, thưởng **⚡ Siêu Tốc**, chuỗi Combo lên **🔥 FEVER ×4**, lưu kỷ lục điểm cục bộ (`localStorage`).
    - **❤️ Solo Sinh Tồn (3 Mạng):** Vô tận với thanh thời gian mỗi câu rút ngắn dần theo tiến độ, lưu kỷ lục số câu vượt qua.
    - **⚔️ 2P Đối Kháng (`Đua 10 Điểm` / `Đua 15 Điểm`):** Chia đôi bàn phím (**P1: `W A S D`**, **P2: `↑ ← ↓ →`**) hoặc cảm ứng đa điểm đồng thời; ai bấm đúng trước ăn điểm, **bấm sai bị phủ băng `🧊 ĐÓNG BĂNG 1,5 giây`**, kèm thống kê độ chính xác, tốc độ phản xạ trung bình và **Thử Thách Vui Sau Trận** tùy chọn.
  - **Chế độ `🔄 Đối Mặt` công bằng 100% cho 2 người (`index.html`, `style.css`, `js/game.js`):**
    - Nhân đôi thẻ câu hỏi ở giữa sân chơi: **thẻ trên xoay ngược 180° hướng về P2**, **thẻ dưới hướng xuôi về P1** (giữ xoay 180° mượt mà cả trong hiệu ứng nảy & rung thẻ) giúp 2 người ngồi đối diện trên cùng điện thoại/tablet đọc xuôi chiều công bằng như nhau.
  - **Âm thanh tổng hợp Web Audio API (`js/audio.js`):** Chuông combo tăng cao độ, hiệu ứng FEVER, tiếng băng vỡ khi đóng băng 1,5s, âm cảnh báo thẻ Đảo Ngược & nhạc chiến thắng.
  - **Giao diện Lobby toàn màn hình (`index.html`, `style.css`):** Bố cục 2 cột trên Desktop với 6 ví dụ trực quan, tràn màn hình gọn gàng trên Mobile, dải 3 mẹo nhanh ngay dưới tiêu đề và ẩn chỉ số ván đấu khi đang ở Lobby.
- **Tích hợp vào Dashboard Kho Mini Game (`games-catalog.js`):**
  - Thêm thẻ game **Bẫy Não 3 Giây** kèm ảnh bìa vector SVG thẻ Stroop & hiển thị đầy đủ ở cả bộ lọc **👤 1 Người chơi** và **👥 2 Người chơi**.

---

## [1.10.0] - 2026-12-18 — Game mới: Tháp Bập Bênh (Wobbly Stack)

### Thêm mới
- **Ra mắt mini-game thứ 3 — ⚖️ Tháp Bập Bênh (`games/thap-bap-benh/`):**
  - **Engine vật lý bệ bập bênh & con lắc ngược (`js/game.js`):** Mô phỏng mô-men xoắn theo trọng lượng, đòn bẩy và độ cao tháp; phát hiện trượt mép rơi xuống vực, sập tháp nổ tung thành mảnh vỡ xoay tròn biểu cảm `😵`, camera tự co giãn theo chiều cao và chuyển 4 khung cảnh bầu trời (*Đồng Cỏ Nắng Sớm → Hoàng Hôn → Đêm Sao → Vũ Trụ*).
  - **3 chế độ chơi rõ ràng (`index.html`, `js/game.js`):**
    - **👤 Solo Vô Tận:** 1 người chơi với 3 tim, combo *Cân Bằng Đỉnh / Chuẩn Tâm*, lưu kỷ lục điểm & tầng cao nhất cục bộ (`localStorage`).
    - **⚔️ 2P Đối Kháng:** Luân phiên kiểu Jenga trên cùng một bệ với thể thức **1 Ván Nhanh** hoặc **3 Ván (Thắng 2)**, đồng hồ đếm ngược lượt, tùy chọn tên người chơi và **Thử Thách Vui Sau Trận** (có nút đổi câu ngẫu nhiên).
    - **🤖 Đấu Với Bot:** Bot AI tính toán lực mô-men để chọn góc thả đối trọng thông minh theo 3 cấp độ khó kèm bong bóng thoại phản ứng vui nhộn.
  - **10 vật thể vẽ vector Canvas với 3 nhóm trọng lượng chiến thuật (`js/blocks.js`):**
    - *Nhóm Nhẹ* (`☁️ Gối Mây` rơi bồng bềnh chậm như lông vũ, `🍞 Bánh Mì`, `🧸 Gấu Bông`), *Nhóm Vừa* (`🎁 Hộp Quà`, `🎂 Bánh Kem`, `📦 Thùng Gỗ`), *Nhóm Nặng* (`🐱 Mèo Mập`, `🍉 Dưa Hấu`, `🪨 Tạ Sắt 10T` rơi nhanh kèm vệt gió & rung bệ mạnh) và vật thể đặc biệt **`👑 Vương Miện Vàng`** giúp kéo bệ ổn định gần `0°` và nhân đôi điểm (`×2`).
    - Hiển thị trực tiếp **nhãn trọng lượng ngay trên cần cẩu**, thanh đo độ nghiêng thời gian thực, cảnh báo gió thổi và **gợi ý thông minh tự ẩn** trong các lượt đầu.
  - **Âm thanh tổng hợp Web Audio API (`js/audio.js`):** Hiệu ứng thả khối, va chạm biến thiên theo trọng lượng, tiếng mèo kêu nhẹ, tiếng kim loại Tạ 10T, gỗ kẽo kẹt cảnh báo nghiêng, chuông combo, sập tháp & nhạc chiến thắng.
  - **Giao diện Lobby toàn màn hình & Mobile-first (`index.html`, `style.css`):** Bố cục 2 cột rộng rãi trên Desktop (chọn chế độ & bảng *Chiến Thuật Trọng Lượng*), tràn toàn màn hình trên Mobile kèm 3 thẻ mẹo nhanh ngay dưới tiêu đề và điều khiển 1 chạm (`Space` / `Enter` / chạm màn hình / nút **THẢ KHỐI!**).
- **Tích hợp vào Dashboard Kho Mini Game (`games-catalog.js`, `index.html`):**
  - Thêm thẻ game **Tháp Bập Bênh** kèm ảnh bìa vector SVG bệ bập bênh.
  - Nâng cấp bộ lọc trên `index.html` hỗ trợ thuộc tính mảng `playersModes` để các game hỗ trợ cả 1P và 2P hiển thị đầy đủ ở cả hai bộ lọc **👤 1 Người chơi** và **👥 2 Người chơi**.

---

## [1.9.1] - 2026-12-18 — Đập Chuột Chũi v6.1: 3 Độ Khó, Đấu Trùm Tương Tác & 5 Trùm Hệ Sinh Thái, Siêu Tốc Siêu Xung

### Thêm mới
- **Hệ thống 3 Độ Khó cho cả 3 chế độ chơi (`config.js`, `storage.js`, `index.html`, `style.css`, `game.js`):**
  - Thêm 3 nút chọn gọn ngay dưới thanh chế độ ở Sảnh (**`🌱 Dễ · x1`**, **`⚡ Trung Bình · x1.15`**, **`🔥 Cao · x1.35`**), lưu riêng theo từng hồ sơ người chơi và cộng thưởng độ khó minh bạch ở tổng kết cuối màn.
  - Điều chỉnh toàn diện cả tốc độ lẫn mật độ thử thách theo độ khó để tránh dồn dập ở **Sinh Tồn**:
    - **🌱 Dễ:** Tăng tốc êm (tối đa `x1.75`), chu kỳ 90s chỉ có Sự kiện bản đồ nhẹ & Mini-Boss (không Đố nhanh, không Đảo Luật).
    - **⚡ Trung Bình:** Tăng tốc mượt (tối đa `x2.35`), chu kỳ 84s thoáng nhịp **luân phiên xen kẽ** Đố Nhanh và Đảo Luật giữa các đợt.
    - **🔥 Cao:** Tăng tốc cao (tối đa `x3.1`), chu kỳ 68s mở đủ Sự kiện bản đồ, Đố nhanh khó, Đảo Luật & Mini-Boss.
- **5 Trùm riêng đồng bộ theo từng bộ Sinh Vật Bản Địa (`sprites.js`, `config.js`):**
  - Tự động đổi tạo hình SVG & tên Trùm theo bộ thú đang bật thay vì chỉ dùng Chuột Vua mặc định: **❄️ Vua Hải Cẩu Băng Giáp**, **🌾 Vua Cá Chép Hóa Rồng**, **🏜️ Pharaoh Bọ Hung**, **🌊 Vua Bạch Tuộc Kraken**, **🌙 Đại Đế UFO Vũ Trụ**.
- **Đấu Trùm tương tác 3 cơ chế có hướng dẫn thao tác theo độ khó (`game.js`, `style.css`):**
  - Mở rộng trận quyết đấu Trùm trong **14–16s cuối** (tách biệt với Mini-Boss nhẹ ở Sinh Tồn):
    1. **Lặn chuyển hố:** Tự động lặn sang hố khác sau mỗi `2–3` nhát đập.
    2. **Gồng chiêu phản công (`⚡ ĐẬP NGAY!`):** Đập kịp khi Trùm rung đỏ để **`💥 PHÁ CHIÊU!`** (`+4 🪙` & làm choáng Trùm `1.15s`); không kịp Trùm sẽ triệu hồi 2–3 thú cản đường + vệt cào ngắn (ở mức Cao trừ thêm `-2s`).
    3. **Khiên Gai phản đòn (`🛑 ĐỪNG ĐẬP!`):** Mở ở mức **Trung Bình (1 lần)** và **Cao (2 lần)** — đập nhầm lúc bật khiên sẽ bị dội choáng búa `0.75s`.
  - Bổ sung nhãn thao tác trực tiếp ngay trên đầu Trùm và banner hướng dẫn/cảnh báo phân cấp theo **Dễ** (gợi ý chi tiết cho người mới), **Trung Bình** (cảnh báo nổi bật khi bật Khiên Gai mới) và **Cao** (cảnh báo gọn sắc).

### Thay đổi & Cải tiến
- **Nâng cấp Chế độ Siêu Tốc (30s) thật sự chớp nhoáng (`game.js`, `style.css`):**
  - Rút ngắn mạnh tốc độ trồi/thụt (`--critter-pop-ms` còn `105ms–150ms` tùy độ khó) và thời gian thú ở lại (`0.68s–1.55s`) với mật độ dày `5–7` ô.
  - Thêm cao trào **⚡ 10s cuối Siêu Xung (Blitz Rush):** viền sân phát sáng điện vàng, tăng thêm ~20% tốc độ và **nhân `x2` vàng cho mọi cú đập chuẩn**.
- **Đồng bộ Sinh Vật Bản Địa cho thử thách Đố Toán & Đội Mũ Màu (`sprites.js`, `game.js`):**
  - Bổ sung lớp phủ `puzzleOverlay` (mũ màu `★ / ⚡ / 👑 / 🍀` và bảng số toán học trên đầu có mở rộng `viewBox`) cho cả 5 bộ sinh vật bản địa (**Cua Biển, Thằn Lằn Cát, Alien Xanh, Hải Cẩu Băng, Ếch Đồng Xanh**) thay vì quay về chuột nâu mặc định.
- Nâng cache-buster tài nguyên tĩnh (`whack-a-mole`: `?v=56`).

---

## [1.9.0] - 2026-12-17 — Đập Chuột Chũi v6: Sự Kiện Bản Đồ, Đố Nhanh Phản Xạ, Đảo Luật Sinh Tồn, 5 Bộ Thú Bản Địa & Khung Cảnh Đêm

### Thêm mới
- **Sự kiện môi trường định kỳ cho cả 8 bản đồ (`config.js`, `game.js`, `style.css`):**
  - Mỗi bản đồ nay có 1 sự kiện đặc trưng kích hoạt định kỳ (kèm cảnh báo âm thanh + banner trước `1.8s`, tối ưu không dùng blur nặng cho mobile):
    - **🏜️ Sa Mạc Sahara — Bão Cát:** Luồng cát cuốn ngang làm mờ tầm nhìn cục bộ.
    - **🌙 Mặt Trăng — Nhật Thực:** Bàn chơi tối sầm, chỉ sáng theo vùng đèn pin quanh con trỏ/vị trí chạm.
    - **❄️ Mùa Đông — Bão Tuyết Đóng Băng:** Sinh **Chuột Băng** bọc tinh thể cần đập 2 nhát nhanh (`❄️ Vỡ băng!` → đập nhát 2 thưởng thêm `+1 🪙`).
    - **🌊 Đại Dương — Sóng Ngầm:** Sóng dâng kèm xáo trộn vị trí các rạn san hô.
    - **🌾 Mù Cang Chải — Đợt Săn Vàng:** Bùng nổ Chuột Hoàng Kim xen dày thú bạn vàng cực hại mắt.
    - **🍁 Mùa Thu — Lốc Lá Đỏ**, **🌸 Mùa Xuân — Bão Hoa Anh Đào**, **☀️ Mùa Hạ — Sóng Nắng Tăng Tốc**.
- **Thử thách phản xạ nhận thức ngay trên hố (`game.js`, `sprites.js`, `audio.js`):**
  - Không làm gián đoạn nhịp game (không bật popup dừng màn), luân phiên 2 dạng thử thách siêu tốc trong 4–5 giây:
    - **🧠 Toán Siêu Tốc:** Banner hiện phép tính (`+`, `−`, `×`), 3 chuột đeo kính giơ bảng số trồi lên cùng lúc.
    - **🎯 Chọn Đúng Mũ Màu:** Banner chỉ định màu mũ kèm ký hiệu nhận diện (`🔴 ★`, `🔵 ⚡`, `🟡 👑`, `🟢 🍀`), 3–4 chuột đội mũ màu khác nhau trồi lên.
  - Đập đúng thưởng lớn `+10 🪙` (nhân hệ số bản đồ), `+2 Combo` và **hồi +1 ❤️** ở chế độ Sinh Tồn; đập sai bị phạt như đập nhầm.
- **Chế độ Sinh Tồn — Đợt Đảo Luật 15s (Kiểu A) & Chuột Vua Wave mỗi 60s (`game.js`, `style.css`):**
  - Chu kỳ 60 giây liền mạch: `10s` Sự kiện bản đồ → `24s` Đố nhanh → **`34s` Đảo Luật 15s** → `60s` **Chuột Vua Wave** (hạ để hồi `+1 ❤️`).
  - Trong đợt **Đảo Luật 15s**, hệ thống cảnh báo an toàn `2.4s`, quét sạch thú cũ rồi xoay vòng đổi mục tiêu sang đập **Gấu → Chim Sẻ → Nhím → Ong** (`+3 🪙`, không bị phạt, đồng thời biến con mục tiêu thường thành bẫy cần né) kèm banner ghim đầu sân với badge xanh (`ĐẬP`) / đỏ (`NÉ`); kỹ năng búa đánh lan tự động tôn trọng luật đảo.
- **5 Bộ Sinh Vật Bản Địa (30 con vật SVG mới) & 5 Khung Cảnh Đêm mở rộng cho 5 bản đồ cao cấp (`config.js`, `storage.js`, `sprites.js`, `environments.js`):**
  - Mở bán trong Cửa Hàng Bản Đồ, bật/tắt nhanh ở Sảnh (`🐾 Thú: Bật/Tắt` & `☀️ Ngày / 🌌 Đêm`) và tự động đồng bộ bảng **🐾 Con Vật** (hình SVG, tên, nhãn hiệu ứng & mô tả chi tiết):
    - **❄️ Mùa Đông (`1.100 🪙` / `1.200 🪙`):** *Hải Cẩu Băng, Cánh Cụt Hoàng Đế, Gấu Tuyết, Cú Tuyết, Hải Mã Ngà Băng, Cáo Tuyết* + khung cảnh **`🌌 Đêm Cực Quang`**.
    - **🌾 Mù Cang Chải (`1.500 🪙` / `1.500 🪙`):** *Ếch Đồng Xanh, Cá Chép Ruộng Vàng, Rùa Rêu, Vịt Đồng Vàng, Bọ Ngựa Gai, Châu Chấu Vàng* + khung cảnh **`🌕 Đêm Đom Đóm`**.
    - **🏜️ Sa Mạc Sahara (`2.000 🪙` / `1.800 🪙`):** *Thằn Lằn Cát, Bọ Hung Hoàng Kim, Sư Tử Cát, Kền Kền Vàng, Bọ Cạp Cát, Rắn Chuông Vàng* (tạo hình đặc trưng từng loài: càng/đuôi đốt bọ cạp, rắn cuộn đuôi chuông, bọ hung 6 chân tách cánh, kền kền cổ xù mỏ khoằm) + khung cảnh **`🌠 Đêm Đầy Sao`**.
    - **🌊 Đại Dương (`2.400 🪙` / `2.200 🪙`):** *Cua Biển, Cá Hề Hoàng Gia, Cá Mập Xanh, Mực Ống Hồng, Cá Nóc Gai, Sứa Phát Quang* (màu sắc tự nhiên giàu chi tiết: khe mang, vây sọc, xúc tu giác hút, gai ngà & tia điện phát quang) + khung cảnh **`✨ Biển Phát Quang`**.
    - **🌙 Mặt Trăng (`3.000 🪙` / `2.800 🪙`):** *Alien Xanh (mũ kính phi hành gia), Alien Hoàng Kim (lái UFO & vành đai sao Thổ), Robot Bảo Vệ (giáp Mecha kính ngắm laser), Slime Sao Vàng (giọt thạch không trọng lực), Mìn Plasma (8 ngòi tụ điện & lõi sét SVG), Drone Laser Vàng (cánh pin mặt trời & động cơ ion)* + khung cảnh **`🩸 Trăng Máu`**.
  - Thiết kế đồng bộ hình dáng đặc trưng và màu sắc hài hòa theo từng hệ sinh thái, vừa đẹp mắt vừa giữ thử thách tập trung & phản xạ.
- **Khung Xem Trước Bản Đồ trực tiếp trong Cửa Hàng (`Thử ✨`):**
  - Bấm `Thử ✨` mở ngay sân chơi thu nhỏ trực tiếp của bản đồ kèm 3 cụm ẩn nấp thật, 3 sinh vật nhấp nhô và các nút bật/tắt thử **Ngày / Đêm**, **Thú Bản Địa** và **Sự Kiện Bản Đồ**.

### Thay đổi & Cải tiến
- **Tinh gọn 6 chế độ chơi → 3 chế độ chủ lực (`config.js`, `game.js`, `games-catalog.js`):**
  - Giữ lại 3 chế độ được yêu thích nhất và hấp thụ toàn bộ cao trào vào bên trong: **👑 Đấu Trùm (60s)**, **❤️ Sinh Tồn (Vô tận 3 ❤️)** và **⚡ Siêu Tốc (30s)**; cập nhật 2 huy hiệu tương ứng (`🧠 Thần đồng phản xạ`, `🏅 Chinh phục 3 chế độ`) giữ đủ 22 huy hiệu mở khóa được.
- **Thiết kế lại cụm ẩn nấp tự nhiên không vòm tròn cho Sa Mạc & Mặt Trăng (`environments.js`):**
  - Loại bỏ hoàn toàn viền vòm tròn cứng nhắc ở 2 bản đồ **Sa Mạc Sahara** và **Bề Mặt Mặt Trăng**, thay bằng **4 biến thể địa hình tự nhiên** giống phong cách rạn san hô Đại Dương (Sa Mạc: đá sa thạch xếp tầng, xương rồng trụ, xương rồng tai thỏ nở hoa, cây thùa, bụi cây khô; Mặt Trăng: đá bazan đa giác, tinh thể khoáng sản phát sáng, ăng-ten parabol, tấm pin mặt trời, hộp cảm biến, cờ không gian & thiên thạch nứt sáng) vừa đẹp mắt vừa che phần thân dưới con vật hợp lý.
- **Cân bằng kinh tế cửa hàng lũy tiến ~3x–4x (`config.js`):**
  - Giữ nguyên lượng chuột & nhịp đập đã tay, điều chỉnh giá **10 Búa** (`0 → 200 → 500 → 1.100 → 1.800 → 2.600 → 3.600 → 4.800 → 6.400 → 8.800 🪙`), **8 Bản Đồ** (`0 → 600 → 1.300 → 2.100 → 3.000 → 4.000 → 4.800 → 6.000 🪙`) cùng kỹ năng/skin mở thêm để tăng độ sâu cày cuốc (vẫn giữ nguyên đồ đã sở hữu của hồ sơ cũ).
- **Tối ưu giao diện Cửa Hàng & Mobile (`game.js`, `style.css`, `index.html`):**
  - Đưa nút chọn Khung Cảnh Ngày/Đêm của Bản Đồ lên góc phải ngang hàng tiêu đề (đồng bộ với Búa, mở popup `#shop-skin-sheet`).
  - Đẩy thanh nút hành động (`Thử ✨` + `✅ Đang dùng` / `Mua`) xuống đáy bảng chi tiết với kích thước thanh mảnh; đặt mô tả hiệu ứng & dải 6 thú bản địa ngay dưới tiêu đề để hiển thị gọn trên cả desktop lẫn mobile (`390×844`) hầu như không cần cuộn.
  - Gỡ toàn bộ thông báo toast ở đáy màn hình trong Cửa Hàng để tránh che nút thao tác, đồng thời vô hiệu hóa (`disabled`) đồng nhất các thẻ Khung Cảnh Đêm chưa đủ vàng.
- Nâng cache-buster tài nguyên tĩnh (`whack-a-mole`: `?v=54`).

---

## [1.8.2] - 2026-12-17 — Đường Đua Tứ Quý v3.2: Cử Chỉ Trái/Phải Đa Điểm, Khung Bot PiP Góc Trái, Gạch Tĩnh & Đại Tu Vật Cản

### Thêm mới
- **Cử chỉ di chuyển Trái / Phải mượt mà trên mobile (`js/main.js`, `styles.css`):**
  - **Kéo giữ ngang (`≥ 18px`, ưu tiên góc ngang):** tiến/lùi liên tục theo ngón tay, dừng ngay khi nhấc tay sau khi giữ (`≥ 180ms`) và **đảo chiều trực tiếp không cần nhấc tay** khi kéo ngược lại.
  - **Vuốt nhanh (Flick) Trái / Phải:** lướt gọn 1 nhịp (`0.26s`) đủ né cầu lửa hoặc ăn vật phẩm, kèm hiệu ứng mũi tên `◀` / `▶`.
  - **Hỗ trợ đa điểm 2 tay:** giữ kéo ngang Trái/Phải bằng 1 tay đồng thời chạm Nhảy / Nhảy kép bằng tay kia mà không ngắt di chuyển ngang.
- **Bố cục mới cho chế độ Đấu Bot — Khung Bot PiP góc trên trái & Đổi bên 50/50 (`index.html`, `styles.css`, `js/main.js`):**
  - **Mặc định dùng PiP (Picture-in-Picture):** màn hình của **Bạn chiếm 100%** diện tích chơi, còn màn hình **Bot hiển thị live thu nhỏ ở góc trên trái** (ngay dưới HUD, vẫn hiện Bot chạy, tim, món ăn & thanh tích Tên Lửa).
  - Chạm trực tiếp vào khung Bot (hoặc bấm nút `⤢ 50/50` / `▣ Bot góc trái` trên thanh công cụ & màn hình chọn chế độ) để chuyển qua lại giữa **PiP ↔ Chia đôi 50/50** ngay cả trong trận.
  - Khi ở chế độ **50/50 Đấu Bot**: mặc định đặt **Bạn ở Dưới** (chia ngang) và **Bạn ở Phải** (chia dọc), kèm nút **`⇅ Đổi bên` / `⇄ Đổi bên`** (`#btnSwapSide`, `#btnSwapSideModal`) cho phép hoán đổi Bạn ↔ Bot 1 chạm.
- **Nâng cấp 4 mẫu chướng ngại vật mới & cảnh báo rơi (`js/engine.js`, `js/renderer.js`, `js/ai.js`):**
  - **🔥 Cầu lửa rơi (`fireball_drop`, xuất hiện từ Cấp 3):** thêm cảnh báo sớm `0.65s` với luồng tia đỏ dọc, vạch nét đứt, hồng tâm mặt đất và huy hiệu **`⚠️🔥`** trên đỉnh giúp chủ động né bằng cử chỉ Trái / Phải.
  - **🧱 Gạch treo 2 tầng Risk–Reward (`beam_duck`):** dưới gầm có 3 món ăn cách đều; trên nóc gạch có thêm **Ô `?` thưởng** (từ Cấp 2) hoặc món ăn cao thưởng cho người chơi nhảy lên chạy trên đỉnh gạch.
  - **🟩 Ống cống bậc thang 2 cấp (`pipe_stairs`, Cấp 2–3)** & **🐝 Đàn Ong đôi lệch tầng (`bee_pair`, Cấp 3)** cho phép đạp liên hoàn 2 con trên không (+6 món).
  - **💣 Bom bật nảy (`bomb_bounce`, Cấp 4)** kèm bóng đổ co giãn theo độ cao để phân biệt rõ với Bom đi bộ.

### Thay đổi & Cải tiến
- **Tinh gọn danh sách vật cản từ `11 → 9` loại rõ vai trò (`js/engine.js`, `js/ai.js`, `index.html`):** bỏ 2 vật cản trùng lặp là **⚙️ Cầu gai (`spiked_ball`)** (thay bằng Bom đi bộ từ Cấp 3 & Bom bật nảy Cấp 4) và **🐢 Rùa bay (`paratroopa`)** (thay bằng Đàn Ong đôi lệch tầng).
- **Sắp xếp lại toàn bộ vật phẩm ăn được, chống chồng chéo tuyệt đối (`js/engine.js`):**
  - Thêm bộ lọc khoảng cách `_pushItemSafe(item, minDist)` chặn mọi món ăn / trái tim / ngôi sao sinh chồng lên nhau (`< 38px`), chồng lên Ô `?` hoặc lọt vào trong block rắn.
  - Giãn khoảng cách món ăn lên `42–46px`, giảm spam món thừa trên Ong đơn & Nấm đơn và giới hạn hàng đồ ăn trên trời gọn còn `3–4` món cách đều (`46px`).
- Nâng cache-buster tài nguyên tĩnh (`styles.css?v=13`, `main.js?v=12`, `engine.js?v=11`, `renderer.js?v=9`, `ai.js?v=9`).

### Sửa lỗi
- **Sửa lỗi Gạch treo (`beam`) bị xuyên qua (`js/engine.js`, `js/ai.js`):** chuyển gạch treo thành block tĩnh rắn hoàn chỉnh — cho phép **nhảy lên & chạy trên đỉnh gạch**, **trượt chui gầm** (tự giữ tư thế cúi nếu đầu còn nằm dưới gầm gạch cho tới khi thoát ra), **chặn & đẩy lùi** khi đụng mặt trước và **dội đầu** nếu nhảy đụng trần dưới gạch.

---

## [1.8.1] - 2026-12-16 — Đường Đua Tứ Quý v3.1: Điều Khiển Cử Chỉ Đa Điểm & Tối Giản HUD Màn Hình Ngang

### Thay đổi & Cải tiến
- **Loại bỏ hoàn toàn bộ phím giả lập (bao gồm Trái / Phải) & thay bằng cử chỉ trực tiếp trên màn hình (`index.html`, `styles.css`, `js/main.js`, `js/engine.js`):**
  - Gỡ bỏ cụm phím ảo (`◀`, `▶`, `▼`, `▲`) và nút bật/tắt `🎮 Phím ảo` để giải phóng toàn bộ không gian sân chơi trên điện thoại; cho phép chọn chế độ, chọn nhân vật và chơi trực tiếp bằng **touch** hoặc **click/kéo chuột**.
  - **Chạm / Click màn hình = Nhảy** (luôn đạt đủ độ cao nhảy đơn chuẩn, không bị cắt nhảy khi chạm nhanh) và **Chạm / Click đúp (hoặc chạm thêm khi đang trên không) = Nhảy kép**.
  - **Kéo tay xuống (`≥ 16px`) = Trượt / Rơi nhanh:** Giữ tay để trượt liên tục hoặc vuốt nhanh vẫn duy trì nhịp trượt tối thiểu (`0.45s`, kéo dài mượt khi vuốt giữa không trung) để chui gọn qua gạch treo; kèm hiệu ứng vòng gợn khi nhảy, mũi tên `▼` khi trượt và dòng gợi ý nhỏ tự ẩn sau vài giây đầu.
- **Hỗ trợ cảm ứng đa điểm tự do (Multi-touch 2 tay & 2 người chơi):**
  - Theo dõi độc lập từng ngón tay theo `pointerId`, không cố định vùng trái/phải: một tay kéo trượt, tay kia chạm nhảy (hoặc ngược lại) hoạt động mượt mà với ưu tiên thao tác mới nhất; hỗ trợ đa điểm đồng thời cho cả 2 khung ở chế độ *2 Người*.
- **Tối giản hiển thị cho màn hình quay ngang & chia ngang (`styles.css`, `js/main.js`):**
  - Thu gọn thanh **Top Bar** xuống `30px` (ẩn logo và chữ nhãn phụ), thu mỏng thanh đua 500m (`18px`) và ẩn huy hiệu `VS` ở vạch chia ngang `3px`.
  - Chuyển **HUD người chơi** sang 2 cụm mini trong suốt nép sát 2 góc trên trái & phải (`P1`/`P2` + thanh năng lượng gọn bên trái; tim + món ăn + mét chạy bên phải, ẩn tên nhân vật & mô tả dài), giải phóng hoàn toàn vùng trời trung tâm không bị vướng tầm nhìn.
- Nâng cache-buster tài nguyên tĩnh (`styles.css?v=12`, `engine.js?v=9`, `main.js?v=10`).

---

## [1.8.0] - 2026-12-16 — Đường Đua Tứ Quý v3: Giao Diện Mobile Toàn Diện, Phím Ảo Đa Chạm, Bầu Trời Sống Động & Kho Game Gọn Trên Điện Thoại

### Thêm mới
- **Hệ thống phím điều khiển ảo đa chạm (`#p1TouchControls`, `#p2TouchControls`):**
  - Bố trí cụm trái **`◀ Trái` / `▶ Phải`** (hỗ trợ vuốt ngón tay qua lại mượt mà giữa Trái ↔ Phải không cần nhấc tay) và cụm phải **`▼ Trượt` / `▲ Nhảy`** ngay trên màn chơi.
  - Theo dõi chạm độc lập theo từng `pointerId` để **1 Người**, **Đấu Bot** (P1) và **2 Người** thao tác đồng thời không bị kẹt phím; tự động nhả phím khi tạm dừng, bị loại, ẩn tab hoặc mất tiêu điểm; hỗ trợ rung nhẹ (`navigator.vibrate`) và chặn menu ngữ cảnh khi giữ lâu.
  - Tự động bật trên thiết bị cảm ứng / màn hình nhỏ (đồng thời ẩn dải chú thích phím cứng), đi kèm nút **`🎮 Phím ảo`** trên thanh công cụ để chủ động bật/tắt trên mọi thiết bị.
- **Nâng cấp hiển thị nút đổi chia màn hình Ngang ↔ Dọc (`#btnSplitLayout` & `#splitLayoutGroup`):**
  - Thay ký tự Unicode `⬓`/`◫` bằng **biểu tượng SVG 2 màu đồng bộ** (P1 hồng đỏ & P2 xanh dương xếp Trên/Dưới cho chia ngang, Trái/Phải cho chia dọc), đi kèm nhãn **`Chia ngang` / `Chia dọc`** (`Ngang`/`Dọc` trên điện thoại) và huy hiệu đổi chiều **`⇄`**.
  - Bổ sung bộ chọn **`Chia ngang | Chia dọc`** đồng bộ ngay trong màn hình chọn chế độ chơi (tự ẩn khi chọn chế độ *1 Người*).
- **Trang trí bầu trời theo mùa & cấp độ + hàng đồ ăn trên cao (`renderer.js`, `engine.js`):**
  - Thêm sinh vật/vật thể bay parallax theo mùa (Thỏ: bướm, Vịt: diều, Sóc: chim di cư, Cánh cụt: bóng bay) cùng khinh khí cầu trôi chậm ở vùng trời phía trên.
  - Thêm hiệu ứng bầu trời theo cấp độ: **Cấp 2** (cầu vồng mờ), **Cấp 3** (pháo hoa), **Cấp 4** (sao băng).
  - Thêm **hàng 4–6 món ăn trên cao** xuất hiện định kỳ ở tầm nhảy kép để thưởng cho người chơi nhảy chuẩn (không có chướng ngại vật đi kèm).

### Thay đổi & Cải tiến
- **Tối ưu toàn diện giao diện Đường Đua Tứ Quý trên điện thoại (`index.html`, `styles.css`, `js/main.js`):**
  - Khóa zoom khi chạm nhanh, dùng `100dvh`, `overscroll-behavior: none` và hỗ trợ vùng an toàn tai thỏ (`env(safe-area-inset-*)`).
  - Màn hình chọn chế độ chơi hiển thị **toàn màn hình sát mép (edge-to-edge) không cần cuộn** trên điện thoại: lưới thẻ nhân vật **2×2 cỡ lớn** lấp đầy không gian cho *1 Người* & *Đấu Bot* trên màn hình dọc, và **4 cột gọn** cho *2 Người* (xếp cạnh nhau khi xoay ngang).
  - Thanh **Top Bar** & **HUD** thu gọn linh hoạt cho cả màn hình dọc (`<= 640px`) lẫn xoay ngang (`max-height: 520px`, top bar 1 hàng `40px`), chống tràn ngang khi chia đôi màn hình.
  - **Chế độ Đấu Bot chọn nhân vật ngẫu nhiên:** Ẩn khung chọn nhân vật của Bot; mỗi ván mới hoặc đấu lại Bot tự chọn ngẫu nhiên 1 trong 4 linh thú.
  - **Khung hình canvas cân tỷ lệ 1:1:** Tự tính `worldWidth` theo tỷ lệ màn hình để không bị kéo giãn ngang trên điện thoại xoay ngang và nâng mặt đất lên trên khu vực phím ảo.
- **Tối ưu Dashboard Kho Mini Game trên điện thoại (`index.html`, `styles.css`):**
  - Thu gọn phần đầu trang (ẩn badge và mô tả dài trên mobile), tối ưu tỷ lệ ảnh bìa (`16:6`), cỡ chữ, thẻ highlight và nút **Chơi Ngay** để người chơi đọc trọn toàn bộ thông tin 1 game trong đúng 1 khung màn hình mà không cần cuộn.
- Nâng cache-buster tài nguyên tĩnh (`duong-dua-tu-quy`: CSS `?v=11`, `main.js?v=9`, `engine.js?v=8`, `renderer.js?v=8`; Dashboard `styles.css?v=2`).

### Sửa lỗi
- **Sửa lỗi nhảy kép không vượt qua được Hoa Ăn Thịt Người (`engine.js`):** Chỉ áp dụng cắt độ cao khi nhả phím sớm (`JUMP_CUT_MULTIPLIER`) cho cú nhảy đầu tiên, giúp cú nhảy kép luôn đạt đủ độ cao tối đa khi chạm nhanh trên màn hình cảm ứng; đồng thời tinh chỉnh vùng va chạm đỉnh hoa từ `48` xuống `36`.
- **Sửa lỗi nhân vật bị bóp dẹp trong thẻ chọn nhân vật (`main.js`):** Đồng bộ tỷ lệ kích thước canvas xem trước theo kích thước hiển thị thực tế của từng thẻ để 4 linh thú luôn giữ đúng tỷ lệ trên mọi kích cỡ màn hình.

---

## [1.7.0] - 2026-12-15 — Đập Chuột Chũi v5: Tối Ưu Giao Diện Điện Thoại & Dashboard Liếc Mắt 1 Màn Hình

### Thêm mới
- **Bảng Chọn Nhanh dạng Bottom Sheet (`#modal-quick-picker`):** Chạm trực tiếp vào thẻ **Búa** hoặc **Môi trường** trên Dashboard để mở bảng chọn nhanh trượt từ cạnh dưới (trên điện thoại) hoặc hộp thoại gọn (trên máy tính):
  - **Chọn nhanh Búa:** Lưới 3 cột (4 cột trên desktop) hiển thị toàn bộ búa đã sở hữu với đồ họa SVG, tên ngắn, số kỹ năng (`⚔️ X/Y`) và hàng chuyển đổi nhanh skin ngay trong bảng.
  - **Chọn nhanh Môi Trường:** Lưới 2 cột hiển thị toàn bộ môi trường đã sở hữu kèm mini-banner SVG cảnh quan v4, nhãn hiệu ứng ngắn và dòng lợi ích / đánh đổi rõ ràng; đổi môi trường áp dụng ngay lập tức.
- **Thanh xem chi tiết Con Vật tương tác (`#critter-detail-bar`):** Chạm vào bất kỳ ô con vật nào trong lưới 6 con để xem luật chi tiết ngay 1 dòng bên dưới mà không chiếm diện tích trang.

### Thay đổi & Cải tiến
- **Dashboard tối giản vừa khít 1 màn hình điện thoại (One-Glance Mobile-First):**
  - Thu gọn thanh **Top Bar** thành đúng 1 hàng duy nhất trên mobile (Avatar, tên, `🏆 kỷ lục • số màn`, vàng, âm thanh, nút icon đổi người chơi `⇄` và về Kho Game `←`), ẩn tiêu đề thừa trên mobile để toàn bộ sảnh chờ hiển thị gọn trong `1` màn hình trên cả iPhone `390×844` lẫn màn hình nhỏ iPhone SE `375×667` với `0px` tràn ngang.
- **Tối giản khu vực Chế Độ Chơi:** Xếp gọn 6 chế độ thành lưới **3×2** sắc nét (Icon + thời gian/mạng + tên ngắn) kèm đúng **1 dòng tóm tắt súc tích** (`glanceDesc` trong `js/config.js`).
- **Gộp Búa & Môi Trường thành 2 thẻ song song 50/50 (`.loadout-duo-grid`):**
  - Thay thế hoàn toàn 2 khối danh sách pill dài cồng kềnh bằng 2 thẻ gọn đặt cạnh nhau: thẻ **Búa** (hình SVG bấm xem thử hiệu ứng + tên + số kỹ năng + nút `◀ ▶` + pill đổi skin gọn khi có ≥2 skin) và thẻ **Môi Trường / Bản Đồ** (mini-banner SVG v4 + tên + badge hiệu ứng 1 dòng + nút `◀ ▶`).
- **Tối giản Bảng Điểm Con Vật:** Rút gọn từ 6 hàng chữ dài thành lưới thẻ mini trực quan (**3×2** trên mobile, **2×3** trên desktop) chỉ hiển thị hình SVG, nhãn điểm (`+1`, `+3`, `-2`, `-1`) và từ khóa hiệu ứng 1 từ (`Đập!`, `Hiếm 2s`, `Cào 1s`, `Phân 2s`, `Choáng`, `-2s giờ`).
- **Tối giản Cửa Hàng (Búa & Môi Trường) theo mô hình Lưới thu nhỏ + Bảng chi tiết ghim sẵn (`.shop-workspace` + `#shop-inspector`):**
  - **Tab Búa (10 búa):** Chuyển từ danh sách 1 cột dài (~4,000px) thành lưới **4 cột** gọn trên mobile (chỉ 3 hàng, thấy trọn 10/10 búa cùng lúc không cần cuộn trên `390×844`) và split-view 2 cột trên desktop; chạm bất kỳ búa nào để xem/mua/trang bị/xem thử & mở kỹ năng ngay tại bảng chi tiết ghim phía dưới (hoặc cột phải trên desktop).
  - **Nút Icon Skin & Bảng Danh Sách Skin mở rộng (`#shop-skin-sheet`):** Di chuyển phần chọn skin lên góc trên cùng hàng với tên búa dưới dạng nút icon gọn (`.btn-skin-trigger`), giải phóng không gian giúp hiển thị trọn cả 3/3 kỹ năng của Búa Vũ Trụ không cần cuộn; chạm vào mở bảng danh sách skin dạng lưới (tự chuyển 2 → 3 cột khi có nhiều skin).
  - **Tab Môi Trường (8 môi trường):** Lưới **2 cột** gọn (chỉ 4 hàng) kèm mini-banner SVG v4, nhãn trạng thái/giá và 1 dòng hiệu ứng chính (thấy trọn 8/8 môi trường không cần cuộn trên `390×844`); chạm để xem chi tiết lợi ích/đánh đổi, xem thử nền trực tiếp và mua/áp dụng ngay tại bảng chi tiết.
- **Bổ sung 4 ngoại trang (Skin) búa cao cấp mới kèm đồ họa SVG & hiệu ứng hạt FX riêng biệt:**
  - **🌈 Búa Cầu Vồng:** Tách bản gốc thành `🌈 Thất Sắc` và thêm skin **`🌌 Cực Quang`** (`+450 🪙` — pha lê tối ánh sao, dải lụa & hào quang Bắc Cực Quang xanh ngọc – lục bảo – tím đêm).
  - **⚡ Búa Sấm Sét:** Đồng bộ tên bộ 3 skin thành **`⚡ Lam Lôi`** · **`🌩️ Tử Lôi`** · **`🩸 Huyết Lôi`** (`+600 🪙` — đầu búa obsidian đen – đỏ thẫm rãnh phát sáng đỏ neon, trụ Thiên Lôi & xoáy bão điện từ đỏ rực).
  - **🔥 Búa Phượng Hoàng:** Thêm skin thứ 3 **`🌿 Bích Phượng`** (`+800 🪙` — cánh phượng chạm ngọc lục bảo & vàng kim, mưa lưu tinh phỉ thúy & tái sinh 5 tầng cánh xanh ngọc).
  - **🪐 Búa Vũ Trụ:** Đồng bộ tên bộ 3 skin thành **`🌌 Ngân Tinh`** · **`🕳️ Hắc Tinh`** · **`☀️ Nhật Tinh`** (`+1100 🪙` — bạch kim – thiên thanh – vàng nhật thực sáng rực, bàn xoay thiên văn ánh sáng, Nhật Thực Thái Dương & Siêu Tân Tinh bạch kim).
- **Nâng cấp `storage.js` quản lý skin theo dữ liệu (`config.js`)** và đổi nút đổi skin nhanh trên Dashboard thành nút xoay vòng gọn (`🎨 Tên skin (X/Y) ↻`), sẵn sàng mở rộng không giới hạn số lượng skin về sau.
- **Tối ưu hiệu năng & giảm nóng máy trên điện thoại (`particles.js`, `environments.js`, `style.css`, `game.js`):**
  - **Khóa DPR & nhịp vẽ thích ứng (Adaptive Frame Pacing):** Giới hạn DPR Canvas FX tối đa `1.25×` trên mobile (giảm ~61% pixel GPU cần vẽ), tự khóa `60 FPS` khi có hiệu ứng đập (chặn màn 120Hz vẽ thừa gấp đôi), hạ xuống `~26 FPS` khi chỉ có hạt nền trôi và **tạm dừng hoàn toàn (`0%` CPU/GPU)** khi ẩn tab (`visibilitychange`).
  - **Giới hạn ngân sách hạt & tối ưu nền ambient:** Áp trần `96` hạt / `10` shockwave trên mobile (tỉa bớt ~35% hạt phụ dày đặc nhưng giữ nguyên 100% shockwave chính), giảm 50–60% hạt nền ambient, tắt vẽ dải sáng full-screen tạo gradient mỗi frame trên mobile, bỏ đọc layout `clientWidth/clientHeight` trong vòng lặp render và tính sẵn độ rộng chữ `floatTexts` 1 lần thay vì gọi `measureText` mỗi frame.
  - **Xóa các bộ lọc GPU đắt đỏ trên mobile:** Thay `<feTurbulence numOctaves="3">` toàn màn hình Mặt Trăng bằng `<pattern>` hạt regolith vector tĩnh siêu nhẹ; tắt `backdrop-filter: blur(...)` và 20+ lớp `filter: drop-shadow(...)` tĩnh trên thiết bị cảm ứng/mobile; đổi animation `goldenShimmer` & `bossPulse` từ animate `filter` sang `transform: scale(...)` (GPU compositor).
  - **Cô lập repaint & tránh tái parse DOM thừa:** Thêm `contain` cho sân chơi & ổ chuột, bật `body.in-gameplay` để tạm dừng animation mây/mặt trời phía sau khi đang chơi, chặn `applySeasonTheme` vẽ lại 22 SVG khi môi trường không đổi và giảm tần suất ghi DOM vòng đếm ngược Combo.
- **Tinh gọn thông báo & chữ kỹ năng trong màn đấu:**
  - Tắt toàn bộ thông báo toast khi đổi búa, đổi môi trường hoặc xem thử môi trường (chỉ giữ thông báo khi mua mới / báo lỗi).
  - Tối giản hiển thị tên & hiệu ứng kỹ năng trong trận đấu thành micro-tag 2–3 từ gọn nhẹ (`17px` mobile / `20px` desktop) và tự kẹp mép màn hình chống tràn.
  - Thu gọn `-30%` kích thước & tầm tỏa hiệu ứng của cả 3 kỹ năng **Búa Vũ Trụ** (*Thiên Hà Quỹ Đạo*, *Hố Đen Gargantua*, *Siêu Tân Tinh*) để gọn gàng, không che khuất sân chơi trên điện thoại.
- **Nâng cấp đồ họa nền môi trường Đại Dương (`environments.js`, `style.css`, `config.js`):**
  - Thiết kế lại hoàn toàn 3 lớp nền Đại Dương (nền bầu trời/Dashboard, mặt sân chơi và mini-banner Cửa Hàng) theo phong cách lòng biển nhiệt đới nắng xuyên tươi sáng: lớp nước xanh ngọc uốn sóng, mặt trời đỉnh kèm chùm tia sáng rẽ quạt, đàn cá bóng mờ, bọt khí nổi sắc nét, vòm đá tím-xanh cùng nấm san hô chấm bi, tảng đá san hô bậc thang kèm tua cam và san hô ống tím-vàng phát sáng, đồi cát san hô cam-hồng chuyển sang nền cát vàng nắng có lưới ánh sáng phản quang (caustics), sao biển xanh tím chấm bi, cụm hải quỳ tím-vàng có viền tua, san hô sừng hươu phân nhánh và rong biển/xà lách biển rìa uốn lượn.
  - Bố trí toàn bộ điểm nhấn chủ đạo trong vùng an toàn trung tâm để hiển thị trọn vẹn trên cả màn hình dọc điện thoại (`390×844`) lẫn máy tính (`1280×800`), ẩn mây làm mờ cũ (`filter: blur`) và giữ `0` SVG `<filter>` để bảo toàn hiệu năng & nhiệt độ trên điện thoại.
- **Đồng bộ thuật ngữ Bản Đồ, biểu tượng đồng vàng & icon skin áo (`index.html`, `config.js`, `game.js`, `particles.js`, `storage.js`, `style.css`):**
  - Đổi đồng bộ tên gọi **Môi Trường → Bản Đồ** trên toàn bộ giao diện (Dashboard, bảng chọn nhanh, tab Cửa Hàng, thống kê, thành tựu) và gỡ bỏ các emoji thừa trong tên & mô tả bản đồ để giao diện tối giản, dễ đọc hơn.
  - Đồng bộ vẽ biểu tượng **đồng vàng ngôi sao** trên dòng phụ `subText` của hiệu ứng xem thử kỹ năng (`particles.js`) cũng như nhãn skin khóa (`openShopSkinSheet`) và tăng nhẹ kích thước `.gold-coin-svg` trong mô tả kỹ năng để khớp hoàn toàn với phần còn lại của game.
  - Bỏ icon thừa (`🎨`/`👕`) khỏi nút đổi skin nhanh trên Dashboard, dropdown chọn skin trong Cửa Hàng và tiêu đề danh sách skin để hiển thị gọn sắc nét.
- **Sửa lỗi nhảy giao diện thanh HUD khi chơi bản đồ Mặt Trăng (`style.css`, `game.js`):**
  - Khóa thanh `.game-hud` & `.hud-group` ở đúng 1 hàng cố định (`flex-wrap: nowrap`), thêm `font-variant-numeric: tabular-nums` cho tổng vàng / vàng màn này và bổ sung breakpoint responsive mượt mà cho mọi độ rộng (`<= 1060px`, `<= 900px`, `<= 720px`, `<= 600px`) để tránh nhảy xuống dòng giữa ván khi số vàng tăng từ `+0` lên `+244+`.
  - Rút gọn badge hiệu ứng Mặt Trăng trên HUD theo đúng chế độ đang chơi (`x1.5 Vàng · +5s` ở các chế độ tính giờ, `x1.5 Vàng · +1 mạng` ở **Sinh Tồn**) và tự động tinh gọn HUD khi hiện thanh tim ở chế độ Sinh Tồn (`hud-survival`).
- **Sửa lỗi màn hình đen che kín khung hình trên điện thoại Android / Samsung Internet (`particles.js`, `style.css`):**
  - Gỡ bỏ tùy chọn `desynchronized: true` khỏi `canvas.getContext('2d', { alpha: true })` của `#fx-canvas` (tùy chọn này khiến trình duyệt Android / Samsung Internet đẩy canvas trong suốt lên hardware overlay và tô đặc vùng trong suốt thành màu đen `#000000` che toàn bộ giao diện phía sau).
  - Thêm `background: transparent` cho `.fx-canvas` và giữ nguyên toàn bộ hiệu ứng thời tiết bản đồ & đập búa trên mobile.
- Tăng cache-buster tài nguyên tĩnh của *Đập Chuột Chũi* lên `?v=41`.

---

## [1.6.0] - 2026-12-15 — Đập Chuột Chũi v4: Đại nâng cấp Đồ Họa 8 Môi Trường & Ổ Chuột Theo Chủ Đề

### Thêm mới
- **Module đồ họa cảnh quan chuyên biệt (`games/whack-a-mole/js/environments.js`):** Xây dựng hệ thống vector SVG nhiều lớp đồng bộ cho cả 8 môi trường gồm: nền toàn cảnh (`.sky-scene-layer`), mặt sân chơi (`.board-scene-layer`), thẻ xem trước Cửa Hàng (`.season-banner-svg`) và bộ ổ/khóm 2 lớp trước–sau (`getBushBackSVG` & `getBushFrontSVG`, chung hệ tọa độ `200×100` để sinh vật trồi lên chuẩn khớp trên cả desktop lẫn mobile).
- **Thiết kế hình dáng ổ chui hoàn toàn riêng biệt cho 4 môi trường đặc biệt:**
  - **🌾 Mù Cang Chải:** Đổi các khóm cỏ thành **bụi lúa Việt Nam chín vàng trĩu bông** với các cành bông lúa xếp hạt uốn cong nặng trĩu, lá lúa dài mảnh và viền bùn nước ánh nắng.
  - **🏜️ Sa Mạc Sahara:** Đổi thành **hang hóc cát & đá sa thạch nhiều lớp** với miệng hang tối sâu, gờ cát gợn sóng gió, sỏi đá nứt và bụi gai / xương rồng nhỏ bên miệng hang (kèm hiệu ứng rung nhẹ khi chuột trồi lên thay vì nhún mềm như cỏ).
  - **🌊 Đại Dương Xanh Thẳm:** Đổi thành **rặng san hô đa sắc** gồm san hô sừng hươu, san hô não có vân, san hô ống, rong biển, hải quỳ, sao biển và vỏ sò ngọc trai dưới đáy biển.
  - **🌙 Bề Mặt Mặt Trăng:** Đổi thành **hố tròn thiên thạch va chạm 3D chân thực** mô phỏng ảnh khoáng sản Mặt Trăng với ánh sáng tương phản cao (mép ngoài hứng nắng bạc gắt, thành trong ngược sáng sâu thẳm phân bậc đá bazan), sắc khoáng chất xám–nâu đồng–xanh titan tự nhiên, vầng bụi phóng xạ kiểu Tycho, đá tảng sắc cạnh đổ bóng dài và các hố thiên thạch phụ li ti quanh vành hố (kèm hiệu ứng rung đá nhẹ).
- **Nâng cấp chi tiết khóm cỏ cho 4 mùa:**
  - *☀️ Mùa Hạ:* Khóm cỏ xanh đa tầng bo gốc mềm mại, hoa cúc 6 cánh, cỏ 4 lá, giọt sương sáng và bọ rùa nhỏ.
  - *🌸 Mùa Xuân:* Cỏ non mơn mởn, hoa anh đào 5 cánh nhụy vàng, cánh hoa rụng vương trên cỏ và nụ hoa tulip.
  - *🍁 Mùa Thu:* Cỏ úa vàng cam, lá phong 5 thùy có gân sắc nét, quả sồi và nấm rừng đỏ chấm kem.
  - *❄️ Mùa Đông:* Cành thông xanh phủ mũ tuyết trắng phồng mịn, tinh thể băng 6 cánh và trái nhựa ruồi đỏ nổi bật.
- **Nâng cấp toàn diện Background cảnh quan cho cả 8 môi trường:**
  - **🌾 Mù Cang Chải:** Hiển thị **Đồi lúa hình Mâm Xôi (La Pán Tẩn)** với các vòng ruộng bậc thang đồng tâm tầng tầng lớp lớp vàng–xanh, chòm cây đỉnh đồi, chòi gỗ canh lúa và các dải bậc thang uốn lượn phủ khắp sân chơi.
  - **🏜️ Sa Mạc Sahara:** Các **đồi cát lớn gợn sóng sắc cạnh** chia mảng sáng–tối, mặt trời sa mạc rực rỡ, nhiều **cây xương rồng Saguaro** có hoa nhỏ và vân cát gió thổi trên mặt sân.
  - **🌙 Bề Mặt Mặt Trăng (*Bề Mặt Khoáng Sản & Căn Cứ Regolith*):** Không gian đen sâu thẳm đầy sao sắc nét, **Trái Đất chân thực** (lục địa xanh–vàng, chỏm băng, mây xoáy trắng & ranh sáng–tối gắt), dãy gò đá Mặt Trăng gồ ghề tự nhiên, **căn cứ mái vòm phủ đất regolith có khoang khí nén kim loại & cửa vòm phát sáng**, **phi hành gia đứng đổ bóng dài**, **xe tự hành bánh xích có cần gầu**, nền đất đá sỏi hạt mịn (`feTurbulence`) cùng mảng khoáng chất bazan/titan, hố va chạm ngược sáng và dấu chân phi hành gia.
  - **🌊 Đại Dương & 4 Mùa:** Tia nắng xuyên nước (`god rays`) + vân ánh sáng đáy biển (`caustics`) cho Đại Dương; hàng rào đồng cỏ (Mùa Hạ), cành anh đào rủ góc sân (Mùa Xuân), tán rừng phong hoàng hôn (Mùa Thu) và dãy núi tuyết + rừng thông phủ tuyết + hồ băng (Mùa Đông).

### Thay đổi & Cải tiến
- **Xóa sạch toàn bộ 6 icon emoji nổi** (`.meadow-decor` / `.flower-cluster`) trên mặt sân chơi và dải emoji `decorEmojis` trong thẻ Cửa Hàng, thay hoàn toàn bằng nền cảnh quan SVG tích hợp và bưu thiếp minh họa sắc nét.
- Tăng cache-buster tài nguyên tĩnh của *Đập Chuột Chũi* lên `?v=29`.

---

## [1.5.0] - 2026-12-14 — Đập Chuột Chũi v3: Môi Trường thực chiến, Kỹ Năng Búa, Vòng Combo & Tối ưu Mobile

### Thêm mới
- **Hệ thống 8 Môi Trường có hiệu ứng gameplay riêng (Lợi & Đánh đổi):**
  - Đổi tên toàn bộ *Khung cảnh / Cảnh vật* sang **Môi trường** (giữ nguyên khóa dữ liệu `ownedSeasons` / `equippedSeason` để tương thích ngược 100%) kèm thẻ hiển thị hiệu ứng `#game-env-chip` trên HUD khi vào trận:
    - *Mùa Hạ:* Tiêu chuẩn cân bằng.
    - *Mùa Xuân:* **Khiên Anh Đào** bảo vệ chuỗi Combo 1 lần khi đập nhầm thú bạn.
    - *Mùa Thu:* Mỗi cú đập chuẩn cộng thêm `+1` điểm tiến độ Combo, đổi lại đập nhầm mất thêm `-1` vàng.
    - *Mùa Đông:* Kéo dài thời gian chuột ở lại `+30%` và giảm một nửa thời gian phạt, đổi lại nhịp xuất hiện chậm hơn `20%`.
    - *Mù Cang Chải:* Tăng `+40%` tỷ lệ Chuột Hoàng Kim, nhưng Chuột Hoàng Kim trốn nhanh hơn `20%`.
    - *Sa Mạc Sahara:* Nhân đôi (`x2`) vàng cơ bản mỗi chuột, nhưng chuột trốn nhanh hơn `35%` và Ong đốt `-3s`.
    - *Đại Dương Xanh Thẳm:* Tăng `+25%` tốc độ xuất hiện, thêm `+1` ô đồng thời và giảm một nửa thời gian che màn hình, đổi lại chuột trốn nhanh hơn `15%` và tự xáo khóm cỏ giữa trận.
    - *Bề Mặt Mặt Trăng:* Nhân `x1.5` tổng vàng cuối trận và tặng `+5s` (hoặc `+1 ❤️` ở Sinh Tồn), đổi lại chuột trốn nhanh hơn `30%` và Nhím làm choáng `2.2s`.
- **Thanh chuyển đổi nhanh ngay tại Sảnh (Hub Quick Loadout):** Cho phép đổi **Búa**, **Ngoại trang búa** và **Môi trường** đã sở hữu bằng nút `◀ ▶` hoặc bấm trực tiếp 1 chạm mà không cần mở Cửa Hàng.
- **Vòng đếm ngược chuỗi Combo linh hoạt:** Thêm viền SVG chạy đếm ngược bao quanh huy hiệu `#combo-badge` (không chèn thêm chữ), thời gian duy trì linh hoạt theo chế độ (`3.5s` mặc định, `2.8s` ở Siêu Tốc/Fever, `+0.7s` ở Mùa Xuân/Mùa Đông), tự tạm dừng khi bị Nhím làm choáng và nháy đỏ cảnh báo ở `1s` cuối.
- **Hệ thống Kỹ Năng Búa thực chiến & Ngoại trang mới:**
  - Giữ 3 búa cơ bản (*Gỗ*, *Hoa Anh Đào*, *Trái Tim*) thuần đồ họa không có kỹ năng; **7 búa cao cấp** (từ *Thủy Tinh* đến *Vũ Trụ*) có **13 kỹ năng thực chiến** kèm cơ chế đảm bảo kích hoạt sau tối đa 5 cú đập trúng (pity): mua búa nhận sẵn Kỹ năng 1, mở khóa thêm Kỹ năng 2/3 bằng vàng.
  - Đổi vị trí và cân bằng giá giữa **Búa Cầu Vồng** (`900 🪙`: *Lăng Kính Biến Hóa*, *Hào Quang Xua Đuổi*) và **Búa Sấm Sét** (`1200 🪙`: *Thiên Lôi Lan Truyền*, *Bão Điện Quang*).
  - Bổ sung **ngoại trang thứ 2** cho **Búa Sấm Sét** (`⚡ Lôi Lam` / `🌩️ Tử Lôi` `+600 🪙`) và **Búa Phượng Hoàng** (`🔥 Hỏa Phượng` / `🩵 Lam Phượng` `+800 🪙`) bên cạnh **Búa Vũ Trụ** (`🌌 Đêm Chàm` / `🕳️ Hắc Tinh` `+1100 🪙`).
  - Nút **`✨` xem thử kỹ năng** ngay trên từng kỹ năng trong Cửa Hàng, trình diễn toàn bộ hiệu ứng ở chính giữa màn hình không bị cắt khung và giữ nguyên nền sáng thực tế.

### Thay đổi & Cải tiến
- **Cân bằng lại 4 chế độ chơi:**
  - **Sinh Tồn:** Tăng tốc độ xuất hiện, tốc độ nhô/thụt khóm cỏ và rút ngắn thời gian ở lại liên tục theo thời gian sống sót (`x1.0 → x3.6`, tối đa 8 sinh vật đồng thời), hiển thị trực tiếp hệ số tốc độ trên HUD (`❤️ Sinh Tồn • x1.5`) và mốc cảnh báo `x1.5 / x2.0 / x2.5 / x3.0 / x3.5`.
  - **Siêu Tốc (30s):** Giảm mật độ chuột xuống `36%` (`31%` thường, `5%` Hoàng Kim) và tăng thú bạn lên `64%` để giữ đúng vai trò chế độ Săn Vàng.
  - **Đấu Trùm:** Điều chỉnh **Chuột Vua** xuất hiện đúng `5s` cuối màn (cảnh báo ở `8s`, xử lý an toàn cả khi bị Ong trừ giờ vượt mốc `5s`).
  - **Săn Vàng:** Giới hạn sinh vật chỉ gồm *Chuột Hoàng Kim*, *Chim Sẻ Vàng* và *Ong Vàng* với cơ chế khóa cứng đảm bảo tỷ lệ Chuột Hoàng Kim không vượt quá `50%` trong mỗi màn.
- **Nâng cấp đồ họa Canvas 60fps chuyên biệt cho từng kỹ năng:**
  - **Búa Cầu Vồng:** Thiết kế riêng **Hào Quang Xua Đuổi** (vầng hào quang 16 tia mặt trời cầu vồng) tách biệt hoàn toàn với *Lăng Kính Biến Hóa*.
  - **Búa Sấm Sét:** Phân tách **Thiên Lôi Lan Truyền** (sét đánh thẳng từ trời kèm tia chuyền) và **Bão Điện Quang** (xoáy cầu plasma Tesla 6 nhánh xoay).
  - **Búa Phượng Hoàng:** *Lưu Tinh Vũ* rơi thêm thiên thạch đập lan vào các mục tiêu lân cận; **Phượng Hoàng Niết Bàn** vẽ lại dạng Phượng Hoàng thần thoại 5 tầng cánh bay vút lên trụ sáng không vòng tròn.
  - **Búa Vũ Trụ:** Nâng cấp cả 3 tuyệt kỹ: **Thiên Hà Quỹ Đạo** chuyển sang **Tinh Đồ Vũ Trụ (Celestial Astrolabe)** sắc nét (vòng chia độ hoàng đạo, 2 chòm sao nối tia & 6 hành tinh 3D không bị tinh vân che khuất); **Hố Đen Gargantua** bổ sung vật lý hút thật ($1/r$), tia sáng kéo giãn xoáy vào chân trời sự kiện cùng 3 vòng sóng hút co rút; **Siêu Tân Tinh Bùng Nổ** nâng cấp thành vụ nổ 2 giai đoạn với cầu lửa plasma, mặt sóng xung kích răng cưa 48 đỉnh, cặp tia Pulsar và sóng nổ kép.
- **Tối ưu Cửa Hàng & tương thích ngược dữ liệu:**
  - Đưa nút đóng `✕` lên góc trên phải popup Cửa Hàng, bỏ dòng mô tả thừa và ghim cố định phần đầu (tiêu đề, số vàng hiện có, 2 tab *Búa* / *Môi trường*) khi cuộn danh sách bên dưới.
  - Tự động chuẩn hóa hồ sơ cũ trong `localStorage` (`dap_chuot_chui_profiles_v1`): bảo toàn toàn bộ vàng, búa, môi trường, thành tích và tự cấp Kỹ năng 1 cho mọi cây búa đã mua trước bản v3.

### Sửa lỗi
- **Chống rung giật màn hình ở chế độ Sinh Tồn trên Mobile:** Rút gọn hiển thị mạng thành `❤️ N` dạng `tabular-nums`, cố định chiều cao thanh HUD 1 hàng và khóa khung chơi `#screen-game.active` vừa khít viewport để màn hình đập chuột không bị xê dịch khi mất tim.
- **Sửa lỗi không cuộn được trang trên Sảnh và Dashboard:** Thay `overflow-x: hidden` và gỡ khóa cuộn toàn trang, đảm bảo kéo cuộn mượt mà ở cả màn hình Sảnh lẫn Dashboard trên mọi thiết bị.

---

## [1.4.0] - 2026-12-13 — Đường Đua Tứ Quý: Giao diện Sáng, Trượt Tiến, Vật phẩm Trái Tim & Chia Ngang 50/50

### Thêm mới
- **Đổi tên thương hiệu sang `Đường Đua Tứ Quý`** và chuyển đường dẫn sang `games/duong-dua-tu-quy/` (tự động giữ lại kỷ lục Solo cũ từ `localStorage`), kèm **huy hiệu SVG 4 mùa + vương miện vàng** (hiển thị trên thanh tiêu đề, màn hình giới thiệu, favicon trình duyệt và thẻ Dashboard `games-catalog.js`).
- **Chia màn hình ngang 50/50 (Trên / Dưới) làm mặc định** cho chế độ *2 Người* & *Đấu Bot*, kèm **nút chuyển nhanh `⬓ Ngang` ↔ `◫ Dọc`** ngay trên thanh trên cùng (tự đồng bộ lại độ rộng đường chạy `worldWidth` mượt mà kể cả giữa trận).
- **Khung cảnh 4 mùa động trên từng thẻ chọn nhân vật:** Mỗi thẻ hiển thị trực tiếp bầu trời, mây, đồi parallax, mặt đất và hạt thời tiết theo đúng mùa (*Xuân*, *Hạ*, *Thu*, *Đông*) của nhân vật đó.
- **Mục hướng dẫn chi tiết dạng thu gọn / mở rộng (`📖 Chi tiết`)**, mặc định thu gọn để màn hình giới thiệu gọn trong 1 khung nhìn không cần cuộn.
- **Động tác trượt tiến về phía trước (`S` / `↓`) kèm vết trượt:** Thay thế trạng thái bóp dẹt bằng tư thế ngả người đá chân trượt lướt có đà tiến nhẹ, in **vết trượt đôi trên mặt cỏ/tuyết** (`slideMarks`), bụi bắn gót chân và vệt gió tốc độ.
- **Vật phẩm Trái Tim ❤️ thay cho Nấm hồi máu** với hiệu ứng nảy 1 nhịp, đuôi tim nhỏ khi rơi ra từ ô `?`, vòng sóng hồng, hào quang hồi máu quanh nhân vật và đài phun tim bay lên khi ăn vào.

### Thay đổi & Cải tiến
- **Thiết kế lại toàn bộ giao diện theo tông màu sáng ban ngày:** Nền kính mờ trời xanh, modal kem sáng viền vàng, thanh top bar trắng sáng, HUD 1 dòng gọn gàng khi chia ngang và dải điều khiển đặt gọn góc dưới phải.
- **Tối giản câu chữ trên màn hình giới thiệu:** Rút gọn thẻ nhân vật còn hình động + tên + 2 chip ngắn, cập nhật thanh gợi ý nhanh rõ nghĩa (`⬆️⬆️ Nhảy kép`, `⬇️ Trượt né`, `🟩 Bắt buộc nhảy ống`, `15 món → 🛡️ · 30 → 🚀`).
- **Nâng cấp đồ họa & hoạt ảnh 4 nhân vật (*Thỏ*, *Vịt*, *Sóc*, *Cánh cụt*):** Tô khối cel-shading mềm, bước chạy quỹ đạo elip nhấc chân thật, co giãn squash & stretch khi bật nhảy/tiếp đất, lộn vòng 360° khi nhảy kép, mắt chớp tự nhiên & biểu cảm động, đuôi chữ S xù cho Sóc và khăn len bay cho Cánh cụt.
- **Cân bằng lại cơ chế tích lũy món ăn & hồi tim:** Bỏ tự động hồi tim theo món yêu thích — chỉ ăn **❤️ Trái Tim** mới hồi máu; tích **15 món → 🛡️ Khiên** và **30 món → 🚀 Tên lửa** (có vạch mốc 50% trên thanh HUD).
- **Điều khiển phím mũi tên khi Đấu Bot:** Chuyển điều khiển của người chơi ở chế độ *Đấu Bot* (cả lúc chọn nhân vật lẫn trong trận) sang các phím mũi tên `←` `→` `↑` `↓`.

### Tài liệu
- Cập nhật `README.md` và `games-catalog.js` sang thương hiệu **Đường Đua Tứ Quý**, đồng thời tổng hợp đầy đủ các chế độ chơi của cả hai game trong repository.
- Khởi tạo và duy trì `CHANGELOG.md` theo chuẩn Keep a Changelog.

---

## [1.3.0] - 2026-12-13 — Nâng cấp lớn Đập Chuột Chũi (`#3`, `ea71e7d`)

### Thêm mới
- **6 chế độ chơi cho Đập Chuột Chũi Đồng Cỏ** (đặt **Cổ Điển** làm mặc định khi mở game và khi đổi hồ sơ):
  - **Cổ Điển (60s):** Màn chuẩn 60 giây tăng độ khó theo 3 giai đoạn.
  - **Siêu Tốc / Blitz (30s):** Nhịp độ gấp đôi, chuột ra liên tục, Chuột Hoàng Kim chỉ ở lại `1.4s`.
  - **Sinh Tồn / Survival (3 ❤️):** Chơi vô tận với 3 tim, đập nhầm thú bạn mất tim (Gấu Nâu `-2 ❤️`), tốc độ tăng dần.
  - **Săn Vàng / Golden Hunt (45s):** Mật độ Chuột Hoàng Kim cao xen lẫn Chim Sẻ Vàng & Ong Vàng đánh lừa mắt.
  - **Biến Ảo / Chaos (60s):** Xáo trộn vị trí toàn bộ 10 khóm cỏ mỗi `15s` và kích hoạt **Cơn Bão Chuột Fever** ở `10s` cuối.
  - **Đấu Trùm / Boss (60s):** **Chuột Vua** (`7 HP`) xuất hiện trong `20s` cuối kèm thanh máu Boss và thưởng nổ hũ `+25 vàng`.
- Thêm sprite SVG **Chuột Vua**, thanh máu Boss và âm thanh tổng hợp Web Audio cho Boss, xáo cỏ, Fever và mất tim.
- Mở rộng hệ thống thành tích từ `6` lên **22 huy hiệu** (thành thạo, combo, sưu tầm búa/cảnh vật và cột mốc từng chế độ) kèm **12 ô thống kê** chi tiết, tương thích ngược hoàn toàn với dữ liệu `localStorage` cũ.
- Thêm **2 ngoại trang mở khóa** cho **Búa Vũ Trụ** (*🌌 Đêm Chàm* & *🕳️ Hắc Tinh*): chọn 1 ngoại trang khi mua lần đầu (`2200 vàng`), mở khóa ngoại trang thứ hai với `1100 vàng`.

### Thay đổi & Cải tiến
- **Thiết kế lại toàn bộ 9 loại búa trong Cửa Hàng** với cánh/huy hiệu trung tâm và đuôi cán riêng biệt (tối ưu `viewBox="-8 -8 126 126"` không bị cắt mép).
- Đổi tên *Búa Bong Bóng Nước* thành **Búa Thủy Tinh** (giữ nguyên id `bubble` để bảo toàn dữ liệu đã lưu).
- Nâng cấp hiệu ứng đập Canvas:
  - **Búa Thủy Tinh (350):** Vòng sóng thủy tinh uốn lượn kết hợp hạt ngọc trai & bong bóng óng ánh.
  - **Búa Băng Giá (500):** Mandala tuyết 6 cánh xoay cùng bão tuyết pha lê.
  - **Búa Phượng Hoàng (1600):** 2 tuyệt kỹ kích hoạt ngẫu nhiên (*Phượng Hoàng Lưu Tinh Vũ* & *Phượng Hoàng Niết Bàn*).
  - **Búa Vũ Trụ (2200):** 3 tuyệt kỹ kích hoạt ngẫu nhiên (*Thiên Hà Quỹ Đạo*, *Hố Đen Gargantua*, *Siêu Tân Tinh Pulsar*).
- **Tối ưu giao diện tổng kết & Cửa Hàng:**
  - Thu gọn modal tổng kết màn chơi thành bố cục không cần cuộn (vàng kiếm được, tổng vàng, 3 chỉ số nổi bật, thông báo huy hiệu 1 dòng, lưới nút `1+2` trên mobile).
  - Thống nhất tên gọi **Cửa Hàng** (thay cho *Cửa Hàng Búa*).
  - Thay emoji đồng xu phụ thuộc hệ điều hành bằng biểu tượng đồng xu vàng vector đồng nhất trên cả DOM (SVG) và chữ điểm bay trên Canvas.
- Cập nhật mô tả nổi bật trên Dashboard (`games-catalog.js`) và nâng cache-buster tài nguyên tĩnh (`?v=8`).

---

## [1.2.0] - 2026-12-13 — Nâng cấp Nấm Vương Tứ Quý (`#2`, `ea90946`)

### Thêm mới
- **3 kiểu chơi:** Hỗ trợ thêm **🤖 Đấu Bot AI** (`games/nam-vuong-tu-quy/js/ai.js`) với 3 cấp độ (**Dễ**, **Vừa**, **Khó**) và **👤 1 Người chơi (Solo)** bên cạnh chế độ **👥 2 Người chơi** chia đôi màn hình.
- **3 chế độ thi đấu:**
  - **⚔️ Sinh Tồn:** 3 tim, trụ lại lâu nhất để thắng.
  - **⏱️ Đua 60s:** Không bị loại, chạm chướng ngại vật trừ món ăn & chậm nhẹ — đua điểm cao nhất trong 60 giây.
  - **🏰 Đua Đích 500m:** Thêm thanh tiến độ trực tiếp trên màn hình, chạm Lâu Đài `500m` trước để giải cứu Công Chúa.
- **Lưu kỷ lục Solo cục bộ** (`games/nam-vuong-tu-quy/js/storage.js`) tự động lưu và hiển thị thành tích cao nhất cho từng chế độ qua `localStorage`.

### Thay đổi & Cải tiến
- Mở rộng khung nhìn thế giới (`WIDTH: 768`, `SOLO_WIDTH: 700`) cho tầm quan sát chướng ngại vật thoáng hơn.
- Tinh chỉnh vật lý nhảy & nhảy kép (`GRAVITY`, `JUMP_VELOCITY`, `DOUBLE_JUMP_VELOCITY`, `MOVE_SPEED`) và nhịp tăng tốc theo 4 cấp độ (`0s / 15s / 30s / 46s`).
- Làm gọn HUD, màn hình chọn nhân vật và giao diện kết quả cho cả 3 kiểu chơi (`2p`, `bot`, `solo`).
- Bổ sung thưởng tăng tốc khi giậm địch ở chế độ *Đua 60s* / *Đua 500m* và thưởng `+5 món` + tăng tốc khi nạp đầy thanh 15 món ở chế độ Solo.

---

## [1.1.0] - 2026-12-13 — Nâng cấp UX Mobile, 10 Búa & 8 Khung Cảnh cho Đập Chuột Chũi (`#1`, `7e03cad`)

### Thêm mới
- **Mở rộng Cửa Hàng lên 10 loại búa** với SVG, âm thanh và hiệu ứng Canvas riêng: *Gỗ* (0), *Hoa Anh Đào* (100), *Trái Tim* (200), *Bong Bóng Nước* (350), *Băng Giá* (500), *Kim Cương Hoàng Gia* (700), *Sấm Sét* (900), *Cầu Vồng* (1200), *Phượng Hoàng* (1600), *Vũ Trụ* (2200).
- **Tab Cảnh Vật (8 khung cảnh)** lưu riêng theo từng hồ sơ người chơi, đi kèm ảnh xem trước, khóm cỏ theo mùa và hiệu ứng môi trường 60fps: *Mùa Hạ*, *Mùa Xuân*, *Mùa Thu*, *Mùa Đông*, *Ruộng Bậc Thang Mù Cang Chải*, *Sa Mạc Sahara*, *Đại Dương Xanh Thẳm*, và *Bề Mặt Mặt Trăng*.

### Thay đổi & Cải tiến
- **Tối ưu trải nghiệm Mobile:** HUD gọn 1 hàng, bố cục khóm cỏ thân thiện màn hình cảm ứng, tự ẩn con trỏ búa sau khi chạm.
- Thiết kế lại huy hiệu **Combo** nhỏ gọn (`Combo xN`) kèm màu chữ ánh kim theo từng cấp.
- Chuyển giai đoạn độ khó mượt không hiện banner che màn hình, cân bằng lại tỷ lệ xuất hiện chuột cuối trận (`62% → 47% → 38%`).
- Tách riêng **Nhím Nâu** và **Ong Vàng** thành 2 dòng độc lập trong bảng chú thích tại màn hình Hub.
- Tinh chỉnh quy mô hiệu ứng đập cho *Búa Vũ Trụ* (tinh vân + 4 hành tinh quay trên 3 quỹ đạo), *Búa Phượng Hoàng* (*Lưu Tinh Vũ* 4 thiên thạch) và *Búa Cầu Vồng* (vòng cầu vồng 7 sắc rộng hơn 30%).

### Sửa lỗi
- Sửa lỗi kích thước viewport và vùng xóa `clearRect` của FX Canvas khiến hạt thời tiết rơi bị kéo vệt khi cuộn trang.

---

## [1.0.0] - 2026-12-13 — Ra mắt Kho Mini Game (`c37ff03`, `d1b54f7`, `6109777`)

### Thêm mới
- Khởi tạo **Dashboard Kho Mini Game** (`index.html`, `styles.css`, `games-catalog.js`) hỗ trợ lọc theo chế độ `Tất cả / 1 Người chơi / 2 Người chơi` với ảnh bìa SVG trực quan.
- Ra mắt game **Đập Chuột Chũi Đồng Cỏ** (`games/whack-a-mole/`): lối chơi 60s, Chuột Chũi & Chuột Hoàng Kim, 4 thú bạn (Gấu Nâu, Chim Sẻ Vàng, Nhím Nâu, Ong Vàng), hệ thống Combo, 5 loại búa ban đầu, lưu tối đa 5 hồ sơ người chơi và âm thanh Web Audio API.
- Ra mắt game **Nấm Vương Tứ Quý — Đại Chiến Giải Cứu Công Chúa** (`games/nam-vuong-tu-quy/`): chế độ đối kháng 2 người chia đôi màn hình, 4 nhân vật 4 mùa (*Thỏ*, *Vịt*, *Sóc*, *Cánh cụt*), 4 cấp độ, chu kỳ Ngày/Đêm, chướng ngại vật kiểu Mario và cơ chế nạp 15 món ăn bắn Tên Lửa sang màn hình đối thủ.

### Thay đổi
- Chuyển font tiêu đề từ `Fredoka` sang **`Baloo 2`** trên toàn bộ Dashboard và các game để hiển thị đầy đủ dấu tiếng Việt (`6109777`).
