---
description: Quy chuẩn bất biến cho học liệu StudyAI Lớp 8 (KNTT) và câu tự luận
---

# Quy chuẩn Học liệu StudyAI Lớp 8 (KNTT)

1. **Đồng bộ nội dung khi đổi tác phẩm (Ngữ văn):**
   - Tuyệt đối không tìm-và-thay-thế cơ học tên tác phẩm/tác giả. Khi đổi ngữ liệu sang SGK *Kết nối tri thức*, phải viết lại đồng bộ `question`, `options`, `hints` và `solution` đúng tác giả, nhân vật và nội dung văn bản mới.

2. **Quy chuẩn câu tự luận (`isOpenEnded: true`):**
   - Không dùng chuỗi giả như `answerText: "tự luận"` cho câu mở.
   - Câu mở phải gắn `isOpenEnded: true` (hoặc `type: "essay"`), hiển thị `<textarea>` và nút xem bài mẫu; không chấm khớp chuỗi, không tính vào điểm tự động trong `gradeExam` và không ghi `lastCorrect: false` vào `exerciseHistory`.

3. **Địa danh hành chính Việt Nam (sau sáp nhập 2025):**
   - Khi nhắc địa danh hiện tại trong Địa lý / Lịch sử, luôn dùng tên tỉnh mới: Quảng Bình → Quảng Trị; Kiên Giang → An Giang; Bắc Kạn → Thái Nguyên; Yên Bái → Lào Cai; Tiền Giang → Đồng Tháp; Bạc Liêu → Cà Mau; Bình Dương & Bà Rịa – Vũng Tàu → TP.HCM.

4. **Đúng phạm vi CT 2018 Lớp 8 (KNTT):**
   - Toán: không đưa *Bất phương trình*, *Phương trình chứa ẩn ở mẫu*, *Lăng trụ đứng*; đảm bảo Chương 7 tập trung *Hình chóp đều* và không để ghi chú nháp (`?`, `Khoan:`) trong `advanced.js`.
   - Hóa (KHTN): không dùng bài tập thuần *quy tắc hóa trị* kiểu cũ.
   - GDCD: đánh số bài theo SGK KNTT (Bài 5: *Bảo vệ môi trường & tài nguyên thiên nhiên*, Bài 7: *Phòng, chống bạo lực gia đình*, Bài 10: *Quyền và nghĩa vụ lao động*).
   - KHTN Lý & Sinh: đủ mảng *Khối lượng riêng, Moment lực, Điện học* (Lý) và *Sinh vật & Môi trường* (Sinh).
