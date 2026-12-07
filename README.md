<div align="center">
  <img src="assets/icon.png" alt="WordCraft" width="96" />
  <h1>WordCraft</h1>
  <p><strong>Một từ mỗi ngày, một thế giới mới.</strong></p>
  <p>Ứng dụng học từ vựng tiếng Anh cá nhân hóa trên Android và iOS.</p>
  <p>
    <img src="https://img.shields.io/badge/Expo-SDK%2058-6651D8?style=flat-square" alt="Expo SDK 58" />
    <img src="https://img.shields.io/badge/React%20Native-0.88.1-6651D8?style=flat-square" alt="React Native" />
    <img src="https://img.shields.io/badge/SQLite-Offline--first-6651D8?style=flat-square" alt="SQLite" />
    <img src="https://img.shields.io/badge/Supabase-PostgreSQL-26845C?style=flat-square" alt="Supabase" />
  </p>
</div>

## 1. Giới thiệu

WordCraft là ứng dụng học từ vựng tiếng Anh theo phương pháp lặp lại ngắt quãng (Spaced Repetition), kết hợp flashcard, bài tập tương tác và lộ trình học theo sở thích. Ứng dụng sử dụng SQLite để lưu dữ liệu trên thiết bị, Zustand để quản lý trạng thái và Supabase để xác thực tài khoản, đồng bộ tiến trình giữa các thiết bị.

Phiên bản **WordCraft 6.1** bổ sung cài đặt tài khoản (đổi tên hiển thị, ảnh đại diện và mật khẩu), giữ các cải tiến phát âm, hiệu ứng, thống kê và hành trình của 6.0. Không thay đổi định danh ứng dụng, ID từ vựng hoặc cấu trúc dữ liệu học hiện có.

| Kho từ vựng mặc định | Chủ đề mặc định | Dạng bài tập |
| :---: | :---: | :---: |
| **3.524 mục từ** | **18 chủ đề** | **7 dạng** |

## 2. Chức năng chính

| Phân hệ | Chức năng |
| --- | --- |
| Tài khoản | Đăng ký, đăng nhập, đăng xuất bằng email và mật khẩu; xác nhận OTP nếu máy chủ yêu cầu; gửi lại mã; khôi phục phiên đăng nhập; đổi tên, chọn/chụp ảnh đại diện hoặc chọn 16 linh vật, đổi mật khẩu có xác thực mật khẩu hiện tại. |
| Trang chủ | Mục tiêu mỗi ngày, tiến độ, từ cần ôn, lựa chọn cấp độ và chế độ học; khởi động đúng/sai hoặc tiếp tục bài đang dở theo yêu cầu. |
| Từ vựng | 18 chủ đề, lọc theo cấp độ, xem nghĩa, phát âm, lưu từ yêu thích; tạo và quản lý bộ từ cá nhân. |
| Học và luyện tập | Flashcard, câu hỏi ngẫu nhiên, gợi ý từng phần, phản hồi đúng/sai, thử lại hoặc bỏ qua. Câu mẫu chỉ xuất hiện khi có dữ liệu phù hợp. |
| Cá nhân hóa | Chọn cấp độ và chủ đề yêu thích; ưu tiên từ thuộc chủ đề yêu thích, chủ đề liên quan và từ đến hạn ôn. |
| Tiến trình | Thống kê từ đã học, từ đã thuộc, chuỗi ngày học, kết quả theo dạng bài và hành trình học. |
| Cài đặt | Mục tiêu 5–30 từ/ngày, giọng Anh–Mỹ hoặc Anh–Anh, bật/tắt rung phản hồi. |
| Lưu trữ | Tự lưu tiến trình và bài học đang dở; đồng bộ tự động theo tài khoản, hỗ trợ học ngoại tuyến với dữ liệu đã lưu. |

### Các dạng bài tập

