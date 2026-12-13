# 🎮 Kho Mini Game Vui Nhộn

Bộ sưu tập web mini-game thuần HTML5, CSS3 và Vanilla JavaScript (không cần cài đặt thư viện hay bước build), đi kèm trang **Dashboard** tổng hợp để chọn và chuyển đổi game nhanh chóng.

## 🕹️ Danh sách Mini Game

1. **🐹 Đập Chuột Chũi Đồng Cỏ** (`games/whack-a-mole/`)
   - **Thể loại:** 1 người chơi · Phản xạ · 60 giây/màn
   - **Mô tả:** Đập chuột chũi (`+1 vàng`) và chuột hoàng kim xuất hiện 2 giây (`+3 vàng`) ẩn hiện ngẫu nhiên trong các khóm cỏ xanh, duy trì chuỗi Combo để nhận thêm vàng và mua 5 loại búa hiệu ứng riêng (Gỗ, Trái Tim, Bong Bóng Nước, Cầu Vồng, Vũ Trụ). Tránh đập nhầm Gấu Nâu (`-2 vàng`, cào 3 vuốt 1s), Chim Sẻ Vàng (`-1 vàng`, phịch phân che giữa màn hình 2s), Nhím Nâu (choáng búa 1.5s) và Ong Vàng (mất 2s thời gian). Hỗ trợ lưu tối đa 5 nhân vật.

2. **🍄 Nấm Vương Tứ Quý — Đại Chiến Giải Cứu Công Chúa** (`games/nam-vuong-tu-quy/`)
   - **Thể loại:** 2 người chơi chia đôi màn hình · Đối kháng Endless Run
   - **Mô tả:** Chọn 1 trong 4 nhân vật đại diện 4 mùa (Thỏ, Vịt, Sóc, Cánh cụt), chạy vượt chướng ngại vật qua 4 cấp độ tăng dần tốc độ, ăn món ăn yêu thích và bắn Tên Lửa sang màn hình đối thủ để trụ lại lâu nhất và giải cứu Công Chúa.

## 🚀 Cách chạy

- Mở trực tiếp tệp `index.html` trên trình duyệt web, hoặc chạy một static server bất kỳ:
  ```bash
  python3 -m http.server 8765
  ```
  sau đó truy cập `http://localhost:8765`.
