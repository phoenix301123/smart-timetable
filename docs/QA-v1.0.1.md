# Báo cáo QA – Smart Timetable Planner 1.0.1

**Phạm vi:** kiểm thử bản tích hợp 1.0, sửa giao diện/lưu trữ và xác nhận hồi quy. Giữ nguyên dữ liệu 1.0.1 (11 học phần, 30 tín chỉ, 68 lớp, 98 khung lịch), thuật toán 1.0.0 và định hướng GitHub Pages. Không có trường Đã ĐK hoặc sức chứa.

## Kết quả

| Nhóm | Kết quả | Môi trường |
|---|---|---|
| Thuật toán | 21/21 | Node.js, dữ liệu thực tế |
| Lưu trữ | 12/12 | Node.js, bộ nhớ mô phỏng |
| Giao diện | 20/20 | Chromium, HTML nhúng, Worker Blob, bộ nhớ mô phỏng |
| Cú pháp & đường dẫn | Đạt | Kiểm tra file tĩnh |
| Bản tách file trên HTTP/GitHub Pages | Chưa xác minh | HTTP bị chặn hoặc không kết nối được |

Tổng 53 tình huống kiểm thử đạt trong ba nhóm, không bao hàm kiểm thử hosting thật. Kết quả toàn bộ 11 học phần: 21.888 phương án không trùng lịch; điểm phạt nhỏ nhất 53,9375 với trọng số mặc định. Đây là kết quả theo giả định lịch lặp hàng tuần, không có lịch nghỉ/học bù.

## Sửa đổi

1. Phân cột cho các nhóm sự kiện trùng giờ, bao gồm chuỗi giao nhau A–B–C; cảnh báo cả chế độ danh sách.
2. Xem trước kết quả theo tuần bằng hộp thoại, không thay đổi lớp đang chọn.
3. Không dựng lại toàn bộ giao diện và ghi bộ nhớ khi Worker báo tiến độ; chuẩn hóa thứ tự điều kiện khi so kết quả cũ.
4. Ngăn thông báo sai thành công nếu nhập JSON nhưng LocalStorage không ghi được. Giữ bản nháp trong phiên và hướng dẫn xuất JSON.
5. Sửa tràn trang lưới trên màn hình nhỏ, để danh sách môn ở trên khi dùng điện thoại, giới hạn chiều cao danh sách; bảo toàn chức năng ẩn/hiện.
6. Hiển thị ngày đầy đủ, hỗ trợ Chủ nhật nếu dữ liệu sau này có; khi in lịch thiếu/xung đột yêu cầu xác nhận.

## Kiểm thử nghiệm thu trên GitHub Pages (chưa thực hiện)

- [ ] Mở URL Pages ở thư mục repository; trang tải đủ 11 học phần và 68 lớp.
- [ ] Chọn tất cả, điều kiện mặc định, tạo lịch; trả 21.888 phương án. Kiểm tra Worker không báo lỗi.
- [ ] Chọn Tư tưởng HCM N01, tuần 1 và tuần 6: lớp chính/TH1 đúng, cùng giảng viên, 2 tín chỉ.
- [ ] Khóa Kinh tế lượng N04 cùng Kinh tế vận chuyển N01: không có tổ hợp hợp lệ.
- [ ] Lưu một lịch, ẩn sidebar, tải lại trang: khôi phục nguyên trạng.
- [ ] Xuất JSON, nhập lại và kiểm tra lịch; thử file hỏng, không ghi đè.
- [ ] In / PDF A4 ngang; kiểm tra đủ nội dung thực tế trong hộp thoại in.
- [ ] Mở trên điện thoại thật, thử xem lưới, danh sách, điều kiện.

## Quyết định thiết kế và giới hạn

Không thay đổi trọng số, dữ liệu, hay ràng buộc xếp lịch. Bố cục mobile đưa danh sách học phần lên trước để dễ chọn; có thể ẩn danh sách. Lịch thủ công kiểm tra trùng giờ riêng, các điều kiện bắt buộc áp dụng cho thuật toán tự động (theo README bản 1.0). Các chức năng mở rộng vẫn chưa nằm trong MVP. Không có bằng chứng triển khai hoặc kiểm thử LocalStorage thật; không coi đây là nghiệm thu hosting cuối cùng.

Log: `tests/engine-results.txt`, `tests/storage-results.txt`, `tests/qa-browser-results.txt`, `tests/qa-static-results.txt`. Báo cáo tích hợp cũ `tests/integration-results.txt` được giữ làm lịch sử.
