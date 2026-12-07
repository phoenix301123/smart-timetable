# Smart Timetable Planner — Đặc tả yêu cầu phần mềm (SRS)

Phiên bản cập nhật: 1.1 | Dữ liệu: 1.0.1 | Học kỳ II 2026–2027

## 1. Phạm vi và nguồn dữ liệu
Website tĩnh lập kế hoạch đăng ký học phần, không thực hiện đăng ký thật. HTML/CSS/JavaScript thuần, JSON, LocalStorage, GitHub Pages. Không backend, tài khoản hay dịch vụ ngoài bắt buộc, không cần build. Dữ liệu hiện có 11 học phần, 30 tín chỉ, 68 phương án, 98 khung lịch, 31 giảng viên. Đọc `courses.json`, `sections.json`, `teachers.json`, `semester.json`, `periods.json` qua đường dẫn tương đối. Không lưu/hiển thị/sử dụng trường Đã ĐK hay sức chứa. Mã tiết 1–10; giờ chưa biết. Phạm vi ngày quan sát 15/02–05/06/2027; chưa có nghỉ lễ/học bù. Không khẳng định dữ liệu đầy đủ mọi lớp của trường. Quy ước thứ 2–8, khoảng ngày và tiết bao gồm hai đầu, lặp theo tuần. Tên giảng viên TH1 theo xác nhận người dùng.

## 2. Yêu cầu chức năng
| ID | Yêu cầu | Tiêu chí nghiệm thu | Ưu tiên |
|---|---|---|---|
| FR-01 | Tìm theo tên/mã, chọn/bỏ học phần, chọn tất cả, hiện tín chỉ | Chọn đủ 11 học phần hiện 30 TC; không tự áp đặt giới hạn trường | MVP |
| FR-02 | Chọn lớp, khóa một lớp, giới hạn nhiều lớp, loại trừ nhiều lớp; bắt buộc/ưu tiên một hoặc nhiều giảng viên theo học phần | Lớp khóa không bị thay thế; điều kiện mâu thuẫn được báo rõ | MVP |
| FR-03 | Xếp thủ công, đổi/bỏ lớp, xem lịch và danh sách lớp | Tối đa 1 phương án mỗi môn; cảnh báo xung đột; không đánh dấu lịch trùng là hợp lệ | MVP |
| FR-04 | Xung đột theo ngày thực tế và tiết | Kiểm tra mọi sessions; trùng một tiết cũng là xung đột; khác đợt không trùng | MVP |
| FR-05 | Tạo tự động tất cả môn đã chọn, một phương án/môn | Không tự bỏ môn hoặc nới điều kiện; nếu vô nghiệm báo rõ; top K kết quả | MVP |
| FR-06 | Điều kiện bắt buộc và ưu tiên riêng | Cấm ngày/tiết, khóa lớp, giảng viên bắt buộc; ưu tiên lịch gọn, ít ngày, ít tiết trống, ít học sớm/muộn, giảng viên | MVP |
| FR-07 | Chấm điểm minh bạch, tùy chỉnh trọng số, sắp xếp | Xếp theo điểm phạt tăng dần; hòa điểm theo bộ mã lớp; hiện số liệu thành phần | MVP |
| FR-08 | Xem tuần trước/sau, chọn tuần, tổng quan học kỳ | Chỉ hiện sessions có ngày học thuộc tuần; tổng quan phân biệt đợt/TH1; không báo trùng giả | MVP |
| FR-09 | Lưu, đổi tên, mở, xóa, sao chép lịch trên trình duyệt | Tải lại trang vẫn còn lịch nếu storage khả dụng; lưu mã kỳ và phiên bản; kiểm tra lại khi mở | MVP |
| FR-10 | So sánh 2–3 phương án | Hiện tín chỉ, lớp, giảng viên, ngày đi học, tiết trống, điểm | Mở rộng |
| FR-11 | In/xuất PDF qua trình duyệt, JSON, ảnh PNG, ICS | JSON khôi phục được; PDF dễ đọc; ICS chỉ kích hoạt khi có giờ tiết thực tế (hoặc xuất sự kiện cả ngày có nhãn rõ nếu bổ sung) | PDF/JSON MVP; PNG/ICS mở rộng |
| FR-12 | Giao diện responsive, chế độ sáng/tối | Dùng được bàn phím, không chỉ dựa vào màu; lịch có cuộn ngang và chế độ danh sách | Responsive MVP; theme mở rộng |
| FR-14 | Ẩn/hiện thanh học phần | Lịch mở rộng, giữ nguyên lựa chọn, ghi nhớ trạng thái nếu LocalStorage khả dụng | MVP |
| FR-13 | Thay thế/bổ sung JSON không sửa logic | Kiểm tra mã duy nhất, liên kết, ngày/tiết, phiên bản; báo lỗi tải dữ liệu; không ghi ngược repo từ trình duyệt | MVP |