1. Đúng/sai: đánh giá cặp từ và nghĩa.
2. Anh → Việt: chọn nghĩa tiếng Việt phù hợp.
3. Việt → Anh: chọn từ tiếng Anh phù hợp.
4. Luyện nghe: nghe phát âm và chọn đáp án.
5. Viết từ: nhập từ tiếng Anh theo nghĩa cho trước.
6. Hội thoại/điền từ: hoàn thành câu theo ngữ cảnh.
7. Ghép câu: sắp xếp các từ thành câu tiếng Anh.

Các dạng bài được chọn dựa trên dữ liệu khả dụng; không phải mọi từ đều có câu mẫu. Gợi ý ghép câu không hiển thị toàn bộ đáp án.

### Dữ liệu theo cấp độ

| A1 | A2 | B1 | B2 | C1 | C2 |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 605 | 488 | 512 | 930 | 989 | 0 |

Kho mặc định có dữ liệu A1–C1. Giao diện hỗ trợ chọn C2 nhưng bộ từ hiện tại chưa có mục từ C2 mặc định. Dữ liệu được cung cấp sẵn trong `data/words.json`, không cần tải lại khi cài đặt.

## 3. Công nghệ và kiến trúc

| Công nghệ | Vai trò |
| --- | --- |
| React Native 0.88.1, React 19.3, Expo SDK 58 | Phát triển ứng dụng di động đa nền tảng. |
| JavaScript / JSX, Zustand 5 | Xử lý nghiệp vụ, giao diện và trạng thái toàn cục. |
| Expo SQLite | Cơ sở dữ liệu quan hệ cục bộ và hàng đợi đồng bộ. |
| Supabase Auth, PostgreSQL | Xác thực tài khoản và lưu nhật ký thay đổi trực tuyến qua API. |
| Expo SecureStore, Expo Crypto | Lưu thông tin phiên đăng nhập và tạo mã định danh. |
| Expo Speech, Expo Haptics | Phát âm từ/câu và rung phản hồi trên thiết bị. |
| Expo ImagePicker, ImageManipulator | Chọn/chụp ảnh, cắt và nén JPEG để đồng bộ hồ sơ. |
| Node.js Test Runner | Kiểm thử tự động thuật toán và nghiệp vụ. |

```mermaid
flowchart TD
    U[Người học] --> UI[React Native / Expo]
    UI --> Z[Zustand]
    Z --> L[(SQLite trên thiết bị)]
    Z --> A[Supabase Auth]
    L <--> S[Hàng đợi và cơ chế đồng bộ]
    S <--> P[(Supabase PostgreSQL)]
    UI --> H[Speech / Haptics]
```

**Spaced Repetition:** thuật toán trong `src/srs.cjs` điều chỉnh lịch ôn theo mức đánh giá. Trả lời sai được hẹn ôn sau 10 phút; mức nhớ tốt có thể tăng khoảng cách ôn qua các ngày. Trạng thái đã thuộc dựa trên chuỗi trả lời và khoảng cách ôn, không chỉ một lần trả lời đúng.

**Cơ sở dữ liệu:** SQLite quản lý `users`, `topics`, `words`, `progress`, `reviews`, `favorites`, `user_preferences`, `user_interests`, `answer_details` và các bảng hỗ trợ đồng bộ `cloud_links`, `cloud_events`, `cloud_review_map`, `cloud_lessons`. PostgreSQL lưu sự kiện trong `wordcraft_events`; RLS giới hạn đọc theo người dùng, RPC `wordcraft_push` ghi sự kiện theo danh tính đã xác thực. Mã nguồn SQL nằm trong `supabase/schema.sql`.

## 4. Cài đặt và chạy ứng dụng

### Yêu cầu môi trường

- Node.js 22.13 trở lên và npm (bộ kiểm thử sử dụng `node:sqlite`).
- Git để tải mã nguồn; VS Code hoặc Terminal để chạy lệnh.
- Điện thoại Android hoặc iOS có Expo Go tương thích SDK 58.
- Kết nối Internet để cài thư viện, xác thực lần đầu và đồng bộ trực tuyến.
- Project Supabase đã được khởi tạo và thông tin kết nối công khai của project đó.

