# kr-flashcard

Thư viện flashcard tiếng Hàn theo chủ đề, có âm thanh và lịch lặp lại ngắt quãng.

| File | Nội dung |
|---|---|
| `topics.js` | Chủ đề và thẻ. Sửa hoặc thêm nội dung ở đây |
| `index.html` | Giao diện và cách học |
| `audio/`, `audio-slow/` | Âm thanh theo id thẻ (giọng máy, 1 đến 52) |
| `config.js` | Cấu hình Firebase để đồng bộ |
| `sync.js`, `firestore.rules` | Đăng nhập Google, đồng bộ và quyền truy cập dữ liệu |

Trang chạy trên GitHub Pages từ nhánh `main`: mỗi lần đẩy lên `main`, website tự cập nhật.

Lịch ôn: Học lại 10 phút (về mức đầu), Ôn lại 30 phút (lùi một mức), Đã nhớ 1, 3, 7, 14, 30 rồi 60 ngày.
Không đổi `id` của thẻ đã có, vì tiến độ học lưu theo `id`.

Ghi chú sửa trên thẻ được lưu riêng cho từng người (localStorage và `users/<uid>/data/notes`), không ghi vào `topics.js`.
