# Smart Timetable Planner v1.0.1

Bản phát hành dành cho GitHub Pages, ngày 07/12/2026. Mã chạy và dữ liệu giữ nguyên từ QA v1.0.1. Dữ liệu 1.0.1, SRS 1.1, Engine 1.0.0. Trạng thái: sẵn sàng triển khai; chưa nghiệm thu hosting thật.

## Đưa website lên GitHub (không cần cài đặt)

1. Tạo repository tại https://github.com/new, tên gợi ý `smart-timetable`, chọn Public nếu dùng GitHub Free.
2. Giải nén ZIP. Mở thư mục đã giải nén. Tải nội dung bên trong lên root của repository bằng Add file → Upload files, giữ nguyên cấu trúc thư mục. Không tải nguyên ZIP, không đặt index.html trong thư mục bao ngoài. Commit changes vào main.
3. Kiểm tra `.nojekyll` tồn tại ở root (file rỗng). Nếu trình tải lên bỏ qua file này, dùng Add file → Create new file, đặt tên `.nojekyll`, để trống nội dung và commit.
4. Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main → /(root) → Save. Xem trạng thái triển khai trong Actions hoặc Settings → Pages.
5. Khi triển khai thành công, mở URL do GitHub cấp, thường là `https://USERNAME.github.io/smart-timetable/`.
6. Làm các bước nghiệm thu trong `docs/QA-v1.0.1.md`. Kiểm tra dữ liệu, tạo lịch, lưu và tải lại, tải bản sao JSON và in PDF.

Tài liệu chính thức: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Không cần npm, Node.js, Vercel, Supabase, máy chủ riêng hay API key để chạy. Không mở index.html bằng file:// vì fetch JSON và Worker có thể bị chặn. Nếu chỉ muốn dùng thử offline, dùng file preview HTML độc lập đã cung cấp riêng; không cần đưa preview lên GitHub.

## Sử dụng

- Xếp lịch: chọn môn, lớp hoặc Lịch mẫu. Ẩn/hiện thanh học phần, xem từng tuần hoặc cả kỳ. Cảnh báo trùng lịch toàn kỳ.
- Điều kiện: khóa một lớp, giới hạn/loại trừ nhiều lớp, lọc hoặc ưu tiên nhiều giảng viên, cấm ngày/tiết, trọng số, top 10/20/50. Điều kiện này dùng cho xếp tự động; lịch thủ công kiểm tra xung đột riêng.
- Tạo thời khóa biểu: Worker riêng, có thể hủy, xem trước/lưu/áp dụng kết quả. Thay đổi điều kiện thì chạy lại.
- Lịch đã lưu: mở, đổi tên, sao chép, xóa; xuất JSON để sao lưu; nhập JSON phù hợp phiên bản để khôi phục. Lưu trữ tại trình duyệt nếu được phép, không đồng bộ thiết bị.
- In / PDF: chọn tuần hoặc Cả kỳ, nhấn In / PDF, chọn Save as PDF.

## Dữ liệu và bảo trì

11 học phần, 30 tín chỉ, 68 phương án lớp, 98 khung lịch, 31 giảng viên. Không có trường Đã ĐK/sức chứa. Tư tưởng HCM gồm lớp chính + TH1 cùng giảng viên; bóng đá hai buổi/tuần theo từng đợt. Không có ngày nghỉ/học bù và giờ tiết chính xác; nguồn ảnh đã bật lọc lớp. Website chỉ lập kế hoạch, không đăng ký trên cổng trường.

Xem `docs/UPDATE-DATA.md` trước khi cập nhật JSON. Cập nhật mã nguồn hoặc dữ liệu bằng commit vào main sẽ kích hoạt triển khai lại. Các file công khai có thể được người khác tải xuống; không đưa ảnh nguồn, dữ liệu cá nhân hay file sao lưu của bạn lên repo.

## Kiểm thử

Mã chạy byte-identical với QA v1.0.1. 21/21 thuật toán và 12/12 lưu trữ được chạy lại từ QA; 20/20 giao diện là kết quả QA trước đó (Chromium với dữ liệu nhúng/LocalStorage mô phỏng). 21.888 phương án toàn bộ 11 môn, điểm tốt nhất 53,9375 theo trọng số mặc định, không có điều kiện bổ sung. Kiểm tra đóng gói/HTTP tài nguyên xem `docs/RELEASE-CHECK.md`. Chromium chặn truy cập HTTP cục bộ; chưa kiểm chứng Worker tách file hoặc LocalStorage thực trên hosting. Cần nghiệm thu trên URL GitHub Pages.

Các tính năng chưa có: xuất PNG/ICS, so sánh song song, Dark Mode, nhập Excel, nhiều học kỳ, tài khoản. Không áp đặt giới hạn tín chỉ chưa xác nhận.