### Bước 1 — Tải mã nguồn

```powershell
git clone https://github.com/NgDuy009/WordCraft.git
cd WordCraft
```

Nếu sử dụng bản ZIP đầy đủ, giải nén và mở Terminal tại **thư mục chứa `package.json`**. Không cần cài thêm các bản cập nhật rời.

### Bước 2 — Cài thư viện

```powershell
npm.cmd install
npx.cmd expo install expo-image-picker expo-image-manipulator
npx.cmd expo install --fix
```

Trên macOS/Linux, sử dụng `npm` và `npx` thay cho `npm.cmd` và `npx.cmd` trong các lệnh tương ứng.

Nếu cập nhật từ 6.0, giữ thư mục dự án hiện tại, `.env` và `package-lock.json`; chạy `npx.cmd expo install expo-image-picker expo-image-manipulator` sau khi áp dụng patch. Bản ZIP đầy đủ 6.1 tạo khóa phiên bản mới khi chạy `npm install`; không mang lockfile cũ không khớp hai thư viện mới.

### Bước 3 — Cấu hình kết nối Supabase

Bản ZIP bàn giao có sẵn `.env` từ dự án người dùng, chỉ gồm URL và Publishable Key. Nếu tải từ GitHub hoặc đã thay máy chủ, đặt file `.env` hợp lệ cạnh `package.json`. Nếu file đã có, chuyển sang bước 4. Nếu chưa có, trên Windows chạy:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\Configure-Cloud.ps1
```

Nhập Project URL và Publishable Key của **cùng một project Supabase dùng chung cho các thiết bị**. Có thể tạo `.env` từ `.env.example` với cấu trúc:

```dotenv
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
EXPO_PUBLIC_SUPABASE_KEY=YOUR_PUBLISHABLE_KEY
```

Chỉ sử dụng Publishable Key (`sb_publishable_...`). Không sử dụng Secret Key, Service Role Key hoặc mật khẩu cơ sở dữ liệu trong ứng dụng. Không commit `.env` hay thông tin tài khoản cá nhân lên kho công khai. Nếu chưa có máy chủ, thực hiện mục 5 trước khi đăng nhập.

### Cài đặt tài khoản (6.1)

- Vào **Cá nhân → Cài đặt tài khoản**. Chỉnh tên, chọn một trong 16 avatar động vật hoặc chụp/chọn ảnh rồi nhấn **Lưu thay đổi**. Chỉ trường đã chỉnh sửa được gửi, nên tên và avatar có thể đồng bộ độc lập.
- Với tài khoản hiện có, chạy [`supabase/profile-6.1.sql`](supabase/profile-6.1.sql) một lần trên đúng project cũ trước khi lưu hồ sơ. Đây là thay đổi bổ sung ràng buộc loại sự kiện; không xóa tài khoản, từ vựng hoặc tiến trình.
- Ảnh được nén JPEG tối đa 40.000 ký tự Base64 (khoảng 30 KB dữ liệu ảnh), lưu trong nhật ký SQLite và PostgreSQL riêng từng tài khoản; không phụ thuộc đường dẫn ảnh tạm và không cần bucket công khai. Nhật ký giữ phiên bản ảnh trước đây; thay avatar không xóa các bản ghi ảnh cũ.
- Mất mạng: hồ sơ đã nhấn lưu vẫn nằm trong hàng đợi; tự đồng bộ khi có mạng. Thiết bị khác cần cùng tài khoản và bản 6.1 để hiện ảnh/tên mới.
- **Đổi mật khẩu** cần Internet, mật khẩu hiện tại và xác nhận mật khẩu mới (tối thiểu 8 ký tự). Mật khẩu được gửi qua HTTPS tới Supabase Auth, không ghi vào SQLite hay hàng đợi. Nếu cần đăng nhập lại, dữ liệu chưa đồng bộ vẫn ở thiết bị. Tên hiển thị là hồ sơ trong ứng dụng, không thay đổi email hoặc metadata tên đăng ký trong Supabase Auth.

### Phát âm và trải nghiệm học

- Trong **Cá nhân → Giọng phát âm**, chọn Mỹ (en-US) hoặc Anh (en-GB). Ứng dụng tự dò giọng đúng vùng từ `expo-speech`, ưu tiên Premium/Enhanced nếu hệ điều hành cung cấp. Có nghe thử tốc độ tự nhiên và tốc độ chậm. Không tự thay bằng giọng tiếng Việt hay vùng tiếng Anh khác khi thiếu giọng.
- iOS: cài giọng tiếng Anh phù hợp trong Cài đặt → Trợ năng → Nội dung được đọc / Read & Speak; tắt chế độ im lặng nếu không có âm thanh. Android: tải dữ liệu giọng tương ứng trong cài đặt chuyển văn bản thành giọng nói. Giọng và độ chính xác thực tế phụ thuộc bộ TTS, ngữ cảnh và gói giọng trên điện thoại; chưa phải bản thu âm người bản địa cho từng mục từ.
- Trả lời đúng: lật thẻ, pháo giấy, rung phản hồi nếu bật, ghi nhận chuỗi đúng liên tiếp. Trả lời sai: màu cảnh báo, phản hồi và lịch ôn theo SRS. Hiệu ứng tôn trọng cài đặt giảm chuyển động của hệ điều hành.
- Tổng kết: đếm số động, biểu đồ phần trăm đúng lần đầu, sai lần đầu (không bỏ qua) và bỏ qua, thống kê câu giải đúng cuối cùng, dùng gợi ý và chuỗi đúng. Tỷ lệ được làm tròn và phân bổ để tổng ba nhóm bằng 100%. Các nhóm không tính trùng.
- Bản đồ hành trình sử dụng dữ liệu thật theo cấp độ. Hoàn thành mốc nghĩa là đã học hết số từ của mốc, không đồng nghĩa đã thuộc toàn bộ hoặc đạt chứng chỉ CEFR. C2 chưa có từ mặc định.

### Bước 4 — Khởi động Expo

Nếu máy tính và điện thoại kết nối được qua cùng mạng nội bộ:

```powershell
npx.cmd expo start --lan --clear
```

Nếu không cùng mạng, sử dụng tunnel:

```powershell
npx.cmd expo login
npx.cmd expo start --tunnel --clear
```

Nếu cần sử dụng phương thức Ngrok:

```powershell
npx.cmd expo start --tunnel ngrok --clear
```

Nếu Expo báo thiếu Ngrok dù đã cài toàn cục, có thể cài vào dự án rồi thử lại:

```powershell
npm.cmd install --save-dev @expo/ngrok@^4.1.0
```

### Bước 5 — Mở WordCraft trên điện thoại

- Android: mở Expo Go và quét mã QR từ Terminal.
- iOS: mở Camera hoặc chức năng quét QR tương thích để mở dự án trong Expo Go. Nếu Expo báo tài khoản không khớp, đăng nhập Expo CLI bằng đúng tài khoản Expo Go trên iPhone; kiểm tra bằng `npx.cmd expo whoami`, rồi tạo lại mã QR.
- Đăng ký hoặc đăng nhập tài khoản WordCraft để sử dụng ứng dụng. Tài khoản Expo phục vụ mở môi trường phát triển, độc lập với tài khoản WordCraft dùng để lưu tiến trình.

Trong Terminal Metro, nhấn `r` để tải lại ứng dụng, `Ctrl + C` để dừng. Reload không xóa dữ liệu; phiên đăng nhập hợp lệ trở về trang chủ. Không tự mở bài học khi reload.

## 5. Khởi tạo máy chủ (chỉ một lần)

Chỉ người quản trị triển khai cần thực hiện mục này. Nếu đã có máy chủ WordCraft 6.0, chỉ chạy file `supabase/profile-6.1.sql` một lần; không cần tạo project mới. Người kiểm tra không cần chạy SQL nếu máy chủ đã cập nhật.

1. Mở [Supabase Dashboard](https://supabase.com/dashboard), tạo hoặc chọn project dùng chung.
2. Vào **SQL Editor → New query**, dán toàn bộ nội dung [`supabase/schema.sql`](supabase/schema.sql), rồi nhấn **Run**.
3. Vào **Authentication → Sign In / Providers**, bật đăng ký người dùng và nhà cung cấp Email.
4. Chọn phương thức xác thực phù hợp:
   - Môi trường kiểm thử riêng: có thể tắt **Confirm email** để đăng ký và vào học ngay. Không xác minh được quyền sở hữu email; không dùng cách này làm thiết lập mặc định cho triển khai công khai.
   - Môi trường sử dụng thực tế: giữ **Confirm email** bật. Vào **Authentication → Emails / Templates → Confirm signup**, thay nội dung mẫu bằng [`supabase/confirm-signup.html`](supabase/confirm-signup.html) (có `{{ .Token }}`) để gửi mã OTP thay cho liên kết localhost. Cấu hình SMTP phù hợp nếu gửi cho nhiều người dùng.
5. Lấy Project URL và Publishable Key tại **Connect** hoặc **Settings → API Keys**, cấu hình ở mục 4.

Tài khoản cũ chưa xác nhận cần dùng luồng xác nhận/gửi lại mã hoặc được quản trị viên xử lý sau khi xác minh chủ sở hữu. Không xóa tài khoản hay bảng dữ liệu để khắc phục lỗi xác thực.

## 6. Quy trình sử dụng và lưu dữ liệu

```mermaid
flowchart LR
    A[Đăng nhập] --> B[Trang chủ]
    B --> C[Chọn cấp độ và chế độ]
    C --> D[Học / trả lời]
    D --> E[SQLite lưu kết quả]
    E --> F[Đồng bộ khi có mạng]
    E --> G[Thống kê và lịch ôn]
    G --> B
