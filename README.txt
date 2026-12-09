CPIC — BUILD FIX (khôi phục Options + mẫu JSON LocalDB)

1. Đóng Visual Studio.
2. Sao chép thư mục EventPhotoFinder\Options trong gói này vào thư mục
   C:\Users\DOPE\source\repos\cpic\EventPhotoFinder\Options.
   Kiểm tra có đủ 4 file .cs. Nếu bạn đã sửa custom các file đó, sao lưu trước.
3. Nếu appsettings.json sai cú pháp, sao lưu file ngoài thư mục repo,
   sau đó dùng appsettings.LocalDB.example.json làm mẫu để khôi phục cú pháp.
   Mẫu không chứa mật khẩu/API key thật; không ghi đè cấu hình production.
   Không đổi tên file mẫu ngay tại repo; chỉ dùng nội dung cần thiết.
4. Mở lại solution EventPhotoFinder.sln, chọn Build > Rebuild Solution.
5. Nếu lỗi còn, mở Error List và chọn Build Only; gửi mã lỗi, tên file, dòng.

Gói này không chạy SQL migration, không xóa file, không sửa database, không chứa secret.
Các file Options được phục hồi nguyên vẹn từ source Cpic đã bàn giao.
