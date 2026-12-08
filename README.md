<div align="center">
  <img src="assets/icon.png" alt="WordCraft" width="112" />

  <h1>WordCraft</h1>
  <p><strong>Học tiếng Anh từng bước · Ghi nhớ lâu hơn · Tự tin mỗi ngày</strong></p>
  <p>Ứng dụng học từ vựng bằng Flashcard, hình ảnh, bài tập song ngữ và thuật toán lặp lại ngắt quãng (SRS).</p>

  <p>
    <img alt="Version 1.3.0" src="https://img.shields.io/badge/Version-1.3.0-6750D9?style=flat-square" />
    <img alt="Android APK" src="https://img.shields.io/badge/Android-APK-3DDC84?style=flat-square&logo=android&logoColor=white" />
    <img alt="Expo SDK 58" src="https://img.shields.io/badge/Expo-SDK%2058-000020?style=flat-square&logo=expo" />
    <img alt="React Native" src="https://img.shields.io/badge/React%20Native-0.88.1-61DAFB?style=flat-square&logo=react&logoColor=black" />
    <img alt="Supabase" src="https://img.shields.io/badge/Database-SQLite%20%2B%20PostgreSQL-3FCF8E?style=flat-square&logo=supabase&logoColor=white" />
  </p>

  <a href="https://expo.dev/accounts/duytn2107/projects/wordcraft-vocabulary/builds/185015c8-0258-48f8-82e5-728a840eda40"><img alt="Tải WordCraft cho Android" src="https://img.shields.io/badge/TẢI%20WORDCRAFT-ANDROID%20APK-6750D9?style=for-the-badge&logo=android&logoColor=white" /></a>

  <p><a href="#tai-android">Tải ứng dụng</a> · <a href="#gioi-thieu">Giới thiệu</a> · <a href="#chuc-nang">Chức năng</a> · <a href="#cong-nghe">Công nghệ</a> · <a href="#chay-source">Chạy mã nguồn</a> · <a href="#kiem-thu">Kiểm thử</a></p>
</div>

---

<a id="tai-android"></a>

## 1. Tải và trải nghiệm ứng dụng Android

| Bản phát hành | Thông tin |
| --- | --- |
| Phiên bản ứng dụng | **1.3.0** |
| Android versionCode | **4** |
| Định dạng | APK — Internal distribution |
| Ngày tạo bản build | 08/12/2026 |
| Trạng thái EAS Build | Succeeded |
| Môi trường | Preview |

