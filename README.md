# WordCraft — 5.1 (Full source)

## Cài đặt (Windows, iOS và Android qua Expo Go)

WordCraft sử dụng cùng một dự án Supabase cho mọi thiết bị, với PostgreSQL và xác thực email/mật khẩu. SQLite giữ dữ liệu ngoại tuyến. Không cần thêm thư viện so với bản 4.0.

### 1. Cài bản đầy đủ 5.1

Bản này đã tích hợp sẵn toàn bộ bản 5.0 và 5.1. Giải nén và mở thư mục `WordCraft_5.1` chứa `package.json`. Dừng Expo cũ trước khi chạy. Nếu muốn giữ nguyên cấu hình và thư mục cũ, có thể chạy script `Apply-WordCraft-5.1.ps1` trong thư mục mới; script mặc định cập nhật `Downloads\WordCraft_5.0_Cloud_Expo58\WordCraft_5.0` và sao lưu mã nguồn. Không cần chạy script nếu dùng bản đầy đủ trực tiếp.

Để chạy bản đầy đủ, nếu đã kết nối Supabase ở bản 5.0, sao chép `.env` từ dự án cũ sang thư mục này:

```powershell
Copy-Item -LiteralPath "$env:USERPROFILE\Downloads\WordCraft_5.0_Cloud_Expo58\WordCraft_5.0\.env" -Destination .\.env
npm.cmd ci
```

Nếu chưa có `.env`, thực hiện bước 2 bên dưới. Nếu đã khởi tạo SQL trên cùng project Supabase, không cần chạy SQL lại. Không chạy lại lệnh nhập từ vựng; giữ nguyên 3.524 ID từ. Không xóa Expo Go hay dữ liệu cũ; dữ liệu chưa đồng bộ có thể không chuyển sang phiên Expo Go mới.

Các sửa lỗi 5.1: tránh bàn phím che ô nhập và nút kiểm tra; 537 từ có icon theo nghĩa, từ chưa có icon phù hợp không dùng icon sai; gợi ý ghép câu chỉ một phần; đảo thứ tự thẻ từ; về trang chủ khi reload/đăng nhập; khởi động đúng/sai và tiếp tục bài theo nút bấm; bỏ khung đồng bộ thủ công, giữ đồng bộ tự động; lưu checkpoint khi kết thúc câu.

### 2. Tạo máy chủ dùng chung (chỉ một lần)

