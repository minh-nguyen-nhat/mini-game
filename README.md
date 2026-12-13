# 🎮 Kho Mini Game Vui Nhộn

Bộ sưu tập web mini-game thuần **HTML5, CSS3 và Vanilla JavaScript** (không cần cài đặt thư viện hay bước build), đi kèm trang **Dashboard** (`index.html`) giúp lọc theo số người chơi và chuyển đổi game nhanh chóng. Toàn bộ âm thanh được tổng hợp trực tiếp bằng **Web Audio API**, hỗ trợ lưu tiến trình/kỷ lục cục bộ qua `localStorage` và hiển thị tiếng Việt đầy đủ với font `Baloo 2`.

> 📋 Xem lịch sử cập nhật chi tiết tại [CHANGELOG.md](./CHANGELOG.md).

---

## 🕹️ Danh sách Mini Game

### 1. 🐹 Đập Chuột Chũi Đồng Cỏ (`games/whack-a-mole/`)
- **Thể loại:** 1 người chơi · Phản xạ · Tích vàng & Sưu tầm · Hỗ trợ cả Desktop & Mobile
- **6 chế độ chơi:**
  - **🌿 Cổ Điển (60s):** Màn chuẩn 60 giây với 3 giai đoạn tăng độ khó mượt mà (mặc định).
  - **⚡ Siêu Tốc (30s):** Nhịp độ gấp đôi, chuột xuất hiện dồn dập, Chuột Hoàng Kim chỉ ở lại `1.4s`.
  - **❤️ Sinh Tồn (3 ❤️):** Vô tận với 3 tim, đập nhầm thú bạn mất tim (Gấu Nâu `-2 ❤️`), tốc độ tăng liên tục.
  - **🎯 Săn Vàng (45s):** Chuột Hoàng Kim xuất hiện dày đặc xen lẫn Chim Sẻ Vàng & Ong Vàng dễ gây nhiễu.
  - **🌪️ Biến Ảo (60s):** Mỗi `15s` toàn bộ 10 khóm cỏ tự đổi vị trí; `10s` cuối nổ **Cơn Bão Chuột Fever**.
  - **👑 Đấu Trùm (60s):** `20s` cuối **Chuột Vua** (`7 HP`) xuất hiện — đập liên tiếp 7 nhát để nổ hũ `+25 vàng`.
- **Sinh vật & Chuỗi Combo:**
  - **Mục tiêu:** Chuột Chũi (`+1 vàng`, ở lại `3–4s`), Chuột Hoàng Kim (`+3 vàng`, chỉ ở lại `2s`), Chuột Vua (`+25 vàng`).
  - **Thú bạn cần tránh:** Gấu Nâu (`-2 vàng`, cào 3 vuốt `1s`), Chim Sẻ Vàng (`-1 vàng`, phịch phân che màn hình `2s`), Nhím Nâu (`-1 vàng`, choáng búa `1.5s`), Ong Vàng (`-1 vàng`, `-2s` thời gian).
  - **Thưởng Combo:** Đạt mốc `x3` (`+1`), `x6` (`+2`), `x10` (`+3`), `x15` (`+4`) vàng mỗi cú đập trúng.
- **Cửa Hàng (`10 loại búa` & `8 khung cảnh`):**
  - **10 loại búa** với đồ họa SVG riêng, âm thanh và hiệu ứng Canvas 60fps: *Búa Gỗ Cơ Bản* (0), *Hoa Anh Đào* (100), *Trái Tim* (200), *Thủy Tinh* (350), *Băng Giá* (500), *Kim Cương Hoàng Gia* (700), *Sấm Sét* (900), *Cầu Vồng* (1200), *Phượng Hoàng* (1600 — 2 tuyệt kỹ ngẫu nhiên: *Lưu Tinh Vũ* & *Cánh Niết Bàn*), và *Búa Vũ Trụ* (2200 — 3 tuyệt kỹ ngẫu nhiên: *Thiên Hà Quỹ Đạo*, *Hố Đen Gargantua*, *Siêu Tân Tinh Pulsar* cùng 2 ngoại trang mở khóa *Đêm Chàm* & *Hắc Tinh*).
  - **8 khung cảnh** kèm khóm cỏ và hiệu ứng thời tiết 60fps: *Mùa Hạ* (0), *Mùa Xuân* (300), *Mùa Thu* (450), *Mùa Đông* (600), *Cánh Đồng Lúa Mù Cang Chải* (800), *Sa Mạc Sahara* (1000), *Đại Dương Xanh Thẳm* (1200), *Bề Mặt Mặt Trăng* (1500).
