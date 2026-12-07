# Cập nhật dữ liệu học phần

## Trước khi chỉnh sửa

1. Xuất JSON sao lưu từ Lịch đã lưu. Giữ bản ZIP release và dữ liệu cũ ở máy cá nhân.
2. Không xóa hoặc đổi mã lớp/mã học phần/mã giảng viên tùy ý. Không thêm trường Đã ĐK hoặc sức chứa. Không công khai file sao lưu cá nhân.
3. Sửa JSON bằng UTF-8; kiểm tra dấu phẩy, dấu ngoặc, không viết comment trong JSON.

## Các file

| File | Nội dung |
|---|---|
| courses.json | id, name, credits, sourceGroup |
| teachers.json | id, name |
| sections.json | id, courseId, classCode, teacherId, sessions |
| semester.json | id học kỳ, dataVersion, khoảng ngày học |
| periods.json | period, startTime, endTime (null nếu chưa biết) |

Khi thêm môn: thêm học phần vào courses.json, giảng viên mới vào teachers.json nếu cần, các phương án vào sections.json. Khi thêm lớp cho môn cũ: chỉ thêm phương án vào sections.json và giảng viên mới nếu cần. Mỗi id phải duy nhất trong file tương ứng. Mã tham chiếu phải có thật.

Ví dụ cấu trúc lớp đã có (không thêm lại nếu đã tồn tại):

```json
{
  "id": "15105H-N01",
  "courseId": "15105H",
  "classCode": "N01",
  "teacherId": "T001",
  "sessions": [{
    "component": "main",
    "classCode": "N01",
    "teacherId": "T001",
    "dayOfWeek": 3,
    "startPeriod": 8,
    "endPeriod": 10,
    "room": "405-A4",
    "startDate": "2027-02-15",
    "endDate": "2027-05-29"
  }]
}
```

Quy ước: thứ 2–7, Chủ nhật = 8; tiết 1–10, tính cả tiết cuối; ngày YYYY-MM-DD. Ngày học phải nằm trong phạm vi học kỳ. Mỗi phương án có toàn bộ buổi học bắt buộc. TTHCM Nxx và Nxx.TH1 cùng một phương án, cùng GV; bóng đá hai buổi khác ngày trong tuần. Số tín chỉ lưu ở học phần, không cộng theo số buổi.

## Kiểm tra và phát hành cập nhật

- Kiểm tra cấu trúc và các liên kết, sau đó mở bản cập nhật qua HTTP/GitHub Pages. Nếu dữ liệu lỗi, bootstrap sẽ báo lỗi khởi động. Thử lớp mới, kiểm tra xung đột và tạo lịch.
- Khi thay đổi dữ liệu chính thức, cập nhật dataVersion trong semester.json. Chú ý: bản hiện tại kiểm tra phiên bản nghiêm ngặt; bản sao JSON phiên bản cũ không tự nhập vào dữ liệu mới. Cần lưu bản sao cũ, đối chiếu và tạo lại lịch hoặc xây dựng công cụ chuyển đổi trước khi nâng phiên bản. Không tự sửa nhãn phiên bản để vượt kiểm tra.
- Metadata học kỳ hiển thị ở index.html hiện cố định cho HK II 2026–2027; nếu đổi học kỳ hoặc thay giới hạn 10 tiết cần sửa mã giao diện/thuật toán, không chỉ JSON. Không tự điền giờ tiết khi chưa có nguồn.
- Commit các file liên quan trong cùng một lần; kiểm tra Pages đã triển khai thành công rồi tải lại trang (Ctrl+F5 nếu cần).
- Nếu có lỗi, khôi phục các file của commit trước, cùng phiên bản dữ liệu. Kiểm tra lịch đã sao lưu. Dữ liệu cá nhân được lưu riêng trên trình duyệt, không nằm trong repo.
