# Cpic — Swiss-tech rebrand

## Phạm vi
- `EventPhotoFinder` và namespace C# giữ nguyên. Database, migrations, business logic, phân quyền, token album và routes giữ nguyên.
- Brand metadata dùng Cpic, bộ vector Cpic chính thức từ file đính kèm, favicon SVG/PNG và app icon. Tên miền cdshot.id.vn, địa chỉ email support.cdshot@gmail.com vẫn giữ nguyên để không làm sai redirect/hỗ trợ; không thực hiện chuyển domain.
- `cpic-fonts.css` sử dụng Google Fonts Manrope (600–800) và Inter (400–600), hỗ trợ Vietnamese Unicode; fallback Arial nếu font CDN không truy cập được. Font cũ không còn được tải.
- Theme phẳng, viền 1px, nút 4px, card 8px. Layout Home dạng lưới 2 cột; form album ở hero. Auth có panel tối. Studio/admin giữ menu, bảng, quyền và tiến trình. Album có toolbar tải cố định trên mobile, gallery 2 cột, khung camera 4 góc.
- `CDShotHomeMotion` là tên API cũ giữ nguyên để tương thích JS; không còn Lenis, GSAP, parallax hoặc cuộn quán tính. Marker `data-parallax` giữ lại nhưng không chạy hiệu ứng.
- Test motion thay kỳ vọng hành vi cũ bằng cuộn native, đồng thời kiểm tra focus, menu và không khởi tạo thư viện animation.

## Xác minh trong môi trường chỉnh sửa
- 15 file kiểm thử JavaScript hiện có (Client và JavaScript): PASS.
- Test bổ sung `cpic-rebrand-tests.cjs`: PASS (tokens, branding, assets, hook, cấu hình responsive).
- Kiểm tra đường dẫn tĩnh Razor: không có asset local bị thiếu (ngoại trừ file CSS scoped do build sinh ra).
- Build .NET chưa xác minh: SDK dotnet không có sẵn; tải trình cài đặt timeout.
- Kiểm tra tại 375px: đã rà media query, kích thước nút tải 44px, fixed toolbar, grid 2 cột, camera dialog. Chưa xác minh render thực tế: Chromium cài đặt không đầy đủ, binary thiếu. Script fixture `tools/cpic-layout-smoke.cjs` được cung cấp để chạy Chromium với HTML trích từ Razor và dữ liệu mẫu khi có trình duyệt. Không thay thế kiểm thử ứng dụng .NET thật.

## Kiểm tra trước deploy
Từ thư mục solution, trên máy có .NET 8 SDK:
```sh
dotnet restore EventPhotoFinder.sln
dotnet build EventPhotoFinder.sln --no-restore
dotnet test EventPhotoFinder.sln --no-build
```
Với Node.js, chạy từng file tests Client và JavaScript. Tuỳ chọn chạy smoke fixture: cài Playwright + Chromium, sau đó `node tools/cpic-layout-smoke.cjs` (biến `CHROMIUM_PATH` nếu dùng Chromium hệ thống).
Sau build, kiểm tra trực tiếp ở 375px: mở album, consent, chụp selfie, upload, chọn ảnh, tải ZIP, mở viewer và đăng nhập studio. Kiểm tra domain/canonical, mail và phân quyền trên môi trường staging trước khi deploy.