- **Hồ sơ & Thành tích:** Lưu tối đa **5 hồ sơ người chơi** (6 ảnh đại diện), **22 huy hiệu** và bảng thống kê **12 chỉ số**.

### 2. 🍄 Nấm Vương Tứ Quý — Đại Chiến Giải Cứu Công Chúa (`games/nam-vuong-tu-quy/`)
- **Thể loại:** 1 người chơi / Đấu Bot AI / 2 người chơi chia đôi màn hình · Endless Run lấy cảm hứng từ Mario
- **3 kiểu chơi:**
  - **👥 2 Người chơi:** Đấu trực tiếp trên cùng bàn phím (`W/A/S/D` cho P1 và `↑/←/↓/→` cho P2).
  - **🤖 Đấu Bot AI:** 3 cấp độ (**Dễ**, **Vừa**, **Khó**) biết né hố nham thạch, nhảy kép qua ống hoa ăn thịt, cúi chui dầm gạch, né cầu lửa rơi và chủ động ăn vật phẩm.
  - **👤 1 Người chơi (Solo):** Chơi đơn góc nhìn rộng kèm lưu kỷ lục cá nhân theo từng chế độ.
- **3 chế độ thi đấu:**
  - **⚔️ Sinh Tồn:** 3 tim (hỗ trợ nửa tim), trụ lại lâu nhất để chiến thắng.
  - **⏱️ Đua 60s:** Không bị loại, chạm chướng ngại vật chỉ bị trừ món ăn và chậm nhẹ — ghi điểm cao nhất trong 60 giây.
  - **🏰 Đua Đích 500m:** Kèm thanh tiến độ trực tiếp, chạm Lâu Đài `500m` trước để giải cứu Công Chúa.
- **4 nhân vật theo 4 mùa:**
  - 🌸 **Thỏ** (Mùa Xuân · 🥕 Cà rốt) · ☀️ **Vịt** (Mùa Hạ · 🌽 Bắp) · 🍁 **Sóc** (Mùa Thu · 🌰 Hạt dẻ) · ❄️ **Cánh cụt** (Mùa Đông · 🐟 Cá)
- **Cơ chế nổi bật:**
  - 4 cấp độ tăng tốc dần kèm chu kỳ **Ngày / Đêm**, nhảy kép (Double Jump), Coyote Time và Jump Buffer mượt mà.
  - Chướng ngại vật phong phú: Ống cống, Dầm gạch (cúi chui), Ong, Nấm, Ống Hoa Ăn Thịt, Cầu Gai (`-½ ❤️`), Tên Lửa & Bom (`-1 ❤️`), Hố Nham Thạch và Cầu Lửa rơi.
  - Gom đủ **15 món ăn yêu thích** để lần lượt nhận: **Hồi tim → Khiên Nấm → 🚀 Bắn Tên Lửa** sang màn hình đối thủ (hoặc thưởng `+5 món` + tăng tốc trong chế độ Solo).
  - Phím tắt: `P` / `Esc` tạm dừng, `M` bật/tắt âm thanh, `Enter` / `Space` bắt đầu hoặc đấu lại nhanh.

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
    │       ├── config.js       # 6 chế độ, 10 búa, 8 khung cảnh, 22 huy hiệu
    │       ├── sprites.js      # Vector SVG nhân vật, búa, khóm cỏ & đồng xu
    │       ├── particles.js    # Hệ thống Canvas FX 60fps & tuyệt kỹ búa
    │       ├── audio.js        # Âm thanh tổng hợp Web Audio API
    │       ├── storage.js      # Quản lý 5 hồ sơ người chơi (localStorage)
    │       └── game.js         # Vòng lặp game, AI spawn, UI & Cửa Hàng
    └── nam-vuong-tu-quy/       # Game 2: Nấm Vương Tứ Quý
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
