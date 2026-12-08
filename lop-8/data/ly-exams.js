window.LY8_DATA = window.LY8_DATA || {};

window.LY8_DATA.exams = {
  "coreExams": [
    {
      "id": "ly-15p",
      "title": "Kiểm tra 15 phút – Khối lượng riêng & Áp suất",
      "mode": "15p",
      "durationMin": 15,
      "level": "Trung bình",
      "description": "Kiểm tra nhanh Bài 13–16 KHTN 8: khối lượng riêng, áp suất trên bề mặt, áp suất chất lỏng.",
      "questions": [
        {
          "id": "l15-1",
          "type": "mcq",
          "topicKey": "klr-ap-suat",
          "points": 2,
          "question": "Công thức tính khối lượng riêng là:",
          "solution": "$D = \\frac{m}{V}$.",
          "options": [
            "$D = \\frac{m}{V}$",
            "$D = m \\cdot V$",
            "$D = \\frac{V}{m}$",
            "$D = \\frac{F}{S}$"
          ],
          "answer": 0
        },
        {
          "id": "l15-2",
          "type": "mcq",
          "topicKey": "klr-ap-suat",
          "points": 2,
          "question": "Muốn giảm áp suất lên mặt đất, người ta làm móng nhà:",
          "solution": "$p = \\frac{F}{S}$: tăng $S$ thì giảm $p$.",
          "options": [
            "Rộng bản để tăng diện tích bị ép",
            "Hẹp để giảm diện tích bị ép",
            "Nhọn như mũi đinh",
            "Nặng hơn"
          ],
          "answer": 0
        },
        {
          "id": "l15-3",
          "type": "mcq",
          "topicKey": "klr-ap-suat",
          "points": 2,
          "question": "Đơn vị của áp suất là:",
          "solution": "Áp suất đo bằng paxcan (Pa), $1\\text{ Pa} = 1\\text{ N/m}^2$.",
          "options": [
            "Pa ($\\text{N/m}^2$)",
            "N",
            "$\\text{kg/m}^3$",
            "J"
          ],
          "answer": 0
        },
        {
          "id": "l15-4",
          "type": "fill",
          "topicKey": "klr-ap-suat",
          "points": 2,
          "question": "Một vật có khối lượng $540\\text{ g}$ và thể tích $200\\text{ cm}^3$. Khối lượng riêng của vật là ____ $\\text{g/cm}^3$.",
          "solution": "$D = \\frac{540}{200} = 2{,}7\\text{ g/cm}^3$.",
          "accepts": [
            "2.7",
            "2,7"
          ],
          "answer": "2.7"
        },
        {
          "id": "l15-5",
          "type": "fill",
          "topicKey": "klr-ap-suat",
          "points": 2,
          "question": "Áp suất của nước ở độ sâu $2\\text{ m}$ ($d = 10\\,000\\text{ N/m}^3$) là ____ Pa.",
          "solution": "$p = d \\cdot h = 10\\,000 \\cdot 2 = 20\\,000\\text{ Pa}$.",
          "accepts": [
            "20000",
            "20.000",
            "20000pa"
          ],
          "answer": "20000"
        }
      ]
    },
    {
      "id": "ly-45p",
      "title": "Kiểm tra 45 phút – Áp suất, Lực đẩy Archimedes & Moment lực",
      "mode": "45p",
      "durationMin": 45,
      "level": "Trung bình - Khá",
      "description": "Bài 15–19 KHTN 8: áp suất, lực đẩy Archimedes, moment lực và đòn bẩy.",
      "questions": [
        {
          "id": "l45-1",
          "type": "mcq",
          "topicKey": "klr-ap-suat",
          "points": 1.5,
          "question": "Công thức tính áp suất chất lỏng ở độ sâu $h$ là:",
          "options": [
            "$p = d \\cdot h$",
            "$p = \\frac{F}{S}$",
            "$p = d \\cdot V$",
            "$p = F \\cdot s$"
          ],
          "answer": 0,
          "solution": "$p = d \\cdot h$."
        },
        {
          "id": "l45-2",
          "type": "mcq",
          "topicKey": "klr-ap-suat",
          "points": 1.5,
          "question": "Điều kiện để một vật <strong>nổi lên</strong> trên mặt thoáng chất lỏng là:",
          "options": [
            "$P < F_A$ (hay $d_{\\text{vật}} < d_{\\text{lỏng}}$)",
            "$P > F_A$",
            "$P = F_A$",
            "$F_A = 0$"
          ],
          "answer": 0,
          "solution": "Khi $F_A > P$ (trọng lượng riêng vật nhỏ hơn chất lỏng), vật nổi lên."
        },
        {
          "id": "l45-3",
          "type": "mcq",
          "topicKey": "moment-luc",
          "points": 2,
          "question": "Tay nắm cửa thường được lắp ở mép xa bản lề vì:",
          "solution": "Moment lực $M = F \\cdot d$; $d$ lớn thì cần lực nhỏ.",
          "options": [
            "Cánh tay đòn lớn làm moment lực lớn, mở cửa dễ hơn",
            "Để cửa đẹp hơn",
            "Để giảm khối lượng cửa",
            "Để tăng ma sát"
          ],
          "answer": 0
        },
        {
          "id": "l45-4",
          "type": "fill",
          "topicKey": "klr-ap-suat",
          "points": 2,
          "question": "Một vật có thể tích $0.004\\text{ m}^3$ chìm hoàn toàn trong nước ($d = 10\\,000\\text{ N/m}^3$). Lực đẩy Ác-si-mét tác dụng lên vật là ____ N.",
          "accepts": [
            "40",
            "40N"
          ],
          "solution": "$F_A = 10\\,000 \\cdot 0.004 = 40\\text{ N}$."
        },
        {
          "id": "l45-5",
          "type": "essay",
          "topicKey": "moment-luc",
          "points": 3.5,
          "question": "Tự luận: Một người dùng xà beng để nâng một hòn đá nặng $900\\text{ N}$. Khoảng cách từ điểm tựa tới hòn đá là $0{,}3\\text{ m}$, từ điểm tựa tới tay là $1{,}5\\text{ m}$. Tính lực tối thiểu tay phải tác dụng và cho biết đòn bẩy lợi bao nhiêu lần về lực.",
          "rubric": [
            "Viết đúng điều kiện cân bằng đòn bẩy $F_1 d_1 = F_2 d_2$ (1 điểm).",
            "Tính đúng $F_1 = \\frac{900 \\cdot 0{,}3}{1{,}5} = 180\\text{ N}$ (1.5 điểm).",
            "Kết luận lợi $5$ lần về lực, ghi đúng đơn vị (1 điểm)."
          ],
          "solution": "Áp dụng $F_1 d_1 = F_2 d_2$: $F_1 = \\frac{900 \\cdot 0{,}3}{1{,}5} = 180\\text{ N}$. Lợi $\\frac{900}{180} = 5$ lần về lực."
        }
      ]
    },
    {
      "id": "ly-chuong",
      "title": "Đề ôn tập Chương VI – Nhiệt",
      "mode": "chapter",
      "durationMin": 30,
      "level": "Khá",
      "description": "Bài 26–29 KHTN 8: năng lượng nhiệt, nội năng, sự truyền nhiệt, sự nở vì nhiệt.",
      "questions": [
        {
          "id": "lc-1",
          "type": "mcq",
          "topicKey": "nhiet-hoc",
          "points": 2,
          "question": "Hình thức truyền nhiệt chủ yếu của chất rắn (như thanh đồng, thìa inox) là:",
          "options": [
            "Dẫn nhiệt",
            "Đối lưu",
            "Bức xạ nhiệt",
            "Bay hơi"
          ],
          "answer": 0,
          "solution": "Dẫn nhiệt là hình thức truyền nhiệt chủ yếu ở chất rắn."
        },
        {
          "id": "lc-2",
          "type": "mcq",
          "topicKey": "nhiet-hoc",
          "points": 2,
          "question": "Ánh nắng Mặt Trời truyền xuống Trái Đất qua khoảng chân không bằng hình thức nào?",
          "options": [
            "Bức xạ nhiệt",
            "Dẫn nhiệt",
            "Đối lưu",
            "Thực hiện công"
          ],
          "answer": 0,
          "solution": "Bức xạ nhiệt truyền được qua chân không."
        },
        {
          "id": "lc-3",
          "type": "mcq",
          "topicKey": "nhiet-hoc",
          "points": 2,
          "question": "Chất nào nở vì nhiệt ít nhất trong ba chất: không khí, nước, sắt?",
          "solution": "Chất rắn (sắt) nở vì nhiệt ít nhất.",
          "options": [
            "Sắt",
            "Nước",
            "Không khí",
            "Ba chất như nhau"
          ],
          "answer": 0
        },
        {
          "id": "lc-4",
          "type": "essay",
          "topicKey": "nhiet-hoc",
          "points": 4,
          "question": "Tự luận: Giải thích vì sao dây điện căng giữa hai cột điện vào mùa hè võng hơn mùa đông, và vì sao người thợ phải để dây hơi chùng khi lắp đặt.",
          "rubric": [
            "Nêu đúng: nóng lên dây nở dài ra nên võng hơn (1.5 điểm).",
            "Nêu đúng: lạnh đi dây co lại (1 điểm).",
            "Giải thích: căng thẳng dây thì khi co lại có thể bị đứt, nên phải để chùng (1.5 điểm)."
          ],
          "solution": "Mùa hè dây nóng lên, nở dài ra nên võng hơn; mùa đông dây lạnh co lại. Nếu căng thẳng dây vào mùa hè, mùa đông dây co lại có thể bị đứt, vì vậy phải để dây hơi chùng."
        }
      ]
    },
    {
      "id": "ly-final",
      "title": "Đề ôn thi tổng hợp Vật lí – KHTN 8 (60 phút)",
      "mode": "final",
      "durationMin": 60,
      "level": "Tổng hợp chuẩn",
      "description": "Đề thi tổng hợp hết môn bao phủ Cơ học, Áp suất, Công – Công suất, Cơ năng và Nhiệt học.",
      "questions": [
        {
          "id": "lf-1",
          "type": "mcq",
          "topicKey": "klr-ap-suat",
          "points": 1,
          "question": "Khối lượng riêng của một chất cho biết:",
          "solution": "$D = \\frac{m}{V}$.",
          "options": [
            "Khối lượng của một đơn vị thể tích chất đó",
            "Thể tích của 1 kg chất đó",
            "Trọng lượng của vật",
            "Áp suất vật gây ra"
          ],
          "answer": 0
        },
        {
          "id": "lf-2",
          "type": "mcq",
          "topicKey": "klr-ap-suat",
          "points": 1.5,
          "question": "Một cái xẻng có đầu lưỡi vát mỏng, nhọn để làm gì?",
          "options": [
            "Giảm diện tích tiếp xúc $S$ nhằm tăng áp suất $p$ giúp xắn đất dễ hơn",
            "Tăng diện tích $S$ để giảm áp suất",
            "Giảm khối lượng xẻng",
            "Tạo ma sát nghỉ"
          ],
          "answer": 0,
          "solution": "Giảm $S$ giúp tăng áp suất $p = \\frac{F}{S}$."
        },
        {
          "id": "lf-3",
          "type": "mcq",
          "topicKey": "dien-hoc",
          "points": 1,
          "question": "Để đo hiệu điện thế giữa hai đầu bóng đèn, ta mắc vôn kế:",
          "solution": "Vôn kế mắc song song với dụng cụ cần đo.",
          "options": [
            "Song song với bóng đèn",
            "Nối tiếp với bóng đèn",
            "Vào một cực của nguồn",
            "Không cần mắc"
          ],
          "answer": 0
        },
        {
          "id": "lf-4",
          "type": "mcq",
          "topicKey": "nhiet-hoc",
          "points": 1.5,
          "question": "Hiện tượng khuếch tán xảy ra nhanh hơn khi nhiệt độ tăng chứng tỏ điều gì?",
          "options": [
            "Nhiệt độ càng cao thì các nguyên tử, phân tử chuyển động hỗn độn càng nhanh",
            "Các phân tử đứng yên khi lạnh",
            "Phân tử nước nở to ra",
            "Áp suất chất lỏng bằng 0"
          ],
          "answer": 0,
          "solution": "Chuyển động nhiệt của phân tử tỉ lệ thuận với nhiệt độ."
        },
        {
          "id": "lf-5",
          "type": "fill",
          "topicKey": "moment-luc",
          "points": 1,
          "question": "Đòn bẩy cân bằng: $F_2 = 300\\text{ N}$, $d_2 = 0{,}5\\text{ m}$, $d_1 = 1{,}5\\text{ m}$. Lực $F_1$ bằng ____ N.",
          "solution": "$F_1 = \\frac{300 \\cdot 0{,}5}{1{,}5} = 100\\text{ N}$.",
          "accepts": [
            "100",
            "100N"
          ],
          "answer": "100"
        },
        {
          "id": "lf-6",
          "type": "essay",
          "topicKey": "nhiet-hoc",
          "points": 2,
          "question": "Tự luận: Kể tên ba hình thức truyền nhiệt, nêu hình thức chủ yếu ở chất rắn, chất lỏng – khí và chân không, mỗi hình thức lấy một ví dụ.",
          "rubric": [
            "Nêu đúng dẫn nhiệt – chất rắn, có ví dụ (0.75 điểm).",
            "Nêu đúng đối lưu – chất lỏng, khí, có ví dụ (0.75 điểm).",
            "Nêu đúng bức xạ nhiệt – cả chân không, có ví dụ (0.5 điểm)."
          ],
          "solution": "Dẫn nhiệt (chủ yếu ở chất rắn: thìa nóng lên khi nhúng vào nước nóng); đối lưu (chất lỏng, khí: nước sôi tuần hoàn trong nồi); bức xạ nhiệt (truyền được cả trong chân không: ánh nắng Mặt Trời)."
        },
        {
          "id": "lf-7",
          "type": "mcq",
          "topicKey": "klr-ap-suat",
          "points": 1,
          "question": "Một khối đá có thể tích $2\\text{ m}^3$ và khối lượng $5200\\text{ kg}$. Khối lượng riêng của đá là:",
          "options": [
            "$2600\\text{ kg/m}^3$",
            "$10400\\text{ kg/m}^3$",
            "$260\\text{ kg/m}^3$",
            "$5200\\text{ kg/m}^3$"
          ],
          "answer": 0,
          "solution": "$D = \\frac{m}{V} = \\frac{5200}{2} = 2600\\text{ kg/m}^3$."
        },
        {
          "id": "lf-8",
          "type": "mcq",
          "topicKey": "dien-hoc",
          "points": 1,
          "question": "Thiết bị nào sau đây hoạt động dựa trên <strong>tác dụng nhiệt</strong> của dòng điện?",
          "options": [
            "Bàn là điện và ấm siêu tốc",
            "Chuông điện kêu vang",
            "Nam châm điện nâng sắt",
            "Đèn LED báo hiệu không tỏa nhiệt đáng kể"
          ],
          "answer": 0,
          "solution": "Bàn là điện và ấm siêu tốc biến đổi điện năng chủ yếu thành nhiệt năng nhờ tác dụng nhiệt của dòng điện."
        },
        {
          "id": "lf-9",
          "type": "mcq",
          "topicKey": "klr-ap-suat",
          "points": 1,
          "question": "Một vật có trọng lượng $P = 12\\text{ N}$ nhúng ngập trong nước chịu lực đẩy Ác-si-mét $F_A = 15\\text{ N}$. Khi buông tay, vật sẽ thế nào?",
          "options": [
            "Nổi lên mặt thoáng",
            "Chìm xuống đáy",
            "Lơ lửng tại chỗ",
            "Đứng yên giữa bể"
          ],
          "answer": 0,
          "solution": "Vì $F_A > P$ ($15\\text{ N} > 12\\text{ N}$) nên vật nổi lên."
        },
        {
          "id": "lf-10",
          "type": "fill",
          "topicKey": "klr-ap-suat",
          "points": 1,
          "question": "Tác dụng lực $F = 200\\text{ N}$ vuông góc lên diện tích bị ép $S = 0.04\\text{ m}^2$. Áp suất gây ra bằng ____ Pa.",
          "accepts": [
            "5000",
            "5.000",
            "5000pa"
          ],
          "solution": "$p = \\frac{F}{S} = \\frac{200}{0.04} = 5000\\text{ Pa}$."
        }
      ]
    },
    {
      "id": "ly-hsg",
      "title": "Đề Bồi dưỡng HSG & Vận dụng cao – Vật Lí 8",
      "mode": "hsg",
      "durationMin": 45,
      "level": "Vận dụng cao (HSG)",
      "description": "Bài toán tổng hợp chuyển động, áp suất – lực đẩy Ác-si-mét, đòn bẩy, nhiệt học và mạch điện.",
      "questions": [
        {
          "id": "lhsg-1",
          "type": "mcq",
          "topicKey": "klr-ap-suat",
          "points": 2,
          "question": "Một vật bằng hợp kim có khối lượng $1{,}35\\text{ kg}$, thể tích $500\\text{ cm}^3$. Khối lượng riêng của hợp kim là:",
          "solution": "$V = 500\\text{ cm}^3 = 0{,}0005\\text{ m}^3$; $D = \\frac{1{,}35}{0{,}0005} = 2700\\text{ kg/m}^3$.",
          "options": [
            "$2700\\text{ kg/m}^3$",
            "$270\\text{ kg/m}^3$",
            "$27\\,000\\text{ kg/m}^3$",
            "$2{,}7\\text{ kg/m}^3$"
          ],
          "answer": 0
        },
        {
          "id": "lhsg-2",
          "type": "mcq",
          "topicKey": "klr-ap-suat",
          "points": 1.5,
          "question": "Hai khối đặc A (khối lượng riêng $D_1$) và B (khối lượng riêng $D_2$) cùng thể tích được thả chìm hoàn toàn vào nước ($D_n$). Lực đẩy Ác-si-mét tác dụng lên hai khối như thế nào?",
          "options": [
            "Bằng nhau vì cùng thể tích chìm trong cùng một chất lỏng",
            "Khối nặng hơn chịu lực đẩy lớn hơn",
            "Khối nhẹ hơn chịu lực đẩy lớn hơn",
            "Không xác định được"
          ],
          "answer": 0,
          "solution": "$F_A = d \\cdot V$: cùng chất lỏng và cùng thể tích chiếm chỗ nên $F_A$ bằng nhau."
        },
        {
          "id": "lhsg-3",
          "type": "mcq",
          "topicKey": "moment-luc",
          "points": 1.5,
          "question": "Một đòn bẩy cân bằng nằm ngang có cánh tay đòn lực nâng $l_1 = 60\\text{ cm}$ và cánh tay đòn trọng vật $l_2 = 20\\text{ cm}$. Nếu muốn nâng vật nặng $600\\text{ N}$, lực tối thiểu cần đặt ở đầu còn lại là:",
          "options": [
            "$200\\text{ N}$",
            "$1800\\text{ N}$",
            "$300\\text{ N}$",
            "$100\\text{ N}$"
          ],
          "answer": 0,
          "solution": "$F_1 \\cdot l_1 = F_2 \\cdot l_2 \\Rightarrow F_1 = 600 \\cdot \\frac{20}{60} = 200\\text{ N}$."
        },
        {
          "id": "lhsg-4",
          "type": "mcq",
          "topicKey": "nhiet-hoc",
          "points": 2,
          "question": "Một băng kép đồng – sắt được nung nóng. Biết đồng nở vì nhiệt nhiều hơn sắt. Băng kép sẽ:",
          "solution": "Đồng dài ra nhiều hơn nên nằm ở mặt ngoài vòng cong; băng kép cong về phía sắt (nở ít hơn).",
          "options": [
            "Cong về phía thanh sắt",
            "Cong về phía thanh đồng",
            "Thẳng và dài ra",
            "Không thay đổi"
          ],
          "answer": 0
        },
        {
          "id": "lhsg-5",
          "type": "mcq",
          "topicKey": "dien-hoc",
          "points": 1.5,
          "question": "Hai bóng đèn Đ1 và Đ2 mắc NỐI TIẾP với nhau vào nguồn điện. Nếu dây tóc bóng Đ1 bị đứt thì bóng Đ2 sẽ như thế nào?",
          "options": [
            "Tắt theo vì mạch hở, dòng điện không chạy qua được",
            "Sáng mạnh hơn gấp đôi",
            "Vẫn sáng bình thường",
            "Nhấp nháy liên tục"
          ],
          "answer": 0,
          "solution": "Trong mạch nối tiếp, chỉ cần 1 thiết bị hở mạch thì dòng điện qua toàn mạch bị ngắt."
        },
        {
          "id": "lhsg-6",
          "type": "essay",
          "topicKey": "klr-ap-suat",
          "points": 2.5,
          "question": "Một chiếc hộp hình khối lập phương cạnh $a = 10\\text{ cm}$ làm bằng vật liệu nhẹ có khối lượng $600\\text{ g}$ được thả vào nước ($d_n = 10\\,000\\text{ N/m}^3$). Tính chiều cao phần hộp chìm trong nước khi cân bằng.",
          "rubric": [
            "Đổi $600\\text{ g} = 0.6\\text{ kg} \\Rightarrow P = 6\\text{ N}$; diện tích đáy $S = 0.1^2 = 0.01\\text{ m}^2$ (1 điểm).",
            "Khi nổi cân bằng: $F_A = P \\Rightarrow d_n \\cdot S \\cdot h_{\\text{chìm}} = 6$ (1 điểm).",
            "Tính $h_{\\text{chìm}} = \\frac{6}{10000 \\cdot 0.01} = 0.06\\text{ m} = 6\\text{ cm}$ (0.5 điểm)."
          ],
          "solution": "$P = 6\\text{ N} = F_A = d_n \\cdot S \\cdot h \\Rightarrow h = \\frac{6}{10000 \\cdot 0.01} = 0.06\\text{ m} = 6\\text{ cm}$."
        }
      ]
    }
  ]
};

