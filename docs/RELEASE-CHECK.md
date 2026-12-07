# Kiểm tra đóng gói v1.0.1

- 14 file runtime (kể cả .nojekyll) byte-identical với ZIP QA v1.0.1.
- 5 file JSON đọc được; dữ liệu 11/30/68/98/31 đúng.
- 5 file JS qua node --check.
- 21/21 kiểm thử thuật toán và 12/12 kiểm thử lưu trữ đã chạy lại trên bản QA cùng mã chạy.
- 20/20 giao diện là kết quả QA trước đó, không chạy lại ở bước đóng gói.
- HTTP cục bộ: Python HTTP client tải thành công 14/14 file runtime từ thư mục con, nội dung khớp byte. Đây chỉ là kiểm tra phục vụ tài nguyên, không phải kiểm thử ứng dụng trên trình duyệt.
- Chromium: ERR_BLOCKED_BY_ADMINISTRATOR với URL HTTP cục bộ. Worker tách file, LocalStorage thật, hộp thoại in và tải xuống cần xác minh trên GitHub Pages.
- Không thay đổi giao diện, thuật toán, schema hay dữ liệu ở bước release. Giữ README, hướng dẫn cập nhật, SRS và báo cáo QA; bỏ thư mục tests khỏi ZIP triển khai (vẫn có trong ZIP QA).
- Chưa triển khai hoặc nghiệm thu URL GitHub Pages.