## 3. Quy tắc nghiệp vụ
- Một học phần có tối đa một phương án. Tự động phải chọn đúng một phương án cho mỗi học phần đã chọn; không lựa chọn thay người dùng ngoài danh mục đó.
- 19201H: N01, N03–N07 đi kèm TH1 cùng mã, cùng giảng viên. Thêm/bỏ đồng thời; không chọn TH1 riêng; tín chỉ tính 2 một lần. Lớp chính 15/02–20/03, TH1 22/03–24/04/2027.
- 27204: một trong 24 lớp, hai buổi/tuần; N01–N12 15/02–10/04, N13–N24 12/04–05/06; 1 TC một lần.
- Hai sessions xung đột khi có ít nhất một ngày thực tế chung và ít nhất một tiết chung. Có thể tính bằng tập (ngày ISO, tiết) hoặc bitmask. Không dùng giờ null.
- Tổng TC = tổng credits các học phần có lớp được chọn (lịch đã xếp); hiển thị riêng TC dự định nếu chưa xếp đủ.
- Ngày/tiết cấm, khóa lớp, danh sách cho phép, loại trừ lớp và giảng viên bắt buộc là điều kiện cứng; ưu tiên không làm lịch mất tính hợp lệ. Không tự nới điều kiện khi vô nghiệm.
- Mỗi học phần có ba chế độ độc lập: `auto` (mọi lớp), `single` (một lớp cố định), `multiple` (danh sách lớp cho phép). Dù chọn nhiều lớp ứng viên, mỗi nghiệm chỉ dùng đúng một phương án cho mỗi môn. Danh sách cho phép rỗng trong chế độ multiple là vô nghiệm, không phải mọi lớp.
- Điều kiện được kết hợp theo phép giao: lớp theo chế độ lựa chọn, trừ lớp loại trừ, giao với các lớp của một trong số giảng viên bắt buộc (rỗng = không giới hạn), và đáp ứng ngày/tiết cấm ở mọi session. Nếu không còn ứng viên, hiển thị cảnh báo; không tự thay đổi lớp khóa.
- Giảng viên ưu tiên là danh sách OR, không lọc ứng viên. Một môn có thiết lập ưu tiên bị phạt một lần nếu giáo viên không thuộc danh sách. Danh sách rỗng không bị phạt.
- Điều kiện xếp tự động độc lập với lớp xem trước thủ công. Khi bỏ chọn môn, xóa điều kiện của môn; lịch mẫu/mở lịch khác thay điều kiện theo trạng thái tương ứng. Giao diện hiển thị số lớp còn lại theo các điều kiện cứng cục bộ, không coi đó là số nghiệm toàn cục. Mỗi học phần có thể mở/thu gọn và đặt lại điều kiện riêng.

## 4. Thuật toán và chấm điểm (đề xuất)
Lọc ứng viên theo các điều kiện cứng; ưu tiên duyệt môn ít ứng viên; backtracking, cắt nhánh ngay khi giao lịch; xem tất cả kết quả nếu có thể. Web Worker để không khóa UI, hủy được. Giữ top K (mặc định 20, tùy chọn 10/20/50); nếu dừng sớm ghi rõ chưa duyệt hết, không cam kết tối ưu toàn cục.

