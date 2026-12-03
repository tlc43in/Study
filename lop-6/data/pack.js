window.APP_PACK = {
  "appId": "studyai-lop6-kntt",
  "appName": "StudyAI Lớp 6 – Kết Nối Tri Thức",
  "shortName": "StudyAI 6",
  "grade": 6,
  "bookSeries": "Kết nối tri thức",
  "themeColor": "#0284c7",
  "subjects": [
    {
      "id": "toan6",
      "name": "Toán học 6",
      "icon": "📐",
      "subtitle": "Số tự nhiên, Số nguyên, Phân số & Hình học trực quan",
      "accent": "#2563eb",
      "lang": "vi",
      "curriculum": [
        {
          "id": "t6-c1",
          "week": "Tuần 1 – 12",
          "title": "Chương 1 & 2: Tập hợp, Lũy thừa & Tính chia hết",
          "topicKey": "so-tu-nhien",
          "description": "Tập hợp, lũy thừa, dấu hiệu chia hết, số nguyên tố, ƯCLN và BCNN.",
          "lessons": [
            {
              "id": "t6-b1",
              "title": "Bài 1: Tập hợp & Lũy thừa với số mũ tự nhiên",
              "objectives": [
                "Viết được tập hợp bằng cách liệt kê phần tử và chỉ ra tính chất đặc trưng.",
                "Thực hiện đúng phép nhân, chia hai lũy thừa cùng cơ số."
              ],
              "coreKnowledge": [
                "<strong>Tập hợp:</strong> Kí hiệu thuộc ($\\in$) và không thuộc ($\\notin$). Ví dụ $A = \\{0; 1; 2; 3\\}$.",
                "<strong>Lũy thừa bậc $n$ của $a$:</strong> $a^n = a \\cdot a \\cdot \\dots \\cdot a$ ($n$ thừa số $a$).",
                "<strong>Quy tắc:</strong> $a^m \\cdot a^n = a^{m+n}$; $a^m : a^n = a^{m-n}$ ($a \\ne 0, m \\ge n$); $a^0 = 1$ ($a \\ne 0$)."
              ],
              "realLife": "Số lượng vi khuẩn phân đôi sau mỗi giờ tăng theo lũy thừa của 2: $2^1, 2^2, 2^3, \\dots$",
              "simpleExplain": "Lũy thừa là cách viết gọn phép nhân nhiều số giống nhau, giống như $2^3$ chỉ là viết gọn của $2 \\times 2 \\times 2 = 8$.",
              "advancedAnalysis": "Quy ước $a^0 = 1$ với mọi $a \\ne 0$ giúp công thức chia lũy thừa cùng cơ số đúng cả khi $m = n$.",
              "quickCheck": {
                "question": "Kết quả của phép tính $3^4 \\cdot 3^2$ viết dưới dạng một lũy thừa là:",
                "options": [
                  "$3^8$",
                  "$3^6$",
                  "$9^6$",
                  "$3^2$"
                ],
                "answerIndex": 1,
                "explain": "Giữ nguyên cơ số 3 và cộng hai số mũ: $4 + 2 = 6 \\Rightarrow 3^6$."
              }
            },
            {
              "id": "t6-b2",
              "title": "Bài 2: Số nguyên tố, ƯCLN và BCNN",
              "objectives": [
                "Phân tích được một hợp số ra thừa số nguyên tố.",
                "Tìm được ƯCLN và BCNN để giải bài toán chia đều hoặc gặp nhau định kỳ."
              ],
              "coreKnowledge": [
                "<strong>Số nguyên tố:</strong> Số tự nhiên lớn hơn 1, chỉ có hai ước là 1 và chính nó ($2, 3, 5, 7, 11, \\dots$).",
                "<strong>Tìm ƯCLN:</strong> Chọn các thừa số nguyên tố <strong>chung</strong> với số mũ <strong>nhỏ nhất</strong>.",
                "<strong>Tìm BCNN:</strong> Chọn các thừa số nguyên tố <strong>chung và riêng</strong> với số mũ <strong>lớn nhất</strong>."
              ],
              "realLife": "Chia đều 24 bút và 36 vở thành nhiều phần thưởng nhất (dùng ƯCLN); tìm ngày hai bạn cùng trực nhật lại (dùng BCNN).",
              "simpleExplain": "ƯCLN lấy phần CHUNG nhỏ nhất để chia đều; BCNN lấy TẤT CẢ lớn nhất để tìm bội chung nhỏ nhất.",
              "advancedAnalysis": "Với hai số $a, b$ bất kỳ luôn có: $a \\cdot b = \\text{ƯCLN}(a,b) \\cdot \\text{BCNN}(a,b)$.",
              "quickCheck": {
                "question": "ƯCLN$(18, 24)$ bằng bao nhiêu?",
                "options": [
                  "12",
                  "72",
                  "3",
                  "6"
                ],
                "answerIndex": 3,
                "explain": "$18 = 2 \\cdot 3^2$ và $24 = 2^3 \\cdot 3 \\Rightarrow \\text{ƯCLN}(18, 24) = 2 \\cdot 3 = 6$."
              }
            }
          ]
        },
        {
          "id": "t6-c2",
          "week": "Tuần 13 – 24",
          "title": "Chương 3 & 4: Số nguyên & Hình học trực quan",
          "topicKey": "so-nguyen-hinh-hoc",
          "description": "Cộng trừ nhân chia số nguyên, quy tắc dấu ngoặc và chu vi, diện tích các hình phẳng.",
          "lessons": [
            {
              "id": "t6-b3",
              "title": "Bài 3: Phép tính với Số nguyên & Quy tắc dấu ngoặc",
              "objectives": [
                "Thực hiện đúng phép cộng, trừ, nhân, chia hai số nguyên.",
                "Áp dụng đúng quy tắc dấu ngoặc khi bỏ ngoặc có dấu $+$ hoặc $-$ đằng trước."
              ],
              "coreKnowledge": [
                "<strong>Nhân hai số nguyên:</strong> Cùng dấu ra dương ($+$), khác dấu ra âm ($-$).",
                "<strong>Quy tắc dấu ngoặc:</strong> Trước ngoặc là dấu $+$ giữ nguyên dấu bên trong; trước ngoặc là dấu $-$ phải <strong>đổi dấu</strong> tất cả các số hạng trong ngoặc."
              ],
              "realLife": "Biểu diễn nhiệt độ dưới $0^\\circ\\text{C}$ (ví dụ $-5^\\circ\\text{C}$) hoặc độ sâu dưới mực nước biển ($-200\\text{ m}$).",
              "simpleExplain": "Dấu trừ đứng trước ngoặc giống như phép 'lật ngược': dương thành âm, âm thành dương.",
              "advancedAnalysis": "Áp dụng quy tắc chuyển vế: Khi chuyển một số hạng từ vế này sang vế kia của đẳng thức, phải đổi dấu số hạng đó.",
              "quickCheck": {
                "question": "Giá trị của biểu thức $(-12) + (-8) - (-5)$ là:",
                "options": [
                  "$-25$",
                  "$15$",
                  "$-15$",
                  "$-5$"
                ],
                "answerIndex": 2,
                "explain": "$(-12) + (-8) + 5 = -20 + 5 = -15$."
              }
            },
            {
              "id": "t6-b4",
              "title": "Bài 4: Chu vi, Diện tích Hình bình hành, Hình thoi, Hình thang cân",
              "objectives": [
                "Nhận biết đặc điểm và tính được chu vi, diện tích các hình phẳng quen thuộc.",
                "Vận dụng tính diện tích mảnh đất, sân chơi trong thực tế."
              ],
              "coreKnowledge": [
                "<strong>Hình bình hành:</strong> $S = a \\cdot h$ (đáy nhân chiều cao).",
                "<strong>Hình thoi:</strong> $S = \\frac{1}{2} \\cdot m \\cdot n$ (nửa tích hai đường chéo).",
                "<strong>Hình thang cân:</strong> $S = \\frac{(a + b) \\cdot h}{2}$ (tổng hai đáy nhân chiều cao chia 2)."
              ],
              "realLife": "Tính diện tích viên gạch lát nền hình thoi hoặc khu vườn hình thang.",
              "simpleExplain": "Hình bình hành cắt ghép lại thành hình chữ nhật nên diện tích vẫn là đáy nhân chiều cao.",
              "advancedAnalysis": "Đơn vị của các kích thước phải đồng nhất trước khi nhân tính diện tích.",
              "quickCheck": {
                "question": "Một hình thoi có độ dài hai đường chéo là $8\\text{ cm}$ và $10\\text{ cm}$. Diện tích hình thoi là:",
                "options": [
                  "$40\\text{ cm}^2$",
                  "$18\\text{ cm}^2$",
                  "$36\\text{ cm}^2$",
                  "$80\\text{ cm}^2$"
                ],
                "answerIndex": 0,
                "explain": "$S = \\frac{1}{2} \\cdot 8 \\cdot 10 = 40\\text{ cm}^2$."
              }
            }
          ]
        },
        {
          "id": "t6-c3",
          "week": "Tuần 25 – 35",
          "title": "Chương 6, 7 & 9: Phân số, Số thập phân & Xác suất thực nghiệm",
          "topicKey": "phan-so-xac-suat-6",
          "description": "So sánh và phép tính phân số, số thập phân, tỉ số phần trăm và xác suất thực nghiệm.",
          "lessons": [
            {
              "id": "t6-b5",
              "title": "Bài 5: Phân số, Số thập phân & Hai bài toán về phân số",
              "objectives": [
                "Tìm giá trị phân số của một số cho trước và tìm một số biết giá trị phân số của nó."
              ],
              "coreKnowledge": [
                "<strong>Tìm $\\frac{m}{n}$ của $a$:</strong> Lấy $a \\cdot \\frac{m}{n}$.",
                "<strong>Tìm một số biết $\\frac{m}{n}$ của nó bằng $b$:</strong> Lấy $b : \\frac{m}{n}$."
              ],
              "realLife": "Tính số tiền được giảm khi một chiếc cặp giá $300.000$ đồng giảm $20\\%$.",
              "simpleExplain": "Muốn tìm phân số của một số thì NHÂN; muốn tìm số ban đầu khi biết một phần của nó thì CHIA!",
              "advancedAnalysis": "Xác suất thực nghiệm của sự kiện $A$ trong $n$ lần thử là $\\frac{k}{n}$ (với $k$ là số lần xảy ra $A$).",
              "quickCheck": {
                "question": "$\\frac{3}{4}$ của $20$ bằng bao nhiêu?",
                "options": [
                  "12",
                  "16",
                  "15",
                  "25"
                ],
                "answerIndex": 2,
                "explain": "$20 \\cdot \\frac{3}{4} = 15$."
              }
            },
            {
              "id": "t6-b6",
              "title": "Bài 6: Hình có trục đối xứng, Tâm đối xứng & Xác suất thực nghiệm",
              "objectives": [
                "Nhận biết hình có trục đối xứng, tâm đối xứng trong tự nhiên và hình học."
              ],
              "coreKnowledge": [
                "<strong>Trục đối xứng:</strong> Đường thẳng chia hình thành hai nửa gấp lại trùng khít lên nhau (hình thang cân, hình chữ nhật, hình thoi).",
                "<strong>Tâm đối xứng:</strong> Điểm O ở giữa sao cho quay $180^\\circ$ hình trùng với chính nó (hình bình hành, hình chữ nhật, hình thoi, hình tròn)."
              ],
              "realLife": "Cánh bướm, chiếc lá có trục đối xứng; chong chóng có tâm đối xứng.",
              "simpleExplain": "Hình chữ nhật vừa có trục đối xứng vừa có tâm đối xứng; hình bình hành chỉ có tâm đối xứng!",
              "advancedAnalysis": "Đường tròn có vô số trục đối xứng (mọi đường thẳng đi qua tâm).",
              "quickCheck": {
                "question": "Hình nào sau đây có TÂM ĐỐI XỨNG nhưng KHÔNG có trục đối xứng?",
                "options": [
                  "Hình chữ nhật",
                  "Hình bình hành (không đặc biệt)",
                  "Hình thoi",
                  "Hình vuông"
                ],
                "answerIndex": 1,
                "explain": "Hình bình hành tổng quát có tâm đối xứng là giao điểm 2 đường chéo, nhưng không có trục đối xứng."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-power6",
          "title": "Máy tính Lũy thừa $a^n$",
          "template": "formulaLab",
          "goal": "Khám phá tốc độ tăng nhanh của lũy thừa $a^n$ khi thay đổi cơ số $a$ và số mũ $n$.",
          "data": {
            "params": [
              {
                "key": "a",
                "label": "Cơ số a",
                "min": 1,
                "max": 6,
                "step": 1,
                "default": 2
              },
              {
                "key": "n",
                "label": "Số mũ n",
                "min": 0,
                "max": 8,
                "step": 1,
                "default": 3
              }
            ],
            "formulaDesc": "$a^n = \\text{tích của } n \\text{ thừa số } a$ ($a^0 = 1$)",
            "evalExpr": "Math.pow(a, n)",
            "unit": ""
          }
        },
        {
          "id": "sim-order6",
          "title": "Sắp xếp thứ tự thực hiện phép tính",
          "template": "orderMatch",
          "goal": "Ghi nhớ đúng thứ tự ưu tiên khi tính giá trị biểu thức số tự nhiên.",
          "data": {
            "items": [
              "1. Tính trong ngoặc ( ) → [ ] → { }",
              "2. Thực hiện phép nâng lên lũy thừa",
              "3. Thực hiện Nhân và Chia từ trái sang phải",
              "4. Thực hiện Cộng và Trừ từ trái sang phải"
            ]
          }
        },
        {
          "id": "sim-int6",
          "title": "Thẻ ghi nhớ Quy tắc Số nguyên & Hình học",
          "template": "flashcards",
          "goal": "Ôn nhanh quy tắc dấu và công thức diện tích lớp 6.",
          "data": {
            "cards": [
              {
                "front": "Nhân hai số nguyên âm: $(-a) \\cdot (-b)$",
                "back": "Ra số nguyên DƯƠNG: $+ (a \\cdot b)$"
              },
              {
                "front": "Bỏ ngoặc có dấu trừ: $-(a - b + c)$",
                "back": "Đổi dấu tất cả: $-a + b - c$"
              },
              {
                "front": "Diện tích hình thoi (2 đường chéo $m, n$)",
                "back": "$S = \\frac{m \\cdot n}{2}$"
              }
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "t6-ex1",
          "topicKey": "so-tu-nhien",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Cho tập hợp $M = \\{2; 4; 6; 8\\}$. Khẳng định nào sau đây là ĐÚNG?",
          "options": [
            "$5 \\in M$",
            "$2 \\notin M$",
            "$8 \\notin M$",
            "$4 \\in M$"
          ],
          "answer": 3,
          "hints": [
            "Đọc các phần tử được liệt kê trong tập hợp M.",
            "Số 4 có mặt trong danh sách {2; 4; 6; 8}."
          ],
          "solution": "Phần tử 4 nằm trong tập hợp M nên $4 \\in M$."
        },
        {
          "id": "t6-ex2",
          "topicKey": "so-tu-nhien",
          "level": "Thông hiểu",
          "type": "Điền đáp án",
          "question": "Tính giá trị biểu thức: $2^3 + 3 \\cdot 5 =$ ____",
          "accepts": [
            "23"
          ],
          "hints": [
            "Tính lũy thừa $2^3 = 8$ trước.",
            "Tính phép nhân $3 \\cdot 5 = 15$, rồi cộng $8 + 15$."
          ],
          "solution": "$2^3 + 3 \\cdot 5 = 8 + 15 = 23$."
        },
        {
          "id": "t6-ex3",
          "topicKey": "so-tu-nhien",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "BCNN$(12, 18)$ bằng bao nhiêu?",
          "options": [
            "36",
            "6",
            "24",
            "72"
          ],
          "answer": 0,
          "hints": [
            "$12 = 2^2 \\cdot 3$; $18 = 2 \\cdot 3^2$.",
            "Chọn thừa số chung với số mũ lớn nhất: $2^2 \\cdot 3^2$."
          ],
          "solution": "$\\text{BCNN}(12, 18) = 2^2 \\cdot 3^2 = 4 \\cdot 9 = 36$."
        },
        {
          "id": "t6-ex4",
          "topicKey": "so-nguyen-hinh-hoc",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "Kết quả của phép tính $(-15) \\cdot 4 + 20$ là:",
          "options": [
            "$80$",
            "$-40$",
            "$40$",
            "$-80$"
          ],
          "answer": 1,
          "hints": [
            "Thực hiện phép nhân trước: $(-15) \\cdot 4 = -60$.",
            "Tính $-60 + 20$."
          ],
          "solution": "$(-15) \\cdot 4 + 20 = -60 + 20 = -40$."
        },
        {
          "id": "t6-ex5",
          "topicKey": "so-nguyen-hinh-hoc",
          "level": "Vận dụng",
          "type": "Điền đáp án",
          "question": "Một hình thang cân có hai đáy dài $6\\text{ cm}$ và $10\\text{ cm}$, chiều cao $5\\text{ cm}$. Diện tích hình thang là bao nhiêu $\\text{cm}^2$?",
          "accepts": [
            "40",
            "40 cm2",
            "40cm2"
          ],
          "hints": [
            "Công thức: $S = (a + b) \\cdot h : 2$.",
            "Tính $(6 + 10) \\cdot 5 : 2$."
          ],
          "solution": "$S = (6 + 10) \\cdot 5 : 2 = 16 \\cdot 5 : 2 = 40\\text{ cm}^2$."
        },
        {
          "id": "t6-ex6",
          "topicKey": "phan-so-xac-suat-6",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Tung một đồng xu 20 lần thấy có 9 lần xuất hiện mặt Sấp. Xác suất thực nghiệm xuất hiện mặt Sấp là:",
          "options": [
            "$\\frac{1}{2}$",
            "$\\frac{11}{20}$",
            "$\\frac{9}{11}$",
            "$\\frac{9}{20}$"
          ],
          "answer": 3,
          "hints": [
            "Số lần xuất hiện chia cho tổng số lần tung.",
            "9 / 20."
          ],
          "solution": "Xác suất thực nghiệm $= \\frac{9}{20}$."
        }
      ],
      "exams": [
        {
          "id": "t6-15p",
          "title": "Kiểm tra 15 phút – Toán học 6 (KNTT)",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "t6-ex1",
            "t6-ex2",
            "t6-ex3",
            "t6-ex4",
            "t6-ex5",
            "t6-ex6"
          ]
        },
        {
          "id": "t6-hk",
          "title": "Đề tổng hợp Toán 6 – Học kỳ & Nâng cao",
          "mode": "Tổng hợp",
          "durationMin": 45,
          "questions": [
            "t6-ex1",
            "t6-ex2",
            "t6-ex3",
            "t6-ex4",
            "t6-ex5",
            "t6-adv1",
            "t6-adv2"
          ]
        }
      ],
      "advanced": {
        "enabled": true,
        "exercises": [
          {
            "id": "t6-adv1",
            "topicKey": "so-tu-nhien",
            "level": "Vận dụng cao",
            "type": "Trắc nghiệm",
            "question": "Tìm số tự nhiên $x$ nhỏ nhất khác 0 sao cho $x$ chia hết cho cả $12$, $15$ và $18$:",
            "options": [
              "360",
              "90",
              "180",
              "60"
            ],
            "answer": 2,
            "hints": [
              "Số nhỏ nhất khác 0 chia hết cho 12, 15, 18 chính là BCNN(12, 15, 18).",
              "Phân tích: $12 = 2^2 \\cdot 3$; $15 = 3 \\cdot 5$; $18 = 2 \\cdot 3^2$."
            ],
            "solution": "$\\text{BCNN}(12, 15, 18) = 2^2 \\cdot 3^2 \\cdot 5 = 4 \\cdot 9 \\cdot 5 = 180$."
          },
          {
            "id": "t6-adv2",
            "topicKey": "so-nguyen-hinh-hoc",
            "level": "Vận dụng cao",
            "type": "Điền đáp án",
            "question": "Tìm số nguyên $x$ biết $2x - (-10) = 4$. Nhập giá trị của $x$:",
            "accepts": [
              "-3"
            ],
            "hints": [
              "$2x - (-10) = 2x + 10 = 4$.",
              "Chuyển $+10$ sang vế phải: $2x = 4 - 10 = -6$."
            ],
            "solution": "$2x + 10 = 4 \\Rightarrow 2x = -6 \\Rightarrow x = -3$."
          }
        ]
      }
    },
    {
      "id": "nguvan6",
      "name": "Ngữ văn 6",
      "icon": "📖",
      "subtitle": "Truyền thuyết, Cổ tích, Thơ lục bát & Tiếng Việt",
      "accent": "#ea580c",
      "lang": "vi",
      "curriculum": [
        {
          "id": "nv6-c1",
          "week": "Tuần 1 – 18",
          "title": "Chủ điểm 1: Truyền thuyết, Cổ tích & Thơ lục bát",
          "topicKey": "the-loai-van-hoc-6",
          "description": "Đặc trưng truyền thuyết (Thánh Gióng), cổ tích (Thạch Sanh) và luật thơ lục bát.",
          "lessons": [
            {
              "id": "nv6-b1",
              "title": "Bài 1: Truyền thuyết & Cổ tích (Thánh Gióng, Thạch Sanh)",
              "objectives": [
                "Phân biệt được đặc điểm cốt lõi của truyện truyền thuyết và truyện cổ tích.",
                "Nêu được ý nghĩa các chi tiết kì ảo trong văn bản."
              ],
              "coreKnowledge": [
                "<strong>Truyền thuyết:</strong> Kể về các nhân vật, sự kiện lịch sử thời quá khứ có yếu tố kì ảo (ví dụ: <em>Thánh Gióng, Sự tích Hồ Gươm</em>).",
                "<strong>Truyện cổ tích:</strong> Kể về cuộc đời của các kiểu nhân vật (dũng sĩ, người mồ côi, thông minh...), thể hiện ước mơ công bằng 'ở hiền gặp lành'."
              ],
              "realLife": "Hội Gióng ở đền Phù Đổng và đền Sóc là di sản văn hóa gắn với truyền thuyết Thánh Gióng.",
              "simpleExplain": "Truyền thuyết gắn với lịch sử dựng nước và giữ nước; cổ tích kể về số phận con người và ước mơ cái thiện thắng cái ác.",
              "advancedAnalysis": "Chi tiết kì ảo trong truyền thuyết vừa tô đậm sức mạnh nhân vật vừa thể hiện niềm tự hào của nhân dân.",
              "quickCheck": {
                "question": "Điểm khác biệt rõ nhất giữa truyền thuyết và truyện cổ tích là:",
                "options": [
                  "Truyền thuyết thường gắn với nhân vật, sự kiện lịch sử",
                  "Truyền thuyết không có yếu tố kì ảo",
                  "Cổ tích luôn kể về các vị vua có thật",
                  "Truyền thuyết được viết bằng thơ lục bát"
                ],
                "answerIndex": 0,
                "explain": "Truyền thuyết luôn có cơ sở lịch sử (nhân vật, địa danh, sự kiện lịch sử)."
              }
            },
            {
              "id": "nv6-b2",
              "title": "Bài 2: Biện pháp tu từ Ẩn dụ, Hoán dụ & Từ đơn, Từ phức",
              "objectives": [
                "Phân biệt được từ đơn, từ ghép và từ láy.",
                "Nhận biết và phân tích tác dụng của ẩn dụ và hoán dụ."
              ],
              "coreKnowledge": [
                "<strong>Từ phức:</strong> Gồm <strong>từ ghép</strong> (ghép các tiếng có quan hệ về nghĩa) và <strong>từ láy</strong> (phối hợp âm đầu hoặc vần).",
                "<strong>Ẩn dụ:</strong> Gọi tên sự vật này bằng tên sự vật khác dựa trên nét <strong>tương đồng</strong> (giống nhau).",
                "<strong>Hoán dụ:</strong> Gọi tên sự vật này bằng tên sự vật khác dựa trên quan hệ <strong>gần gũi</strong> (bộ phận – toàn thể, vật chứa – vật bị chứa)."
              ],
              "realLife": "Trong câu 'Áo chàm đưa buổi phân li', 'áo chàm' là hoán dụ chỉ đồng bào Việt Bắc mặc áo chàm.",
              "simpleExplain": "Ẩn dụ giống như so sánh ngầm (vì giống nhau), còn hoán dụ lấy cái đi liền bên cạnh (bộ phận đại diện cho cả người/vật).",
              "advancedAnalysis": "Ẩn dụ chuyển đổi cảm giác (như 'nắng giòn tan') kết hợp cảm nhận của nhiều giác quan.",
              "quickCheck": {
                "question": "Từ nào dưới đây là TỪ LÁY?",
                "options": [
                  "máy móc",
                  "bút bi",
                  "lung linh",
                  "xe đạp"
                ],
                "answerIndex": 2,
                "explain": "'lung linh' lặp lại phụ âm đầu 'l' và chỉ một tiếng có nghĩa rõ, là từ láy."
              }
            },
            {
              "id": "nv6-b3",
              "title": "Bài 3: Truyện đồng thoại (Dế Mèn phiêu lưu ký) & Mở rộng thành phần câu",
              "objectives": [
                "Hiểu đặc điểm truyện đồng thoại (nhân vật loài vật được nhân hóa).",
                "Biết mở rộng thành phần chính của câu bằng cụm từ."
              ],
              "coreKnowledge": [
                "<strong>Truyện đồng thoại:</strong> Viết cho thiếu nhi, nhân vật thường là loài vật mang tính cách con người.",
                "<strong>Mở rộng thành phần chính:</strong> Dùng cụm danh từ, cụm động từ, cụm tính từ làm chủ ngữ/vị ngữ để câu chi tiết hơn."
              ],
              "realLife": "Đọc 'Dế Mèn phiêu lưu ký' của Tô Hoài giúp rút ra bài học tránh thói kiêu căng, xốc nổi.",
              "simpleExplain": "Thay vì viết 'Gió thổi', mở rộng thành 'Những cơn gió mùa thu thổi nhè nhẹ' giúp câu văn giàu hình ảnh hơn.",
              "advancedAnalysis": "Phân biệt danh từ trung tâm và các phụ ngữ trước/sau trong cụm danh từ.",
              "quickCheck": {
                "question": "Tác giả của truyện đồng thoại nổi tiếng 'Dế Mèn phiêu lưu ký' là ai?",
                "options": [
                  "Nam Cao",
                  "Tô Hoài",
                  "Xuân Quỳnh",
                  "Nguyễn Nhật Ánh"
                ],
                "answerIndex": 1,
                "explain": "Nhà văn Tô Hoài là tác giả của 'Dế Mèn phiêu lưu ký'."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-nv6-cards",
          "title": "Phân biệt Biện pháp tu từ Ngữ văn 6",
          "template": "hotspotCards",
          "goal": "Bấm vào từng biện pháp tu từ để xem dấu hiệu và ví dụ.",
          "data": {
            "cards": [
              {
                "icon": "✨",
                "title": "So sánh",
                "detail": "Đối chiếu hai sự vật có nét tương đồng (có từ 'như', 'là', 'tựa')."
              },
              {
                "icon": "🌿",
                "title": "Nhân hóa",
                "detail": "Gọi hoặc tả vật, cây cối bằng những từ ngữ vốn dùng cho con người."
              },
              {
                "icon": "🔍",
                "title": "Ẩn dụ",
                "detail": "So sánh ngầm dựa trên nét tương đồng. VD: 'Người Cha mái tóc bạc' (chỉ Bác Hồ)."
              },
              {
                "icon": "🧩",
                "title": "Hoán dụ",
                "detail": "Dựa trên quan hệ gần gũi. VD: 'Bàn tay ta làm nên tất cả' (bộ phận chỉ con người)."
              }
            ]
          }
        },
        {
          "id": "sim-nv6-order",
          "title": "Quy trình viết bài văn kể lại một trải nghiệm",
          "template": "orderMatch",
          "goal": "Xếp đúng thứ tự 4 bước viết bài văn tự sự ngôi thứ nhất.",
          "data": {
            "items": [
              "1. Mở bài: Giới thiệu trải nghiệm đáng nhớ (thời gian, địa điểm, người tham gia)",
              "2. Thân bài (phần 1): Kể diễn biến sự việc theo trình tự thời gian",
              "3. Thân bài (phần 2): Nêu cao trào, cảm xúc và suy nghĩ khi sự việc xảy ra",
              "4. Kết bài: Khẳng định ý nghĩa của trải nghiệm và bài học rút ra"
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "nv6-ex1",
          "topicKey": "the-loai-van-hoc-6",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Thể thơ lục bát truyền thống của Việt Nam có số tiếng mỗi cặp câu là:",
          "options": [
            "6 tiếng và 7 tiếng",
            "5 tiếng và 7 tiếng",
            "7 tiếng và 8 tiếng",
            "6 tiếng và 8 tiếng"
          ],
          "answer": 3,
          "hints": [
            "'Lục' là 6, 'bát' là 8.",
            "Dòng trên 6 tiếng, dòng dưới 8 tiếng."
          ],
          "solution": "Thể thơ lục bát gồm cặp câu 6 tiếng (lục) và 8 tiếng (bát) xen kẽ nhau."
        },
        {
          "id": "nv6-ex2",
          "topicKey": "the-loai-van-hoc-6",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Trong câu thơ 'Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ', cụm từ 'mặt trời trong lăng' sử dụng biện pháp gì?",
          "options": [
            "Ẩn dụ",
            "Hoán dụ",
            "Liệt kê",
            "Nói quá"
          ],
          "answer": 0,
          "hints": [
            "Hình ảnh 'mặt trời trong lăng' ví với Bác Hồ vì Bác tỏa sáng soi đường cho dân tộc.",
            "Hai đối tượng có nét tương đồng với nhau."
          ],
          "solution": "'mặt trời trong lăng' là ẩn dụ ca ngợi công lao và ánh sáng tư tưởng của Bác Hồ."
        },
        {
          "id": "nv6-ex3",
          "topicKey": "the-loai-van-hoc-6",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Trong các từ sau, từ nào là THÀNH NGỮ?",
          "options": [
            "Sách vở",
            "Uống nước nhớ nguồn",
            "Chăm chỉ",
            "Mênh mông"
          ],
          "answer": 1,
          "hints": [
            "Cụm từ cố định có nghĩa bóng sâu sắc.",
            "Uống nước nhớ nguồn."
          ],
          "solution": "'Uống nước nhớ nguồn' là thành ngữ nói về lòng biết ơn."
        },
        {
          "id": "nv6-ex4",
          "topicKey": "the-loai-van-hoc-6",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Dấu chấm phẩy (;) thường dùng để làm gì trong câu văn?",
          "options": [
            "Kết thúc câu hỏi",
            "Mở đầu lời thoại",
            "Bộc lộ cảm xúc",
            "Đánh dấu ranh giới giữa các vế câu ghép phức tạp hoặc các bộ phận liệt kê lớn"
          ],
          "answer": 3,
          "hints": [
            "Mạnh hơn dấu phẩy nhưng chưa hết câu.",
            "Ngăn cách các vế/bộ phận liệt kê lớn."
          ],
          "solution": "Dấu chấm phẩy phân tách các vế câu ghép hoặc các ý liệt kê phức tạp."
        },
        {
          "id": "nv6-ex5",
          "topicKey": "the-loai-van-hoc-6",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "Câu 'Áo nâu liền với áo xanh / Nông thôn cùng với thị thành đứng lên' sử dụng biện pháp tu từ nào ở 'áo nâu', 'áo xanh'?",
          "options": [
            "So sánh",
            "Nói quá",
            "Hoán dụ",
            "Điệp từ"
          ],
          "answer": 2,
          "hints": [
            "Lấy trang phục đặc trưng để chỉ tầng lớp người lao động (nông dân, công nhân).",
            "Hoán dụ."
          ],
          "solution": "'Áo nâu', 'áo xanh' là hoán dụ chỉ người nông dân và công nhân."
        }
      ],
      "exams": [
        {
          "id": "nv6-15p",
          "title": "Kiểm tra 15 phút – Ngữ văn 6",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "nv6-ex1",
            "nv6-ex2",
            "nv6-ex3",
            "nv6-ex4",
            "nv6-ex5"
          ]
        }
      ],
      "advanced": {
        "enabled": true,
        "exercises": [
          {
            "id": "nv6-adv1",
            "topicKey": "the-loai-van-hoc-6",
            "level": "Vận dụng cao",
            "type": "Trắc nghiệm",
            "question": "Từ 'nhà cửa' thuộc loại từ nào?",
            "options": [
              "Từ ghép đẳng lập",
              "Từ ghép chính phụ",
              "Từ láy toàn bộ",
              "Từ đơn đa âm tiết"
            ],
            "answer": 0,
            "hints": [
              "'nhà' và 'cửa' đều có nghĩa và bình đẳng về mặt ngữ pháp.",
              "Ghép hai tiếng bình đẳng nhau tạo thành từ ghép đẳng lập."
            ],
            "solution": "'nhà cửa' là từ ghép đẳng lập vì hai tiếng có vai trò ngang hàng nhau."
          }
        ]
      }
    },
    {
      "id": "tienganh6",
      "name": "Tiếng Anh 6",
      "icon": "🌍",
      "subtitle": "Global Success (Units 1–12) – Ngữ pháp & Giao tiếp",
      "accent": "#0d9488",
      "lang": "en",
      "curriculum": [
        {
          "id": "e6-c1",
          "week": "Units 1 – 6",
          "title": "Module 1 (Global Success U1–U6): School, House & Neighbourhood",
          "topicKey": "grammar-u1-u6",
          "description": "Hiện tại đơn, Hiện tại tiếp diễn, Sở hữu cách, So sánh hơn và Should/Shouldn't.",
          "lessons": [
            {
              "id": "e6-b1",
              "title": "Lesson 1: Present Simple & Present Continuous (U1–U3)",
              "objectives": [
                "Phân biệt cách dùng thì Hiện tại đơn (thói quen) và Hiện tại tiếp diễn (đang xảy ra).",
                "Dùng đúng trạng từ tần suất (always, usually, often, sometimes, never)."
              ],
              "coreKnowledge": [
                "<strong>Present Simple:</strong> $S + V(s/es)$ — dấu hiệu: <em>every day, always, usually, often</em>.",
                "<strong>Present Continuous:</strong> $S + am/is/are + V\\text{-ing}$ — dấu hiệu: <em>now, at the moment, Look!</em>."
              ],
              "realLife": "Kể thời khóa biểu đi học mỗi ngày (Present Simple) và tả bức ảnh bạn bè đang chơi (Present Continuous).",
              "simpleExplain": "Việc lặp đi lặp lại mỗi ngày dùng Hiện tại đơn; việc đang diễn ra ngay lúc nói dùng Hiện tại tiếp diễn (có V-ing).",
              "advancedAnalysis": "Động từ chỉ cảm xúc/nhận thức (like, love, know, want) thường không chia ở thì tiếp diễn.",
              "quickCheck": {
                "question": "Look! The boys ______ football in the schoolyard.",
                "options": [
                  "play",
                  "plays",
                  "are playing",
                  "is playing"
                ],
                "answerIndex": 2,
                "explain": "Có dấu hiệu 'Look!' (hành động đang diễn ra) và chủ ngữ số nhiều 'The boys' nên dùng 'are playing'."
              }
            },
            {
              "id": "e6-b3",
              "title": "Lesson 3: Comparatives & Should / Shouldn't (U4–U6)",
              "objectives": [
                "Dùng so sánh hơn với tính từ ngắn và tính từ dài.",
                "Đưa ra lời khuyên với 'should / shouldn't'."
              ],
              "coreKnowledge": [
                "<strong>So sánh hơn:</strong> Tính từ ngắn + <em>-er + than</em> (<em>taller than</em>); Tính từ dài: <em>more + adj + than</em> (<em>more modern than</em>).",
                "<strong>Lời khuyên:</strong> <em>You should help your parents at Tet.</em>"
              ],
              "realLife": "So sánh hai khu phố hoặc hai kỳ quan thiên nhiên Việt Nam.",
              "simpleExplain": "Tính từ 1 âm tiết thêm '-er', tính từ dài từ 2–3 âm tiết trở lên thêm 'more' đằng trước!",
              "advancedAnalysis": "Bất quy tắc: good -> better, bad -> worse.",
              "quickCheck": {
                "question": "Ho Chi Minh City is ______ than Hoi An.",
                "options": [
                  "modern",
                  "more modern",
                  "moderner",
                  "most modern"
                ],
                "answerIndex": 1,
                "explain": "'modern' là tính từ dài nên so sánh hơn là 'more modern than'."
              }
            }
          ]
        },
        {
          "id": "e6-c2",
          "week": "Units 7 – 12",
          "title": "Module 2 (Global Success U7–U12): Past Simple & Conditional Type 1",
          "topicKey": "grammar-u7-u12",
          "description": "Thì Quá khứ đơn, So sánh nhất, Câu điều kiện loại 1 và Tương lai đơn.",
          "lessons": [
            {
              "id": "e6-b2",
              "title": "Lesson 2: Past Simple & First Conditional (U8–U11)",
              "objectives": [
                "Chia đúng động từ ở thì Quá khứ đơn ($V_2/V\\text{-ed}$) với mốc thời gian quá khứ.",
                "Viết được câu điều kiện loại 1 về bảo vệ môi trường (If + Present Simple, S + will + V)."
              ],
              "coreKnowledge": [
                "<strong>Past Simple:</strong> $S + V_2/V\\text{-ed}$ (yesterday, last week, ago); phủ định dùng <em>didn't + V</em>.",
                "<strong>First Conditional:</strong> <em>If + S + V(s/es), S + will + V</em>. Ví dụ: <em>If we plant more trees, the air will be fresher.</em>"
              ],
              "realLife": "Kể lại kỳ nghỉ cuối tuần trước và đề xuất ý tưởng bảo vệ Trái Đất xanh hơn.",
              "simpleExplain": "Trong câu điều kiện loại 1, mệnh đề có 'If' luôn chia ở Hiện tại đơn, mệnh đề còn lại dùng 'will'.",
              "advancedAnalysis": "Lưu ý động từ bất quy tắc phổ biến lớp 6: go → went, see → saw, buy → bought, have → had.",
              "quickCheck": {
                "question": "If we ______ less electricity, we will help the environment.",
                "options": [
                  "used",
                  "will use",
                  "using",
                  "use"
                ],
                "answerIndex": 3,
                "explain": "Mệnh đề If của câu điều kiện loại 1 chia thì Hiện tại đơn: 'use'."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-e6-flash",
          "title": "Flashcards Ngữ pháp & Từ vựng Global Success 6",
          "template": "flashcards",
          "goal": "Ôn nhanh cặp động từ bất quy tắc và mẫu câu trọng tâm lớp 6.",
          "data": {
            "cards": [
              {
                "front": "go → (Past Simple)",
                "back": "went — 'I went to Da Nang last summer.'"
              },
              {
                "front": "Conditional Type 1",
                "back": "If + S + V(s/es), S + will + V"
              },
              {
                "front": "3Rs for environment",
                "back": "Reduce – Reuse – Recycle"
              }
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "e6-ex1",
          "topicKey": "grammar-u1-u6",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "My sister ______ to school by bike every morning.",
          "options": [
            "goes",
            "go",
            "is going",
            "went"
          ],
          "answer": 0,
          "hints": [
            "Dấu hiệu 'every morning' -> thì Hiện tại đơn.",
            "Chủ ngữ 'My sister' (số ít) -> động từ thêm '-es'."
          ],
          "solution": "'My sister' là ngôi thứ 3 số ít nên dùng 'goes'."
        },
        {
          "id": "e6-ex2",
          "topicKey": "grammar-u7-u12",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "We ______ a very interesting film on TV last night.",
          "options": [
            "watch",
            "watched",
            "are watching",
            "will watch"
          ],
          "answer": 1,
          "hints": [
            "Có mốc thời gian quá khứ 'last night'.",
            "Động từ có quy tắc thêm '-ed'."
          ],
          "solution": "'last night' đi với thì Quá khứ đơn -> 'watched'."
        },
        {
          "id": "e6-ex3",
          "topicKey": "grammar-u1-u6",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "There is a lamp ______ the desk and the bed.",
          "options": [
            "on",
            "next",
            "in",
            "between"
          ],
          "answer": 3,
          "hints": [
            "Đứng giữa hai vật dùng giới từ gì?",
            "between A and B."
          ],
          "solution": "'between ... and ...' nghĩa là ở giữa hai vật."
        },
        {
          "id": "e6-ex4",
          "topicKey": "grammar-u7-u12",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "At Tet, children ______ break things because people think it brings bad luck.",
          "options": [
            "should",
            "must",
            "shouldn't",
            "will"
          ],
          "answer": 2,
          "hints": [
            "Không nên làm vỡ đồ ngày Tết.",
            "shouldn't."
          ],
          "solution": "'shouldn't' nghĩa là không nên."
        },
        {
          "id": "e6-ex5",
          "topicKey": "grammar-u7-u12",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "______ do you watch TV? – Every evening.",
          "options": [
            "How often",
            "How many",
            "How long",
            "What"
          ],
          "answer": 0,
          "hints": [
            "Hỏi mức độ thường xuyên (Every evening).",
            "How often."
          ],
          "solution": "'How often' dùng để hỏi tần suất thực hiện hành động."
        }
      ],
      "exams": [
        {
          "id": "e6-15p",
          "title": "15-Minute Test – English 6 (Global Success)",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "e6-ex1",
            "e6-ex2",
            "e6-ex3",
            "e6-ex4",
            "e6-ex5"
          ]
        }
      ],
      "advanced": {
        "enabled": true,
        "exercises": [
          {
            "id": "e6-adv1",
            "topicKey": "grammar-u7-u12",
            "level": "Vận dụng cao",
            "type": "Trắc nghiệm",
            "question": "This river is ______ than that one, but the Amazon is the ______ river in the world.",
            "options": [
              "more long / most long",
              "long / longest",
              "longer / longest",
              "longest / longer"
            ],
            "answer": 2,
            "hints": [
              "Vế 1 có 'than' -> so sánh hơn (longer).",
              "Vế 2 có 'the ... in the world' -> so sánh nhất (longest)."
            ],
            "solution": "Tính từ ngắn 'long': so sánh hơn là 'longer', so sánh nhất là 'longest'."
          }
        ]
      }
    },
    {
      "id": "khtn6",
      "name": "Khoa học tự nhiên 6",
      "icon": "🔬",
      "subtitle": "Các phép đo, Chất, Tế bào, Lực & Năng lượng",
      "accent": "#059669",
      "lang": "vi",
      "curriculum": [
        {
          "id": "khtn6-c1",
          "week": "Tuần 1 – 16",
          "title": "Chương 1 & 2: Các phép đo & Chất quanh ta",
          "topicKey": "phep-do",
          "description": "Đo chiều dài, khối lượng, thời gian, nhiệt độ và các thể của chất.",
          "lessons": [
            {
              "id": "khtn6-b1",
              "title": "Bài 1: Đo chiều dài, khối lượng và nhiệt độ",
              "objectives": [
                "Nắm được đơn vị đo chuẩn SI của chiều dài (m), khối lượng (kg), thời gian (s).",
                "Biết chọn đúng dụng cụ đo và xác định GHĐ, ĐCNN."
              ],
              "coreKnowledge": [
                "<strong>Chiều dài:</strong> Đơn vị cơ bản là mét (m); dụng cụ đo là thước.",
                "<strong>Khối lượng:</strong> Đơn vị cơ bản là kilôgam (kg); dụng cụ đo là cân.",
                "<strong>Nhiệt độ:</strong> Thang nhiệt độ Celsius ($^\\circ\\text{C}$); thân nhiệt người bình thường khoảng $37^\\circ\\text{C}$."
              ],
              "realLife": "Dùng nhiệt kế y tế để kiểm tra khi bị sốt; dùng cân đồng hồ khi mua thực phẩm.",
              "simpleExplain": "Trước khi đo bất kỳ vật gì, ta luôn ước lượng trước rồi chọn thước hoặc cân có giới hạn đo phù hợp.",
              "advancedAnalysis": "Độ chia nhỏ nhất (ĐCNN) là khoảng cách giữa hai vạch chia liên tiếp trên dụng cụ đo.",
              "quickCheck": {
                "question": "Đơn vị đo khối lượng chuẩn trong hệ SI là:",
                "options": [
                  "Mét (m)",
                  "Kilôgam (kg)",
                  "Giây (s)",
                  "Độ C (°C)"
                ],
                "answerIndex": 1,
                "explain": "Đơn vị chuẩn của khối lượng trong hệ SI là kilôgam (kg)."
              }
            }
          ]
        },
        {
          "id": "khtn6-c2",
          "week": "Tuần 17 – 35",
          "title": "Chương 3 & 4: Tế bào, Đa dạng sinh học & Lực",
          "topicKey": "te-bao-luc",
          "description": "Cấu tạo tế bào, phân loại sinh vật, lực tiếp xúc, lực không tiếp xúc và trọng lượng.",
          "lessons": [
            {
              "id": "khtn6-b2",
              "title": "Bài 2: Tế bào, Lực và Trọng lượng",
              "objectives": [
                "Nêu được tế bào là đơn vị cơ bản của sự sống.",
                "Phân biệt được khối lượng ($m$) và trọng lượng ($P = 10 \\cdot m$)."
              ],
              "coreKnowledge": [
                "<strong>Tế bào:</strong> Mọi cơ thể sống đều cấu tạo từ tế bào; tế bào thực vật có thành tế bào và lục lạp.",
                "<strong>Lực và Trọng lượng:</strong> Đơn vị của lực là Niutơn (N). Trọng lượng của vật có khối lượng $m$ (kg) là $P = 10 \\cdot m$ (N)."
              ],
              "realLife": "Một túi gạo $5\\text{ kg}$ chịu lực hút của Trái Đất (trọng lượng) khoảng $50\\text{ N}$.",
              "simpleExplain": "Tế bào giống như từng viên gạch nhỏ xây nên cơ thể sống; còn lực đo bằng N (Niutơn) chứ không phải kg.",
              "advancedAnalysis": "Lực hấp dẫn giữa Trái Đất và Mặt Trăng là lực không tiếp xúc.",
              "quickCheck": {
                "question": "Một vật có khối lượng $4\\text{ kg}$ sẽ có trọng lượng khoảng bao nhiêu Niutơn?",
                "options": [
                  "$4\\text{ N}$",
                  "$400\\text{ N}$",
                  "$0{,}4\\text{ N}$",
                  "$40\\text{ N}$"
                ],
                "answerIndex": 3,
                "explain": "Áp dụng công thức $P = 10 \\cdot m = 10 \\cdot 4 = 40\\text{ N}$."
              }
            },
            {
              "id": "khtn6-b3",
              "title": "Bài 3: Lực ma sát, Năng lượng & Trái Đất – Bầu trời",
              "objectives": [
                "Phân biệt lực ma sát có lợi và có hại.",
                "Nêu được các dạng năng lượng và chuyển động của Mặt Trăng."
              ],
              "coreKnowledge": [
                "<strong>Lực ma sát:</strong> Ma sát nghỉ giữ vật đứng yên; ma sát trượt cản trở chuyển động trượt.",
                "<strong>Năng lượng:</strong> Hóa năng, quang năng, điện năng, nhiệt năng... Có thể chuyển hóa từ dạng này sang dạng khác."
              ],
              "realLife": "Rãnh trên đế giày và lốp xe giúp tăng ma sát chống trơn trượt khi đi trời mưa.",
              "simpleExplain": "Ma sát không phải lúc nào cũng xấu — không có ma sát thì ta không thể bước đi hay cầm nắm được!",
              "advancedAnalysis": "Mặt Trăng quay quanh Trái Đất và phản chiếu ánh sáng Mặt Trời tạo ra các pha trăng tròn, trăng khuyết.",
              "quickCheck": {
                "question": "Chi tiết nào trên lốp xe đạp giúp tăng lực ma sát với mặt đường?",
                "options": [
                  "Các rãnh và khía trên lốp xe",
                  "Bề mặt nhẵn bóng",
                  "Van bơm hơi",
                  "Nan hoa bánh xe"
                ],
                "answerIndex": 0,
                "explain": "Các rãnh khía giúp tăng độ bám và ma sát chống trượt."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-hotspot6",
          "title": "Bảng dụng cụ đo KHTN 6 tương tác",
          "template": "hotspotCards",
          "goal": "Bấm vào từng dụng cụ để xem công dụng và đơn vị đo chuẩn.",
          "data": {
            "cards": [
              {
                "icon": "📏",
                "title": "Thước kẻ / Thước cuộn",
                "detail": "Dùng đo chiều dài (m, cm, mm). Cần đặt thước dọc theo vật cần đo."
              },
              {
                "icon": "⚖️",
                "title": "Cân đồng hồ / Cân điện tử",
                "detail": "Dùng đo khối lượng (kg, g). Cần điều chỉnh kim về vạch 0 trước khi cân."
              },
              {
                "icon": "🌡️",
                "title": "Nhiệt kế y tế",
                "detail": "Dùng đo nhiệt độ cơ thể (°C), giới hạn đo thường từ 35°C đến 42°C."
              }
            ]
          }
        },
        {
          "id": "sim-weight6",
          "title": "Máy tính Trọng lượng $P = 10 \\cdot m$",
          "template": "formulaLab",
          "goal": "Thay đổi khối lượng $m$ (kg) để quan sát trọng lượng $P$ (N) tác dụng lên vật.",
          "data": {
            "params": [
              {
                "key": "m",
                "label": "Khối lượng m (kg)",
                "min": 1,
                "max": 50,
                "step": 1,
                "default": 5
              }
            ],
            "formulaDesc": "$P = 10 \\times m$ (đơn vị Niutơn: N)",
            "evalExpr": "10 * m",
            "unit": "N"
          }
        }
      ],
      "exercises": [
        {
          "id": "k6-ex1",
          "topicKey": "phep-do",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Dụng cụ nào dùng để đo thể tích chất lỏng trong phòng thí nghiệm?",
          "options": [
            "Cân điện tử",
            "Bình chia độ (ống đong)",
            "Thước dây",
            "Đồng hồ bấm giây"
          ],
          "answer": 1,
          "hints": [
            "Xác định đại lượng cần đo: thể tích chất lỏng (ml, lít).",
            "Chọn dụng cụ có vạch chia thể tích."
          ],
          "solution": "Bình chia độ dùng để đo thể tích chất lỏng."
        },
        {
          "id": "k6-ex2",
          "topicKey": "te-bao-luc",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Bào quan nào chỉ có ở tế bào thực vật giúp cây quang hợp?",
          "options": [
            "Nhân tế bào",
            "Chất tế bào",
            "Màng tế bào",
            "Lục lạp"
          ],
          "answer": 3,
          "hints": [
            "Bào quan này chứa sắc tố màu xanh lục.",
            "Giúp cây tổng hợp chất hữu cơ nhờ ánh sáng."
          ],
          "solution": "Lục lạp chứa chất diệp lục chỉ có ở tế bào thực vật."
        },
        {
          "id": "k6-ex3",
          "topicKey": "phep-do",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Đơn vị đo chiều dài hợp pháp trong hệ SI là:",
          "options": [
            "Kilôgam (kg)",
            "Giây (s)",
            "Mét (m)",
            "Niutơn (N)"
          ],
          "answer": 2,
          "hints": [
            "Kí hiệu là m.",
            "Mét."
          ],
          "solution": "Đơn vị đo chiều dài trong hệ SI là mét (m)."
        },
        {
          "id": "k6-ex4",
          "topicKey": "te-bao-luc",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Một vật có khối lượng $6\\text{ kg}$ sẽ có trọng lượng bằng bao nhiêu Niutơn?",
          "options": [
            "$60\\text{ N}$",
            "$6\\text{ N}$",
            "$0{,}6\\text{ N}$",
            "$600\\text{ N}$"
          ],
          "answer": 0,
          "hints": [
            "$P = 10 \\cdot m$.",
            "$10 \\times 6 = ?$"
          ],
          "solution": "$P = 10 \\cdot 6 = 60\\text{ N}$."
        },
        {
          "id": "k6-ex5",
          "topicKey": "te-bao-luc",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "Khi bật quạt điện, điện năng chủ yếu chuyển hóa thành dạng năng lượng nào?",
          "options": [
            "Quang năng",
            "Hóa năng",
            "Cơ năng (làm quay cánh quạt) và một phần nhiệt năng",
            "Năng lượng hạt nhân"
          ],
          "answer": 2,
          "hints": [
            "Cánh quạt quay tạo gió.",
            "Cơ năng."
          ],
          "solution": "Quạt điện biến đổi điện năng chủ yếu thành cơ năng."
        }
      ],
      "exams": [
        {
          "id": "k6-15p",
          "title": "Kiểm tra 15 phút – KHTN 6 (KNTT)",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "k6-ex1",
            "k6-ex2",
            "k6-ex3",
            "k6-ex4",
            "k6-ex5"
          ]
        }
      ],
      "advanced": {
        "enabled": true,
        "exercises": [
          {
            "id": "k6-adv1",
            "topicKey": "phep-do",
            "level": "Vận dụng cao",
            "type": "Trắc nghiệm",
            "question": "Để tách muối ăn ra khỏi dung dịch nước muối, phương pháp phù hợp nhất là:",
            "options": [
              "Lọc qua giấy lọc",
              "Cô cạn (làm bay hơi nước)",
              "Dùng nam châm",
              "Dùng phễu chiết"
            ],
            "answer": 1,
            "hints": [
              "Muối ăn tan hoàn toàn trong nước nên không lọc được.",
              "Khi đun nóng, nước bay hơi hết còn lại tinh thể muối."
            ],
            "solution": "Dùng phương pháp cô cạn để nước bay hơi, thu được muối ăn kết tinh."
          }
        ]
      }
    },
    {
      "id": "lichsu6",
      "name": "Lịch sử 6",
      "icon": "🏺",
      "subtitle": "Thế giới cổ đại & Văn Lang – Âu Lạc – Bắc thuộc",
      "accent": "#b91c1c",
      "lang": "vi",
      "curriculum": [
        {
          "id": "ls6-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Thế giới cổ đại & Lịch sử Việt Nam đến năm 938",
          "topicKey": "co-dai-viet-nam",
          "description": "Xã hội nguyên thủy, văn minh Ai Cập – Hy Lạp – La Mã, Văn Lang – Âu Lạc và chiến thắng Bạch Đằng 938.",
          "lessons": [
            {
              "id": "ls6-b1",
              "title": "Bài 1: Văn minh cổ đại & Nhà nước Văn Lang – Âu Lạc",
              "objectives": [
                "Nêu được thành tựu tiêu biểu của Ai Cập, Lưỡng Hà, Ấn Độ, Trung Quốc, Hy Lạp – La Mã.",
                "Biết thời gian ra đời và đặc điểm nhà nước Văn Lang – Âu Lạc."
              ],
              "coreKnowledge": [
                "<strong>Phương Đông cổ đại:</strong> Hình thành bên các dòng sông lớn (sông Nin, Ấn, Hằng, Hoàng Hà); nổi bật với Kim tự tháp, chữ tượng hình, số 0.",
                "<strong>Văn Lang – Âu Lạc:</strong> Kinh đô Văn Lang ở Phong Châu (Phú Thọ); An Dương Vương dựng nước Âu Lạc, xây thành Cổ Loa."
              ],
              "realLife": "Giỗ Tổ Hùng Vương mùng 10 tháng 3 âm lịch hằng năm tưởng nhớ các Vua Hùng dựng nước Văn Lang.",
              "simpleExplain": "Các nền văn minh lớn đều mọc lên bên dòng sông vì có đất phù sa màu mỡ để trồng trọt.",
              "advancedAnalysis": "Trống đồng Đông Sơn là biểu tượng đỉnh cao của văn hóa thời đại Hùng Vương.",
              "quickCheck": {
                "question": "Kinh đô của nhà nước Văn Lang thời các Vua Hùng đặt ở đâu?",
                "options": [
                  "Thăng Long (Hà Nội)",
                  "Cổ Loa (Hà Nội)",
                  "Hoa Lư (Ninh Bình)",
                  "Phong Châu (Phú Thọ)"
                ],
                "answerIndex": 3,
                "explain": "Nhà nước Văn Lang đóng đô ở Phong Châu (nay thuộc Phú Thọ)."
              }
            },
            {
              "id": "ls6-b2",
              "title": "Bài 2: Đấu tranh chống Bắc thuộc & Chiến thắng Bạch Đằng (938)",
              "objectives": [
                "Kể tên các cuộc khởi nghĩa tiêu biểu: Hai Bà Trưng, Bà Triệu, Lý Bí, Ngô Quyền.",
                "Nêu ý nghĩa lịch sử của chiến thắng Bạch Đằng năm 938."
              ],
              "coreKnowledge": [
                "<strong>Khởi nghĩa tiêu biểu:</strong> Hai Bà Trưng (năm 40), Lý Bí dựng nước Vạn Xuân (năm 544).",
                "<strong>Ngô Quyền (năm 938):</strong> Đóng cọc gỗ bịt sắt trên sông Bạch Đằng, đánh tan quân Nam Hán, chấm dứt hơn 1000 năm Bắc thuộc."
              ],
              "realLife": "Tên đường phố, trường học mang tên Hai Bà Trưng, Ngô Quyền nhắc nhớ truyền thống bất khuất.",
              "simpleExplain": "Năm 938 trên sông Bạch Đằng, Ngô Quyền lợi dụng thủy triều lên xuống để nhử giặc vào bãi cọc ngầm.",
              "advancedAnalysis": "Chiến thắng Bạch Đằng năm 938 mở ra thời kỳ độc lập, tự chủ lâu dài của dân tộc Việt Nam.",
              "quickCheck": {
                "question": "Ai là người lãnh đạo chiến thắng Bạch Đằng năm 938 chấm dứt hơn 1000 năm Bắc thuộc?",
                "options": [
                  "Ngô Quyền",
                  "Lý Bí",
                  "Phùng Hưng",
                  "Đinh Bộ Lĩnh"
                ],
                "answerIndex": 0,
                "explain": "Ngô Quyền chỉ huy trận Bạch Đằng năm 938 đánh bại quân Nam Hán."
              }
            },
            {
              "id": "ls6-b3",
              "title": "Bài 3: Hy Lạp – La Mã cổ đại & Chuyển biến cuối thời Bắc thuộc",
              "objectives": [
                "Nêu thành tựu văn hóa Hy Lạp – La Mã (chữ cái Latinh, Thế vận hội Olympic, chữ số La Mã).",
                "Hiểu chính sách đồng hóa và sức sống văn hóa Việt thời Bắc thuộc."
              ],
              "coreKnowledge": [
                "<strong>Hy Lạp – La Mã:</strong> Sáng tạo hệ chữ cái a, b, c và chữ số La Mã ($I, V, X$); Thế vận hội Olympic cổ đại.",
                "<strong>Khởi nghĩa tiêu biểu:</strong> Hai Bà Trưng (40), Bà Triệu (248), Lý Bí (542), Mai Thúc Loan, Phùng Hưng."
              ],
              "realLife": "Chữ số La Mã vẫn dùng trên mặt đồng hồ và đánh số chương sách giáo khoa hiện nay.",
              "simpleExplain": "Dù bị đô hộ hơn 1000 năm, tổ tiên ta vẫn giữ tiếng nói, phong tục ăn trầu, nhuộm răng, làm bánh chưng bánh giầy.",
              "advancedAnalysis": "Chiến thắng Bạch Đằng năm 938 kết thúc vĩnh viễn thời kỳ Bắc thuộc.",
              "quickCheck": {
                "question": "Chữ số I, V, X, L, C hiện nay là di sản của nền văn minh cổ đại nào?",
                "options": [
                  "Ai Cập",
                  "La Mã cổ đại",
                  "Lưỡng Hà",
                  "Ấn Độ"
                ],
                "answerIndex": 1,
                "explain": "Chữ số La Mã ($I, V, X, L, C, D, M$) là phát minh của người La Mã cổ đại."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-ls6-order",
          "title": "Dòng thời gian Lịch sử Việt Nam cổ – trung đại",
          "template": "orderMatch",
          "goal": "Sắp xếp các sự kiện lịch sử từ sớm nhất đến muộn nhất.",
          "data": {
            "items": [
              "1. Nhà nước Văn Lang thời Vua Hùng ra đời (khoảng TK VII TCN)",
              "2. Khởi nghĩa Hai Bà Trưng (năm 40)",
              "3. Lý Bí dựng nước Vạn Xuân (năm 544)",
              "4. Ngô Quyền đại thắng Bạch Đằng (năm 938)"
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "ls6-ex1",
          "topicKey": "co-dai-viet-nam",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Công trình Kim tự tháp nổi tiếng thuộc nền văn minh cổ đại nào?",
          "options": [
            "Lưỡng Hà",
            "Hy Lạp",
            "Ấn Độ",
            "Ai Cập"
          ],
          "answer": 3,
          "hints": [
            "Nền văn minh này gắn với dòng sông Nin ở châu Phi.",
            "Nổi tiếng với các Pha-ra-ông và Kim tự tháp."
          ],
          "solution": "Kim tự tháp là kì quan tiêu biểu của Ai Cập cổ đại."
        },
        {
          "id": "ls6-ex2",
          "topicKey": "co-dai-viet-nam",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Ý nghĩa lớn nhất của chiến thắng Bạch Đằng năm 938 là gì?",
          "options": [
            "Thành lập nhà nước Văn Lang",
            "Đánh bại hoàn toàn quân Nguyên Mông",
            "Chấm dứt hơn 1000 năm Bắc thuộc, mở ra kỉ nguyên độc lập tự chủ",
            "Dời đô từ Hoa Lư ra Thăng Long"
          ],
          "answer": 2,
          "hints": [
            "Trước năm 938, nước ta chịu ách đô hộ phương Bắc hơn 1000 năm.",
            "Sau năm 938, Ngô Quyền xưng vương và lập triều đại độc lập."
          ],
          "solution": "Chiến thắng Bạch Đằng 938 chấm dứt thời kỳ Bắc thuộc, mở ra thời kỳ độc lập tự chủ lâu dài."
        },
        {
          "id": "ls6-ex3",
          "topicKey": "co-dai-viet-nam",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Nhà nước đầu tiên trong lịch sử Việt Nam là:",
          "options": [
            "Văn Lang",
            "Âu Lạc",
            "Vạn Xuân",
            "Đại Cồ Việt"
          ],
          "answer": 0,
          "hints": [
            "Do các Vua Hùng lập nên.",
            "Văn Lang."
          ],
          "solution": "Nhà nước Văn Lang thời Hùng Vương là nhà nước đầu tiên của nước ta."
        },
        {
          "id": "ls6-ex4",
          "topicKey": "co-dai-viet-nam",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Cuộc khởi nghĩa đầu tiên của nhân dân ta chống lại ách đô hộ phương Bắc (năm 40) do ai lãnh đạo?",
          "options": [
            "Bà Triệu",
            "Lý Bí",
            "Hai Bà Trưng",
            "Ngô Quyền"
          ],
          "answer": 2,
          "hints": [
            "Trưng Trắc và Trưng Nhị.",
            "Hai Bà Trưng."
          ],
          "solution": "Năm 40, Hai Bà Trưng phất cờ khởi nghĩa ở Hát Môn."
        },
        {
          "id": "ls6-ex5",
          "topicKey": "co-dai-viet-nam",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Năm 544, sau khi đánh đuổi quân Lương, Lý Bí đã đặt tên nước là gì?",
          "options": [
            "Văn Lang",
            "Vạn Xuân",
            "Âu Lạc",
            "Đại Việt"
          ],
          "answer": 1,
          "hints": [
            "Mong đất nước trường tồn muôn mùa xuân.",
            "Vạn Xuân."
          ],
          "solution": "Lý Bí lên ngôi Lý Nam Đế và đặt tên nước là Vạn Xuân."
        }
      ],
      "exams": [
        {
          "id": "ls6-15p",
          "title": "Kiểm tra 15 phút – Lịch sử 6",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "ls6-ex1",
            "ls6-ex2",
            "ls6-ex3",
            "ls6-ex4",
            "ls6-ex5"
          ]
        }
      ]
    },
    {
      "id": "diali6",
      "name": "Địa lí 6",
      "icon": "🗺️",
      "subtitle": "Bản đồ, Trái Đất, Cấu tạo vỏ & Khí hậu",
      "accent": "#0891b2",
      "lang": "vi",
      "curriculum": [
        {
          "id": "dl6-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Bản đồ, Trái Đất & Các thành phần tự nhiên",
          "topicKey": "trai-dat-ban-do",
          "description": "Kinh vĩ tuyến, tỉ lệ bản đồ, chuyển động Trái Đất, cấu tạo bên trong và các đới khí hậu.",
          "lessons": [
            {
              "id": "dl6-b1",
              "title": "Bài 1: Kinh tuyến, Vĩ tuyến & Chuyển động của Trái Đất",
              "objectives": [
                "Phân biệt được kinh tuyến, vĩ tuyến, Xích đạo và kinh tuyến gốc.",
                "Nêu được hệ quả của hai chuyển động chính của Trái Đất."
              ],
              "coreKnowledge": [
                "<strong>Kinh tuyến & Vĩ tuyến:</strong> Kinh tuyến nối hai cực Bắc – Nam; Vĩ tuyến là vòng tròn vuông góc kinh tuyến (lớn nhất là <strong>Xích đạo $0^\\circ$</strong>).",
                "<strong>Tự quay quanh trục (24 giờ):</strong> Sinh ra ngày – đêm luân phiên và giờ trên Trái Đất.",
                "<strong>Quay quanh Mặt Trời (1 năm):</strong> Sinh ra các mùa Xuân, Hạ, Thu, Đông và hiện tượng ngày đêm dài ngắn theo mùa."
              ],
              "realLife": "Việt Nam nằm ở múi giờ số 7 (UTC+7); khi ở Hà Nội là 12 giờ trưa thì ở Luân Đôn (múi giờ 0) mới là 5 giờ sáng.",
              "simpleExplain": "Vĩ tuyến nằm ngang (như cái vành nón), kinh tuyến đứng dọc nối 2 cực Bắc – Nam.",
              "advancedAnalysis": "Vì trục Trái Đất nghiêng và không đổi hướng khi quay quanh Mặt Trời nên bán cầu Bắc và Nam có mùa trái ngược nhau.",
              "quickCheck": {
                "question": "Đường vĩ tuyến gốc $0^\\circ$ chia Trái Đất thành hai bán cầu Bắc và Nam là:",
                "options": [
                  "Vòng cực Nam",
                  "Đường kinh tuyến gốc",
                  "Chí tuyến Bắc",
                  "Đường Xích đạo"
                ],
                "answerIndex": 3,
                "explain": "Đường Xích đạo là vĩ tuyến $0^\\circ$ chia Trái Đất thành bán cầu Bắc và bán cầu Nam."
              }
            },
            {
              "id": "dl6-b2",
              "title": "Bài 2: Cấu tạo Trái Đất, Núi lửa – Động đất & Khí hậu",
              "objectives": [
                "Nêu tên 3 lớp cấu tạo Trái Đất (vỏ, manti, nhân) và nguyên nhân động đất, núi lửa."
              ],
              "coreKnowledge": [
                "<strong>3 lớp Trái Đất:</strong> Vỏ Trái Đất (ngoài cùng, mỏng nhất), Lớp Manti (ở giữa, dày nhất), Nhân Trái Đất (trong cùng).",
                "<strong>Nội lực & Ngoại lực:</strong> Nội lực tạo núi cao, động đất, núi lửa; ngoại lực bào mòn, bồi tụ."
              ],
              "realLife": "Tìm hiểu quy tắc an toàn khi có động đất (chui xuống gầm bàn chắc chắn, tránh xa cửa kính).",
              "simpleExplain": "Trái Đất giống quả trứng: vỏ ngoài mỏng, lòng trắng là lớp manti, lòng đỏ ở giữa là nhân!",
              "advancedAnalysis": "Vỏ Trái Đất được cấu tạo từ các địa mảng di chuyển chậm trên lớp manti.",
              "quickCheck": {
                "question": "Lớp nào của Trái Đất mỏng nhất nhưng là nơi con người sinh sống?",
                "options": [
                  "Vỏ Trái Đất",
                  "Lớp Manti",
                  "Nhân Trái Đất",
                  "Tầng đối lưu"
                ],
                "answerIndex": 0,
                "explain": "Vỏ Trái Đất là lớp ngoài cùng, mỏng nhất, nơi tồn tại lục địa và đại dương."
              }
            },
            {
              "id": "dl6-b3",
              "title": "Bài 3: Thủy quyển, Sông ngòi & Các đới khí hậu trên Trái Đất",
              "objectives": [
                "Phân biệt 3 đới khí hậu lớn (nóng, ôn hòa, lạnh) và vai trò của sông, hồ."
              ],
              "coreKnowledge": [
                "<strong>3 đới khí hậu:</strong> Đới nóng (giữa 2 chí tuyến), 2 đới ôn hòa (từ chí tuyến đến vòng cực), 2 đới lạnh (từ vòng cực đến cực).",
                "<strong>Thủy quyển:</strong> Đại dương chiếm khoảng $71\\%$ diện tích bề mặt Trái Đất."
              ],
              "realLife": "Tiết kiệm nước ngọt vì nước ngọt trên Trái Đất chiếm tỉ lệ rất nhỏ so với nước mặn đại dương.",
              "simpleExplain": "Càng gần Xích đạo càng nóng, càng gần hai cực càng lạnh!",
              "advancedAnalysis": "Tỉ lệ bản đồ $1 : 100.000$ nghĩa là $1\\text{ cm}$ trên bản đồ ứng với $100.000\\text{ cm} = 1\\text{ km}$ ngoài thực tế.",
              "quickCheck": {
                "question": "Trên bản đồ tỉ lệ $1 : 100.000$, khoảng cách $2\\text{ cm}$ ứng với bao nhiêu km ngoài thực tế?",
                "options": [
                  "$0{,}2\\text{ km}$",
                  "$2\\text{ km}$",
                  "$20\\text{ km}$",
                  "$200\\text{ km}$"
                ],
                "answerIndex": 1,
                "explain": "$2 \\times 100.000\\text{ cm} = 200.000\\text{ cm} = 2\\text{ km}$."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-dl6-layers",
          "title": "Sắp xếp các lớp cấu tạo bên trong Trái Đất",
          "template": "orderMatch",
          "goal": "Xếp đúng thứ tự 3 lớp cấu tạo Trái Đất từ ngoài vào trong.",
          "data": {
            "items": [
              "1. Vỏ Trái Đất (mỏng nhất, nơi con người sinh sống)",
              "2. Lớp Manti (dày nhất, vật chất quánh dẻo ở nhiệt độ cao)",
              "3. Nhân Trái Đất (trong cùng, nhiệt độ rất cao)"
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "dl6-ex1",
          "topicKey": "trai-dat-ban-do",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Bề mặt Trái Đất được chia thành bao nhiêu múi giờ?",
          "options": [
            "12 múi giờ",
            "30 múi giờ",
            "360 múi giờ",
            "24 múi giờ"
          ],
          "answer": 3,
          "hints": [
            "Trái Đất tự quay 1 vòng mất 24 giờ.",
            "Mỗi giờ ứng với 1 múi giờ."
          ],
          "solution": "Bề mặt Trái Đất chia thành 24 múi giờ, mỗi múi rộng 15 độ kinh tuyến."
        },
        {
          "id": "dl6-ex2",
          "topicKey": "trai-dat-ban-do",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Việt Nam nằm hoàn toàn trong đới khí hậu nào?",
          "options": [
            "Đới lạnh",
            "Đới ôn hòa",
            "Đới nóng (nhiệt đới)",
            "Cận cực"
          ],
          "answer": 2,
          "hints": [
            "Việt Nam nằm giữa Xích đạo và Chí tuyến Bắc.",
            "Khu vực nội chí tuyến là đới nóng."
          ],
          "solution": "Việt Nam nằm trong đới nóng (khí hậu nhiệt đới ẩm gió mùa)."
        },
        {
          "id": "dl6-ex3",
          "topicKey": "trai-dat-ban-do",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Chuyển động tự quay quanh trục của Trái Đất (mất 24 giờ) sinh ra hiện tượng nào?",
          "options": [
            "Ngày và đêm luân phiên nhau khắp nơi",
            "Các mùa Xuân, Hạ, Thu, Đông",
            "Nguyệt thực",
            "Động đất"
          ],
          "answer": 0,
          "hints": [
            "Một nửa hướng về Mặt Trời là ngày, nửa còn lại là đêm.",
            "Ngày và đêm luân phiên."
          ],
          "solution": "Trái Đất tự quay quanh trục tạo ra sự luân phiên ngày và đêm."
        },
        {
          "id": "dl6-ex4",
          "topicKey": "trai-dat-ban-do",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Trong 3 lớp cấu tạo của Trái Đất, lớp nào nằm ở trong cùng và có nhiệt độ cao nhất?",
          "options": [
            "Vỏ Trái Đất",
            "Lớp Manti",
            "Nhân Trái Đất",
            "Khí quyển"
          ],
          "answer": 2,
          "hints": [
            "Nằm ở tâm Trái Đất.",
            "Nhân Trái Đất."
          ],
          "solution": "Nhân Trái Đất nằm ở trong cùng, nhiệt độ rất cao."
        },
        {
          "id": "dl6-ex5",
          "topicKey": "trai-dat-ban-do",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Đại dương có diện tích lớn nhất trên Trái Đất là:",
          "options": [
            "Đại Tây Dương",
            "Thái Bình Dương",
            "Ấn Độ Dương",
            "Bắc Băng Dương"
          ],
          "answer": 1,
          "hints": [
            "Nằm ở phía đông châu Á và Việt Nam.",
            "Thái Bình Dương."
          ],
          "solution": "Thái Bình Dương là đại dương lớn nhất và sâu nhất thế giới."
        }
      ],
      "exams": [
        {
          "id": "dl6-15p",
          "title": "Kiểm tra 15 phút – Địa lí 6",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "dl6-ex1",
            "dl6-ex2",
            "dl6-ex3",
            "dl6-ex4",
            "dl6-ex5"
          ]
        }
      ]
    },
    {
      "id": "gdcd6",
      "name": "GDCD 6",
      "icon": "🤝",
      "subtitle": "Phẩm chất công dân, Kỹ năng tự lập & Quyền trẻ em",
      "accent": "#d97706",
      "lang": "vi",
      "curriculum": [
        {
          "id": "cd6-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Phẩm chất đạo đức & Quyền, bổn phận của trẻ em",
          "topicKey": "pham-chat-quyen-tre-em",
          "description": "Yêu thương con người, siêng năng kiên trì, tôn trọng sự thật, tự lập và quyền trẻ em.",
          "lessons": [
            {
              "id": "cd6-b1",
              "title": "Bài 1: Tự lập, Siêng năng, Kiên trì & Quyền trẻ em",
              "objectives": [
                "Hiểu được ý nghĩa của tính tự lập và siêng năng, kiên trì trong học tập.",
                "Nêu được 4 nhóm quyền cơ bản của trẻ em Việt Nam."
              ],
              "coreKnowledge": [
                "<strong>Tự lập:</strong> Tự làm lấy công việc của mình, tự giải quyết vấn đề phù hợp lứa tuổi mà không ỷ lại.",
                "<strong>4 nhóm quyền trẻ em:</strong> Quyền sống còn, Quyền bảo vệ, Quyền phát triển, Quyền tham gia."
              ],
              "realLife": "Tự chuẩn bị sách vở, dọn phòng học và bày tỏ ý kiến xây dựng lớp học là biểu hiện của tự lập và quyền tham gia.",
              "simpleExplain": "Tự lập giúp em trưởng thành, tự tin và không phụ thuộc vào bố mẹ trong những việc vừa sức.",
              "advancedAnalysis": "Bên cạnh quyền được bảo vệ và phát triển, trẻ em cũng có bổn phận kính trọng ông bà, cha mẹ, thầy cô và chấp hành pháp luật.",
              "quickCheck": {
                "question": "Việc làm nào sau đây thể hiện tính TỰ LẬP của học sinh lớp 6?",
                "options": [
                  "Chờ bố mẹ nhắc mới chịu ngồi vào bàn học",
                  "Chép bài giải sẵn của bạn cho nhanh",
                  "Nhờ anh chị làm hộ toàn bộ bài tập nhóm",
                  "Tự lập thời gian biểu học tập và tự dọn góc học tập"
                ],
                "answerIndex": 3,
                "explain": "Chủ động sắp xếp việc học và dọn góc học tập thể hiện tính tự lập."
              }
            },
            {
              "id": "cd6-b2",
              "title": "Bài 2: Yêu thương con người, Siêng năng kiên trì & Ứng phó nguy hiểm",
              "objectives": [
                "Biết thể hiện lòng nhân ái, rèn tính kiên trì và kĩ năng xử lí khi gặp nguy hiểm."
              ],
              "coreKnowledge": [
                "<strong>Ứng phó nguy hiểm:</strong> Giữ bình tĩnh, tránh xa nguồn nguy hiểm và gọi người lớn hoặc số khẩn cấp ($111, 113, 114, 115$)."
              ],
              "realLife": "Ghi nhớ các số điện thoại khẩn cấp: 113 (Công an), 114 (Cứu hỏa), 115 (Cấp cứu).",
              "simpleExplain": "Bình tĩnh và gọi đúng số khẩn cấp giúp bảo vệ an toàn cho bản thân và mọi người.",
              "advancedAnalysis": "Phòng tránh đuối nước, tai nạn điện và xâm hại trên không gian mạng.",
              "quickCheck": {
                "question": "Khi xảy ra hỏa hoạn (cháy nổ), em cần gọi ngay số điện thoại khẩn cấp nào?",
                "options": [
                  "114",
                  "113",
                  "115",
                  "111"
                ],
                "answerIndex": 0,
                "explain": "Số 114 là đường dây nóng Cảnh sát Phòng cháy chữa cháy và Cứu nạn cứu hộ."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-cd6-cards",
          "title": "4 Nhóm Quyền cơ bản của Trẻ em",
          "template": "hotspotCards",
          "goal": "Bấm vào từng nhóm quyền để hiểu nội dung chính.",
          "data": {
            "cards": [
              {
                "icon": "🏥",
                "title": "Quyền sống còn",
                "detail": "Được nuôi dưỡng, chăm sóc sức khỏe, có nơi ở và nước sạch."
              },
              {
                "icon": "🛡️",
                "title": "Quyền được bảo vệ",
                "detail": "Không bị bạo lực, xâm hại, bóc lột lao động hay bỏ rơi."
              },
              {
                "icon": "📚",
                "title": "Quyền phát triển",
                "detail": "Được học tập, vui chơi, phát triển năng khiếu và tiếp cận thông tin lành mạnh."
              },
              {
                "icon": "🗣️",
                "title": "Quyền tham gia",
                "detail": "Được bày tỏ ý kiến về những vấn đề liên quan đến trẻ em."
              }
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "cd6-ex1",
          "topicKey": "pham-chat-quyen-tre-em",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Hành vi nào thể hiện sự tôn trọng sự thật?",
          "options": [
            "Che giấu khuyết điểm giúp bạn thân",
            "Dũng cảm nhận lỗi khi vô ý làm hỏng đồ dùng của lớp",
            "Đổ lỗi cho hoàn cảnh khi đi học muộn",
            "Nói phóng đại thành tích của bản thân"
          ],
          "answer": 1,
          "hints": [
            "Tôn trọng sự thật là nói đúng, làm đúng sự việc đã xảy ra.",
            "Không bao che sai trái hay đổ lỗi."
          ],
          "solution": "Dũng cảm nhận lỗi khi làm sai là biểu hiện của tôn trọng sự thật."
        },
        {
          "id": "cd6-ex2",
          "topicKey": "pham-chat-quyen-tre-em",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Nhóm quyền nào của trẻ em bao gồm việc được học tập, vui chơi và phát triển năng khiếu?",
          "options": [
            "Quyền sống còn",
            "Quyền tham gia",
            "Quyền được bảo vệ",
            "Quyền phát triển"
          ],
          "answer": 3,
          "hints": [
            "Gắn với học tập và phát triển năng khiếu.",
            "Quyền phát triển."
          ],
          "solution": "Được học tập, vui chơi thuộc nhóm Quyền phát triển."
        },
        {
          "id": "cd6-ex3",
          "topicKey": "pham-chat-quyen-tre-em",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Đâu là biểu hiện của tính siêng năng, kiên trì?",
          "options": [
            "Thấy bài khó liền bỏ cuộc",
            "Chép bài bạn",
            "Chăm chỉ ôn tập hằng ngày dù gặp bài toán khó vẫn cố gắng giải",
            "Chỉ học khi sắp thi"
          ],
          "answer": 2,
          "hints": [
            "Kiên trì là không nản lòng trước khó khăn.",
            "Chọn hành động tích cực."
          ],
          "solution": "Chăm chỉ học tập và không bỏ cuộc trước bài khó là siêng năng, kiên trì."
        },
        {
          "id": "cd6-ex4",
          "topicKey": "pham-chat-quyen-tre-em",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "Khi gặp người lạ rủ đi theo hoặc cho quà bất thường ngoài cổng trường, em cần làm gì?",
          "options": [
            "Từ chối, tránh xa và báo ngay cho bảo vệ, thầy cô hoặc bố mẹ",
            "Nhận quà rồi giữ bí mật",
            "Đi theo để xem có gì vui",
            "Đứng nói chuyện riêng"
          ],
          "answer": 0,
          "hints": [
            "Kỹ năng ứng phó tình huống nguy hiểm.",
            "Báo người lớn tin cậy."
          ],
          "solution": "Từ chối dứt khoát và báo cho bảo vệ, thầy cô, bố mẹ để đảm bảo an toàn."
        },
        {
          "id": "cd6-ex5",
          "topicKey": "pham-chat-quyen-tre-em",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Truyền thống tốt đẹp của gia đình, dòng họ cần được con cháu làm gì?",
          "options": [
            "Chỉ nhắc đến khi có lễ hội",
            "Quên lãng theo thời gian",
            "Giữ gìn, tự hào và phát huy bằng việc làm thiết thực",
            "Không cần quan tâm"
          ],
          "answer": 2,
          "hints": [
            "Thái độ trân trọng truyền thống gia đình.",
            "Giữ gìn và phát huy."
          ],
          "solution": "Mỗi người cần tự hào, giữ gìn và phát huy truyền thống tốt đẹp của gia đình, dòng họ."
        }
      ],
      "exams": [
        {
          "id": "cd6-15p",
          "title": "Kiểm tra 15 phút – GDCD 6",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "cd6-ex1",
            "cd6-ex2",
            "cd6-ex3",
            "cd6-ex4",
            "cd6-ex5"
          ]
        }
      ]
    },
    {
      "id": "tinhoc6",
      "name": "Tin học 6",
      "icon": "💻",
      "subtitle": "Biểu diễn thông tin, Internet, Soạn thảo & Thuật toán",
      "accent": "#7c3aed",
      "lang": "vi",
      "curriculum": [
        {
          "id": "th6-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Thông tin số, Mạng Internet & Thuật toán",
          "topicKey": "thong-tin-thuat-toan-6",
          "description": "Đơn vị đo dữ liệu (Bit, Byte), mạng Internet, sơ đồ tư duy và 3 cấu trúc thuật toán.",
          "lessons": [
            {
              "id": "th6-b1",
              "title": "Bài 1: Biểu diễn thông tin & Đơn vị đo dữ liệu",
              "objectives": [
                "Hiểu máy tính biểu diễn mọi thông tin bằng dãy bit (0 và 1).",
                "Nắm được thứ tự các đơn vị đo dữ liệu: Byte, KB, MB, GB, TB."
              ],
              "coreKnowledge": [
                "<strong>Bit và Byte:</strong> $1\\text{ Byte} = 8\\text{ bit}$.",
                "<strong>Bội số (xấp xỉ $1024$):</strong> $1\\text{ KB} = 1024\\text{ B}$; $1\\text{ MB} = 1024\\text{ KB}$; $1\\text{ GB} = 1024\\text{ MB}$."
              ],
              "realLife": "Một bức ảnh chụp thường nặng khoảng $2\\text{ MB} - 5\\text{ MB}$; một USB phổ biến có dung lượng $16\\text{ GB}$ hoặc $32\\text{ GB}$.",
              "simpleExplain": "Máy tính chỉ hiểu 2 kí hiệu 0 và 1 (gọi là bit). 8 bit ghép lại thành 1 Byte.",
              "advancedAnalysis": "Đơn vị lớn hơn GB là Terabyte ($1\\text{ TB} = 1024\\text{ GB}$).",
              "quickCheck": {
                "question": "1 Byte bằng bao nhiêu bit?",
                "options": [
                  "2 bit",
                  "8 bit",
                  "4 bit",
                  "1024 bit"
                ],
                "answerIndex": 1,
                "explain": "Theo quy ước chuẩn trong Tin học, $1\\text{ Byte} = 8\\text{ bit}$."
              }
            },
            {
              "id": "th6-b2",
              "title": "Bài 2: Thuật toán và 3 cấu trúc điều khiển",
              "objectives": [
                "Mô tả được thuật toán bằng liệt kê các bước hoặc sơ đồ khối.",
                "Phân biệt được 3 cấu trúc: tuần tự, rẽ nhánh và lặp."
              ],
              "coreKnowledge": [
                "<strong>Tuần tự:</strong> Thực hiện các bước lần lượt từ trên xuống dưới.",
                "<strong>Rẽ nhánh (Nếu... thì...):</strong> Kiểm tra điều kiện để chọn nhánh thực hiện.",
                "<strong>Lặp:</strong> Thực hiện đi thực hiện lại một công việc cho đến khi thỏa điều kiện."
              ],
              "realLife": "Nếu trời mưa thì mặc áo mưa (rẽ nhánh); đánh răng cho đến khi sạch (lặp).",
              "simpleExplain": "Thuật toán giống như công thức nấu ăn từng bước rõ ràng để giải quyết một việc.",
              "advancedAnalysis": "Trong sơ đồ khối: hình thoi dùng cho điều kiện (rẽ nhánh), hình chữ nhật dùng cho thao tác xử lí.",
              "quickCheck": {
                "question": "Trong sơ đồ khối thuật toán, hình nào dùng để biểu diễn phép kiểm tra điều kiện?",
                "options": [
                  "Hình tròn",
                  "Hình chữ nhật",
                  "Hình tam giác",
                  "Hình thoi"
                ],
                "answerIndex": 3,
                "explain": "Hình thoi biểu diễn điều kiện rẽ nhánh (Đúng/Sai)."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-th6-units",
          "title": "Sắp xếp đơn vị đo dữ liệu từ nhỏ đến lớn",
          "template": "orderMatch",
          "goal": "Xếp đúng thứ tự các đơn vị lưu trữ dữ liệu trong máy tính.",
          "data": {
            "items": [
              "1. Bit (nhỏ nhất: 0 hoặc 1)",
              "2. Byte (1 Byte = 8 bit)",
              "3. Kilobyte - KB (1024 Byte)",
              "4. Megabyte - MB (1024 KB)",
              "5. Gigabyte - GB (1024 MB)"
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "th6-ex1",
          "topicKey": "thong-tin-thuat-toan-6",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Máy tính sử dụng dãy kí hiệu nào để biểu diễn thông tin?",
          "options": [
            "Dãy bit gồm hai kí hiệu 0 và 1",
            "Các chữ số từ 0 đến 9",
            "Các nốt nhạc",
            "Chỉ các chữ cái A–Z"
          ],
          "answer": 0,
          "hints": [
            "Hệ nhị phân chỉ có 2 chữ số.",
            "Đó là 0 và 1."
          ],
          "solution": "Máy tính biểu diễn thông tin bằng dãy bit gồm 0 và 1."
        },
        {
          "id": "th6-ex2",
          "topicKey": "thong-tin-thuat-toan-6",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "1 Byte bằng bao nhiêu bit?",
          "options": [
            "4 bit",
            "8 bit",
            "16 bit",
            "1024 bit"
          ],
          "answer": 1,
          "hints": [
            "Đơn vị cơ bản trong Tin học.",
            "1 Byte = 8 bit."
          ],
          "solution": "1 Byte bằng 8 bit."
        },
        {
          "id": "th6-ex3",
          "topicKey": "thong-tin-thuat-toan-6",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Sắp xếp các đơn vị đo dữ liệu theo thứ tự tăng dần:",
          "options": [
            "MB < KB < GB < TB",
            "TB < GB < MB < KB",
            "GB < MB < KB < TB",
            "KB < MB < GB < TB"
          ],
          "answer": 3,
          "hints": [
            "Kilo -> Mega -> Giga -> Tera.",
            "Mỗi bậc hơn nhau 1024 lần."
          ],
          "solution": "Thứ tự tăng dần là KB < MB < GB < TB."
        },
        {
          "id": "th6-ex4",
          "topicKey": "thong-tin-thuat-toan-6",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Trong sơ đồ khối thuật toán, hình thoi dùng để biểu diễn bước nào?",
          "options": [
            "Bắt đầu / Kết thúc",
            "Thao tác xử lí",
            "Kiểm tra điều kiện (rẽ nhánh)",
            "Nhập / Xuất dữ liệu"
          ],
          "answer": 2,
          "hints": [
            "Điều kiện Đúng/Sai.",
            "Hình thoi."
          ],
          "solution": "Hình thoi biểu diễn phép kiểm tra điều kiện rẽ nhánh."
        },
        {
          "id": "th6-ex5",
          "topicKey": "thong-tin-thuat-toan-6",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "Mật khẩu nào sau đây có độ an toàn cao nhất?",
          "options": [
            "Lop6A@2026!",
            "nguyenvana",
            "123456",
            "111111"
          ],
          "answer": 0,
          "hints": [
            "Mật khẩu mạnh gồm chữ hoa, chữ thường, số và kí tự đặc biệt.",
            "Chọn mật khẩu phức tạp nhất."
          ],
          "solution": "'Lop6A@2026!' kết hợp chữ hoa, chữ thường, số và kí tự đặc biệt."
        }
      ],
      "exams": [
        {
          "id": "th6-15p",
          "title": "Kiểm tra 15 phút – Tin học 6",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "th6-ex1",
            "th6-ex2",
            "th6-ex3",
            "th6-ex4",
            "th6-ex5"
          ]
        }
      ]
    },
    {
      "id": "congnghe6",
      "name": "Công nghệ 6",
      "icon": "🏠",
      "subtitle": "Nhà ở thông minh, Thực phẩm, Trang phục & Đồ dùng điện",
      "accent": "#0284c7",
      "lang": "vi",
      "curriculum": [
        {
          "id": "cn6-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Nhà ở, Thực phẩm & Đồ dùng điện gia đình",
          "topicKey": "cong-nghe-gia-dinh-6",
          "description": "Ngôi nhà thông minh, bảo quản thực phẩm, trang phục và sử dụng đồ dùng điện tiết kiệm.",
          "lessons": [
            {
              "id": "cn6-b1",
              "title": "Bài 1: Ngôi nhà thông minh & Đồ dùng điện gia đình",
              "objectives": [
                "Nêu được đặc điểm của ngôi nhà thông minh: tiện ích, an ninh an toàn, tiết kiệm năng lượng.",
                "Biết nguyên lí làm việc và cách sử dụng tiết kiệm nồi cơm điện, đèn LED."
              ],
              "coreKnowledge": [
                "<strong>Ngôi nhà thông minh:</strong> Hệ thống thiết bị tự động hoặc điều khiển từ xa qua điện thoại giúp tiện nghi và tiết kiệm điện.",
                "<strong>Đèn LED:</strong> Tiết kiệm điện và tuổi thọ cao hơn nhiều so với đèn sợi đốt.",
                "<strong>Nồi cơm điện:</strong> Gồm vỏ nồi, xoong nồi, bộ phận sinh nhiệt (mâm nhiệt) và bộ phận điều khiển."
              ],
              "realLife": "Đèn hành lang tự bật khi có người đi qua giúp tránh quên tắt đèn gây lãng phí điện.",
              "simpleExplain": "Nhà thông minh tự động điều khiển ánh sáng, nhiệt độ, camera an ninh để cuộc sống tiện lợi và tiết kiệm điện hơn.",
              "advancedAnalysis": "Điện năng tiêu thụ $A = P \\cdot t$ (công suất nhân thời gian sử dụng).",
              "quickCheck": {
                "question": "Loại đèn nào sau đây tiết kiệm điện năng và có tuổi thọ cao nhất trong gia đình?",
                "options": [
                  "Đèn sợi đốt",
                  "Đèn dầu",
                  "Đèn LED",
                  "Nến sáp"
                ],
                "answerIndex": 2,
                "explain": "Đèn LED chuyển hóa hầu hết điện năng thành quang năng, ít tỏa nhiệt và rất bền."
              }
            },
            {
              "id": "cn6-b2",
              "title": "Bài 2: Bảo quản thực phẩm & Sử dụng trang phục hợp lí",
              "objectives": [
                "Biết các phương pháp bảo quản, chế biến thực phẩm an toàn và chọn trang phục phù hợp."
              ],
              "coreKnowledge": [
                "<strong>Chế biến thực phẩm:</strong> Phương pháp không dùng nhiệt (trộn dầu giấm, muối chua) và dùng nhiệt (luộc, hấp, xào, nướng).",
                "<strong>Trang phục:</strong> Phù hợp lứa tuổi, thời tiết, hoạt động và gọn gàng sạch sẽ."
              ],
              "realLife": "Chọn trang phục vải cotton thoáng mát vào mùa hè và áo len/áo khoác giữ ấm vào mùa đông.",
              "simpleExplain": "Ăn chín uống sôi và mặc đúng trang phục giúp cơ thể luôn khỏe mạnh, lịch sự.",
              "advancedAnalysis": "Không để chung thực phẩm sống và thức ăn chín trong tủ lạnh để tránh nhiễm khuẩn chéo.",
              "quickCheck": {
                "question": "Loại vải nào thấm hút mồ hôi tốt, thoáng mát phù hợp mặc vào mùa hè?",
                "options": [
                  "Vải ni-lông dày",
                  "Vải sợi bông (cotton)",
                  "Vải dạ dày",
                  "Vải len"
                ],
                "answerIndex": 1,
                "explain": "Vải cotton (sợi bông) thoáng khí và thấm mồ hôi tốt."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-cn6-power",
          "title": "Tính điện năng tiêu thụ $A = P \\cdot t$",
          "template": "formulaLab",
          "goal": "Thay đổi công suất thiết bị (W) và thời gian dùng (giờ) để tính điện năng tiêu thụ (Wh).",
          "data": {
            "params": [
              {
                "key": "P",
                "label": "Công suất P (W)",
                "min": 10,
                "max": 2000,
                "step": 10,
                "default": 500
              },
              {
                "key": "t",
                "label": "Thời gian dùng t (giờ)",
                "min": 1,
                "max": 12,
                "step": 1,
                "default": 2
              }
            ],
            "formulaDesc": "$A = P \\times t$ (Wh; $1\\text{ kWh} = 1000\\text{ Wh} = 1$ số điện)",
            "evalExpr": "P * t",
            "unit": "Wh"
          }
        }
      ],
      "exercises": [
        {
          "id": "cn6-ex1",
          "topicKey": "cong-nghe-gia-dinh-6",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Đặc điểm nào KHÔNG phải của ngôi nhà thông minh?",
          "options": [
            "Tiện ích và tự động hóa",
            "An ninh, an toàn cao",
            "Tiết kiệm năng lượng",
            "Tiêu tốn điện năng gấp nhiều lần nhà thường"
          ],
          "answer": 3,
          "hints": [
            "Ngôi nhà thông minh giúp tối ưu điện năng nhờ cảm biến tự tắt khi không có người.",
            "Chọn ý sai."
          ],
          "solution": "Ngôi nhà thông minh giúp tiết kiệm năng lượng chứ không gây tốn điện hơn."
        },
        {
          "id": "cn6-ex2",
          "topicKey": "cong-nghe-gia-dinh-6",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Loại đèn nào tiết kiệm điện năng và có tuổi thọ cao nhất hiện nay?",
          "options": [
            "Đèn LED",
            "Đèn sợi đốt",
            "Đèn huỳnh quang",
            "Đèn dầu"
          ],
          "answer": 0,
          "hints": [
            "Ít tỏa nhiệt, hiệu suất phát sáng cao.",
            "Đèn LED."
          ],
          "solution": "Đèn LED tiết kiệm điện nhất và có tuổi thọ cao."
        },
        {
          "id": "cn6-ex3",
          "topicKey": "cong-nghe-gia-dinh-6",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Bộ phận nào của nồi cơm điện có nhiệm vụ truyền nhiệt trực tiếp làm chín cơm?",
          "options": [
            "Vỏ nồi",
            "Mâm nhiệt",
            "Nút gạt",
            "Dây nguồn"
          ],
          "answer": 1,
          "hints": [
            "Nằm ở đáy nồi tiếp xúc với xoong.",
            "Mâm nhiệt."
          ],
          "solution": "Mâm nhiệt sinh nhiệt để nấu chín cơm."
        },
        {
          "id": "cn6-ex4",
          "topicKey": "cong-nghe-gia-dinh-6",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Phương pháp bảo quản thực phẩm nào giữ được rau củ tươi lâu trong gia đình?",
          "options": [
            "Để cạnh bếp gas",
            "Để ngoài trời nắng",
            "Ngâm nước nóng",
            "Bảo quản ở ngăn mát tủ lạnh đúng nhiệt độ"
          ],
          "answer": 3,
          "hints": [
            "Nhiệt độ thấp làm chậm sự phát triển của vi khuẩn.",
            "Ngăn mát tủ lạnh."
          ],
          "solution": "Ngăn mát tủ lạnh giúp làm chậm quá trình hư hỏng thực phẩm."
        },
        {
          "id": "cn6-ex5",
          "topicKey": "cong-nghe-gia-dinh-6",
          "level": "Vận dụng",
          "type": "Điền đáp án",
          "question": "Một bóng đèn có công suất $20\\text{ W}$ thắp sáng liên tục trong $5$ giờ. Điện năng tiêu thụ là bao nhiêu Wh?",
          "accepts": [
            "100",
            "100 Wh"
          ],
          "hints": [
            "Áp dụng $A = P \\cdot t$.",
            "$20 \\times 5 = ?$"
          ],
          "solution": "$A = 20 \\times 5 = 100\\text{ Wh}$."
        }
      ],
      "exams": [
        {
          "id": "cn6-15p",
          "title": "Kiểm tra 15 phút – Công nghệ 6",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "cn6-ex1",
            "cn6-ex2",
            "cn6-ex3",
            "cn6-ex4",
            "cn6-ex5"
          ]
        }
      ]
    }
  ]
};
