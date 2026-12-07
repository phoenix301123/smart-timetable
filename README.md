# Smart Timetable Planner 1.1.0 — Giai đoạn 2

Bản nâng cấp từ 1.0.1, HTML/CSS/JavaScript/JSON thuần; không cần npm, backend, tài khoản hoặc API key. Không thay đổi 5 file JSON dữ liệu gốc (11 học phần, 68 phương án lớp, 30 tín chỉ, 98 khung lịch). Không có dữ liệu Đã ĐK/sức chứa.

## Cập nhật trên GitHub Pages
1. Trên website cũ, vào Lịch đã lưu → Xuất JSON để sao lưu **trước khi cập nhật**. Giữ file này để khôi phục nếu quay lại 1.0.1 (bản cũ không đọc được trọng số 8 tiêu chí).
2. Giải nén bản cập nhật vào máy. Upload nội dung của ZIP cập nhật vào thư mục gốc repository hiện tại, ghi đè 7 file mã nguồn cùng README/tài liệu. Không tải file ZIP nguyên vẹn lên repo. Giữ nguyên cấu trúc thư mục; không đổi tên repository hay branch.
3. Commit changes; kiểm tra GitHub Actions/Pages đã deploy thành công. Mở lại URL cũ; Ctrl+F5 nếu vẫn thấy bản trước. Footer hiển thị 1.1.0. Không xóa localStorage hoặc dữ liệu trình duyệt.
4. Làm theo checklist trong docs/UPGRADE-v1.1.0.md. Nếu lỗi, lưu lại console/screenshot và có thể revert commit; bản sao lưu trước nâng cấp cần thiết để quay lại 1.0.1.

## Tính năng
- So sánh: chọn tối đa 3 lịch từ bản nháp hợp lệ, lịch lưu, hoặc kết quả tìm kiếm mới; xem cùng tuần, bảng thống kê toàn kỳ. Lịch có tín chỉ khác nhau không nhất thiết so sánh công bằng.
- Xếp lịch: PNG theo tuần, chia sẻ liên kết chỉ gồm học kỳ/phiên bản/lớp và dấu kiểm tra dữ liệu; ICS sau khi nhập khung giờ thật của trường.
- Điều kiện: hai trọng số mới (số ngày tuần bận nhất và số tiết ngày bận nhất); mặc định 0. Giải thích khi không có nghiệm: hết ứng viên, cặp môn không thể kết hợp, hoặc xung đột tổ hợp phức tạp.
- Cài đặt: giao diện sáng/tối, màu học phần, khung giờ, thêm học phần/giảng viên/lớp, nhập/xuất danh mục, tạo/chuyển học kỳ. Lịch và danh mục riêng từng học kỳ lưu trên trình duyệt.
- Dữ liệu tự thêm chỉ lưu cục bộ, không tự cập nhật GitHub hoặc đồng bộ giữa thiết bị. Xuất danh mục JSON + bản sao lịch JSON cho từng học kỳ khi chuyển thiết bị. Không cho sửa/xóa các mục đã có trong chế độ bổ sung; để thay đổi dữ liệu chính thức, bảo trì JSON trong repo (xem docs/UPDATE-DATA.md). Danh mục cục bộ của học kỳ gốc được ưu tiên nếu đã tạo bản bổ sung; muốn nhận thay đổi chính thức cần hợp nhất danh mục, không tự ghi đè.

## Kiểm thử
41 kiểm thử Node (21 thuật toán, 12 lưu trữ, 8 nâng cấp) và 22 kiểm tra Chromium nạp nội dung trực tiếp đã đạt. Không kiểm chứng được GitHub Pages thật/Worker tách file qua HTTP, localStorage thực sau reload, tải file và nhập Google Calendar thật do giới hạn môi trường. Xem docs/QA-v1.1.0.md. Công cụ chỉ lập kế hoạch, không đăng ký tín chỉ trên trường. Lịch lặp hàng tuần, chưa tính nghỉ lễ/học bù.
