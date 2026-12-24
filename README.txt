BANKING INTELLIGENCE AI — bản giao diện thử nghiệm 0.1

CÁCH DÙNG TRÊN IPHONE
1. Giải nén thư mục.
2. Đưa toàn bộ nội dung lên một dịch vụ hosting hỗ trợ HTTPS và static files (ví dụ GitHub Pages, Cloudflare Pages hoặc Netlify).
3. Mở đường dẫn website bằng Safari trên iPhone.
4. Chọn nút Chia sẻ > Thêm vào màn hình chính.

ĐÃ CÓ
- Giao diện responsive cho điện thoại.
- Tab Doanh nghiệp / Lãi suất / Công cụ.
- Bộ lọc tỉnh/thành và ngành nghề.
- Tìm trong dữ liệu mẫu.
- Xuất kết quả CSV mở bằng Excel.
- Cấu hình PWA cơ bản.

CHƯA CÓ
- Chưa kết nối API dữ liệu thật.
- Hồ sơ doanh nghiệp hiện tại là dữ liệu minh họa, không được dùng để ra quyết định tín dụng hoặc liên hệ khách hàng.
- Lãi suất chưa hiển thị số liệu vì chưa kết nối nguồn và chưa xác minh điều khoản sử dụng.
- Chưa có đăng nhập, phân quyền, cơ sở dữ liệu máy chủ hoặc lưu trữ an toàn.

BƯỚC TÍCH HỢP API
Cần chọn nhà cung cấp, đăng ký API key và xác nhận quyền sử dụng dữ liệu. API key bí mật phải được lưu ở backend/server, không nhúng vào app.js hoặc mã chạy trên điện thoại.
Nên ưu tiên: dữ liệu đăng ký doanh nghiệp từ nguồn chính thức/được cấp phép; lãi suất từ trang công bố chính thức của ngân hàng; dữ liệu chứng khoán từ nhà cung cấp được cấp phép.
Không thu thập hoặc suy đoán số điện thoại cá nhân, người mua nhà hay dữ liệu giao dịch ngân hàng khi không có căn cứ pháp lý.
