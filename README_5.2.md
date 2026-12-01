# WordCraft 5.2 – Đăng ký và xác nhận email

- Màn hình đăng ký/đăng nhập thu gọn khi bàn phím xuất hiện; cuộn form, chuyển focus bằng Next, và giữ ô mật khẩu hoặc OTP trong tầm nhìn. Android cấu hình resize (Expo Go dùng cấu hình native của chính Expo Go).
- Xác nhận email bằng OTP trực tiếp trong ứng dụng, không cần website localhost. Mã 6–8 chữ số, có gửi lại và giới hạn thao tác gửi lại ở giao diện; Supabase vẫn kiểm tra mã và giới hạn thực tế.
- Không thay đổi SQL, dữ liệu học, cơ chế đồng bộ hoặc thư viện. 32 kiểm thử tự động đạt, chưa kiểm thử điện thoại thật hoặc máy chủ thật với mẫu email mới.

## Bắt buộc: thay mẫu thư một lần

1. Mở dự án Supabase đang dùng → Authentication → Email Templates (hoặc Emails → Templates) → Confirm signup.
2. Subject: `WordCraft – Mã xác nhận email`.
3. Thay toàn bộ phần Body bằng nội dung `supabase/confirm-signup.html`, nhấn Save. Giữ Confirm email bật. Không cần chạy SQL lại.
4. Trong app, đăng ký hoặc chọn Chưa xác nhận email? rồi nhập email và Gửi lại mã xác nhận. Nhập mã từ thư mới và bấm Xác nhận email. Sau đó đăng nhập bằng mật khẩu. Nếu thư cũ đã xác nhận thành công trước khi trình duyệt báo localhost, chỉ cần đăng nhập.
5. Nếu không nhận thư, kiểm tra Spam, rate limit và cấu hình SMTP của Supabase. Không chia sẻ OTP hoặc khóa bí mật.

## Cập nhật bản 5.1 hiện có (ưu tiên)

Dừng Expo, chạy script `Apply-WordCraft-5.2.ps1` từ thư mục ZIP đã giải nén. Mặc định cập nhật thư mục `Downloads\WordCraft_5.1_Full_Expo58\WordCraft_5.1`; có thể dùng `-Target` chỉ rõ đường dẫn khác. Script sao lưu những file thay đổi và giữ `.env`, `node_modules`, dữ liệu trên thiết bị.

## Chạy bản đầy đủ

Giải nén vào thư mục mới, kiểm tra `.env` (chỉ Project URL và Publishable Key; không dùng secret/service_role). Nếu cần thay bằng cấu hình đang hoạt động của dự án cũ. Chạy `npm.cmd ci`, `npm.cmd test`, `npx.cmd expo start --clear` (LAN) hoặc `npx.cmd expo start --tunnel ngrok --clear` nếu cần. Cài Node.js trước nếu máy chưa có. Không xóa bản cũ hay dữ liệu trên điện thoại trước khi xác nhận đồng bộ.