Với mọi tuần từ thứ Hai 15/02 đến tuần kết thúc 05/06/2027 (16 tuần), tính trên lịch thực tế:
- D: tổng ngày có học chia 16.
- G: tổng số tiết trống nội ngày giữa tiết đầu/cuối (không tính tiết trước/sau ngày; chưa có quy định nghỉ trưa), chia 16.
- E: tổng ngày có tiết 1 chia 16.
- L: tổng ngày có tiết 10 chia 16.
- P: số học phần không đạt giảng viên ưu tiên (chỉ tính môn có thiết lập).
- W: tổng ngày thứ Bảy/Chủ nhật có học chia 16.

Điểm phạt F = 10D + 2G + 3E + 3L + 5P + 5W; càng thấp càng phù hợp. Các trọng số là mặc định đề xuất, có thể đặt 0 hoặc điều chỉnh. Chỉ so điểm trong cùng tập học phần/cùng điều kiện và kỳ. Không gọi điểm này là điểm chất lượng tuyệt đối. Hòa điểm: thứ tự từ điển của chuỗi mã lớp sắp xếp theo mã học phần. Hiện trung bình số ngày/tuần, tuần bận nhất, số tiết trống, số ngày học tiết 1/10, mức đáp ứng giảng viên. Không suy diễn giờ thực tế, không tính thời gian di chuyển.

## 5. Màn hình dự kiến
- Dashboard: tổng TC dự định/đã xếp, số môn, xung đột, tuần đang xem.
- Danh mục học phần: tìm kiếm, chọn, lọc/khóa/loại lớp.
- Bảng lịch: cột thứ Hai–Chủ nhật (ẩn Chủ nhật nếu trống), hàng tiết 1–10, màu theo học phần, lớp/giảng viên/phòng, tuần trước/sau, lịch danh sách trên mobile.
- Panel điều kiện: cấm ngày/tiết, trọng số ưu tiên, tạo/hủy tìm kiếm.
- Kết quả: số nghiệm tìm được, số kết quả hiển thị, mức hoàn thành tìm kiếm, điểm, chi tiết, áp dụng/lưu.
- Lịch đã lưu: mở/đổi tên/xóa/sao chép, so sánh, xuất. Không thay lịch đang chỉnh sửa khi áp dụng kết quả mà chưa xác nhận nếu có thay đổi chưa lưu.

## 6. Lưu trữ và triển khai
LocalStorage lưu lựa chọn và phương án theo khóa namespace ứng dụng: id, name, semesterId, dataVersion, sectionIds, preferences, createdAt, updatedAt. Không lưu thông tin cá nhân bắt buộc. Khôi phục JSON phải kiểm tra schema, phiên bản, mã lớp, xung đột; báo rõ lớp mất/đổi và không áp dụng im lặng. Nếu LocalStorage bị chặn/đầy, thông báo và cho tải JSON. Dữ liệu công khai trên repo; lưu cục bộ không đồng bộ thiết bị.

Repository: `index.html`, `css/style.css`, `js/app.js`, `js/scheduler.js`, `js/storage.js`, `js/scheduler-worker.js`, `data/*.json`, `README.md`, `.nojekyll`. Dùng đường dẫn tương đối. GitHub Pages public, Settings > Pages > Deploy from a branch > main / root; cấu hình lần đầu. Không secret, không API đăng nhập trường. Không cần npm/build. Kiểm thử thực tế qua HTTP, không dựa vào mở file HTML trực tiếp vì fetch JSON có thể bị chặn.

