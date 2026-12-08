window.TIN8_DATA = window.TIN8_DATA || {};

window.TIN8_DATA.exams = {
  "coreExams": [
    {
      "id": "tin-15p",
      "title": "Kiểm tra 15 phút – Chủ đề 1–3",
      "mode": "15p",
      "durationMin": 15,
      "level": "Trung bình",
      "description": "Đề kiểm tra nhanh 15 phút gồm trắc nghiệm và điền đáp số về máy tính, mạng và bảo mật tài khoản.",
      "questions": [
        {
          "id": "t15-1",
          "type": "mcq",
          "topicKey": "may-tinh",
          "points": 2,
          "question": "Máy tính điện tử thế hệ thứ nhất sử dụng linh kiện chính nào?",
          "options": [
            "Đèn điện tử chân không",
            "Bóng bán dẫn",
            "Mạch tích hợp",
            "Vi xử lí"
          ],
          "answer": 0,
          "solution": "Thế hệ thứ nhất (như ENIAC) dùng đèn điện tử chân không."
        },
        {
          "id": "t15-2",
          "type": "mcq",
          "topicKey": "mang",
          "points": 2,
          "question": "Đặc điểm nào KHÔNG phải của thông tin số?",
          "options": [
            "Không thể sao chép",
            "Lan truyền nhanh",
            "Nhiều người cùng truy cập",
            "Khó xoá bỏ hoàn toàn"
          ],
          "answer": 0,
          "solution": "Thông tin số rất dễ nhân bản, sao chép."
        },
        {
          "id": "t15-3",
          "type": "mcq",
          "topicKey": "an-toan",
          "points": 2,
          "question": "Mật khẩu nào dưới đây đạt chuẩn an toàn cao nhất?",
          "options": [
            "Lop8Tin@2026#",
            "12345678",
            "password",
            "20122012"
          ],
          "answer": 0,
          "solution": "'Lop8Tin@2026#' dài và có đủ chữ hoa, chữ thường, số, ký tự đặc biệt."
        },
        {
          "id": "t15-4",
          "type": "mcq",
          "topicKey": "an-toan",
          "points": 2,
          "question": "Khi sử dụng AI hỗ trợ học tập, nguyên tắc quan trọng nhất là:",
          "options": [
            "Dùng AI để tham khảo, giải thích và luôn kiểm chứng thông tin từ nguồn chính thống",
            "Tin tưởng tuyệt đối 100% mọi câu trả lời của AI",
            "Nhập mật khẩu tài khoản của mình cho AI nhớ hộ",
            "Nộp nguyên văn bài của AI mà không đọc lại"
          ],
          "answer": 0,
          "solution": "Luôn dùng AI trung thực và kiểm chứng lại thông tin."
        },
        {
          "id": "t15-5",
          "type": "fill",
          "topicKey": "mang",
          "points": 2,
          "question": "Trên Google, để tìm kiếm chính xác nguyên văn một cụm từ, ta đặt cụm từ đó trong cặp dấu ____ (viết tên dấu).",
          "accepts": [
            "ngoặc kép",
            "dấu ngoặc kép",
            "\"\""
          ],
          "solution": "Dấu ngoặc kép \"...\"."
        }
      ]
    },
    {
      "id": "tin-45p",
      "title": "Kiểm tra 45 phút – Bảng tính & Lập trình",
      "mode": "45p",
      "durationMin": 45,
      "level": "Trung bình - Khá",
      "description": "Đề kiểm tra 1 tiết kết hợp trắc nghiệm, công thức bảng tính và bài tập viết/đọc thuật toán.",
      "questions": [
        {
          "id": "t45-1",
          "type": "mcq",
          "topicKey": "ung-dung",
          "points": 1.5,
          "question": "Trong bảng tính, công thức nào tính tổng giá trị các ô từ A1 đến A10?",
          "options": [
            "=SUM(A1:A10)",
            "=AVERAGE(A1:A10)",
            "SUM(A1:A10)",
            "=MAX(A1:A10)"
          ],
          "answer": 0,
          "solution": "Hàm tính tổng là SUM và phải bắt đầu bằng dấu '='."
        },
        {
          "id": "t45-2",
          "type": "mcq",
          "topicKey": "ung-dung",
          "points": 1.5,
          "question": "Địa chỉ ô nào là địa chỉ tuyệt đối?",
          "options": [
            "<code>$C$5</code>",
            "<code>C5</code>",
            "<code>$C5</code>",
            "<code>C$5</code>"
          ],
          "answer": 0,
          "solution": "<code>$C$5</code> cố định cả cột C và hàng 5."
        },
        {
          "id": "t45-3",
          "type": "mcq",
          "topicKey": "ung-dung",
          "points": 1.5,
          "question": "Muốn xếp danh sách học sinh theo điểm từ cao xuống thấp, ta dùng chức năng:",
          "options": [
            "Sắp xếp giảm dần (Sort Z→A / Largest to Smallest)",
            "Lọc dữ liệu",
            "Gộp ô",
            "Chèn đầu trang"
          ],
          "answer": 0,
          "solution": "Sắp xếp giảm dần theo cột điểm."
        },
        {
          "id": "t45-4",
          "type": "fill",
          "topicKey": "lap-trinh",
          "points": 2,
          "question": "Cho đoạn lệnh: <code>tong = 0; Lặp i từ 1 đến 3: tong = tong + i</code>. Giá trị cuối cùng của <code>tong</code> là ____.",
          "accepts": [
            "6"
          ],
          "solution": "0 + 1 + 2 + 3 = 6."
        },
        {
          "id": "t45-5",
          "type": "essay",
          "topicKey": "lap-trinh",
          "points": 3.5,
          "question": "Thực hành / Tự luận: Hãy mô tả các bước thuật toán (hoặc mã giả) nhập vào điểm trung bình $d$ của học sinh và in ra 'Đạt' nếu $d \\ge 5$, ngược lại in ra 'Chưa đạt'.",
          "rubric": [
            "Xác định đúng Đầu vào (điểm d) và Đầu ra (thông báo Đạt / Chưa đạt) (1 điểm).",
            "Sử dụng đúng cấu trúc rẽ nhánh Nếu d >= 5 thì ... không thì ... (2 điểm).",
            "Trình bày rõ ràng từng bước Bắt đầu → Nhập → Xử lý → Xuất → Kết thúc (0.5 điểm)."
          ],
          "solution": "Bước 1: Bắt đầu. Bước 2: Nhập điểm d. Bước 3: Nếu d >= 5 thì xuất 'Đạt', ngược lại xuất 'Chưa đạt'. Bước 4: Kết thúc."
        }
      ]
    },
    {
      "id": "tin-chuong",
      "title": "Đề ôn tập Chủ đề 5 – Giải quyết vấn đề với sự trợ giúp của máy tính",
      "mode": "chapter",
      "durationMin": 30,
      "level": "Khá",
      "description": "Ôn tập Bài 12–15: thuật toán và chương trình, biểu diễn dữ liệu, cấu trúc điều khiển, gỡ lỗi.",
      "questions": [
        {
          "id": "tc-1",
          "type": "mcq",
          "topicKey": "lap-trinh",
          "points": 2,
          "question": "Kiểu dữ liệu nào lưu giá trị Đúng/Sai (True/False)?",
          "options": [
            "Kiểu logic (Boolean)",
            "Xâu ký tự (String)",
            "Số nguyên",
            "Số thực"
          ],
          "answer": 0,
          "solution": "Kiểu logic (Boolean) chỉ có 2 giá trị Đúng hoặc Sai."
        },
        {
          "id": "tc-2",
          "type": "mcq",
          "topicKey": "lap-trinh",
          "points": 2,
          "question": "Trong sơ đồ khối, hình bình hành thường dùng để biểu diễn bước nào?",
          "options": [
            "Nhập / Xuất dữ liệu (Input / Output)",
            "Kiểm tra điều kiện",
            "Phép gán tính toán",
            "Kết thúc"
          ],
          "answer": 0,
          "solution": "Hình bình hành dùng cho thao tác Nhập/Xuất dữ liệu."
        },
        {
          "id": "tc-3",
          "type": "mcq",
          "topicKey": "lap-trinh",
          "points": 2,
          "question": "Đoạn lệnh: i = 1; Lặp khi i ≤ 5: in i. Chương trình chạy mãi không dừng. Lỗi nằm ở đâu?",
          "options": [
            "Thiếu lệnh tăng i (i = i + 1) trong thân vòng lặp",
            "Sai lệnh in",
            "Khởi tạo i = 1 là sai",
            "Điều kiện i ≤ 5 sai cú pháp"
          ],
          "answer": 0,
          "solution": "Không tăng biến đếm nên điều kiện luôn đúng – lỗi logic, sửa bằng i = i + 1."
        },
        {
          "id": "tc-4",
          "type": "essay",
          "topicKey": "lap-trinh",
          "points": 4,
          "question": "Tự luận: Giải thích lỗi sai trong đoạn lệnh tính tích $1 \\cdot 2 \\cdot 3 \\cdot 4$: <code>tich = 0; Lặp i từ 1 đến 4: tich = tich * i</code> và viết lại cho đúng.",
          "rubric": [
            "Chỉ ra lỗi sai: khởi tạo tich = 0 khiến mọi phép nhân đều bằng 0 (2 điểm).",
            "Sửa đúng thành tich = 1 (2 điểm)."
          ],
          "solution": "Vì khởi tạo <code>tich = 0</code> nên 0 × i luôn bằng 0. Phải sửa thành <code>tich = 1</code> để kết quả bằng 24."
        }
      ]
    },
    {
      "id": "tin-final",
      "title": "Đề Ôn Thi Tổng Hợp Hết Môn Tin Học Lớp 8 (60 phút)",
      "mode": "final",
      "durationMin": 60,
      "level": "Tổng hợp chuẩn",
      "description": "Đề thi học kỳ tổng hợp bao phủ cả 5 mảng: Máy tính, Mạng, Ứng dụng (Bảng tính/Soạn thảo), Lập trình và An toàn thông tin.",
      "questions": [
        {
          "id": "tf-1",
          "type": "mcq",
          "topicKey": "may-tinh",
          "points": 1,
          "question": "Chiếc máy tính cơ học do Pascal chế tạo năm 1642 có thể thực hiện:",
          "options": [
            "Phép cộng và phép trừ",
            "Soạn thảo văn bản",
            "Kết nối Internet",
            "Chạy trò chơi điện tử"
          ],
          "answer": 0,
          "solution": "Máy của Pascal là máy tính cơ học làm phép cộng, trừ."
        },
        {
          "id": "tf-2",
          "type": "mcq",
          "topicKey": "nghe-nghiep",
          "points": 1,
          "question": "Người chịu trách nhiệm cài đặt, vận hành và bảo đảm hệ thống mạng của một công ty hoạt động ổn định là:",
          "options": [
            "Quản trị mạng",
            "Kế toán",
            "Thiết kế thời trang",
            "Biên tập viên"
          ],
          "answer": 0,
          "solution": "Quản trị mạng là nghề thuộc lĩnh vực tin học."
        },
        {
          "id": "tf-3",
          "type": "mcq",
          "topicKey": "ung-dung",
          "points": 1,
          "question": "Để theo dõi xu hướng điểm số qua các tháng trong năm, biểu đồ nào phù hợp nhất?",
          "options": [
            "Biểu đồ đường",
            "Biểu đồ tròn",
            "Biểu đồ cột chồng 100%",
            "Không có biểu đồ"
          ],
          "answer": 0,
          "solution": "Biểu đồ đường thể hiện rõ xu hướng thay đổi theo thời gian."
        },
        {
          "id": "tf-4",
          "type": "mcq",
          "topicKey": "an-toan",
          "points": 1,
          "question": "Hành động nào giúp bảo vệ tài khoản tốt nhất trước nguy cơ bị đánh cắp mật khẩu?",
          "options": [
            "Đặt mật khẩu mạnh riêng biệt và bật xác thực 2 yếu tố (2FA)",
            "Dùng ngày sinh làm mật khẩu cho dễ nhớ",
            "Lưu mật khẩu trên máy tính phòng học",
            "Chia sẻ mã OTP cho bạn thân"
          ],
          "answer": 0,
          "solution": "Mật khẩu mạnh + 2FA là lớp bảo vệ tiêu chuẩn."
        },
        {
          "id": "tf-5",
          "type": "fill",
          "topicKey": "ung-dung",
          "points": 1,
          "question": "Cho A1=6, A2=8, A3=10. Công thức <code>=MAX(A1:A3)</code> trả về giá trị ____.",
          "accepts": [
            "10"
          ],
          "solution": "MAX(6, 8, 10) = 10."
        },
        {
          "id": "tf-7",
          "type": "mcq",
          "topicKey": "ung-dung",
          "points": 1,
          "question": "Khi sao chép công thức <code>=B2*</code><code>$E$1</code> từ ô C2 xuống ô C3, công thức ở ô C3 trở thành gì?",
          "options": [
            "<code>=B3*$E$1</code>",
            "<code>=B3*E2</code>",
            "<code>=B2*$E$2</code>",
            "<code>=C3*$F$1</code>"
          ],
          "answer": 0,
          "solution": "Địa chỉ tương đối B2 tự đổi thành B3 khi kéo xuống dòng, còn địa chỉ tuyệt đối <code>$E$1</code> giữ nguyên."
        },
        {
          "id": "tf-8",
          "type": "mcq",
          "topicKey": "an-toan",
          "points": 1,
          "question": "Khi trích dẫn một biểu đồ hoặc hình ảnh tìm thấy trên Internet vào bài thuyết trình, hành động đúng đạo đức số là:",
          "options": [
            "Ghi rõ nguồn tác giả/trang web cung cấp bên dưới hình ảnh",
            "Xóa tên tác giả để nhận là của mình",
            "Tự ý đổi tên rồi bán lại",
            "Không cần kiểm tra độ tin cậy"
          ],
          "answer": 0,
          "solution": "Tôn trọng bản quyền đòi hỏi ghi rõ nguồn trích dẫn chính xác."
        },
        {
          "id": "tf-9",
          "type": "mcq",
          "topicKey": "ung-dung",
          "points": 1,
          "question": "Trong bảng tính, để tìm nhanh 3 bạn có điểm cao nhất lớp, cách làm phù hợp là:",
          "options": [
            "Sắp xếp giảm dần theo cột điểm rồi xem 3 hàng đầu",
            "Gõ lại toàn bộ bảng",
            "Chèn hình ảnh",
            "Tạo chân trang"
          ],
          "answer": 0,
          "solution": "Sắp xếp giảm dần giúp các điểm cao nhất lên đầu bảng."
        },
        {
          "id": "tf-10",
          "type": "mcq",
          "topicKey": "lap-trinh",
          "points": 1,
          "question": "Chương trình không chạy được vì thiếu dấu ngoặc đóng. Đây là loại lỗi gì?",
          "solution": "Sai quy tắc viết của ngôn ngữ là lỗi cú pháp.",
          "options": [
            "Lỗi cú pháp",
            "Lỗi logic",
            "Lỗi khi chạy do chia cho 0",
            "Không phải lỗi"
          ],
          "answer": 0
        },
        {
          "id": "tf-6",
          "type": "essay",
          "topicKey": "lap-trinh",
          "points": 1,
          "question": "Tự luận: Nêu các bước thuật toán đếm xem trong 3 số $a, b, c$ nhập vào có bao nhiêu số dương ($> 0$).",
          "rubric": [
            "Khởi tạo biến dem = 0 (0.25 điểm).",
            "Kiểm tra lần lượt từng số: Nếu a > 0 thì dem = dem + 1 (tương tự cho b, c) (0.5 điểm).",
            "Xuất giá trị dem và kết thúc (0.25 điểm)."
          ],
          "solution": "Đặt <code>dem = 0</code>. Lần lượt kiểm tra: Nếu <code>a > 0</code> thì tăng <code>dem</code> lên 1; làm tương tự với <code>b</code> và <code>c</code>. Cuối cùng xuất <code>dem</code>."
        }
      ]
    },
    {
      "id": "tin-hsg",
      "title": "Đề Bồi dưỡng HSG & Tư duy Thuật toán – Tin Học 8",
      "mode": "hsg",
      "durationMin": 45,
      "level": "Vận dụng cao (HSG)",
      "description": "Bảng tính công thức nâng cao, địa chỉ tuyệt đối, an ninh mạng và thuật toán tìm kiếm – sắp xếp – vết biến.",
      "questions": [
        {
          "id": "thsg-1",
          "type": "mcq",
          "topicKey": "ung-dung",
          "points": 1.5,
          "question": "Trong bảng tính, ô D2 có công thức <code>=IF(B2>=8, \"Gioi\", IF(B2>=6.5, \"Kha\", \"Dat\"))</code>. Nếu ô B2 chứa giá trị 7.0 thì ô D2 hiển thị kết quả gì?",
          "options": [
            "Kha",
            "Gioi",
            "Dat",
            "Lỗi #VALUE!"
          ],
          "answer": 0,
          "solution": "7.0 không ≥ 8 (nhánh Sai) → kiểm tra 7.0 ≥ 6.5 (nhánh Đúng) → trả về \"Kha\"."
        },
        {
          "id": "thsg-2",
          "type": "mcq",
          "topicKey": "mo-rong",
          "points": 1.5,
          "question": "Sau 1 vòng duyệt đầu tiên của thuật toán Sắp xếp nổi bọt tăng dần trên mảng <code>[7, 3, 9, 1]</code> (so sánh từng cặp từ trái qua phải và hoán đổi nếu phần tử trước > phần tử sau), kết quả mảng là:",
          "options": [
            "[3, 7, 1, 9]",
            "[1, 3, 7, 9]",
            "[3, 9, 7, 1]",
            "[9, 7, 3, 1]"
          ],
          "answer": 0,
          "solution": "(7,3)→[3,7,9,1]; (7,9) giữ nguyên; (9,1)→[3,7,1,9]. Phần tử lớn nhất 9 nổi lên cuối dãy."
        },
        {
          "id": "thsg-3",
          "type": "fill",
          "topicKey": "lap-trinh",
          "points": 1.5,
          "question": "Cho đoạn lệnh: <code>s = 1; i = 1; Lặp trong khi i <= 4: { s = s * 2; i = i + 1 }</code>. Sau khi kết thúc vòng lặp, giá trị của <code>s</code> bằng ____.",
          "accepts": [
            "16"
          ],
          "solution": "Lặp 4 lần (i = 1, 2, 3, 4): s nhận giá trị 2, 4, 8, 16."
        },
        {
          "id": "thsg-4",
          "type": "mcq",
          "topicKey": "an-toan",
          "points": 1.5,
          "question": "Em nhận được email có tiêu đề '[Khẩn] Tài khoản học tập bị khóa, bấm vào http://school-verify-free.xyz để xác minh'. Cách kiểm tra an toàn nhất là gì?",
          "options": [
            "Không bấm vào link trong email; tự mở trình duyệt truy cập địa chỉ trang chính thức của trường để kiểm tra",
            "Bấm vào link và nhập mật khẩu thử xem đúng không",
            "Gửi email đó cho các bạn cùng lớp bấm thử",
            "Trả lời email bằng cách gửi kèm mật khẩu"
          ],
          "answer": 0,
          "solution": "Không bao giờ nháy link nghi ngờ giả mạo (phishing); luôn tự truy cập tên miền chính thức."
        },
        {
          "id": "thsg-5",
          "type": "mcq",
          "topicKey": "mang",
          "points": 1.5,
          "question": "Khi tìm tài liệu học tập chuẩn trên Google chỉ từ các trang web giáo dục Việt Nam, cú pháp lọc miền nào hữu ích nhất?",
          "options": [
            "<code>site:edu.vn</code>",
            "<code>color:red</code>",
            "<code>@gmail</code>",
            "<code>pass:123</code>"
          ],
          "answer": 0,
          "solution": "Toán tử <code>site:edu.vn</code> giới hạn kết quả chỉ lấy từ các trang thuộc tên miền giáo dục Việt Nam."
        },
        {
          "id": "thsg-6",
          "type": "essay",
          "topicKey": "lap-trinh",
          "points": 2.5,
          "question": "Mô tả bằng từng bước (hoặc mã giả) thuật toán tìm giá trị LỚN NHẤT (Max) trong danh sách gồm n số nguyên dương.",
          "rubric": [
            "Gán giả sử <code>maxVal = A[0]</code> (phần tử đầu tiên) (0.75 điểm).",
            "Duyệt các phần tử tiếp theo i từ 1 đến n-1: Nếu <code>A[i] > maxVal</code> thì cập nhật <code>maxVal = A[i]</code> (1.25 điểm).",
            "Kết thúc vòng lặp, xuất ra <code>maxVal</code> (0.5 điểm)."
          ],
          "solution": "Bước 1: Gán <code>maxVal = A[0]</code>. Bước 2: Lần lượt xét từng phần tử tiếp theo trong danh sách; nếu gặp phần tử lớn hơn <code>maxVal</code> thì gán lại <code>maxVal</code> bằng phần tử đó. Bước 3: Xuất <code>maxVal</code>."
        }
      ]
    }
  ]
};