window.LY8_DATA.advanced = {
  "exercises": [
    {
      "id": "ladv-1",
      "topicKey": "ngoai-ct",
      "level": "Vận dụng cao",
      "type": "Trắc nghiệm",
      "question": "Một người đi nửa thời gian đầu với vận tốc $30\\text{ km/h}$ và nửa thời gian sau với $50\\text{ km/h}$. Vận tốc trung bình trên cả hành trình là:",
      "options": [
        "$40\\text{ km/h}$",
        "$37.5\\text{ km/h}$",
        "$42\\text{ km/h}$",
        "$35\\text{ km/h}$"
      ],
      "answer": 0,
      "hints": [
        "Khi hai khoảng thời gian bằng nhau: $v_{\\text{tb}} = \\frac{v_1 + v_2}{2}$."
      ],
      "solution": "$v_{\\text{tb}} = \\frac{30 + 50}{2} = 40\\text{ km/h}$."
    },
    {
      "id": "ladv-2",
      "topicKey": "klr-ap-suat",
      "level": "Vận dụng cao",
      "type": "Trắc nghiệm",
      "question": "Một tàu ngầm đang lặn dưới biển ở độ sâu tăng từ $50\\text{ m}$ lên $150\\text{ m}$. Áp suất nước lên vỏ tàu và lực đẩy Ác-si-mét tác dụng lên tàu thay đổi như thế nào?",
      "options": [
        "Áp suất tăng gấp 3 lần; lực đẩy Ác-si-mét hầu như không đổi",
        "Cả áp suất và lực đẩy Ác-si-mét đều tăng gấp 3",
        "Áp suất giảm đi 3 lần",
        "Lực đẩy Ác-si-mét bằng 0"
      ],
      "answer": 0,
      "hints": [
        "$p = d \\cdot h$ phụ thuộc độ sâu $h$; còn $F_A = d \\cdot V_{\\text{tàu}}$ không phụ thuộc độ sâu khi đã ngập hoàn toàn."
      ],
      "solution": "Áp suất chất lỏng tăng tỉ lệ độ sâu, còn lực đẩy Ác-si-mét chỉ phụ thuộc thể tích tàu."
    },
    {
      "id": "ladv-3",
      "topicKey": "ngoai-ct",
      "level": "Vận dụng cao",
      "type": "Tính toán vật lý",
      "question": "Dùng mặt phẳng nghiêng dài $4\\text{ m}$ để kéo đều vật nặng $400\\text{ N}$ lên cao $1\\text{ m}$. Bỏ qua ma sát, lực kéo tối thiểu theo phương mặt phẳng nghiêng bằng ____ N.",
      "accepts": [
        "100",
        "100n"
      ],
      "hints": [
        "Bảo toàn công: $F \\cdot l = P \\cdot h$."
      ],
      "solution": "$F = \\frac{400 \\cdot 1}{4} = 100\\text{ N}$."
    },
    {
      "id": "ladv-4",
      "topicKey": "nhiet-hoc",
      "level": "Vận dụng cao",
      "type": "Trắc nghiệm",
      "question": "Vì sao ấm đun nước bằng kim loại thường được làm sáng bóng ở mặt ngoài nhưng phích giữ nhiệt (bình thủy) lại tráng bạc mặt trong?",
      "options": [
        "Bề mặt sáng bóng phản xạ tốt bức xạ nhiệt, hạn chế mất nhiệt qua bức xạ ra ngoài",
        "Để ấm và phích nhẹ hơn",
        "Để tăng dẫn nhiệt",
        "Để nước sôi ở $50^\\circ\\text{C}$"
      ],
      "answer": 0,
      "hints": [
        "Bề mặt nhẵn sáng bóng hấp thụ và bức xạ nhiệt kém."
      ],
      "solution": "Bề mặt tráng bạc sáng bóng phản xạ lại các tia nhiệt vào trong, giảm thất thoát nhiệt lượng."
    },
    {
      "id": "ladv-5",
      "topicKey": "dien-hoc",
      "level": "Vận dụng cao",
      "type": "Trắc nghiệm",
      "question": "Khi cọ xát thanh nhựa sẫm màu vào vải khô, thanh nhựa hút được các vụn giấy nhẹ vì sao?",
      "options": [
        "Thanh nhựa bị nhiễm điện khi cọ xát nên hút vật nhẹ",
        "Thanh nhựa trở thành nam châm từ tính",
        "Do lực đẩy Ác-si-mét",
        "Do nhiệt độ phòng tăng"
      ],
      "answer": 0,
      "hints": [
        "Hiện tượng nhiễm điện do cọ xát."
      ],
      "solution": "Vật nhiễm điện có khả năng hút các vật nhỏ nhẹ."
    },
    {
      "id": "ladv-6",
      "topicKey": "klr-ap-suat",
      "level": "Vận dụng cao",
      "type": "Tự luận",
      "isOpenEnded": true,
      "question": "Giải thích vì sao khi đóng đinh vào tường gỗ, người ta làm mũi đinh thật nhọn, còn xe tăng nặng hàng chục tấn lại phải lắp bản xích rộng thay cho bánh lốp hẹp.",
      "hints": [
        "Liên hệ công thức áp suất $p = \\frac{F}{S}$ theo hai mục đích ngược nhau: cần tăng áp suất vs cần giảm áp suất."
      ],
      "solution": "Bài mẫu: Theo công thức $p = F/S$, với cùng lực tác dụng $F$, diện tích tiếp xúc $S$ càng nhỏ thì áp suất $p$ càng lớn (làm mũi đinh nhọn để $S$ nhỏ, dễ tạo áp suất cực lớn xuyên qua gỗ); ngược lại xe tăng quá nặng cần bản xích có $S$ thật lớn để giảm áp suất xuống mặt đất, giúp xe không bị lún lầy."
    }
  ]
};