## 7. Yêu cầu phi chức năng
- NFR-01: chạy trên trình duyệt desktop/mobile phổ biến; responsive, thao tác cảm ứng, bàn phím và thông báo dễ đọc.
- NFR-02: tìm kiếm có tiến độ hoặc trạng thái đang xử lý và hủy; không treo giao diện; đo hiệu năng thực tế trước khi cam kết thời gian.
- NFR-03: không thu thập dữ liệu cá nhân, không gọi dịch vụ ngoài bắt buộc; dữ liệu học phần công khai; không nhúng token.
- NFR-04: tách dữ liệu, giao diện, thuật toán và lưu trữ; không hardcode danh sách môn vào thuật toán; xử lý lỗi JSON/fetch.
- NFR-05: phân biệt không tìm thấy nghiệm với lỗi tải/điều kiện không hợp lệ/tìm kiếm chưa hoàn tất.

## 8. Nghiệm thu
| Test | Kết quả mong đợi |
|---|---|
| T01: tải dữ liệu v1.0.1 | 11 môn, 30 TC, 68 phương án, 98 sessions, 31 giảng viên |
| T02: chọn 19201H-N01 | 2 TC, 2 sessions N01/N01.TH1 cùng giảng viên; bỏ lớp bỏ cả hai |
| T03: chọn 27204-N01 | Cả thứ Hai và thứ Tư tiết 7–8 xuất hiện trong đợt 1; không hiện sau 10/04 |
| T04: 15332H-N01 và 15105H-N04 | Xung đột thứ Sáu tiết 8–10 |
| T05: hai sessions giả lập cùng thứ/tiết nhưng khác đợt | Không xung đột |
| T06: 19201H-N03 và 15332H-N01, khóa lớp phù hợp | Giữ khóa; mỗi môn một phương án |
| T07: khóa hai lớp T04 | Vô nghiệm, không tự bỏ môn |
| T08: cấm thứ Sáu, chọn 15332H | Vô nghiệm, báo môn hết ứng viên |
| T09: chọn 11 môn, không ràng buộc bổ sung | 21.888 phương án hợp lệ (đếm tham chiếu bằng Python, theo dữ liệu và giả định lặp tuần hiện tại); top K không trùng mã tổ hợp |
| T10: lưu lịch và tải lại trang | Khôi phục trên cùng trình duyệt; kiểm tra phiên bản |
| T11: JSON thiếu tham chiếu | Thông báo lỗi; không sinh lịch từ dữ liệu hỏng |
| T12: tuần 22/03 | TH1 hiện đúng thay lớp chính; không cộng thêm TC |
| T13: GitHub Pages dưới đường dẫn /smart-timetable/ | Tải đủ CSS/JS/JSON qua đường dẫn tương đối |

## 9. Phạm vi phiên bản đầu và các quyết định cần duyệt
MVP: FR-01–09, FR-13, responsive, in PDF, nhập/xuất JSON. Sau MVP: so sánh nâng cao, ảnh PNG, ICS khi có khung giờ, chế độ tối nếu chưa thực hiện. Các mặc định top K, điểm phạt, bố cục và thứ tự triển khai là đề xuất của trợ lý, chưa phải yêu cầu đã xác nhận. Không có website hoàn chỉnh hoặc kiểm thử trình duyệt ở bước SRS. Số nghiệm T09 chỉ là phép kiểm độc lập trên dữ liệu hiện tại, không phải kết quả xác nhận đăng ký được ở trường.

Bước kế tiếp: thiết kế UI/UX (wireframe các màn hình và luồng thao tác), sau đó thuật toán và lập trình.

## 10. Kiểm thử bổ sung UI/UX 1.2
- T14: cho phép N02, N08, N14 của 27204 → 3 ứng viên; loại N08 → 2.
- T15: khóa N14 và loại N14 → 0; cảnh báo, không tự mở khóa.
- T16: chọn nhiều GV bắt buộc (OR); giao với danh sách lớp. Ưu tiên GV không giảm số ứng viên.
- T17: bỏ chọn toàn bộ danh sách cho phép → 0; giữ danh sách rỗng khi đổi chế độ rồi quay lại.
- T18: khóa 19201H-N01 → cả N01 và N01.TH1 cùng GV; 2 TC.
- T19: ẩn/hiện thanh học phần, chuyển màn hình không làm mất điều kiện đang thiết lập.