window.TIN8_DATA.advanced = {
  "exercises": [
    {
      "id": "tadv-1",
      "topicKey": "may-tinh",
      "level": "Vận dụng cao",
      "type": "Trắc nghiệm",
      "question": "Một máy tính có RAM 4GB chạy cùng lúc nhiều tab trình duyệt và phần mềm chỉnh sửa ảnh nên bị giật chậm. Vì sao nâng cấp RAM lên 16GB hoặc thay ổ HDD sang SSD giúp máy mượt hơn?",
      "options": [
        "RAM lớn chứa được nhiều tiến trình cùng lúc và SSD đọc ghi dữ liệu nhanh gấp nhiều lần HDD",
        "RAM giúp màn hình to hơn",
        "SSD thay thế hoàn toàn nguồn điện",
        "Làm bàn phím gõ nhẹ hơn"
      ],
      "answer": 0,
      "hints": [
        "Xem vai trò RAM (bộ nhớ làm việc tức thời) và SSD (tốc độ đọc ghi hệ điều hành/dữ liệu)."
      ],
      "solution": "Tăng RAM giảm nghẽn bộ nhớ tạm và SSD tăng tốc truy xuất tệp."
    },
    {
      "id": "tadv-2",
      "topicKey": "mang",
      "level": "Vận dụng cao",
      "type": "Trắc nghiệm",
      "question": "Vì sao giao thức HTTPS (biểu tượng ổ khóa trên trình duyệt) an toàn hơn HTTP khi gửi mật khẩu qua Internet?",
      "options": [
        "HTTPS mã hóa dữ liệu truyền đi giữa máy người dùng và máy chủ, ngăn nghe lén trên đường truyền",
        "HTTPS miễn phí hoàn toàn mọi ứng dụng",
        "HTTPS tự động sửa chính tả",
        "HTTP nhanh hơn nhưng dùng nhiều điện"
      ],
      "answer": 0,
      "hints": [
        "Chữ 'S' trong HTTPS viết tắt của Secure (Bảo mật/Mã hóa)."
      ],
      "solution": "HTTPS mã hóa gói tin tránh bị đánh cắp thông tin nhạy cảm trên mạng."
    },
    {
      "id": "tadv-3",
      "topicKey": "ung-dung",
      "level": "Vận dụng cao",
      "type": "Trắc nghiệm",
      "question": "Trong bảng tính, để cố định cột A nhưng cho phép số dòng tự động thay đổi khi kéo công thức xuống từ ô <code>A1</code>, ta viết địa chỉ hỗn hợp nào?",
      "options": [
        "<code>$A1</code>",
        "<code>A$1</code>",
        "<code>$A$1</code>",
        "<code>A1</code>"
      ],
      "answer": 0,
      "hints": [
        "Đặt dấu <code>$</code> ngay trước tên cột A, không đặt trước số dòng 1."
      ],
      "solution": "Địa chỉ <code>$A1</code> cố định cột A và cho phép dòng 1 thay đổi linh hoạt."
    },
    {
      "id": "tadv-4",
      "topicKey": "an-toan",
      "level": "Vận dụng cao",
      "type": "Trắc nghiệm",
      "question": "Nguyên tắc sao lưu dữ liệu '3-2-1' khuyến nghị điều gì?",
      "options": [
        "Giữ ít nhất 3 bản sao dữ liệu, lưu trên 2 loại phương tiện khác nhau, với 1 bản ở nơi khác (như đám mây)",
        "Xóa 3 thư mục mỗi 2 ngày 1 lần",
        "Đặt 3 mật khẩu giống nhau",
        "Chỉ lưu 1 bản duy nhất ngoài Desktop"
      ],
      "answer": 0,
      "hints": [
        "Giảm thiểu rủi ro mất trắng dữ liệu khi hỏng ổ cứng hoặc mã độc mã hóa dữ liệu."
      ],
      "solution": "Sao lưu đa lớp giúp phục hồi an toàn trước mọi sự cố thiết bị hoặc ransomware."
    },
    {
      "id": "tadv-5",
      "topicKey": "lap-trinh",
      "level": "Vận dụng cao",
      "type": "Trắc nghiệm",
      "question": "Với danh sách đã sắp xếp gồm 64 phần tử, thuật toán tìm kiếm nhị phân cần TỐI ĐA khoảng bao nhiêu bước so sánh để biết một số có trong danh sách hay không?",
      "options": [
        "7 bước (vì $2^6 = 64$, giảm một nửa mỗi lần)",
        "64 bước",
        "32 bước",
        "1 bước duy nhất mọi lúc"
      ],
      "answer": 0,
      "hints": [
        "Mỗi bước chia đôi số lượng cần tìm: 64 → 32 → 16 → 8 → 4 → 2 → 1."
      ],
      "solution": "Tìm kiếm nhị phân mất tối đa khoảng $\\log_2(64) + 1 = 7$ lần so sánh."
    },
    {
      "id": "tadv-6",
      "topicKey": "lap-trinh",
      "level": "Vận dụng cao",
      "type": "Tự luận",
      "isOpenEnded": true,
      "question": "Cho đoạn giả mã tính tổng các số chẵn từ 2 đến 10: <code>tong = 0; Lặp i từ 2 đến 10 (bước nhảy 2): tong = tong + i</code>. Ghi lại bảng vết giá trị của <code>i</code> và <code>tong</code> qua từng vòng lặp.",
      "hints": [
        "Tính lần lượt khi i = 2, 4, 6, 8, 10."
      ],
      "solution": "Bài mẫu: Vòng 1 (i=2): tong=2; Vòng 2 (i=4): tong=6; Vòng 3 (i=6): tong=12; Vòng 4 (i=8): tong=20; Vòng 5 (i=10): tong=30. Kết quả cuối cùng tong = 30."
    }
  ]
};
