# Kiểm thử v1.1.0

41 bài kiểm thử Node và 22 kiểm tra Chromium nạp trực tiếp; 63 mục đạt. Browser dùng localStorage mô phỏng; PNG được kiểm tra Blob, ICS được kiểm tra nội dung, liên kết được kiểm tra mã hóa và giải mã. Chưa kiểm thử thực tế download, reload, truy cập qua URL hoặc Worker tách file.

## Chromium
```text
PASS startup
PASS sample and save
PASS storage roundtrip
PASS compare 2 grids
PASS PNG canvas blob
PASS share encoded classes
PASS share validation
PASS dark mode
PASS color stored
PASS ICS missing times blocked
PASS ICS actual events
PASS add course form
PASS add teacher form
PASS multi-session editor
PASS catalog append
PASS catalog rejects existing edits
PASS new semester catalog
PASS diagnostic visible
PASS empty candidates
PASS pair conflict diagnosis
PASS mobile no body overflow
PASS no browser exceptions
```

## Node
```text
PASS 1 Dữ liệu 11/30/68/98/31
PASS 2 21.888 nghiệm toàn cục, top 50 duy nhất
PASS 3 Top 50 đầy đủ 11 môn, không giao ngày/tiết (kiểm độc lập)
PASS 4 Xếp điểm tăng dần và khóa tie-break; top 20 khớp top 50
PASS 5 Điểm tốt nhất 53.9375, công thức đúng
PASS 6 Khóa N01 TTHCM, 2 sessions cùng GV, 2 TC
PASS 7 Bóng đá N01 hai ngày/tuần trong 8 tuần
PASS 8 Khóa hai lớp trùng lịch: không tự bỏ môn
PASS 9 Cấm thứ Sáu → Kinh tế vận chuyển hết ứng viên
PASS 10 Cùng thứ và tiết nhưng khác đợt không trùng
PASS 11 Giao khoảng ngày nhưng không có ngày thực tế chung
PASS 12 Cho phép N02 N08 N14, loại N08
PASS 13 Khóa và loại chính lớp khóa
PASS 14 Danh sách allowed rỗng không tự mở rộng
PASS 15 Giảng viên bắt buộc OR kết hợp allowed/excluded
PASS 16 Ưu tiên GV chỉ chấm điểm, không lọc
PASS 17 Cấm tiết 7 kiểm cả buổi thứ hai và TH1
PASS 18 Dừng sớm không tự báo tối ưu hoặc vô nghiệm
PASS 19 Thiếu tham chiếu/giảng viên TH1 sai → lỗi
PASS 20 Mã lớp không thuộc môn hoặc không chọn môn → lỗi
PASS 21 Tiến độ và tính xác định khi đổi thứ tự học phần
21 tests passed.
PASS 1 roundtrip backup storage
PASS 2 unknown section rejected
PASS 3 duplicate class rejected
PASS 4 wrong semester rejected
PASS 5 wrong data version rejected
PASS 6 out of range week rejected
PASS 7 overlap in saved plan rejected
PASS 8 conflicting or incomplete draft permitted
PASS 9 duplicate plan IDs rejected
PASS 10 wrong teacher in filter rejected
PASS 11 empty whitelist preserved, not expanded
PASS 12 invalid JSON does not write over existing storage
12 tests passed.
PASS 1 Legacy 6 weights = 8 weights with zero extras
PASS 2 Both extra weights affect score; no feasible solutions lost
PASS 3 Evaluate rejects duplicate course or overlapping schedule
PASS 4 Original catalog counts and no registration fields
PASS 5 Add course, teacher and section preserves original IDs and data version
PASS 6 Reject replacing a previously present course, XSS code, bad times
PASS 7 Separate storage per semester, existing key remains compatible
PASS 8 Legacy backup weights migrate to eight without losing plans
8 tests passed.
```
