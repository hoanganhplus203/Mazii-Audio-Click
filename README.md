# Mazii Audio Click (Extension Chrome)

Extension nhỏ này giúp bạn bấm vào các thẻ Chức năng My Notebook (mode nối từ) trong trang Mazii (mazii.net) để tự phát âm tiếng Nhật tương ứng.

## Cấu trúc thư mục

- `manifest.json`: khai báo extension (Manifest V3) và nơi chạy `content.js`
- `content.js`: code chạy trong trang web (content script)

## Hướng dẫn sử dụng

### 1) Tải source về máy

1. Tải mã nguồn về (hoặc clone/giải nén nếu bạn có link nguồn).
2. Đảm bảo trong thư mục có ít nhất 2 file: `manifest.json` và `content.js`.


### 2) Up (cài) lên Chrome Extension

1. Mở trình duyệt Chrome.
2. Truy cập: `chrome://extensions`
3. Bật chế độ **Developer mode** (chế độ nhà phát triển) ở góc phải trên.
4. Bấm **Load unpacked** (Tải tiện ích chưa đóng gói).
5. Chọn đúng thư mục chứa `manifest.json` (chọn thư mục vừa tải về).

Chrome sẽ cài extension vào và bắt đầu chạy theo cấu hình trong `manifest.json`.

### 3) Dùng trên website Mazii

Extension chỉ tự chạy trên các trang:

- `https://mazii.net/*`
- `https://www.mazii.net/*`

Khi bạn mở trang Mazii có phần hiển thị Chức năng My Notebook (mode nối từ), chỉ cần:

1. Bấm vào thẻ có trạng thái được chọn.
2. Nếu trong thẻ có text Nhật khớp, extension sẽ:
   - gọi audio và phát âm và có debounce 500ms để tránh bấm liên tục bị spam audio

### 4) Gỡ cài đặt

Trên `chrome://extensions`, tìm extension này và bấm biểu tượng **Remove**.

## Lưu ý / Troubleshooting

- Nếu extension không làm gì khi bạn bấm:
  - Có thể trang Mazii đã đổi UI (selector không còn đúng).
- Nếu bạn thấy lỗi runtime trong DevTools:
  - Mở Console (F12) để xem lỗi, sau đó gửi lại log cho mình để mình chỉnh `content.js`.
- Trình duyệt đôi khi chặn tự phát âm không do thao tác người dùng, nhưng ở đây audio được kích hoạt sau **click** nên thường sẽ hoạt động bình thường.