```

- Chọn **Học ngay**, chủ đề hoặc bài khởi động; chọn **Học tiếp** để tiếp tục bài đã lưu.
- Kết quả từng câu được ghi vào SQLite cùng sự kiện đồng bộ. Ứng dụng thử gửi thay đổi sau thao tác, khi chuyển trạng thái ứng dụng và định kỳ 15 giây khi đang hoạt động.
- Mất mạng: nếu đã có phiên và dữ liệu cục bộ phù hợp, vẫn có thể học; sự kiện chưa gửi được giữ trong hàng đợi. Mở ứng dụng khi có mạng để đồng bộ lại.
- Đổi thiết bị: dùng cùng tài khoản WordCraft và cùng project Supabase để tải tiến trình đã đồng bộ. Những lượt chưa được gửi lên máy chủ không thể xuất hiện trên thiết bị mới.
- Hai thiết bị học đồng thời: nhật ký sự kiện và ID riêng giúp hợp nhất lượt học, hạn chế tính trùng khi gửi lại. Cài đặt/sở thích được áp dụng theo thứ tự sự kiện trên máy chủ.
- Bài dang dở được lưu đến câu đã hoàn thành, không lưu mọi ký tự chưa nộp. Không đảm bảo đồng bộ sau khi hệ điều hành đã đóng ứng dụng hoàn toàn. Không gỡ Expo Go hoặc xóa dữ liệu trước khi xác nhận đồng bộ.

## 7. Kiểm thử

Chạy từ thư mục dự án:

```powershell
npm.cmd test
npx.cmd expo-doctor@latest
```

**55/55 bài kiểm thử tự động đạt** khi chạy lại mã nguồn bàn giao bằng Node.js 22.16.0. Phạm vi gồm SRS, dữ liệu từ vựng, bài tập, cá nhân hóa, đồng bộ SQLite mô phỏng, xác thực, chọn giọng theo locale, chống chồng âm thanh, tính tỷ lệ kết quả đồng bộ hồ sơ độc lập, xác thực đổi mật khẩu và các kiểm tra hồi quy. Chưa chạy cài dependency mới, Metro hay Expo Doctor 6.1 trong môi trường bàn giao do không truy cập npm registry; cần kiểm tra camera, thư viện ảnh, Auth và Supabase thật trên thiết bị.

| Kịch bản kiểm tra thực tế | Kết quả mong đợi |
| --- | --- |
| Đăng ký/đăng nhập tài khoản | Vào trang chủ hoặc hiện yêu cầu xác nhận phù hợp. |
| Học và trả lời đúng/sai | Phản hồi rõ ràng, cập nhật tiến trình và lịch ôn. |
| Học trên iPhone, đăng nhập cùng tài khoản trên Android | Tiến trình đã đồng bộ được tải về. |
| Mất mạng khi học, sau đó kết nối lại | Lượt học cục bộ được gửi lại, không tính trùng. |
| Đăng nhập tài khoản khác | Không hiển thị dữ liệu học của tài khoản trước. |
| Reload, mở lại bài dang dở | Về trang chủ; chủ động bấm Học tiếp. |
| Đổi tên/ảnh trên thiết bị A, mở tài khoản trên B | Sau khi đồng bộ, tên/ảnh mới xuất hiện; lịch sử học không đổi. |
| Đổi mật khẩu | Mật khẩu cũ sai bị từ chối; mật khẩu mới dùng cho đúng tài khoản, giữ nguyên ID. |
| Nhập mật khẩu/đáp án khi có bàn phím | Ô đang nhập và thao tác cần thiết không bị che. |

Bảng trên là kịch bản nghiệm thu đề xuất, không phải kết quả đã chạy trên mọi thiết bị. Bộ test tự động không thay thế kiểm thử Supabase thực tế, RLS, nghe thử giọng và giao diện/hiệu ứng trên Android/iOS. Bản nâng cấp được kiểm tra cú pháp JS/JSX, chưa chạy Metro hay nghe trực tiếp trên thiết bị trong môi trường bàn giao.

## 8. Cấu trúc mã nguồn

```text
WordCraft/
├── App.js                     # Giao diện, tài khoản và điều hướng
├── index.js                   # Điểm khởi động
├── app.json                   # Cấu hình Expo
├── assets/                    # Tài nguyên ứng dụng
├── data/                      # Bộ từ vựng và giấy phép nguồn dữ liệu
├── src/
│   ├── AccountSettings.js      # Hồ sơ, avatar, đổi mật khẩu
│   ├── profile-core.cjs       # Kiểm tra dữ liệu hồ sơ
│   ├── StudyScreen.js          # Màn hình học và tương tác
│   ├── LearningMotion.js       # Hiệu ứng, biểu đồ và hành trình
│   ├── learning-metrics.cjs    # Tính thống kê và cấp độ
│   ├── speech.js               # Điều phối phát âm Expo Speech
│   ├── pronunciation.cjs       # Chọn giọng, xử lý yêu cầu phát âm
│   ├── store.js                # Trạng thái toàn cục Zustand
│   ├── db.js                   # SQLite và truy vấn dữ liệu
│   ├── cloud.js                # API Supabase Auth và dữ liệu
│   ├── sync-db.js              # Nhật ký, lưu trữ và đồng bộ
│   ├── sync-core.cjs           # Logic xử lý sự kiện
│   ├── srs.cjs                 # Thuật toán lặp lại ngắt quãng
│   ├── personalize.cjs         # Lộ trình theo sở thích
│   ├── exercises.cjs           # Các dạng bài và gợi ý
│   ├── study-content.cjs       # Nội dung hỗ trợ học
│   ├── topics.cjs              # Chủ đề mặc định
│   └── word-icons.cjs          # Biểu tượng theo nghĩa từ
├── scripts/                   # Công cụ nhập dữ liệu (không bắt buộc chạy)
├── supabase/                  # Schema SQL và mẫu email OTP
├── tests/                     # Bộ kiểm thử tự động
├── Configure-Cloud.ps1         # Cấu hình kết nối trên Windows
├── .env.example               # Mẫu cấu hình môi trường
├── .gitignore                 # Quy tắc loại trừ file cục bộ
├── package.json               # Khai báo thư viện và lệnh chạy
└── package-lock.json          # Được tạo/cập nhật khi cài thư viện
```

## 9. Xử lý lỗi thường gặp

| Thông báo / hiện tượng | Cách xử lý |
| --- | --- |
| `package.json does not exist` | Mở Terminal tại thư mục thực sự chứa `package.json`. |
| `npm.cmd is not recognized` | Cài Node.js, kiểm tra PATH, mở lại Terminal. |
| `npm.ps1` / `npx.ps1` bị chặn | Dùng `npm.cmd` / `npx.cmd`, không cần thay đổi chính sách PowerShell toàn hệ thống. |
| Tunnel không mở hoặc tài khoản Expo không khớp | Kiểm tra tài khoản bằng `npx.cmd expo whoami`; chọn LAN nếu khả dụng hoặc tạo lại tunnel với tài khoản đúng. |
| Dịch vụ tài khoản chưa sẵn sàng | Kiểm tra `.env` cạnh `package.json`; dừng và khởi động lại Expo sau khi thay cấu hình. |
| Không có kết nối | Kiểm tra URL chính xác, Internet trên điện thoại và trạng thái project Supabase. |
| Không thể tải tiến trình | Kiểm tra schema SQL, RLS, quyền RPC và kết nối đúng project; không xóa dữ liệu học. |
| Email xác thực chuyển hướng localhost | Dùng mẫu OTP ở mục 5; nếu đã xác nhận email thành công, thử đăng nhập lại. |
| Không nhận được OTP | Kiểm tra thư rác, giới hạn gửi thư, SMTP và email; sử dụng chức năng gửi lại khi được phép. |
| Cảnh báo `npm audit` | Kiểm tra chi tiết bằng `npm.cmd audit`; không tự động dùng `--force` làm thay đổi dependency của Expo. |

## 10. Hạn chế và định hướng phát triển

- Kho từ C2 và câu ví dụ cần được bổ sung, kiểm định nội dung ngôn ngữ.
- Phát âm sử dụng TTS của hệ điều hành, chưa có chấm phát âm qua microphone.
- Cần nghiệm thu đồng bộ thật trên nhiều thiết bị và kiểm thử hiệu năng dài hạn.
- Hiện tập trung vào Android/iOS qua Expo Go; chưa có phiên bản web hay bản cài độc lập được bàn giao. Có thể phát triển bản APK và phân phối iOS phù hợp để không phụ thuộc môi trường Expo Go.

## 11. Tài liệu và nguồn dữ liệu

- [React Native](https://reactnative.dev/docs/getting-started)
- [Expo Documentation](https://docs.expo.dev/)
- [Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/)
- [Zustand](https://zustand.docs.pmnd.rs/)
- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Vocabulary Flashcard Dataset](https://github.com/dnizfor/vocabulary-flashcard-dataset) — nguồn dữ liệu được khai báo trong script nhập từ vựng; giấy phép MIT của nguồn dữ liệu được lưu tại [`data/LICENSE-UPSTREAM.txt`](data/LICENSE-UPSTREAM.txt).

---

<div align="center"><strong>WordCraft</strong> · Học từ vựng theo cách của bạn.</div>
