BANKING INTELLIGENCE AI — DLPL FRONTEND TEST

Cách dùng:
1. Giải nén ZIP.
2. Tải index.html, style.css, app.js lên repository GitHub (nhánh main, thư mục gốc).
3. Nếu muốn giữ bản cũ, tải các file hiện tại về làm bản sao trước.
4. GitHub Pages tự cập nhật sau khi commit.

Quan trọng:
- Bộ mã này KHÔNG chứa API Key.
- Tài liệu DLPL yêu cầu chỉ gọi API từ máy chủ; không nhúng key trong JavaScript trình duyệt/app di động.
- GET /v1/businesses yêu cầu Starter+.
- GET /v1/business-locations yêu cầu Pro+.
- Gói Free có 1.000 lượt/tháng (tối đa 100/ngày), nhưng không bao gồm endpoint hồ sơ doanh nghiệp.
- Không dùng API để thu thập hàng loạt hoặc dựng kho dữ liệu cạnh tranh.
- Khi hiển thị dữ liệu gói Free phải ghi nguồn “Dữ liệu từ dulieuphapluat.vn” kèm liên kết source_url.

Tài liệu chính thức:
https://api.dulieuphapluat.vn/tai-lieu
https://api.dulieuphapluat.vn/tai-lieu/bo-du-lieu/businesses
https://api.dulieuphapluat.vn/tai-lieu/bo-du-lieu/business-locations

Đây là bản giao diện thử nghiệm an toàn, chưa phải tích hợp API Live hoàn chỉnh.