**[Tải WordCraft APK từ Expo](https://expo.dev/accounts/duytn2107/projects/wordcraft-vocabulary/builds/185015c8-0258-48f8-82e5-728a840eda40)**

### Cài đặt trên điện thoại Android

1. Mở liên kết trên, chọn **Install** hoặc tại **Build artifact → ⋮ → Download build** để tải APK.
2. Nếu không truy cập được trang Expo trên điện thoại, tải APK bằng máy tính đã đăng nhập tài khoản có quyền truy cập rồi chuyển file sang điện thoại.
3. Mở file APK, cấp quyền cài đặt từ nguồn này nếu Android yêu cầu, sau đó chọn **Cài đặt**.
4. Mở WordCraft, đăng ký hoặc đăng nhập tài khoản học tập.

Nếu đã cài WordCraft, hãy đồng bộ dữ liệu trước rồi cài đè APK mới. Bản cập nhật cần cùng package name, chữ ký và versionCode phù hợp. Không gỡ ứng dụng cũ nếu chưa xác nhận dữ liệu đã đồng bộ.

> **Lưu ý về liên kết tải:** Bản APK trên Expo có thời hạn lưu trữ. Tại thời điểm kiểm tra ngày 08/12/2026, trang build hiển thị còn 13 ngày. Đường dẫn có thể yêu cầu quyền truy cập. Khi nhóm phát hành APK tại [GitHub Releases](https://github.com/NgDuy009/WordCraft/releases), người dùng có thể tải từ đó thay cho Expo. Trang Releases không được xem là có sẵn APK cho đến khi nhóm thực sự tải file lên và công bố bản phát hành.

Ứng dụng Android đã được đóng gói độc lập, không yêu cầu Expo Go, Terminal hay máy tính chạy liên tục để sử dụng. Đăng nhập mới và đồng bộ dữ liệu cần Internet. Mã nguồn hỗ trợ iOS, nhưng liên kết trên chỉ dành cho Android.

<a id="gioi-thieu"></a>

## 2. Giới thiệu đồ án

**Tên đề tài:** WordCraft — Ứng dụng học từ vựng tiếng Anh theo thẻ ghi nhớ và lặp lại ngắt quãng (Spaced Repetition).

**Học phần:** Lập trình ứng dụng Mobile  
**Đơn vị:** Trường Đại học Bình Dương — Phân hiệu Cà Mau  
**Nhóm thực hiện:** Nhóm 5 — Đề tài 07

WordCraft được xây dựng nhằm hỗ trợ người học tiếng Anh mở rộng vốn từ, ghi nhớ kiến thức và duy trì thói quen học tập. Thay vì chỉ ghi nhớ nghĩa của từ, ứng dụng kết hợp hình ảnh gợi nhớ, nghe phát âm, thực hành dịch hai chiều, bài tập ngữ cảnh và ôn tập theo lịch cá nhân.

Kiến trúc **offline-first** cho phép lưu tiến trình trực tiếp trên thiết bị và đồng bộ với máy chủ khi có kết nối phù hợp. Người học có thể tiếp tục sử dụng dữ liệu đã lưu và khôi phục phần dữ liệu đã đồng bộ trên thiết bị khác.

### Quy mô nội dung

| Nội dung | Quy mô |
| --- | ---: |
| Từ vựng mặc định | **3.524** |
| Chủ đề | **18** |
| Cấp độ từ vựng | **A1 – C1** |
| Mục học trong lộ trình | **50** |
| Học phần nhỏ | **200** |
| Lượt học | **480** |
| Hình minh họa trực tiếp (PNG) | **232** |
| Thẻ hình gợi nhớ (PNG) | **3.292** |
| Nhóm dạng bài tập | **16** |
| Câu giao tiếp song ngữ bổ sung | **72** |

Toàn bộ 3.524 mục từ mặc định được phân bổ vào hệ thống minh họa ngoại tuyến. Trong đó, 232 mục có hình vẽ trực tiếp và 3.292 mục có thẻ gợi nhớ trực quan. Với khái niệm trừu tượng, hình ảnh sử dụng biểu tượng hoặc tổ hợp ký hiệu để hỗ trợ ghi nhớ, không đồng nghĩa với ảnh mô tả thực tế duy nhất cho mọi ngữ cảnh.

<a id="chuc-nang"></a>

## 3. Chức năng nổi bật

| Phân hệ | Mô tả |
| --- | --- |
| **Learning Worlds** | Lộ trình học theo cấp độ; chia mục thành bốn phần, mở khóa theo kết quả học. |
| **Visual Dictionary** | Tra từ Anh–Việt, xem hình minh họa, tìm kiếm theo chủ đề và từ khóa. |
| **Flashcard** | Học bằng thẻ ghi nhớ, nghe phát âm, lật thẻ và lưu từ yêu thích. |
| **Listening & Pronunciation** | Nghe từ, câu hoặc đoạn văn bằng TTS; nghe lại và nghe chậm. Đây là chức năng phát âm, không phải nhận dạng hay chấm điểm giọng nói. |
| **Dịch câu hai chiều** | Luyện Anh → Việt và Việt → Anh, có ngữ cảnh và giải thích song ngữ. |
| **Grammar Lab** | Học công thức, câu mẫu và luyện ngữ pháp. |
| **Word Connections** | Từ gần nghĩa và lưu ý về cách dùng theo ngữ cảnh. |
| **Smart Review** | Lập lịch ôn tập theo SRS, ưu tiên từ đến hạn và từ từng trả lời sai. |
| **Cá nhân hóa** | Chọn sở thích, cấp độ, mục tiêu 5–30 từ/ngày và giọng đọc Anh–Mỹ hoặc Anh–Anh. |
| **Tài khoản** | Đăng ký, đăng nhập, xác thực email OTP khi được yêu cầu, đổi mật khẩu, đăng xuất. |
| **Hồ sơ và linh vật** | Chỉnh sửa tên, chụp/chọn ảnh đại diện, sử dụng 16 linh vật động vật và hiệu ứng chuyển động. |
| **Tiến trình học** | Thống kê từ đã học, từ đã thuộc, tỷ lệ chính xác, chuỗi trả lời đúng và tiến độ lộ trình. |
| **Lưu trữ và đồng bộ** | SQLite cục bộ, tiếp tục bài đang dở, đồng bộ hồ sơ và kết quả qua Supabase. |

### 3.1. Lộ trình học theo CEFR

| Cấp độ | Số từ | Mục | Học phần | Lượt học |
| :---: | ---: | ---: | ---: | ---: |
| A1 | 605 | 10 | 40 | 80 |
| A2 | 488 | 10 | 40 | 80 |
| B1 | 512 | 10 | 40 | 80 |
| B2 | 930 | 10 | 40 | 120 |
| C1 | 989 | 10 | 40 | 120 |
| **Tổng** | **3.524** | **50** | **200** | **480** |

Mỗi mục gồm bốn phần:

| Phần | Nội dung | Tiến độ tích lũy |
| --- | --- | ---: |
| 1 | Khám phá | 25% |
| 2 | Nhận diện & kết nối | 50% |
| 3 | Nghe & phản xạ | 75% |
| 4 | Củng cố & vận dụng | 100% |

Mỗi phần chia thành lượt học tối đa 10 từ. Tiến độ chỉ được công nhận khi các lượt học tương ứng đáp ứng điều kiện hoàn thành. Việc mở bài, học lại bài đã hoàn thành hoặc bỏ qua câu hỏi không tự làm tăng tiến độ.

C2 chưa có từ vựng mặc định trong kho 3.524 từ. Tuy nhiên, phần dịch câu đã có 12 câu giao tiếp bổ sung cho mỗi cấp độ từ A1 đến C2.

### 3.2. Phương pháp và dạng bài tập

WordCraft kết hợp lặp lại ngắt quãng (SRS), chủ động nhớ lại (Active Recall), học qua hình ảnh, học theo ngữ cảnh, chia nhỏ bài học (Microlearning), học từ lỗi sai và cá nhân hóa nội dung.

| STT | Dạng bài |
| ---: | --- |
| 1 | Chọn nghĩa tiếng Việt |
| 2 | Chọn từ tiếng Anh |
| 3 | Nghe và chọn từ |
| 4 | Đúng hoặc sai |
| 5 | Nhập từ tiếng Anh |
| 6 | Điền từ theo hội thoại |
| 7 | Sắp xếp câu |
| 8 | Nghe đoạn văn và sắp xếp câu |
| 9 | Nhận diện hình ảnh |
| 10 | Chọn từ gần nghĩa |
| 11 | Đọc hiểu từ trong ngữ cảnh |
| 12 | Nghe và chép lại câu |
| 13 | Chọn thẻ hình có chữ tiếng Anh |
| 14 | Ghép cặp từ Anh–Việt |
| 15 | Làm theo câu mẫu |
| 16 | Dịch câu hai chiều (Anh–Việt / Việt–Anh) |

Các dạng bài phụ thuộc dữ liệu câu mẫu hoặc minh họa chỉ được sử dụng khi có nội dung phù hợp. Sau khi trả lời sai, người học có thể xem đáp án, nghĩa tiếng Việt và nghe lại để củng cố kiến thức.

### 3.3. Từ điển hình ảnh ngoại tuyến

Mở [`Tu_dien_hinh_anh.html`](Tu_dien_hinh_anh.html) sau khi tải mã nguồn về máy. Công cụ hỗ trợ tra cứu từ vựng theo từ khóa và chủ đề, xem ảnh lớn, nghĩa tiếng Việt, ghi chú hoặc câu mẫu nếu có.

Trong ứng dụng, hình minh họa xuất hiện tại danh sách từ, phần làm quen từ mới, flashcard và đáp án. Từ vựng cá nhân được đối chiếu với nghĩa tiếng Việt; nếu chưa có ảnh phù hợp, hệ thống tạo thẻ gợi nhớ dựa trên các ký hiệu nhận diện được và chủ đề của từ.

<a id="cong-nghe"></a>

## 4. Công nghệ sử dụng

| Thành phần | Công nghệ | Vai trò |
| --- | --- | --- |
| Giao diện mobile | React Native, React, Expo SDK 58 | Phát triển ứng dụng Android và iOS |
| Ngôn ngữ | JavaScript / JSX / CommonJS | Xử lý giao diện và nghiệp vụ |
| Quản lý trạng thái | Zustand | Điều phối dữ liệu, phiên học và giao diện |
| Cơ sở dữ liệu cục bộ | Expo SQLite | Lưu từ vựng, tiến trình và hàng đợi đồng bộ |
| Backend đám mây | Supabase Auth, PostgreSQL | Xác thực và lưu sự kiện theo tài khoản |
| Bảo mật máy chủ | RLS, RPC | Giới hạn quyền và xử lý ghi dữ liệu |
| Giọng nói | Expo Speech | Text-to-Speech qua hệ điều hành |
| API thiết bị | Expo Haptics, ImagePicker, ImageManipulator | Rung, chọn/chụp ảnh, xử lý ảnh |
| Lưu phiên và định danh | Expo SecureStore, Expo Crypto | Lưu thông tin phiên và tạo ID sự kiện |
| Kiểm thử | Node.js Test Runner | Kiểm thử tự động |
| Triển khai | EAS Build, GitHub | Đóng gói APK và quản lý mã nguồn |

### 4.1. Kiến trúc hệ thống

```mermaid
flowchart TD
    U[Người học] --> UI[React Native / Expo]
    UI --> Z[Zustand]
    Z --> SRS[Thuật toán SRS và lộ trình]
    Z --> L[(SQLite cục bộ)]
    Z --> A[Supabase Auth]
    L <--> Q[Hàng đợi đồng bộ]
    Q <--> API[REST API / RPC]
    API <--> P[(PostgreSQL)]
    A --> API
    P --- RLS[Row Level Security]
    UI --> HW[Speech / Haptics / Camera]
```

### 4.2. Luồng dữ liệu và bảo mật

1. Người dùng hoàn thành bài tập, ứng dụng ghi nhận kết quả và cập nhật lịch ôn tập SRS.
2. Kết quả được lưu cục bộ vào SQLite; sự kiện cần gửi được đưa vào hàng đợi đồng bộ.
3. Khi có phiên xác thực và kết nối phù hợp, ứng dụng gửi sự kiện lên Supabase bằng API/RPC.
4. Hệ thống nhận các sự kiện mới và cập nhật dữ liệu cục bộ, hỗ trợ đồng bộ giữa các thiết bị.
5. RLS kiểm soát quyền đọc theo tài khoản; hàm RPC kiểm tra định danh người dùng khi ghi. ID sự kiện và ràng buộc dữ liệu giúp hạn chế ghi trùng.

**Supabase** là nền tảng Backend as a Service; **PostgreSQL** là hệ quản trị cơ sở dữ liệu máy chủ. SQLite là hệ quản trị cơ sở dữ liệu nhúng chạy trên thiết bị. Publishable Key được sử dụng phía client; quyền truy cập phải được kiểm soát bằng Auth, RLS và RPC.

<a id="chay-source"></a>

## 5. Cài đặt và chạy mã nguồn

### 5.1. Yêu cầu môi trường

- Node.js từ 22.13, npm và Git.
- Expo Go tương thích SDK 58 nếu chạy ở môi trường phát triển.
- Một project Supabase đã cấu hình để sử dụng đăng nhập và đồng bộ.
- Kết nối Internet khi cài thư viện và đăng nhập.

Người chỉ cài APK không cần thực hiện các bước dành cho lập trình viên bên dưới.

### 5.2. Tải dự án

```powershell
git clone https://github.com/NgDuy009/WordCraft.git
cd WordCraft
npm.cmd ci
```

Nếu tải source dạng ZIP/RAR, giải nén rồi mở Terminal tại thư mục có `package.json`. Trên macOS/Linux, thay `npm.cmd` và `npx.cmd` bằng `npm` và `npx`.

### 5.3. Cấu hình Supabase

Sao chép `.env.example` thành `.env`, hoặc sử dụng công cụ hỗ trợ:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\Configure-Cloud.ps1
```

Nội dung `.env`:

```dotenv
EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
EXPO_PUBLIC_SUPABASE_KEY=YOUR_PUBLISHABLE_KEY
```

Nếu nâng cấp từ phiên bản cũ đang hoạt động, dùng đúng cấu hình Supabase cũ. Không đưa Service Role Key, Secret Key, file `.env` hoặc khóa ký ứng dụng lên GitHub. Các biến `EXPO_PUBLIC_` có thể được nhúng vào bản build, vì vậy không dùng chúng để chứa bí mật.

### 5.4. Khởi tạo máy chủ (chỉ dành cho quản trị viên)

1. Tạo hoặc chọn project trong [Supabase Dashboard](https://supabase.com/dashboard).
2. Đối với project mới, thực thi [`supabase/schema.sql`](supabase/schema.sql) trong SQL Editor.
3. Nếu máy chủ cũ chưa hỗ trợ đồng bộ hồ sơ, kiểm tra schema và áp dụng [`supabase/profile-6.1.sql`](supabase/profile-6.1.sql) khi cần. Không xóa bảng hoặc tài khoản đang sử dụng.
4. Bật Email provider và đăng ký tài khoản trong Authentication.
5. Khi sử dụng Confirm email, cấu hình mẫu [`supabase/confirm-signup.html`](supabase/confirm-signup.html) và dịch vụ gửi email phù hợp.
6. Sử dụng Project URL và Publishable Key của cùng project trên mọi thiết bị cần đồng bộ.

### 5.5. Chạy ứng dụng

```powershell
npx.cmd expo start --tunnel --clear
```

Mở Expo Go tương thích và quét QR. Nếu Expo yêu cầu đăng nhập, sử dụng tài khoản Expo tương ứng; đây không phải tài khoản học WordCraft.

Nếu cùng mạng nội bộ:

```powershell
npx.cmd expo start --lan --clear
```

Có thể sử dụng `Run-WordCraft.ps1` trong source để hỗ trợ khởi động. Nhấn `r` để reload và `Ctrl+C` để dừng Metro.

### 5.6. Đóng gói APK bằng EAS (dành cho chủ dự án)

```powershell
npx.cmd --yes eas-cli@latest login
npx.cmd --yes eas-cli@latest init
npx.cmd --yes eas-cli@latest build:configure
npx.cmd --yes eas-cli@latest build --platform android --profile preview
```

Khi cấu hình `eas.json`, bảo đảm profile `preview` có `distribution: internal` và Android `buildType: apk` nếu muốn tải APK để cài trực tiếp. Nếu đã có file cấu hình phù hợp, không cần tạo lại.

Chủ dự án khi cập nhật bản đang phát hành cần liên kết đúng project EAS cũ, giữ package `com.wordcraft.vocabulary`, sử dụng cùng Keystore và tăng versionCode theo cấu hình phiên bản đang dùng. Thiết lập hai biến Supabase trong môi trường EAS preview. Khi build xong, chọn tải APK từ trang EAS; nếu không cần máy ảo Android, trả lời `n` khi CLI hỏi cài trên emulator.

<a id="kiem-thu"></a>

## 6. Kiểm thử và nghiệm thu

```powershell
npm.cmd test
npx.cmd expo-doctor@latest
```

README đi kèm phiên bản mã nguồn ghi nhận **97 ca kiểm thử tự động**, bao phủ từ vựng, SRS, hình minh họa, dịch hai chiều, thống kê, xác thực, lộ trình và đồng bộ. File [`KIEM_THU_9.0.txt`](KIEM_THU_9.0.txt) là nhật ký kiểm thử của lần nâng cấp trước; nên chạy lại bộ test để xác nhận phiên bản hiện tại.

| Hạng mục | Cách kiểm tra |
| --- | --- |
| Từ vựng và minh họa | Đối chiếu dữ liệu, file ảnh và nghĩa của mục từ |
| Bài tập | Kiểm tra đáp án, ghép câu, dịch hai chiều và phản hồi sai |
| Lộ trình | Kiểm tra khóa/mở bài, tiến độ 25% và học lại |
| SQLite / đồng bộ | Kiểm tra dữ liệu cục bộ, gửi lại sự kiện và phân tách tài khoản mô phỏng |
| Android build | EAS Build báo Succeeded cho APK 1.3.0 (4) |
| Nghiệm thu trên thiết bị | Kiểm tra cài đè, bàn phím, phát âm, camera, ảnh đại diện và Supabase thật |

Build thành công không đồng nghĩa mọi chức năng đã được nghiệm thu trên thiết bị thật. Kiểm thử RLS thực tế cần xác nhận bằng các tài khoản riêng biệt, không chỉ dựa vào Table Editor hoặc máy chủ mô phỏng.

Nếu cần xử lý phiên bản thư viện, dùng `npx.cmd expo install --fix` sau khi kiểm tra yêu cầu tương thích; không tự động dùng `npm audit fix --force` vì có thể phá vỡ phiên bản SDK.

## 7. Cấu trúc mã nguồn

```text
WordCraft/
├── App.js                       # Giao diện chính và điều hướng
├── index.js                     # Điểm khởi chạy
├── app.json                     # Cấu hình ứng dụng Expo
├── assets/                      # Logo, hình minh họa, thẻ gợi nhớ, linh vật
├── data/                        # Từ vựng, câu mẫu, dữ liệu song ngữ
├── src/
│   ├── StudyScreen.js           # Phiên học và phản hồi bài tập
│   ├── TrailScreen.js           # Màn hình lộ trình
│   ├── trail.cjs                # Phân chia và kiểm tra tiến độ lộ trình
│   ├── AcademyScreen.js         # Khu vực luyện tập mở rộng
│   ├── academy.cjs              # Nội dung ngữ pháp và học từ
│   ├── translation.cjs          # Dịch câu hai chiều
│   ├── TranslationDirections.js # Chọn chiều dịch
│   ├── exercises.cjs            # Logic các dạng bài
│   ├── study-content.cjs        # Nội dung và phương án trả lời
│   ├── WordVisual.js            # Hiển thị minh họa từ vựng
│   ├── automatic-visual.cjs      # Tạo thẻ hình gợi nhớ
│   ├── learning-aid.cjs         # Hỗ trợ học và giải thích đáp án
│   ├── speech.js                # Gọi chức năng phát âm
│   ├── pronunciation.cjs        # Điều phối giọng đọc TTS
│   ├── srs.cjs                   # Thuật toán ôn tập
│   ├── personalize.cjs           # Cá nhân hóa bài học
│   ├── learning-metrics.cjs      # Thống kê học tập
│   ├── LearningMotion.js         # Hiệu ứng và hành trình
│   ├── MascotMotion.js           # Chuyển động linh vật
│   ├── AccountSettings.js        # Cài đặt tài khoản
│   ├── keyboard.js               # Hỗ trợ bố cục bàn phím
│   ├── store.js                  # Trạng thái Zustand
│   ├── db.js                     # Cơ sở dữ liệu SQLite
│   ├── cloud.js                  # Supabase Auth và REST API
│   └── sync-db.js                # Đồng bộ dữ liệu
├── supabase/                    # Schema, RLS, RPC và mẫu OTP
├── scripts/                     # Công cụ hỗ trợ dữ liệu
├── tests/                       # Kiểm thử tự động
├── Tu_dien_hinh_anh.html         # Từ điển hình ảnh trên máy tính
├── Configure-Cloud.ps1          # Thiết lập kết nối
├── Run-WordCraft.ps1            # Hỗ trợ khởi động
├── .env.example                 # Cấu hình mẫu
├── package.json                 # Thư viện và lệnh thực thi
├── package-lock.json            # Khóa phiên bản thư viện
└── README.md                    # Tài liệu dự án
```

## 8. Thành viên và phân công

| Thành viên | Công việc phụ trách |
| --- | --- |
| Lê Nhựt Duy | Phân tích yêu cầu, Use Case, WBS, kế hoạch và nghiệm thu |
| Trần Nguyễn Duy | SQLite, Supabase, đồng bộ dữ liệu, RLS và kiểm thử liên quan |
| Trịnh Lâm Huy | Giao diện, điều hướng, biểu mẫu xác thực và OTP |
| Mã Khánh Tường | SRS, bài tập, nội dung và minh họa từ vựng |
| Nguyễn Ca Gu | Cá nhân hóa, thống kê, kiểm thử, báo cáo và slide |

Phân công trên phản ánh bảng nhiệm vụ của nhóm, không phải thống kê tác giả từng dòng code.

## 9. Tài liệu tham khảo và nguồn dữ liệu

- [React Native](https://reactnative.dev/docs/getting-started) · [Expo](https://docs.expo.dev/) · [EAS Build](https://docs.expo.dev/build/introduction/)
- [Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/) · [Expo Speech](https://docs.expo.dev/versions/latest/sdk/speech/)
- [Zustand](https://zustand.docs.pmnd.rs/) · [Supabase](https://supabase.com/docs) · [PostgreSQL RLS](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Vocabulary Flashcard Dataset](https://github.com/dnizfor/vocabulary-flashcard-dataset) — giấy phép nguồn dữ liệu tại [`data/LICENSE-UPSTREAM.txt`](data/LICENSE-UPSTREAM.txt).

WordCraft là sản phẩm đồ án học tập. Việc sử dụng và phân phối dữ liệu, hình ảnh hoặc thư viện bên thứ ba cần tuân thủ giấy phép tương ứng trong dự án.

---

<div align="center">
  <strong>WordCraft · Every word is a step forward.</strong>
  <br />
  <sub>Nhóm 5 · Lập trình ứng dụng Mobile · Đại học Bình Dương, Phân hiệu Cà Mau</sub>
  <p><a href="https://github.com/NgDuy009/WordCraft">GitHub Repository</a> · <a href="https://expo.dev/accounts/duytn2107/projects/wordcraft-vocabulary/builds/185015c8-0258-48f8-82e5-728a840eda40">Android APK trên Expo</a></p>
</div>