1. Mở https://supabase.com/dashboard và tạo một Project. Chọn khu vực gần người dùng nếu có.
2. Mở SQL Editor, tạo truy vấn mới, dán toàn bộ nội dung `supabase/schema.sql` và bấm Run. Script tạo bảng nhật ký, RLS và RPC ghi dữ liệu riêng từng tài khoản.
3. Trong Authentication, bật Email/password. Nên giữ xác nhận email khi phát hành; cấu hình SMTP và Site URL/redirect URL phù hợp trước khi đưa cho nhiều người dùng. Đối với môi trường kiểm thử riêng, có thể tạo tài khoản đã xác nhận trong Dashboard. Không dùng tài khoản demo chung giữa những người khác nhau.
4. Lấy Project URL và **Publishable key** (`sb_publishable_...`) ở trang Connect hoặc Settings > API Keys. Tuyệt đối không dùng secret/service_role key hoặc mật khẩu PostgreSQL.
5. Tại thư mục dự án sẽ chạy, nhập:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\Configure-Cloud.ps1
```

Hoặc sao chép `.env.example` thành `.env` và điền URL/Publishable key. Mọi thiết bị phải được chạy từ cùng cấu hình này. Không tạo project riêng cho từng thiết bị.

### 3. Chạy và kiểm thử

```powershell
npm.cmd test
npx.cmd expo-doctor@latest
npx.cmd expo start --clear
```

Nếu cần kết nối ngoài LAN: `npx.cmd expo start --tunnel --clear`. Expo Go phải tương thích SDK 58 như dự án gốc. Bộ kiểm thử SQL mô phỏng yêu cầu Node.js 22.13+ (`node:sqlite`). Cảnh báo experimental của Node SQLite không ảnh hưởng kết quả test.

### 4. Liên kết dữ liệu cũ

Tài khoản cục bộ bản 4.0 chưa tồn tại trên máy chủ. Trên thiết bị cũ, đăng ký tài khoản cloud bằng **cùng email và mật khẩu cũ**, xác nhận email nếu được yêu cầu, sau đó đăng nhập. Chỉ khi mật khẩu cũ được kiểm tra đúng, dữ liệu cục bộ mới được nhập lên tài khoản cloud. Dùng email thật có thể xác nhận. Không gỡ Expo Go/xóa dữ liệu trước khi đồng bộ hoàn tất. Nếu email cũ không thể xác nhận hoặc mật khẩu không khớp, cần hỗ trợ di chuyển riêng; ứng dụng không tự ghép dữ liệu của hai người. Nếu hai thiết bị cũ có lịch sử riêng, từng thiết bị có thể nhập các lượt học riêng khi liên kết, nên lịch sử đã sao chép thủ công trước đó có thể trùng; không nhập cùng một bản sao DB trên nhiều thiết bị.

### 5. Kiểm thử nghiệm thu với máy chủ thật

- Tạo tài khoản A bằng email thật, học 5 câu trên iPhone. Giữ ứng dụng hoạt động khi có mạng để đồng bộ tự động, mở lại tiến trình trên Android cùng tài khoản.
- Hai máy học khác nhau, sau đó đồng bộ cả hai; kiểm tra số lượt, số từ, lịch ôn và kỹ năng. Một lượt học có ID riêng để gửi lại không tính trùng.
- Bật chế độ máy bay khi đang đăng nhập, học thêm, tắt ứng dụng, mở lại, bật mạng. Chờ đồng bộ, kiểm tra thiết bị thứ hai.
- Chọn sở thích, cấp độ, tạo bộ từ và đánh dấu yêu thích; kiểm tra ở máy khác, sau đó bỏ yêu thích/xóa bộ từ và kiểm tra lần nữa.
- Hoàn thành một số câu; đăng nhập ở máy khác, mở Học tiếp từ trang chủ. Checkpoint lưu đến câu đã hoàn thành, chưa lưu lựa chọn chưa nộp hoặc trạng thái lật thẻ giữa câu.
- Dùng tài khoản B; kiểm tra không thấy tiến trình của A. Kiểm tra RLS bằng hai JWT xác thực riêng: GET dữ liệu của A bằng token B không trả hàng, RPC không nhận user_id do client cung cấp.
- Đăng xuất chỉ khi không còn thay đổi chờ gửi. Nếu phiên hết hạn, đăng nhập lại bằng đúng tài khoản để tiếp tục gửi hàng đợi.
- Kiểm tra âm thanh, rung, bàn phím, màn hình nhỏ, tablet và tốc độ khởi động trên thiết bị thực.

### Phạm vi và giới hạn

- SQLite ghi dữ liệu và nhật ký trong một giao dịch. Máy chủ lưu sự kiện theo thứ tự commit của từng tài khoản; tiến trình được tái tạo theo thứ tự đó. Dữ liệu mới kéo theo cursor, batch gửi tối đa 100 sự kiện; không tải lại toàn bộ từ điển trong mỗi lần đồng bộ. Khi có xung đột, dữ liệu riêng được tái tạo từ nhật ký. Cùng một tài khoản có thể học trên hai máy; các lượt học độc lập được giữ lại. Nếu hai máy mở cùng câu của cùng bài đang dang dở, ID câu giúp tránh cộng trùng; lần gửi đầu tiên được giữ. Cài đặt/sở thích dùng thay đổi đã commit sau cùng; bài mới không bị checkpoint muộn của bài cũ ghi đè.
- Đồng bộ khi đăng nhập, sau thay đổi, khi ứng dụng trở lại foreground và mỗi 15 giây khi đang hoạt động. Không bảo đảm đồng bộ nền khi hệ điều hành đã đóng app. Cần kết nối để đăng nhập lần đầu trên thiết bị mới; dữ liệu chưa gửi không thể có trên máy mới.
- 27 bài kiểm thử tự động chạy qua Node, trong đó 5 bài sử dụng hai cơ sở dữ liệu SQLite riêng cùng máy chủ mô phỏng. Không có dự án Supabase được cấp quyền trong môi trường xây dựng, nên chưa chạy kiểm thử RLS, Auth và API với PostgreSQL thật; chưa chạy ứng dụng Expo trên iOS/Android. Không có cam kết không lỗi tuyệt đối.
- Chưa có phiên bản web hoặc đồng bộ máy tính. Hỗ trợ Android/iOS tương thích Expo SDK 58. Phát âm theo TTS hệ điều hành; chưa có chấm phát âm qua microphone. Nội dung nguồn mở chưa được kiểm định thủ công toàn bộ.
