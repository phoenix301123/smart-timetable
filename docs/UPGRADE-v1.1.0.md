# Giai đoạn 2 — FR-15 đến FR-25

| Mã | Cách dùng | Giới hạn |
|---|---|---|
| FR-15 | Mục So sánh: chọn 2–3 phương án từ bản nháp hợp lệ, lịch lưu hoặc đề xuất mới; chọn tuần chung. | Điểm dùng trọng số hiện tại; so sánh lịch khác số tín chỉ cần thận trọng. |
| FR-16 | Xếp lịch → Ảnh PNG (tuần). | Xuất lịch hợp lệ của tuần đang chọn, không xuất cả kỳ thành một ảnh. |
| FR-17 | Xếp lịch → Chia sẻ → sao chép liên kết. | Người nhận phải có cùng dữ liệu lớp; liên kết chứa mã lớp, không chứa tên cá nhân/điều kiện/lịch khác. Nếu dùng danh mục cục bộ, gửi kèm danh mục. Có dấu kiểm tra tính nhất quán lớp, không phải chữ ký bảo mật. |
| FR-18 | Khi tìm kiếm hoàn tất mà không có lịch, xem Phân tích nguyên nhân ở Kết quả. | Chỉ rõ môn hết ứng viên và cặp môn hoàn toàn xung đột; không đảm bảo tìm được tập ràng buộc vô nghiệm tối thiểu. |
| FR-19 | Điều kiện → hai thanh trọng số mới. | Điểm mới = điểm cũ + w7 × số ngày của tuần bận nhất + w8 × số tiết của ngày bận nhất. Mặc định w7=w8=0, không loại phương án hợp lệ. |
| FR-20 | Cài đặt → màu học phần. | Lưu theo học kỳ trên thiết bị. |
| FR-21 | Nút Sáng/Tối trên header hoặc Cài đặt. | Lưu cục bộ theo học kỳ. |
| FR-22 | Dùng giao diện trên điện thoại; nav dạng lưới, bảng cuộn ngang, so sánh xếp dọc. | Đã kiểm tra 390px, chưa thử thiết bị thật. |
| FR-23 | Cài đặt → điền giờ thật; Xếp lịch → Google Calendar / ICS. | Nhập ICS thủ công trong Google Calendar. Không xuất nếu thiếu giờ của tiết cần dùng, không đồng bộ, không tính nghỉ/học bù. Việt Nam UTC+7. |
| FR-24 | Cài đặt → + Học phần, + Giảng viên, + Lớp học hoặc Nhập nhiều mục JSON. | Chỉ bổ sung, không sửa/xóa mục cũ; không nhập Excel trực tiếp, không cập nhật GitHub tự động. |
| FR-25 | Cài đặt → Tạo học kỳ mới, Chuyển học kỳ, Nhập học kỳ JSON. | Mỗi kỳ lưu riêng; không có dữ liệu kỳ khác sẵn nếu chưa nhập. |

## Nghiệm thu trên website thực
- Sao lưu JSON bản 1.0.1 trước khi commit. Sau cập nhật, footer 1.1.0, bản nháp và lịch cũ được khôi phục.
- Chọn đủ 11 học phần, xóa điều kiện bắt buộc, phục hồi trọng số mặc định: 21.888 lịch hợp lệ, điểm tốt nhất 53,9375.
- Kiểm tra xếp lịch có điều kiện, TH1 cùng giảng viên, bóng đá hai buổi, ẩn/hiện thanh học phần.
- Lưu hai lịch và so sánh cùng tuần, thử thay đổi tuần. Xuất PNG và mở ảnh.
- Chia sẻ lịch gốc sang trình duyệt khác, kiểm tra đúng lớp. Hủy mở lịch chia sẻ không ghi đè bản nháp.
- Thử khóa Kinh tế lượng N04 và Kinh tế vận chuyển N01: chẩn đoán xung đột; cấm thứ 6: Kinh tế vận chuyển hết lớp ứng viên.
- Thử trọng số mới; thử màu, tối/sáng, reload.
- Điền khung giờ chính thức, xuất ICS và nhập Google Calendar (chọn lịch riêng để dễ xóa). Không nhập giờ minh họa vào dữ liệu thật.
- Tạo học kỳ thử, thêm môn/giảng viên/lớp, tạo lịch; quay về kỳ gốc và xác minh lịch đã lưu còn nguyên. Xuất danh mục và JSON sao lưu.
- Kiểm tra trên điện thoại và in PDF.

## Dữ liệu và khôi phục
Cấu trúc sao lưu lịch schemaVersion=1, kỳ gốc giữ khóa lưu trữ cũ; khi đọc trọng số 6 phần tử sẽ bổ sung hai số 0. Các bản sao mới có 8 phần tử. Bản cũ 1.0.1 không đọc được bản sao mới, nên giữ bản trước nâng cấp. Bản sao lịch không chứa danh mục tự thêm hoặc màu/giao diện; xuất danh mục riêng. Các kỳ tự tạo lưu bằng localStorage, không xuất hiện ở máy khác nếu chưa nhập danh mục. Giữ bản sao trước khi xóa dữ liệu trình duyệt. Nếu cần thay đổi lịch học đã tồn tại, sửa JSON trên GitHub và xử lý tương thích bản sao lưu; tính năng bổ sung cục bộ không cho ghi đè mục đã có.
