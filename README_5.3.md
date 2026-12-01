# WordCraft 5.3 – Làm mới giao diện và khôi phục tài khoản

- Khi ứng dụng khởi động lại JS, chỉ khởi tạo lại giao diện và trạng thái bộ nhớ; không xóa SQLite, tài khoản Supabase, tiến trình, từ yêu thích hoặc hàng đợi đồng bộ. Phiên hợp lệ mở Trang chủ. Nếu chưa đăng nhập, form trống. Bài dang dở vẫn có nút Học tiếp.
- Chuyển Đăng ký/Đăng nhập hoặc dùng email khác sẽ xóa tên, mật khẩu, mã OTP và thông báo của form cũ. Luồng xác nhận giữ email đang xử lý; giới hạn gửi lại theo từng email trong phiên chạy, máy chủ vẫn áp dụng giới hạn riêng. Không tự gửi thư lúc reload.
- Email đã đăng ký hoặc lỗi gửi email có đường dẫn về đăng nhập/xác nhận, không yêu cầu tạo tài khoản trùng. Không xóa tài khoản chưa xác nhận.

## Tùy chọn demo ở trường: đăng ký và vào học ngay

Supabase Dashboard → Authentication → Sign In / Providers → Email (tên mục có thể khác) → tắt Confirm email → Save. Giữ Allow new users to sign up và Email provider bật. Bản 5.3 nhận phiên đăng nhập do máy chủ trả về; không cần OTP với tài khoản mới khi xác nhận email đã tắt. Đây là lựa chọn demo, không chứng minh người dùng sở hữu email và không nên dùng cho ứng dụng công khai. Tài khoản cũ chưa xác nhận có thể vẫn cần xác nhận riêng: dùng OTP hoặc quản trị viên xử lý từng tài khoản đã xác minh. Không xóa tài khoản/bảng dữ liệu.

Nếu giữ xác nhận email, dùng mẫu supabase/confirm-signup.html như bản 5.2. Dịch vụ SMTP mặc định của Supabase có giới hạn, cấu hình SMTP riêng nếu cần gửi đến người dùng rộng rãi. Không có mã nguồn nào đảm bảo gửi thư thành công khi máy chủ hạn chế.

## Cập nhật

Dừng Expo. Giải nén ZIP cập nhật, chạy Apply-WordCraft-5.3.ps1 với -Target trỏ thư mục dự án 5.1 hoặc 5.2 hiện tại. Script sao lưu và không thay .env, SQLite, dữ liệu từ vựng hoặc node_modules. Với bản Full, giải nén, chạy npm.cmd ci và npm.cmd test, sau đó npx.cmd expo start --tunnel ngrok --clear. Kiểm tra URL và publishable key trong .env trước khi chạy. Không dùng secret key.

Expo Go có thể mở lại phiên đang chạy thay vì reload JS khi quét lại QR. Muốn chủ động reload dùng r trong terminal Metro hoặc Reload trong Expo Go. Không reset dữ liệu khi quay lại từ Gmail để nhập OTP.

37 kiểm thử tự động đạt, gồm mô phỏng API và kiểm tra wiring; chưa kiểm thử máy chủ thực, Android/iOS thực. Không có thay đổi schema SQL.
