window.APP_PACK = {
  "appId": "studyai-lop7-kntt",
  "appName": "StudyAI Lớp 7 – Kết Nối Tri Thức",
  "shortName": "StudyAI 7",
  "grade": 7,
  "bookSeries": "Kết nối tri thức",
  "themeColor": "#0ea5e9",
  "subjects": [
    {
      "id": "toan7",
      "name": "Toán học 7",
      "icon": "📐",
      "subtitle": "Số hữu tỉ, Số thực, Tỉ lệ thức & Tam giác bằng nhau",
      "accent": "#2563eb",
      "lang": "vi",
      "curriculum": [
        {
          "id": "t7-c1",
          "week": "Tuần 1 – 16",
          "title": "Chương 1 & 2: Số hữu tỉ, Số thực & Giá trị tuyệt đối",
          "topicKey": "so-huu-ti-thuc",
          "description": "Các phép tính số hữu tỉ, lũy thừa, số vô tỉ, căn bậc hai số học và giá trị tuyệt đối.",
          "lessons": [
            {
              "id": "t7-b1",
              "title": "Bài 1: Số hữu tỉ, Lũy thừa & Căn bậc hai số học",
              "objectives": [
                "Thực hiện thành thạo phép cộng, trừ, nhân, chia và lũy thừa số hữu tỉ.",
                "Tính được căn bậc hai số học của số không âm và giá trị tuyệt đối của số thực."
              ],
              "coreKnowledge": [
                "<strong>Số hữu tỉ ($\\mathbb{Q}$):</strong> Số viết được dưới dạng phân số $\\frac{a}{b}$ ($a, b \\in \\mathbb{Z}, b \\ne 0$).",
                "<strong>Lũy thừa:</strong> $(x^m)^n = x^{m \\cdot n}$; $(x \\cdot y)^n = x^n \\cdot y^n$.",
                "<strong>Căn bậc hai số học:</strong> Với $a \\ge 0$, $\\sqrt{a} = x$ nếu $x \\ge 0$ và $x^2 = a$. VD: $\\sqrt{25} = 5$."
              ],
              "realLife": "Tính cạnh của một mảnh đất hình vuông có diện tích $64\\text{ m}^2$ là $\\sqrt{64} = 8\\text{ m}$.",
              "simpleExplain": "Căn bậc hai số học giống như phép 'tìm cạnh hình vuông' khi biết diện tích: $8 \\times 8 = 64$ nên $\\sqrt{64} = 8$.",
              "advancedAnalysis": "Giá trị tuyệt đối $|x| \\ge 0$ với mọi số thực $x$; nếu $|x| = a$ ($a > 0$) thì $x = a$ hoặc $x = -a$.",
              "quickCheck": {
                "question": "Giá trị của $\\sqrt{81} - |-4|$ là:",
                "options": [
                  "13",
                  "5",
                  "77",
                  "9"
                ],
                "answerIndex": 1,
                "explain": "$\\sqrt{81} = 9$ và $|-4| = 4$, nên $9 - 4 = 5$."
              }
            }
          ]
        },
        {
          "id": "t7-c2",
          "week": "Tuần 17 – 35",
          "title": "Chương 3 & 4: Tỉ lệ thức, Đại lượng tỉ lệ & Tam giác",
          "topicKey": "ti-le-tam-giac-7",
          "description": "Tính chất dãy tỉ số bằng nhau, đại lượng tỉ lệ thuận/nghịch và 3 trường hợp bằng nhau của tam giác.",
          "lessons": [
            {
              "id": "t7-b2",
              "title": "Bài 2: Tỉ lệ thức, Dãy tỉ số bằng nhau & Tam giác bằng nhau",
              "objectives": [
                "Vận dụng tính chất dãy tỉ số bằng nhau $\\frac{x}{a} = \\frac{y}{b} = \\frac{x+y}{a+b}$ để giải toán.",
                "Nhận biết 3 trường hợp bằng nhau của tam giác: c.c.c, c.g.c, g.c.g."
              ],
              "coreKnowledge": [
                "<strong>Dãy tỉ số bằng nhau:</strong> $\\frac{x}{a} = \\frac{y}{b} = \\frac{x+y}{a+b} = \\frac{x-y}{a-b}$ (với mẫu khác 0).",
                "<strong>Tổng ba góc trong tam giác:</strong> Luôn bằng $180^\\circ$.",
                "<strong>3 trường hợp bằng nhau của tam giác:</strong> Cạnh–Cạnh–Cạnh (c.c.c), Cạnh–Góc–Cạnh (c.g.c), Góc–Cạnh–Góc (g.c.g)."
              ],
              "realLife": "Chia tiền thưởng theo tỉ lệ ngày công hoặc đo khoảng cách gián tiếp qua hai tam giác bằng nhau.",
              "simpleExplain": "Tổng 3 góc của bất kỳ tam giác nào dù to hay nhỏ cũng luôn đúng bằng $180^\\circ$.",
              "advancedAnalysis": "Trong trường hợp c.g.c, góc phải nằm XEN GIỮA hai cạnh; trong g.c.g, cạnh phải nằm XEN GIỮA hai góc.",
              "quickCheck": {
                "question": "Một tam giác có hai góc bằng $50^\\circ$ và $70^\\circ$. Góc thứ ba có số đo là:",
                "options": [
                  "$50^\\circ$",
                  "$70^\\circ$",
                  "$80^\\circ$",
                  "$60^\\circ$"
                ],
                "answerIndex": 3,
                "explain": "Tổng 3 góc bằng $180^\\circ$, nên góc thứ ba là $180^\\circ - (50^\\circ + 70^\\circ) = 60^\\circ$."
              }
            }
          ]
        },
        {
          "id": "t7-c3",
          "week": "Tuần 22 – 35",
          "title": "Chương 7, 9 & 10: Đa thức một biến, Bất đẳng thức tam giác & Hình lăng trụ",
          "topicKey": "da-thuc-hinh-khoi-7",
          "description": "Biểu thức đại số, cộng trừ đa thức một biến, quan hệ cạnh – góc trong tam giác và hình lăng trụ đứng.",
          "lessons": [
            {
              "id": "t7-b3",
              "title": "Bài 3: Đa thức một biến & Nghiệm của đa thức",
              "objectives": [
                "Xác định được bậc, hệ số cao nhất, hệ số tự do và nghiệm của đa thức một biến."
              ],
              "coreKnowledge": [
                "<strong>Bậc của đa thức một biến:</strong> Số mũ lớn nhất của biến trong đa thức thu gọn khác 0.",
                "<strong>Nghiệm của đa thức $P(x)$:</strong> Giá trị $x = a$ sao cho $P(a) = 0$."
              ],
              "realLife": "Biểu diễn chi phí mua $x$ quyển vở và $1$ hộp bút bằng biểu thức $10x + 25$.",
              "simpleExplain": "Thay số $a$ vào đa thức mà tính ra kết quả bằng $0$ thì $a$ chính là nghiệm!",
              "advancedAnalysis": "Đa thức bậc $n$ có tối đa $n$ nghiệm.",
              "quickCheck": {
                "question": "Giá trị nào sau đây là nghiệm của đa thức $P(x) = 2x - 6$?",
                "options": [
                  "x = 2",
                  "x = -3",
                  "x = 3",
                  "x = 6"
                ],
                "answerIndex": 2,
                "explain": "Thay $x = 3$ vào được $P(3) = 2 \\cdot 3 - 6 = 0$."
              }
            },
            {
              "id": "t7-b4",
              "title": "Bài 4: Quan hệ ba cạnh tam giác & Hình lăng trụ đứng",
              "objectives": [
                "Kiểm tra 3 độ dài có lập thành một tam giác không.",
                "Tính diện tích xung quanh và thể tích hình lăng trụ đứng."
              ],
              "coreKnowledge": [
                "<strong>Bất đẳng thức tam giác:</strong> Tổng độ dài 2 cạnh bất kì luôn <strong>lớn hơn</strong> độ dài cạnh còn lại ($a + b > c$).",
                "<strong>Thể tích hình lăng trụ đứng:</strong> $V = S_{\\text{đáy}} \\cdot h$."
              ],
              "realLife": "Tính thể tích lều cắm trại hoặc thanh sô-cô-la hình lăng trụ đứng tam giác.",
              "simpleExplain": "Muốn 3 que ghép thành tam giác thì 2 que ngắn cộng lại phải dài hơn que dài nhất!",
              "advancedAnalysis": "Trong tam giác, đối diện với góc lớn hơn là cạnh lớn hơn.",
              "quickCheck": {
                "question": "Bộ ba độ dài nào sau đây KHÔNG thể lập thành một tam giác?",
                "options": [
                  "2 cm, 3 cm, 6 cm",
                  "3 cm, 4 cm, 5 cm",
                  "5 cm, 6 cm, 7 cm",
                  "4 cm, 4 cm, 6 cm"
                ],
                "answerIndex": 0,
                "explain": "Vì $2 + 3 = 5 < 6$ nên bộ ba $2, 3, 6$ không lập thành tam giác."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-t7-prop",
          "title": "Đại lượng Tỉ lệ thuận $y = k \\cdot x$",
          "template": "formulaLab",
          "goal": "Thay đổi hệ số tỉ lệ $k$ và giá trị $x$ để quan sát $y$ thay đổi tương ứng.",
          "data": {
            "params": [
              {
                "key": "k",
                "label": "Hệ số tỉ lệ k",
                "min": 1,
                "max": 10,
                "step": 1,
                "default": 3
              },
              {
                "key": "x",
                "label": "Giá trị x",
                "min": 1,
                "max": 20,
                "step": 1,
                "default": 4
              }
            ],
            "formulaDesc": "$y = k \\times x$",
            "evalExpr": "k * x",
            "unit": ""
          }
        },
        {
          "id": "sim-t7-flash",
          "title": "Thẻ ghi nhớ Tam giác bằng nhau & Góc",
          "template": "flashcards",
          "goal": "Ôn nhanh dấu hiệu nhận biết tam giác bằng nhau và hai đường thẳng song song.",
          "data": {
            "cards": [
              {
                "front": "3 trường hợp bằng nhau của tam giác thường",
                "back": "c.c.c | c.g.c (góc xen giữa) | g.c.g (cạnh xen giữa)"
              },
              {
                "front": "Dấu hiệu 2 đường thẳng song song",
                "back": "Có 1 cặp góc so le trong bằng nhau hoặc 1 cặp góc đồng vị bằng nhau."
              },
              {
                "front": "Tổng 3 góc trong một tam giác",
                "back": "Luôn bằng $180^\\circ$."
              }
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "t7-ex1",
          "topicKey": "so-huu-ti-thuc",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Kết quả của phép tính $(-\\frac{1}{2})^3$ là:",
          "options": [
            "$-\\frac{1}{6}$",
            "$\\frac{1}{8}$",
            "$-\\frac{1}{8}$",
            "$\\frac{1}{6}$"
          ],
          "answer": 2,
          "hints": [
            "Lũy thừa bậc lẻ (3) của số âm cho kết quả âm.",
            "$2^3 = 8$."
          ],
          "solution": "$(-\\frac{1}{2})^3 = -\\frac{1}{8}$."
        },
        {
          "id": "t7-ex2",
          "topicKey": "ti-le-tam-giac-7",
          "level": "Thông hiểu",
          "type": "Điền đáp án",
          "question": "Tìm $x$ biết $\\frac{x}{6} = \\frac{10}{12}$. Nhập giá trị của $x$:",
          "accepts": [
            "5"
          ],
          "hints": [
            "Áp dụng tính chất tỉ lệ thức: $x \\cdot 12 = 6 \\cdot 10 = 60$.",
            "$x = 60 : 12$."
          ],
          "solution": "$x = \\frac{6 \\cdot 10}{12} = 5$."
        },
        {
          "id": "t7-ex3",
          "topicKey": "so-huu-ti-thuc",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Giá trị của $(-2)^4$ là:",
          "options": [
            "-16",
            "16",
            "-8",
            "8"
          ],
          "answer": 1,
          "hints": [
            "Lũy thừa bậc chẵn của số âm cho kết quả dương.",
            "$2^4 = 16$."
          ],
          "solution": "$(-2)^4 = 16$."
        },
        {
          "id": "t7-ex4",
          "topicKey": "da-thuc-hinh-khoi-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Bậc của đa thức $P(x) = 5x^3 - 2x^2 + 7x - 1$ là:",
          "options": [
            "5",
            "1",
            "2",
            "3"
          ],
          "answer": 3,
          "hints": [
            "Số mũ lớn nhất của biến x.",
            "x^3 có mũ là 3."
          ],
          "solution": "Số mũ cao nhất của x là 3 nên đa thức có bậc 3."
        },
        {
          "id": "t7-ex5",
          "topicKey": "da-thuc-hinh-khoi-7",
          "level": "Thông hiểu",
          "type": "Điền đáp án",
          "question": "Một hình lăng trụ đứng có diện tích đáy là $15\\text{ cm}^2$ và chiều cao $8\\text{ cm}$. Thể tích hình lăng trụ là bao nhiêu $\\text{cm}^3$?",
          "accepts": [
            "120",
            "120 cm3"
          ],
          "hints": [
            "$V = S_{\\text{đáy}} \\cdot h$.",
            "$15 \\times 8 = ?$"
          ],
          "solution": "$V = 15 \\times 8 = 120\\text{ cm}^3$."
        }
      ],
      "exams": [
        {
          "id": "t7-15p",
          "title": "Kiểm tra 15 phút – Toán 7 (KNTT)",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "t7-ex1",
            "t7-ex2",
            "t7-ex3",
            "t7-ex4",
            "t7-ex5"
          ]
        }
      ],
      "advanced": {
        "enabled": true,
        "exercises": [
          {
            "id": "t7-adv1",
            "topicKey": "ti-le-tam-giac-7",
            "level": "Vận dụng cao",
            "type": "Trắc nghiệm",
            "question": "Biết $\\frac{x}{3} = \\frac{y}{5}$ và $x + y = 32$. Giá trị của $y$ là:",
            "options": [
              "20",
              "12",
              "15",
              "24"
            ],
            "answer": 0,
            "hints": [
              "Áp dụng dãy tỉ số bằng nhau: $\\frac{x}{3} = \\frac{y}{5} = \\frac{x+y}{3+5} = \\frac{32}{8} = 4$.",
              "$y = 5 \\times 4$."
            ],
            "solution": "$\\frac{x}{3} = \\frac{y}{5} = \\frac{32}{8} = 4 \\Rightarrow y = 5 \\cdot 4 = 20$."
          },
          {
            "id": "t7-adv2",
            "topicKey": "so-huu-ti-thuc",
            "level": "Vận dụng cao",
            "type": "Điền đáp án",
            "question": "Tìm giá trị dương của $x$ thỏa mãn $|x - 2| = 5$. Nhập kết quả:",
            "accepts": [
              "7"
            ],
            "hints": [
              "$x - 2 = 5$ hoặc $x - 2 = -5$.",
              "Suy ra $x = 7$ hoặc $x = -3$, chọn giá trị dương."
            ],
            "solution": "$x - 2 = 5 \\Rightarrow x = 7$ (hoặc $x = -3$, loại vì cần giá trị dương)."
          }
        ]
      }
    },
    {
      "id": "nguvan7",
      "name": "Ngữ văn 7",
      "icon": "📖",
      "subtitle": "Thơ 4–5 chữ, Truyện viễn tưởng, Nói quá & Phó từ",
      "accent": "#ea580c",
      "lang": "vi",
      "curriculum": [
        {
          "id": "nv7-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Tiếng Việt 7 – Số từ, Phó từ & Biện pháp tu từ",
          "topicKey": "tieng-viet-7",
          "description": "Số từ, phó từ, biện pháp nói quá – nói giảm nói tránh và phép liên kết câu.",
          "lessons": [
            {
              "id": "nv7-b1",
              "title": "Bài 1: Số từ, Phó từ & Nói quá, Nói giảm nói tránh",
              "objectives": [
                "Phân biệt được số từ, phó từ trong câu văn.",
                "Hiểu tác dụng của biện pháp nói quá và nói giảm nói tránh."
              ],
              "coreKnowledge": [
                "<strong>Phó từ:</strong> Chuyên đi kèm động từ, tính từ để bổ sung ý nghĩa (<em>đã, đang, sẽ, rất, hơi, lắm, không</em>).",
                "<strong>Nói quá:</strong> Phóng đại mức độ, quy mô để gây ấn tượng mạnh (VD: <em>'Đêm tháng Năm chưa nằm đã sáng'</em>).",
                "<strong>Nói giảm nói tránh:</strong> Diễn đạt tế nhị, tránh gây cảm giác đau buồn hoặc nặng nề (VD: <em>'Bác đã đi rồi sao, Bác ơi!'</em>)."
              ],
              "realLife": "Dùng nói giảm nói tránh khi góp ý nhẹ nhàng với bạn bè để tránh làm bạn tổn thương.",
              "simpleExplain": "Phó từ đứng cạnh động từ/tính từ (như 'đang học', 'rất đẹp'); nói quá phóng đại lên, còn nói giảm nói tránh để nói khéo, tế nhị.",
              "advancedAnalysis": "Nói quá khác với nói khoác ở mục đích nghệ thuật biểu cảm, không nhằm đánh lừa người nghe.",
              "quickCheck": {
                "question": "Câu thơ 'Thuận vợ thuận chồng tát biển Đông cũng cạn' sử dụng biện pháp tu từ nào?",
                "options": [
                  "Nói giảm nói tránh",
                  "Nói quá",
                  "Hoán dụ",
                  "Chơi chữ"
                ],
                "answerIndex": 1,
                "explain": "'Tát biển Đông cũng cạn' phóng đại sức mạnh đoàn kết -> biện pháp nói quá."
              }
            },
            {
              "id": "nv7-b2",
              "title": "Bài 2: Truyện khoa học viễn tưởng & Tùy bút, Tản văn",
              "objectives": [
                "Nhận biết đề tài và yếu tố tưởng tượng dựa trên cơ sở khoa học.",
                "Hiểu chất trữ tình trong tùy bút, tản văn."
              ],
              "coreKnowledge": [
                "<strong>Truyện khoa học viễn tưởng:</strong> Dựa trên tri thức khoa học để tưởng tượng tương lai, vũ trụ, đại dương (VD: <em>Hai vạn dặm dưới đáy biển</em>)."
              ],
              "realLife": "Khơi gợi niềm đam mê khám phá khoa học và vũ trụ.",
              "simpleExplain": "Truyện viễn tưởng có căn cứ khoa học, khác với chi tiết thần kì của cổ tích.",
              "advancedAnalysis": "Chú ý lời đối thoại và không gian, thời gian giả định trong truyện.",
              "quickCheck": {
                "question": "Điểm cốt lõi tạo nên sự hấp dẫn của truyện khoa học viễn tưởng là gì?",
                "options": [
                  "Các phép thuật thần kì cổ tích",
                  "Không có nhân vật",
                  "Luôn viết bằng thơ lục bát",
                  "Sự tưởng tượng táo bạo dựa trên cơ sở tri thức khoa học"
                ],
                "answerIndex": 3,
                "explain": "Truyện khoa học viễn tưởng kết hợp trí tưởng tượng với kiến thức khoa học."
              }
            },
            {
              "id": "nv7-b3",
              "title": "Bài 3: Mạch lạc, Liên kết trong văn bản & Dấu chấm lửng",
              "objectives": [
                "Nhận biết các phép liên kết câu (lặp, thế, nối) và công dụng dấu chấm lửng (...)."
              ],
              "coreKnowledge": [
                "<strong>Dấu chấm lửng (...):</strong> Biểu thị còn nhiều sự vật chưa liệt kê hết, lời nói bỏ dở hoặc nhịp điệu kéo dài."
              ],
              "realLife": "Dùng dấu chấm lửng khi kể nhiều món ăn ngon mà chưa liệt kê hết.",
              "simpleExplain": "Dấu ba chấm (...) ở cuối câu báo hiệu 'còn nữa' hoặc ngập ngừng cảm xúc.",
              "advancedAnalysis": "Văn bản mạch lạc khi các câu cùng hướng về một chủ đề chung và sắp xếp hợp lí.",
              "quickCheck": {
                "question": "Dấu chấm lửng (...) trong 'Chợ quê bán đủ thứ: rau, cá, thịt, hoa quả...' có tác dụng gì?",
                "options": [
                  "Kết thúc câu hỏi",
                  "Đánh dấu lời nói trực tiếp",
                  "Tỏ ý còn nhiều sự vật tương tự chưa liệt kê hết",
                  "Báo hiệu tên tác giả"
                ],
                "answerIndex": 2,
                "explain": "Dấu chấm lửng ở cuối chuỗi liệt kê tỏ ý còn nhiều thứ nữa."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-nv7-cards",
          "title": "Kiến thức Tiếng Việt 7 trọng tâm",
          "template": "hotspotCards",
          "goal": "Bấm vào từng mục để xem dấu hiệu và ví dụ.",
          "data": {
            "cards": [
              {
                "icon": "🔢",
                "title": "Số từ",
                "detail": "Chỉ số lượng (hai, ba) hoặc thứ tự (thứ nhất, thứ hai)."
              },
              {
                "icon": "➕",
                "title": "Phó từ",
                "detail": "Đi kèm động/tính từ: đã, đang, sẽ, rất, quá, không, đừng."
              },
              {
                "icon": "💥",
                "title": "Nói quá",
                "detail": "Phóng đại quy mô/tính chất để tăng sức biểu cảm."
              }
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "nv7-ex1",
          "topicKey": "tieng-viet-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Từ in đậm trong cụm từ '<strong>đã</strong> hoàn thành bài tập' thuộc từ loại nào?",
          "options": [
            "Phó từ",
            "Danh từ",
            "Quan hệ từ",
            "Số từ"
          ],
          "answer": 0,
          "hints": [
            "'đã' đứng trước động từ 'hoàn thành' để chỉ thời gian quá khứ.",
            "Từ chuyên đi kèm động từ, tính từ là phó từ."
          ],
          "solution": "'đã' là phó từ chỉ thời gian đi kèm động từ 'hoàn thành'."
        },
        {
          "id": "nv7-ex2",
          "topicKey": "tieng-viet-7",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Câu nào sử dụng biện pháp NÓI QUÁ?",
          "options": [
            "Hoa nở rực rỡ",
            "Mùa thu trời trong xanh",
            "Cày đồng đang buổi ban trưa / Mồ hôi thánh thót như mưa ruộng cày",
            "Bé đi học sớm"
          ],
          "answer": 2,
          "hints": [
            "Phóng đại mồ hôi nhiều 'như mưa'.",
            "Chọn câu thơ ca dao."
          ],
          "solution": "'Mồ hôi thánh thót như mưa ruộng cày' phóng đại nỗi vất vả của người nông dân."
        },
        {
          "id": "nv7-ex3",
          "topicKey": "tieng-viet-7",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Biện pháp 'nói giảm nói tránh' có tác dụng chính là gì?",
          "options": [
            "Gây cười hài hước",
            "Diễn đạt tế nhị, tránh gây cảm giác đau buồn hoặc nặng nề",
            "Phóng đại sự thật",
            "Tạo âm thanh vang dội"
          ],
          "answer": 1,
          "hints": [
            "Dùng khi nhắc chuyện buồn hoặc góp ý khéo léo.",
            "Tránh cảm giác nặng nề."
          ],
          "solution": "Nói giảm nói tránh giúp diễn đạt tế nhị, lịch sự và giảm cảm giác đau buồn."
        },
        {
          "id": "nv7-ex4",
          "topicKey": "tieng-viet-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Từ 'thứ ba' trong 'Em đứng thứ ba trong hàng' là:",
          "options": [
            "Số từ chỉ số lượng",
            "Đại từ",
            "Phó từ",
            "Số từ chỉ thứ tự"
          ],
          "answer": 3,
          "hints": [
            "Chỉ vị trí xếp hạng.",
            "Số từ chỉ thứ tự."
          ],
          "solution": "'thứ ba' là số từ chỉ thứ tự."
        },
        {
          "id": "nv7-ex5",
          "topicKey": "tieng-viet-7",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "Thể thơ bốn chữ, năm chữ thường gieo vần nào là phổ biến?",
          "options": [
            "Vần chân và vần lưng linh hoạt",
            "Chỉ gieo vần ở tiếng đầu",
            "Không bao giờ có vần",
            "Chỉ dùng 2 câu 6–8"
          ],
          "answer": 0,
          "hints": [
            "Khác với thơ lục bát cố định 6–8.",
            "Gieo vần chân/vần cách linh hoạt."
          ],
          "solution": "Thơ 4 chữ, 5 chữ thường gieo vần chân (liền hoặc cách) rất linh hoạt."
        }
      ],
      "exams": [
        {
          "id": "nv7-15p",
          "title": "Kiểm tra 15 phút – Ngữ văn 7",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "nv7-ex1",
            "nv7-ex2",
            "nv7-ex3",
            "nv7-ex4",
            "nv7-ex5"
          ]
        }
      ]
    },
    {
      "id": "tienganh7",
      "name": "Tiếng Anh 7",
      "icon": "🌍",
      "subtitle": "Global Success (U1–U12) – Hobbies, Traffic & Energy",
      "accent": "#0d9488",
      "lang": "en",
      "curriculum": [
        {
          "id": "e7-c1",
          "week": "Units 1 – 12",
          "title": "Module 1: Verbs of Liking, Comparisons & Future Continuous",
          "topicKey": "english-7",
          "description": "Động từ chỉ sở thích + V-ing, so sánh giống/khác (the same as, different from), 'used to', đại từ sở hữu.",
          "lessons": [
            {
              "id": "e7-b1",
              "title": "Lesson 1: 'like/enjoy + V-ing' & 'used to + V'",
              "objectives": [
                "Dùng đúng cấu trúc: 'like / love / enjoy / hate + V-ing'.",
                "Sử dụng 'used to + V' nói về thói quen trong quá khứ nay không còn."
              ],
              "coreKnowledge": [
                "<strong>Sở thích:</strong> <em>enjoy / love / hate + V-ing</em>. VD: <em>I enjoy gardening.</em>",
                "<strong>Thói quen quá khứ:</strong> <em>S + used to + V</em> (đã từng làm gì). Phủ định: <em>didn't use to + V</em>."
              ],
              "realLife": "Kể về sở thích cuối tuần và thói quen hồi tiểu học ('I used to walk to school').",
              "simpleExplain": "Sau 'enjoy' là V-ing; còn 'used to' luôn đi với động từ nguyên thể.",
              "advancedAnalysis": "Phân biệt tính từ sở hữu (my, your, their) + Danh từ và đại từ sở hữu (mine, yours, theirs) đứng độc lập.",
              "quickCheck": {
                "question": "My brother enjoys ______ model cars in his free time.",
                "options": [
                  "collect",
                  "collecting",
                  "collected",
                  "to collecting"
                ],
                "answerIndex": 1,
                "explain": "Sau động từ 'enjoy' ta luôn dùng V-ing -> 'collecting'."
              }
            },
            {
              "id": "e7-b2",
              "title": "Lesson 2: Comparisons ('as...as', 'different from') & Traffic",
              "objectives": [
                "So sánh ngang bằng 'as + adj + as' và 'It + takes + thời gian'."
              ],
              "coreKnowledge": [
                "<strong>So sánh ngang bằng:</strong> <em>This film is as interesting as that one.</em>",
                "<strong>Giao thông:</strong> <em>How far is it from... to...?</em> / <em>We should obey traffic rules.</em>"
              ],
              "realLife": "Hỏi khoảng cách từ nhà đến trường và nhắc bạn đội mũ bảo hiểm.",
              "simpleExplain": "Giống nhau dùng 'as ... as', khác nhau dùng 'different from'.",
              "advancedAnalysis": "'not as/so + adj + as' tương đương với so sánh kém hơn.",
              "quickCheck": {
                "question": "'______ is it from your house to school?' – 'About 2 kilometres.'",
                "options": [
                  "How often",
                  "How much",
                  "How long",
                  "How far"
                ],
                "answerIndex": 3,
                "explain": "Hỏi khoảng cách dùng 'How far'."
              }
            },
            {
              "id": "e7-b3",
              "title": "Lesson 3: Sources of Energy & Future Continuous",
              "objectives": [
                "Phân biệt năng lượng tái tạo (solar, wind, hydro) và không tái tạo (coal, oil)."
              ],
              "coreKnowledge": [
                "<strong>Future Continuous:</strong> <em>S + will be + V-ing</em> (hành động đang diễn ra tại thời điểm xác định trong tương lai)."
              ],
              "realLife": "Nói về kế hoạch tiết kiệm điện và sử dụng năng lượng mặt trời.",
              "simpleExplain": "Có giờ cụ thể ở tương lai (như 'at 9 a.m. tomorrow') thì chia 'will be + V-ing'!",
              "advancedAnalysis": "Biển báo giao thông: 'You must stop at the red light.'",
              "quickCheck": {
                "question": "Which energy source is renewable (tái tạo)?",
                "options": [
                  "Coal",
                  "Oil",
                  "Solar energy",
                  "Natural gas"
                ],
                "answerIndex": 2,
                "explain": "Năng lượng mặt trời (solar energy) là nguồn năng lượng tái tạo."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-e7-flash",
          "title": "Flashcards Ngữ pháp Global Success 7",
          "template": "flashcards",
          "goal": "Ôn nhanh cấu trúc ngữ pháp trọng tâm Tiếng Anh 7.",
          "data": {
            "cards": [
              {
                "front": "used to + V",
                "back": "Đã từng làm gì trong quá khứ (nay không còn)"
              },
              {
                "front": "different from / the same as",
                "back": "Khác với / Giống với"
              },
              {
                "front": "Although + S + V, ...",
                "back": "Mặc dù ... (không đi cùng 'but' trong cùng câu)"
              }
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "e7-ex1",
          "topicKey": "english-7",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "______ it rained heavily yesterday, we still went to the music festival.",
          "options": [
            "Although",
            "However",
            "Because",
            "Despite"
          ],
          "answer": 0,
          "hints": [
            "Hai vế có nghĩa tương phản (mưa to – vẫn đi lễ hội).",
            "Theo sau là mệnh đề (S + V) nên dùng 'Although'."
          ],
          "solution": "'Although' đứng trước mệnh đề để chỉ sự nhượng bộ (Mặc dù...)."
        },
        {
          "id": "e7-ex2",
          "topicKey": "english-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "My father ______ ride a motorbike to work, but now he goes by bus.",
          "options": [
            "use to",
            "using to",
            "used to",
            "uses to"
          ],
          "answer": 2,
          "hints": [
            "Thói quen trong quá khứ nay đã thay đổi.",
            "Cấu trúc: used to + V."
          ],
          "solution": "'used to + V' diễn tả thói quen trong quá khứ."
        },
        {
          "id": "e7-ex3",
          "topicKey": "english-7",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Is this your notebook? – No, ______ is blue.",
          "options": [
            "my",
            "mine",
            "me",
            "I"
          ],
          "answer": 1,
          "hints": [
            "Đứng một mình làm chủ ngữ thay cho 'my notebook'.",
            "Dùng đại từ sở hữu 'mine'."
          ],
          "solution": "'mine' (= my notebook) là đại từ sở hữu."
        },
        {
          "id": "e7-ex4",
          "topicKey": "english-7",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Your hobby is different ______ mine.",
          "options": [
            "to",
            "with",
            "as",
            "from"
          ],
          "answer": 3,
          "hints": [
            "Cấu trúc: different + giới từ gì?",
            "different from."
          ],
          "solution": "Cụm cố định: 'different from' (khác với)."
        },
        {
          "id": "e7-ex5",
          "topicKey": "english-7",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "At 8 p.m. tomorrow, we ______ a documentary about solar energy.",
          "options": [
            "will be watching",
            "watched",
            "watch",
            "are watch"
          ],
          "answer": 0,
          "hints": [
            "Thời điểm xác định trong tương lai: 'At 8 p.m. tomorrow'.",
            "Thì Tương lai tiếp diễn: will be + V-ing."
          ],
          "solution": "'At 8 p.m. tomorrow' dùng thì Tương lai tiếp diễn: 'will be watching'."
        }
      ],
      "exams": [
        {
          "id": "e7-15p",
          "title": "Kiểm tra 15 phút – Tiếng Anh 7",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "e7-ex1",
            "e7-ex2",
            "e7-ex3",
            "e7-ex4",
            "e7-ex5"
          ]
        }
      ]
    },
    {
      "id": "khtn7",
      "name": "Khoa học tự nhiên 7",
      "icon": "🔬",
      "subtitle": "Nguyên tử, Liên kết hóa học, Tốc độ, Âm – Quang – Từ",
      "accent": "#059669",
      "lang": "vi",
      "curriculum": [
        {
          "id": "kh7-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Nguyên tử, Liên kết hóa học & Tốc độ chuyển động",
          "topicKey": "khtn-7",
          "description": "Cấu tạo nguyên tử, bảng tuần hoàn, liên kết ion/cộng hóa trị và tốc độ $v = s/t$.",
          "lessons": [
            {
              "id": "kh7-b1",
              "title": "Bài 1: Nguyên tử & Tốc độ chuyển động ($v = s : t$)",
              "objectives": [
                "Nêu được 3 loại hạt cấu tạo nên nguyên tử: proton (+), neutron (0), electron (-).",
                "Vận dụng công thức tốc độ $v = \\frac{s}{t}$ và đổi đơn vị $\\text{m/s} \\leftrightarrow \\text{km/h}$."
              ],
              "coreKnowledge": [
                "<strong>Nguyên tử:</strong> Hạt nhân mang điện dương (gồm proton $+$ và neutron không mang điện); lớp vỏ gồm các electron mang điện âm ($-$). Số $p =$ số $e$.",
                "<strong>Tốc độ:</strong> $v = \\frac{s}{t}$ (đơn vị chuẩn $\\text{m/s}$ hoặc $\\text{km/h}$). $1\\text{ m/s} = 3{,}6\\text{ km/h}$."
              ],
              "realLife": "Biển báo tốc độ trên đường ghi $60\\text{ km/h}$ giúp tài xế giữ khoảng cách an toàn.",
              "simpleExplain": "Tốc độ cho biết trong 1 giờ (hoặc 1 giây) vật đi được bao xa: càng nhanh thì tốc độ càng lớn.",
              "advancedAnalysis": "Muốn đổi $\\text{m/s}$ sang $\\text{km/h}$ ta nhân $3{,}6$; ngược lại đổi $\\text{km/h}$ sang $\\text{m/s}$ ta chia $3{,}6$.",
              "quickCheck": {
                "question": "Một vận động viên chạy $100\\text{ m}$ hết $10\\text{ giây}$. Tốc độ chạy của vận động viên đó là:",
                "options": [
                  "$1000\\text{ m/s}$",
                  "$10\\text{ m/s}$",
                  "$0{,}1\\text{ m/s}$",
                  "$10\\text{ km/h}$"
                ],
                "answerIndex": 1,
                "explain": "$v = s : t = 100 : 10 = 10\\text{ m/s}$."
              }
            },
            {
              "id": "kh7-b2",
              "title": "Bài 2: Liên kết Ion – Cộng hóa trị & Âm thanh, Ánh sáng",
              "objectives": [
                "Phân biệt liên kết ion và liên kết cộng hóa trị.",
                "Nêu được sự phản xạ ánh sáng và bản chất âm thanh."
              ],
              "coreKnowledge": [
                "<strong>Liên kết hóa học:</strong> Liên kết ion tạo thành giữa kim loại và phi kim (như NaCl); liên kết cộng hóa trị dùng chung electron giữa các phi kim (như $H_2O, CO_2$).",
                "<strong>Định luật phản xạ ánh sáng:</strong> Góc phản xạ bằng góc tới ($i' = i$)."
              ],
              "realLife": "Muối ăn (NaCl) có liên kết ion; gương phẳng phản xạ ánh sáng giúp ta soi gương.",
              "simpleExplain": "Liên kết ion là 'cho – nhận' electron; liên kết cộng hóa trị là 'dùng chung' electron!",
              "advancedAnalysis": "Âm thanh có tần số càng lớn nghe càng bổng (cao), biên độ càng lớn nghe càng to.",
              "quickCheck": {
                "question": "Trong phản xạ ánh sáng trên gương phẳng, nếu góc tới bằng $30^\\circ$ thì góc phản xạ bằng bao nhiêu?",
                "options": [
                  "$60^\\circ$",
                  "$15^\\circ$",
                  "$90^\\circ$",
                  "$30^\\circ$"
                ],
                "answerIndex": 3,
                "explain": "Theo định luật phản xạ ánh sáng, góc phản xạ luôn bằng góc tới ($30^\\circ$)."
              }
            },
            {
              "id": "kh7-b3",
              "title": "Bài 3: Từ trường Trái Đất & Hô hấp tế bào, Cảm ứng ở sinh vật",
              "objectives": [
                "Biết tính chất nam châm, la bàn và quá trình hô hấp tế bào."
              ],
              "coreKnowledge": [
                "<strong>Nam châm:</strong> Có 2 cực Bắc (N) và Nam (S); cùng cực đẩy nhau, khác cực hút nhau.",
                "<strong>Hô hấp tế bào:</strong> Phân giải chất hữu cơ với ô-xi tạo năng lượng ATP, khí $CO_2$ và nước."
              ],
              "realLife": "Dùng la bàn để xác định phương hướng Bắc – Nam dựa vào từ trường Trái Đất.",
              "simpleExplain": "Hai cực cùng tên của nam châm đẩy nhau, khác tên hút nhau!",
              "advancedAnalysis": "Sinh vật có tính cảm ứng (như cây hướng về phía ánh sáng) giúp thích nghi với môi trường.",
              "quickCheck": {
                "question": "Khi đặt cực Bắc (N) của hai thanh nam châm lại gần nhau thì chúng sẽ:",
                "options": [
                  "Hút nhau mạnh",
                  "Không tương tác",
                  "Đẩy nhau ra",
                  "Mất từ tính ngay"
                ],
                "answerIndex": 2,
                "explain": "Hai cực cùng tên (N–N hoặc S–S) đẩy nhau."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-kh7-speed",
          "title": "Máy tính Tốc độ chuyển động $v = s / t$",
          "template": "formulaLab",
          "goal": "Thay đổi quãng đường và thời gian để tính tốc độ chuyển động.",
          "data": {
            "params": [
              {
                "key": "s",
                "label": "Quãng đường s (km)",
                "min": 10,
                "max": 200,
                "step": 10,
                "default": 120
              },
              {
                "key": "t",
                "label": "Thời gian t (giờ)",
                "min": 1,
                "max": 10,
                "step": 1,
                "default": 2
              }
            ],
            "formulaDesc": "$v = s / t$ (km/giờ)",
            "evalExpr": "round((s / t) * 10) / 10",
            "unit": "km/h"
          }
        }
      ],
      "exercises": [
        {
          "id": "kh7-ex1",
          "topicKey": "khtn-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Trong nguyên tử, loại hạt nào mang điện tích âm?",
          "options": [
            "Electron",
            "Neutron",
            "Hạt nhân",
            "Proton"
          ],
          "answer": 0,
          "hints": [
            "Hạt chuyển động ở lớp vỏ nguyên tử.",
            "Kí hiệu là e (-)."
          ],
          "solution": "Electron nằm ở lớp vỏ và mang điện tích âm."
        },
        {
          "id": "kh7-ex2",
          "topicKey": "khtn-7",
          "level": "Thông hiểu",
          "type": "Điền đáp án",
          "question": "Một ô tô đi quãng đường $150\\text{ km}$ trong $3$ giờ. Tốc độ của ô tô là bao nhiêu km/h?",
          "accepts": [
            "50",
            "50 km/h"
          ],
          "hints": [
            "Áp dụng $v = s : t$.",
            "$150 : 3 = ?$"
          ],
          "solution": "$v = 150 : 3 = 50\\text{ km/h}$."
        },
        {
          "id": "kh7-ex3",
          "topicKey": "khtn-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Tốc độ $10\\text{ m/s}$ tương ứng với bao nhiêu $\\text{km/h}$?",
          "options": [
            "$3{,}6\\text{ km/h}$",
            "$10\\text{ km/h}$",
            "$36\\text{ km/h}$",
            "$360\\text{ km/h}$"
          ],
          "answer": 2,
          "hints": [
            "$1\\text{ m/s} = 3{,}6\\text{ km/h}$.",
            "$10 \\times 3{,}6 = ?$"
          ],
          "solution": "$10\\text{ m/s} = 10 \\times 3{,}6 = 36\\text{ km/h}$."
        },
        {
          "id": "kh7-ex4",
          "topicKey": "khtn-7",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Trong nguyên tử trung hòa về điện, số hạt proton luôn bằng số hạt nào?",
          "options": [
            "Neutron",
            "Electron",
            "Tổng p + n",
            "Hạt nhân"
          ],
          "answer": 1,
          "hints": [
            "Điện tích dương (+) cân bằng điện tích âm (-).",
            "Số p = số e."
          ],
          "solution": "Trong nguyên tử, số proton (+) bằng số electron (-)."
        },
        {
          "id": "kh7-ex5",
          "topicKey": "khtn-7",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "Quá trình quang hợp của cây xanh tạo ra sản phẩm chính nào?",
          "options": [
            "Khí các-bô-níc và nước",
            "Chỉ tạo ra hơi nước",
            "Muối khoáng",
            "Chất hữu cơ (glucose) và khí ô-xi"
          ],
          "answer": 3,
          "hints": [
            "Cây hấp thụ CO2 và nước dưới ánh sáng.",
            "Giải phóng O2 và tạo chất hữu cơ."
          ],
          "solution": "Quang hợp tạo ra chất hữu cơ và giải phóng khí ô-xi."
        }
      ],
      "exams": [
        {
          "id": "kh7-15p",
          "title": "Kiểm tra 15 phút – KHTN 7",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "kh7-ex1",
            "kh7-ex2",
            "kh7-ex3",
            "kh7-ex4",
            "kh7-ex5"
          ]
        }
      ]
    },
    {
      "id": "lichsu7",
      "name": "Lịch sử 7",
      "icon": "🏺",
      "subtitle": "Trung đại Thế giới & Đại Việt (Lý – Trần – Hồ – Lê sơ)",
      "accent": "#b91c1c",
      "lang": "vi",
      "curriculum": [
        {
          "id": "ls7-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Đại Việt thời Lý, Trần, Hồ & Lê sơ (TK XI – đầu TK XVI)",
          "topicKey": "lich-su-7",
          "description": "Các triều đại phong kiến Việt Nam từ thế kỉ XI đến đầu thế kỉ XVI (trước khi phong trào Tây Sơn diễn ra ở lớp 8).",
          "lessons": [
            {
              "id": "ls7-b1",
              "title": "Bài 1: Đại Việt thời Lý – Trần – Hồ & Khởi nghĩa Lam Sơn",
              "objectives": [
                "Nêu được những thắng lợi chống ngoại xâm tiêu biểu thời Lý, Trần và Khởi nghĩa Lam Sơn.",
                "Trình bày được công lao của Lý Thường Kiệt, Trần Hưng Đạo, Lê Lợi, Nguyễn Trãi."
              ],
              "coreKnowledge": [
                "<strong>Thời Lý (1009–1225):</strong> Lý Thường Kiệt chủ động 'Tiên phát chế nhân', lập phòng tuyến sông Như Nguyệt đánh thắng quân Tống (1077).",
                "<strong>Thời Trần (1226–1400):</strong> Ba lần kháng chiến thắng lợi trước quân Mông – Nguyên với chiến thắng Bạch Đằng (1288).",
                "<strong>Khởi nghĩa Lam Sơn & Nhà Lê sơ (1418–1527):</strong> Lê Lợi và Nguyễn Trãi đánh đuổi quân Minh, mở ra triều đại Lê sơ thịnh trị."
              ],
              "realLife": "Tên đường Lý Thường Kiệt, Trần Hưng Đạo, Lê Lợi, Nguyễn Trãi và tác phẩm 'Bình Ngô đại cáo' nhắc nhớ lịch sử hào hùng.",
              "simpleExplain": "Lịch sử 7 phần Đại Việt đi từ nhà Lý → nhà Trần → nhà Hồ → Khởi nghĩa Lam Sơn và nhà Lê sơ (đến đầu thế kỉ XVI).",
              "advancedAnalysis": "Bộ luật 'Quốc triều hình luật' (Luật Hồng Đức) thời vua Lê Thánh Tông là bộ luật tiến bộ bậc nhất thời phong kiến Việt Nam.",
              "quickCheck": {
                "question": "Phòng tuyến sông Như Nguyệt năm 1077 gắn với tên tuổi vị tướng nào thời Lý?",
                "options": [
                  "Lý Thường Kiệt",
                  "Trần Hưng Đạo",
                  "Lê Lợi",
                  "Hồ Quý Ly"
                ],
                "answerIndex": 0,
                "explain": "Lý Thường Kiệt chỉ huy quân dân nhà Lý lập phòng tuyến sông Như Nguyệt đánh tan quân Tống năm 1077."
              }
            },
            {
              "id": "ls7-b2",
              "title": "Bài 2: Tây Âu Trung đại & Các cuộc Phát kiến Địa lí",
              "objectives": [
                "Nắm được sự hình thành xã hội phong kiến Tây Âu và ý nghĩa các cuộc phát kiến địa lí (C. Cô-lôm-bô, Ma-gien-lăng)."
              ],
              "coreKnowledge": [
                "<strong>Phát kiến địa lí (TK XV–XVI):</strong> Tìm ra châu Mỹ (1492) và đi vòng quanh thế giới (1519–1522), mở ra giao lưu kinh tế – văn hóa toàn cầu."
              ],
              "realLife": "Từ thế kỉ XVI, bản đồ thế giới được vẽ đầy đủ hơn nhờ các chuyến hải hành vượt đại dương.",
              "simpleExplain": "Các nhà thám hiểm đi tàu biển tìm ra vùng đất mới và chứng minh Trái Đất hình cầu!",
              "advancedAnalysis": "Phong trào Văn hóa Phục hưng đề cao giá trị con người và khoa học tự nhiên.",
              "quickCheck": {
                "question": "Ai là người chỉ huy đoàn thám hiểm đầu tiên đi vòng quanh thế giới (1519–1522)?",
                "options": [
                  "C. Cô-lôm-bô",
                  "Ph. Ma-gien-lăng",
                  "V. Ga-ma",
                  "Mác-cô Pô-lô"
                ],
                "answerIndex": 1,
                "explain": "Đoàn thám hiểm của Ph. Ma-gien-lăng thực hiện chuyến đi vòng quanh thế giới đầu tiên."
              }
            },
            {
              "id": "ls7-b3",
              "title": "Bài 3: Trung Quốc, Ấn Độ & Đông Nam Á thời cổ – trung đại",
              "objectives": [
                "Nêu thành tựu văn hóa nổi bật của Trung Quốc (4 phát minh lớn), Ấn Độ và Đông Nam Á (Ăng-co Vát)."
              ],
              "coreKnowledge": [
                "<strong>4 phát minh lớn của Trung Quốc:</strong> Giấy, kĩ thuật in, la bàn, thuốc súng.",
                "<strong>Đông Nam Á:</strong> Quần thể đền Ăng-co Vát (Cam-pu-chia) là di sản kiến trúc kiệt xuất."
              ],
              "realLife": "Giấy và la bàn từ thời cổ trung đại vẫn gắn bó mật thiết với đời sống hiện đại.",
              "simpleExplain": "Văn hóa Ấn Độ ảnh hưởng sâu sắc đến kiến trúc và chữ viết nhiều nước Đông Nam Á.",
              "advancedAnalysis": "Vương quốc Chăm-pa và Phù Nam thuộc vùng văn hóa cổ ở Đông Nam Á.",
              "quickCheck": {
                "question": "Quần thể kiến trúc Ăng-co Vát nổi tiếng nằm ở quốc gia Đông Nam Á nào?",
                "options": [
                  "Thái Lan",
                  "In-đô-nê-xi-a",
                  "Lào",
                  "Cam-pu-chia"
                ],
                "answerIndex": 3,
                "explain": "Ăng-co Vát là kì quan kiến trúc nổi tiếng của Cam-pu-chia."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-ls7-order",
          "title": "Thứ tự các triều đại Đại Việt (Lớp 7)",
          "template": "orderMatch",
          "goal": "Xếp các triều đại phong kiến từ thế kỉ XI đến đầu thế kỉ XVI theo đúng trình tự.",
          "data": {
            "items": [
              "1. Nhà Lý (1009 – 1225)",
              "2. Nhà Trần (1226 – 1400)",
              "3. Nhà Hồ (1400 – 1407)",
              "4. Nhà Lê sơ (1428 – 1527)"
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "ls7-ex1",
          "topicKey": "lich-su-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Ai là tác giả của áng thiên cổ hùng văn 'Bình Ngô đại cáo'?",
          "options": [
            "Lý Thường Kiệt",
            "Trần Hưng Đạo",
            "Nguyễn Trãi",
            "Lê Quý Đôn"
          ],
          "answer": 2,
          "hints": [
            "Danh nhân văn hóa thế giới, quân sư của Lê Lợi trong khởi nghĩa Lam Sơn.",
            "Nguyễn Trãi."
          ],
          "solution": "Nguyễn Trãi viết 'Bình Ngô đại cáo' tổng kết thắng lợi của khởi nghĩa Lam Sơn."
        },
        {
          "id": "ls7-ex2",
          "topicKey": "lich-su-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Cuộc kháng chiến chống quân Tống năm 1077 trên sông Như Nguyệt do ai chỉ huy?",
          "options": [
            "Lý Thường Kiệt",
            "Ngô Quyền",
            "Lê Hoàn",
            "Hồ Quý Ly"
          ],
          "answer": 0,
          "hints": [
            "Vị tướng kiệt xuất thời nhà Lý.",
            "Tác giả bài thơ 'Nam quốc sơn hà'."
          ],
          "solution": "Lý Thường Kiệt chỉ huy trận phòng tuyến sông Như Nguyệt năm 1077."
        },
        {
          "id": "ls7-ex3",
          "topicKey": "lich-su-7",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Ba lần kháng chiến chống quân xâm lược Mông – Nguyên thắng lợi thuộc về triều đại nào?",
          "options": [
            "Nhà Lý",
            "Nhà Hồ",
            "Nhà Trần",
            "Nhà Tiền Lê"
          ],
          "answer": 2,
          "hints": [
            "Gắn với Hội nghị Diên Hồng và Trần Hưng Đạo.",
            "Nhà Trần."
          ],
          "solution": "Nhà Trần đã 3 lần đánh thắng quân xâm lược Mông – Nguyên (TK XIII)."
        },
        {
          "id": "ls7-ex4",
          "topicKey": "lich-su-7",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Khởi nghĩa Lam Sơn (1418–1427) đánh đuổi quân xâm lược nào?",
          "options": [
            "Quân Tống",
            "Quân Minh",
            "Quân Xiêm",
            "Quân Mông – Nguyên"
          ],
          "answer": 1,
          "hints": [
            "Lê Lợi lãnh đạo cuộc khởi nghĩa kéo dài 10 năm.",
            "Đánh đuổi quân Minh."
          ],
          "solution": "Khởi nghĩa Lam Sơn thắng lợi đánh đuổi quân Minh, lập nên triều Lê sơ."
        },
        {
          "id": "ls7-ex5",
          "topicKey": "lich-su-7",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "Bộ luật tiêu biểu được ban hành dưới thời vua Lê Thánh Tông (nhà Lê sơ) là:",
          "options": [
            "Hình thư",
            "Hoàng Việt luật lệ",
            "Luật Giao thông",
            "Quốc triều hình luật (Luật Hồng Đức)"
          ],
          "answer": 3,
          "hints": [
            "Gắn với niên hiệu Hồng Đức của vua Lê Thánh Tông.",
            "Quốc triều hình luật."
          ],
          "solution": "Quốc triều hình luật (Luật Hồng Đức) là bộ luật hoàn chỉnh nhất thời Lê sơ."
        }
      ],
      "exams": [
        {
          "id": "ls7-15p",
          "title": "Kiểm tra 15 phút – Lịch sử 7",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "ls7-ex1",
            "ls7-ex2",
            "ls7-ex3",
            "ls7-ex4",
            "ls7-ex5"
          ]
        }
      ]
    },
    {
      "id": "diali7",
      "name": "Địa lí 7",
      "icon": "🗺️",
      "subtitle": "Các châu lục trên Thế giới (Á, Âu, Phi, Mỹ, Đại Dương)",
      "accent": "#0891b2",
      "lang": "vi",
      "curriculum": [
        {
          "id": "dl7-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Thiên nhiên & Dân cư các Châu lục",
          "topicKey": "dia-li-7",
          "description": "Đặc điểm tự nhiên, dân cư và kinh tế của châu Âu, châu Á, châu Phi, châu Mỹ, châu Đại Dương, châu Nam Cực.",
          "lessons": [
            {
              "id": "dl7-b1",
              "title": "Bài 1: Đặc điểm nổi bật các Châu lục",
              "objectives": [
                "So sánh được diện tích, dân số và đặc điểm tự nhiên nổi bật của các châu lục.",
                "Nêu được vai trò của rừng nhiệt đới A-ma-dôn và châu Nam Cực."
              ],
              "coreKnowledge": [
                "<strong>Châu Á:</strong> Diện tích rộng lớn nhất và đông dân nhất thế giới; có dãy Hi-ma-lay-a cao nhất.",
                "<strong>Châu Phi:</strong> Phần lớn nằm giữa hai chí tuyến nên nóng, nhiều hoang mạc (Xa-ha-ra).",
                "<strong>Châu Mỹ:</strong> Có rừng nhiệt đới A-ma-dôn được ví là 'lá phổi xanh của Trái Đất'."
              ],
              "realLife": "Bảo vệ rừng A-ma-dôn và hạn chế băng tan ở châu Nam Cực giúp chống biến đổi khí hậu toàn cầu.",
              "simpleExplain": "Châu Á lớn nhất, đông dân nhất; Châu Phi nóng và nhiều hoang mạc; Châu Nam Cực lạnh nhất toàn băng tuyết.",
              "advancedAnalysis": "Châu Đại Dương có tỉ lệ dân cư thành thị rất cao và nhiều loài thú có túi đặc trưng (kangaroo, koala).",
              "quickCheck": {
                "question": "Châu lục nào có diện tích lớn nhất và đông dân nhất thế giới?",
                "options": [
                  "Châu Á",
                  "Châu Âu",
                  "Châu Phi",
                  "Châu Mỹ"
                ],
                "answerIndex": 0,
                "explain": "Châu Á là châu lục rộng lớn nhất và có số dân đông nhất thế giới."
              }
            },
            {
              "id": "dl7-b2",
              "title": "Bài 2: Châu Âu & Châu Á – Thiên nhiên, Dân cư và Kinh tế",
              "objectives": [
                "So sánh đặc điểm khí hậu, dân cư và kinh tế của châu Âu và châu Á."
              ],
              "coreKnowledge": [
                "<strong>Châu Âu:</strong> Phần lớn khí hậu ôn đới, dân số già, nhiều nước công nghiệp phát triển.",
                "<strong>Châu Á:</strong> Khí hậu phân hóa đa dạng (gió mùa và lục địa), dân số đông nhất thế giới."
              ],
              "realLife": "Liên minh châu Âu (EU) là một trong những trung tâm kinh tế lớn của thế giới.",
              "simpleExplain": "Châu Âu nhỏ hơn nhiều nhưng có nền công nghiệp phát triển sớm và dân số già.",
              "advancedAnalysis": "Gió mùa châu Á mang lại lượng mưa dồi dào giúp phát triển trồng lúa nước.",
              "quickCheck": {
                "question": "Vấn đề dân số nổi bật hiện nay ở nhiều nước Châu Âu là gì?",
                "options": [
                  "Dân số quá trẻ",
                  "Cơ cấu dân số già và tỉ lệ gia tăng tự nhiên rất thấp",
                  "Bùng nổ dân số nhanh",
                  "Thiếu thành phố lớn"
                ],
                "answerIndex": 1,
                "explain": "Châu Âu có cơ cấu dân số già, nhiều nước đối mặt thiếu hụt lao động trẻ."
              }
            },
            {
              "id": "dl7-b3",
              "title": "Bài 3: Châu Phi, Châu Mỹ, Châu Đại Dương & Châu Nam Cực",
              "objectives": [
                "Nêu đặc điểm nổi bật của Châu Phi, Châu Mỹ, Châu Đại Dương và Châu Nam Cực."
              ],
              "coreKnowledge": [
                "<strong>Châu Phi:</strong> Nóng và khô bậc nhất thế giới, giàu khoáng sản.",
                "<strong>Châu Nam Cực:</strong> Không có dân cư sinh sống thường xuyên, chỉ có các trạm nghiên cứu khoa học."
              ],
              "realLife": "Bảo vệ động vật quý hiếm (chim cánh cụt ở Nam Cực, voi và sư tử ở châu Phi).",
              "simpleExplain": "Mỗi châu lục có nét riêng: châu Nam Cực chỉ có các nhà khoa học làm việc tại trạm nghiên cứu!",
              "advancedAnalysis": "Hiệp ước Nam Cực quy định sử dụng châu Nam Cực vì mục đích hòa bình và khoa học.",
              "quickCheck": {
                "question": "Châu lục nào không có dân cư sinh sống thường xuyên mà chỉ có các nhà khoa học đến nghiên cứu?",
                "options": [
                  "Châu Đại Dương",
                  "Châu Âu",
                  "Châu Phi",
                  "Châu Nam Cực"
                ],
                "answerIndex": 3,
                "explain": "Châu Nam Cực quá lạnh nên chỉ có các trạm nghiên cứu khoa học."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-dl7-cards",
          "title": "Bản đồ nhanh các Châu lục",
          "template": "hotspotCards",
          "goal": "Bấm vào từng châu lục để xem đặc điểm tiêu biểu.",
          "data": {
            "cards": [
              {
                "icon": "🌏",
                "title": "Châu Á",
                "detail": "Rộng nhất, đông dân nhất; địa hình đa dạng, có đỉnh Everest."
              },
              {
                "icon": "🦁",
                "title": "Châu Phi",
                "detail": "Khí hậu nóng khô, có hoang mạc Xa-ha-ra lớn nhất thế giới."
              },
              {
                "icon": "🌲",
                "title": "Châu Mỹ",
                "detail": "Trải dài nhiều đới khí hậu, có rừng mưa nhiệt đới A-ma-dôn."
              }
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "dl7-ex1",
          "topicKey": "dia-li-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Rừng nhiệt đới lớn nhất thế giới nằm ở châu lục nào?",
          "options": [
            "Châu Âu",
            "Châu Phi",
            "Châu Mỹ (Nam Mỹ)",
            "Châu Nam Cực"
          ],
          "answer": 2,
          "hints": [
            "Rừng A-ma-dôn thuộc khu vực Nam Mỹ.",
            "Chọn Châu Mỹ."
          ],
          "solution": "Rừng A-ma-dôn ở Nam Mỹ (Châu Mỹ) là rừng nhiệt đới lớn nhất thế giới."
        },
        {
          "id": "dl7-ex2",
          "topicKey": "dia-li-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Hoang mạc Xa-ha-ra rộng lớn nhất thế giới nằm ở châu lục nào?",
          "options": [
            "Châu Phi",
            "Châu Á",
            "Châu Mỹ",
            "Châu Úc"
          ],
          "answer": 0,
          "hints": [
            "Nằm ở Bắc Phi.",
            "Châu Phi."
          ],
          "solution": "Hoang mạc Xa-ha-ra nằm ở phía bắc Châu Phi."
        },
        {
          "id": "dl7-ex3",
          "topicKey": "dia-li-7",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Châu lục nào lạnh nhất thế giới với lớp băng dày phủ quanh năm?",
          "options": [
            "Châu Âu",
            "Châu Đại Dương",
            "Châu Nam Cực",
            "Châu Á"
          ],
          "answer": 2,
          "hints": [
            "Nằm quanh cực Nam.",
            "Châu Nam Cực."
          ],
          "solution": "Châu Nam Cực được mệnh danh là 'cực lạnh' của thế giới."
        },
        {
          "id": "dl7-ex4",
          "topicKey": "dia-li-7",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Loài thú có túi đặc trưng (kangaroo, koala) sinh sống chủ yếu ở châu lục nào?",
          "options": [
            "Châu Âu",
            "Châu Đại Dương (Ô-xtrây-li-a)",
            "Châu Phi",
            "Châu Nam Cực"
          ],
          "answer": 1,
          "hints": [
            "Xứ sở chuột túi.",
            "Châu Đại Dương."
          ],
          "solution": "Châu Đại Dương (nổi bật là Ô-xtrây-li-a) có nhiều loài thú có túi độc đáo."
        },
        {
          "id": "dl7-ex5",
          "topicKey": "dia-li-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Đỉnh núi Everest cao nhất thế giới thuộc dãy núi nào ở Châu Á?",
          "options": [
            "An-đét",
            "U-ran",
            "An-pơ",
            "Hi-ma-lay-a"
          ],
          "answer": 3,
          "hints": [
            "Dãy núi đồ sộ nhất Châu Á.",
            "Hi-ma-lay-a."
          ],
          "solution": "Đỉnh Everest thuộc dãy Hi-ma-lay-a (Châu Á)."
        }
      ],
      "exams": [
        {
          "id": "dl7-15p",
          "title": "Kiểm tra 15 phút – Địa lí 7",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "dl7-ex1",
            "dl7-ex2",
            "dl7-ex3",
            "dl7-ex4",
            "dl7-ex5"
          ]
        }
      ]
    },
    {
      "id": "gdcd7",
      "name": "GDCD 7",
      "icon": "🤝",
      "subtitle": "Giữ chữ tín, Quản lí tiền & Phòng chống bạo lực học đường",
      "accent": "#d97706",
      "lang": "vi",
      "curriculum": [
        {
          "id": "cd7-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Chữ tín, Quản lí tài chính & An toàn học đường",
          "topicKey": "gdcd-7",
          "description": "Giữ chữ tín, ứng phó bạo lực học đường và quản lí tiền hợp lí.",
          "lessons": [
            {
              "id": "cd7-b1",
              "title": "Bài 1: Giữ chữ tín & Phòng chống bạo lực học đường",
              "objectives": [
                "Hiểu được ý nghĩa của việc giữ chữ tín trong học tập và cuộc sống.",
                "Biết cách phòng tránh và xử lí khi gặp bạo lực học đường."
              ],
              "coreKnowledge": [
                "<strong>Giữ chữ tín:</strong> Coi trọng lòng tin của mọi người đối với mình, hoàn thành đúng cam kết.",
                "<strong>Phòng chống bạo lực học đường:</strong> Không gây gổ, không cổ vũ đánh nhau; khi có nguy cơ hãy tìm sự hỗ trợ từ thầy cô, gia đình."
              ],
              "realLife": "Không quay clip hay chia sẻ cảnh bạn bè xô xát lên mạng xã hội mà phải báo ngay cho thầy cô can ngăn.",
              "simpleExplain": "Giữ chữ tín giúp mọi người tin tưởng mình; nói không với bạo lực học đường giúp trường học an toàn, thân thiện.",
              "advancedAnalysis": "Bạo lực học đường bao gồm cả bạo lực thể chất, tinh thần (lăng mạ, cô lập) và bạo lực trên không gian mạng.",
              "quickCheck": {
                "question": "Khi chứng kiến bạn học bị đe dọa hoặc bắt nạt, em nên làm gì?",
                "options": [
                  "Báo ngay cho giáo viên chủ nhiệm, ban giám hiệu hoặc người lớn tin cậy",
                  "Làm ngơ đi chỗ khác",
                  "Cổ vũ hai bên",
                  "Quay video đăng lên mạng xã hội"
                ],
                "answerIndex": 0,
                "explain": "Báo cho thầy cô và người lớn kịp thời là cách xử lí đúng đắn và an toàn nhất."
              }
            },
            {
              "id": "cd7-b2",
              "title": "Bài 2: Quan tâm, cảm thông & Quản lí tiền hiệu quả",
              "objectives": [
                "Biết quan tâm, chia sẻ với mọi người và lập kế hoạch thu chi cá nhân."
              ],
              "coreKnowledge": [
                "<strong>Quản lí tiền:</strong> Ghi chép thu chi, phân biệt nhu cầu thiết yếu, tránh mua sắm theo cảm tính và tiết kiệm."
              ],
              "realLife": "Dành một phần tiền lì xì hoặc tiền thưởng để mua sách và giúp đỡ bạn nghèo.",
              "simpleExplain": "Tiết kiệm không phải keo kiệt mà là dùng tiền đúng lúc, đúng chỗ!",
              "advancedAnalysis": "Cảm thông giúp gắn kết gia đình, bạn bè và cộng đồng.",
              "quickCheck": {
                "question": "Nguyên tắc nào giúp quản lí tiền cá nhân hiệu quả?",
                "options": [
                  "Chi tiêu không cần ghi chép",
                  "Ghi chép thu chi, ưu tiên nhu cầu thiết yếu và tiết kiệm",
                  "Mua mọi thứ bạn bè có",
                  "Vay nợ để tiêu dùng"
                ],
                "answerIndex": 1,
                "explain": "Ghi chép thu chi và ưu tiên việc thiết yếu giúp quản lí tài chính tốt."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-cd7-cards",
          "title": "Kỹ năng Công dân Lớp 7",
          "template": "hotspotCards",
          "goal": "Bấm vào từng kỹ năng để xem cách thực hành.",
          "data": {
            "cards": [
              {
                "icon": "🤝",
                "title": "Giữ chữ tín",
                "detail": "Đúng hẹn, làm tròn trách nhiệm được giao."
              },
              {
                "icon": "🕊️",
                "title": "Chống bạo lực",
                "detail": "Giải quyết mâu thuẫn bằng đối thoại hòa bình, không công kích trên mạng."
              },
              {
                "icon": "💳",
                "title": "Quản lí tiền",
                "detail": "Ghi chép thu chi, tiết kiệm tiền mừng tuổi cho mục tiêu học tập."
              }
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "cd7-ex1",
          "topicKey": "gdcd-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Việc làm nào sau đây thể hiện quản lí tiền hiệu quả?",
          "options": [
            "Tiêu hết toàn bộ tiền ngay khi vừa có",
            "Vay mượn bạn bè để mua đồ chơi đắt tiền",
            "Mua mọi món đồ thấy quảng cáo trên mạng",
            "Lập kế hoạch chi tiêu và trích một phần để tiết kiệm"
          ],
          "answer": 3,
          "hints": [
            "Chi tiêu có kế hoạch và biết tiết kiệm.",
            "Chọn phương án hợp lí nhất."
          ],
          "solution": "Lập kế hoạch chi tiêu và tiết kiệm là cách quản lí tài chính cá nhân thông minh."
        },
        {
          "id": "cd7-ex2",
          "topicKey": "gdcd-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Hành vi nào thể hiện giữ chữ tín?",
          "options": [
            "Trì hoãn không báo trước",
            "Hứa rồi quên",
            "Giao bài đúng hạn như đã cam kết với nhóm",
            "Nói một đằng làm một nẻo"
          ],
          "answer": 2,
          "hints": [
            "Thực hiện đúng lời hứa và trách nhiệm.",
            "Giao bài đúng hạn."
          ],
          "solution": "Hoàn thành đúng cam kết với mọi người là giữ chữ tín."
        },
        {
          "id": "cd7-ex3",
          "topicKey": "gdcd-7",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Hành động nào thuộc về bạo lực học đường trên không gian mạng?",
          "options": [
            "Lập nhóm nói xấu, chế ảnh xúc phạm bạn học",
            "Chia sẻ tài liệu ôn tập",
            "Gửi lời chúc mừng sinh nhật bạn",
            "Hỏi bài qua tin nhắn"
          ],
          "answer": 0,
          "hints": [
            "Xúc phạm danh dự, cô lập bạn trên mạng.",
            "Bắt nạt qua mạng."
          ],
          "solution": "Nói xấu, chế ảnh xúc phạm bạn là bạo lực tinh thần trên không gian mạng."
        },
        {
          "id": "cd7-ex4",
          "topicKey": "gdcd-7",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "Vì sao học sinh cần biết cách phòng tránh tệ nạn xã hội?",
          "options": [
            "Vì chỉ người lớn mới bị ảnh hưởng",
            "Vì đó là chuyện bình thường",
            "Vì tệ nạn xã hội gây hại sức khỏe, nhân cách và tương lai",
            "Không cần quan tâm"
          ],
          "answer": 2,
          "hints": [
            "Ma túy, cờ bạc... hủy hoại bản thân và gia đình.",
            "Bảo vệ tương lai."
          ],
          "solution": "Phòng tránh tệ nạn xã hội giúp bảo vệ sức khỏe, đạo đức và tương lai của mỗi người."
        },
        {
          "id": "cd7-ex5",
          "topicKey": "gdcd-7",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Tự hào về truyền thống quê hương giúp mỗi học sinh điều gì?",
          "options": [
            "Xa lánh nơi khác",
            "Thêm yêu quê hương và có động lực học tập, xây dựng đất nước",
            "Không cần học tập",
            "Chỉ biết khoe khoang"
          ],
          "answer": 1,
          "hints": [
            "Ý nghĩa tích cực của truyền thống quê hương.",
            "Có động lực phấn đấu."
          ],
          "solution": "Truyền thống quê hương bồi đắp tình yêu nước và động lực cống hiến."
        }
      ],
      "exams": [
        {
          "id": "cd7-15p",
          "title": "Kiểm tra 15 phút – GDCD 7",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "cd7-ex1",
            "cd7-ex2",
            "cd7-ex3",
            "cd7-ex4",
            "cd7-ex5"
          ]
        }
      ]
    },
    {
      "id": "tinhoc7",
      "name": "Tin học 7",
      "icon": "💻",
      "subtitle": "Hệ điều hành, Mạng xã hội, Bảng tính Excel & Thuật toán",
      "accent": "#7c3aed",
      "lang": "vi",
      "curriculum": [
        {
          "id": "th7-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Bảng tính điện tử (Excel) & An toàn mạng xã hội",
          "topicKey": "tin-hoc-7",
          "description": "Công thức và các hàm SUM, AVERAGE, MAX, MIN trong bảng tính; ứng xử văn minh trên mạng.",
          "lessons": [
            {
              "id": "th7-b1",
              "title": "Bài 1: Các hàm cơ bản trong Bảng tính điện tử",
              "objectives": [
                "Viết đúng cú pháp công thức bắt đầu bằng dấu `=` trong bảng tính.",
                "Sử dụng đúng các hàm `SUM`, `AVERAGE`, `MAX`, `MIN`."
              ],
              "coreKnowledge": [
                "<strong>Quy tắc:</strong> Mọi công thức trong bảng tính đều phải bắt đầu bằng dấu <code>=</code>.",
                "<strong>4 hàm cơ bản:</strong> <code>=SUM(...)</code> (tính tổng), <code>=AVERAGE(...)</code> (tính trung bình cộng), <code>=MAX(...)</code> (giá trị lớn nhất), <code>=MIN(...)</code> (giá trị nhỏ nhất)."
              ],
              "realLife": "Dùng hàm `=AVERAGE(B2:E2)` để tính điểm trung bình các môn học tự động.",
              "simpleExplain": "SUM là cộng tổng, AVERAGE là trung bình, MAX là lớn nhất, MIN là nhỏ nhất — luôn nhớ dấu `=` ở đầu!",
              "advancedAnalysis": "Địa chỉ khối ô viết bằng dấu hai chấm ở giữa, ví dụ `A1:A10`.",
              "quickCheck": {
                "question": "Trong phần mềm bảng tính, hàm nào dùng để tính giá trị TRUNG BÌNH CỘNG?",
                "options": [
                  "=MIN(A1:A5)",
                  "=SUM(A1:A5)",
                  "=MAX(A1:A5)",
                  "=AVERAGE(A1:A5)"
                ],
                "answerIndex": 3,
                "explain": "Hàm `AVERAGE` dùng để tính trung bình cộng của các số trong vùng chọn."
              }
            },
            {
              "id": "th7-b2",
              "title": "Bài 2: Hệ điều hành, Phần mềm ứng dụng & Thuật toán tìm kiếm, sắp xếp",
              "objectives": [
                "Phân biệt hệ điều hành và phần mềm ứng dụng.",
                "Hiểu ý tưởng tìm kiếm tuần tự, tìm kiếm nhị phân và sắp xếp."
              ],
              "coreKnowledge": [
                "<strong>Hệ điều hành (Windows, macOS, Android, iOS):</strong> Quản lí phần cứng và điều khiển các phần mềm ứng dụng chạy trên máy.",
                "<strong>Tìm kiếm nhị phân:</strong> Chỉ áp dụng khi danh sách đã được <strong>sắp xếp</strong>, mỗi bước loại đi một nửa dữ liệu."
              ],
              "realLife": "Tìm từ trong từ điển rất nhanh giống như tìm kiếm nhị phân vì các từ đã xếp theo thứ tự A–Z.",
              "simpleExplain": "Tìm kiếm nhị phân giống trò đoán số: chia đôi ở giữa để loại một nửa mỗi lần, cực kì nhanh!",
              "advancedAnalysis": "Sắp xếp nổi bọt (Bubble Sort) hoặc sắp xếp chọn giúp đưa dãy số về đúng thứ tự.",
              "quickCheck": {
                "question": "Điều kiện bắt buộc để áp dụng thuật toán TÌM KIẾM NHỊ PHÂN là gì?",
                "options": [
                  "Danh sách đã được sắp xếp theo thứ tự",
                  "Danh sách phải có ít hơn 5 phần tử",
                  "Danh sách không có số",
                  "Phải dùng máy in"
                ],
                "answerIndex": 0,
                "explain": "Tìm kiếm nhị phân chỉ thực hiện được khi danh sách đã được sắp xếp."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-th7-cards",
          "title": "Tra cứu 4 Hàm Bảng tính Lớp 7",
          "template": "hotspotCards",
          "goal": "Bấm vào từng hàm để xem công dụng và cú pháp.",
          "data": {
            "cards": [
              {
                "icon": "➕",
                "title": "=SUM(vùng)",
                "detail": "Tính tổng các giá trị số trong vùng ô."
              },
              {
                "icon": "📊",
                "title": "=AVERAGE(vùng)",
                "detail": "Tính trung bình cộng các giá trị số."
              },
              {
                "icon": "⬆️",
                "title": "=MAX(vùng) / =MIN(vùng)",
                "detail": "Tìm giá trị lớn nhất / nhỏ nhất."
              }
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "th7-ex1",
          "topicKey": "tin-hoc-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Kí tự nào bắt buộc phải gõ đầu tiên khi nhập công thức vào một ô tính?",
          "options": [
            "Dấu +",
            "Dấu =",
            "Dấu *",
            "Dấu :"
          ],
          "answer": 1,
          "hints": [
            "Ví dụ: =A1+B1.",
            "Luôn bắt đầu bằng dấu bằng (=)."
          ],
          "solution": "Dấu `=` là kí tự bắt buộc đầu tiên khi nhập công thức bảng tính."
        },
        {
          "id": "th7-ex2",
          "topicKey": "tin-hoc-7",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Hàm nào dùng để tính TỔNG giá trị của khối ô `B2:B10`?",
          "options": [
            "=AVERAGE(B2:B10)",
            "=MIN(B2:B10)",
            "=MAX(B2:B10)",
            "=SUM(B2:B10)"
          ],
          "answer": 3,
          "hints": [
            "Sum tiếng Anh nghĩa là Tổng.",
            "=SUM(B2:B10)."
          ],
          "solution": "Hàm `=SUM(B2:B10)` tính tổng các ô từ B2 đến B10."
        },
        {
          "id": "th7-ex3",
          "topicKey": "tin-hoc-7",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Để tìm điểm CAO NHẤT trong vùng `D2:D30`, ta dùng hàm:",
          "options": [
            "=MIN(D2:D30)",
            "=SUM(D2:D30)",
            "=MAX(D2:D30)",
            "=AVERAGE(D2:D30)"
          ],
          "answer": 2,
          "hints": [
            "Max viết tắt của Maximum (lớn nhất).",
            "=MAX(D2:D30)."
          ],
          "solution": "Hàm `=MAX(...)` trả về giá trị lớn nhất."
        },
        {
          "id": "th7-ex4",
          "topicKey": "tin-hoc-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Thiết bị nào sau đây là THIẾT BỊ RA của máy tính?",
          "options": [
            "Máy in và Loa",
            "Chuột",
            "Bàn phím",
            "Micro"
          ],
          "answer": 0,
          "hints": [
            "Đưa thông tin từ máy tính ra ngoài cho người dùng.",
            "Máy in và Loa."
          ],
          "solution": "Máy in (in giấy) và Loa (phát âm thanh) là thiết bị ra."
        },
        {
          "id": "th7-ex5",
          "topicKey": "tin-hoc-7",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "Khi sử dụng mạng xã hội, hành động nào là KHÔNG AN TOÀN?",
          "options": [
            "Cài đặt quyền riêng tư cho tài khoản",
            "Không chia sẻ số điện thoại cá nhân công khai",
            "Bấm vào đường link lạ hứa hẹn tặng quà miễn phí",
            "Hỏi ý kiến bố mẹ khi gặp tin nhắn đe dọa"
          ],
          "answer": 2,
          "hints": [
            "Link lạ dễ chứa mã độc hoặc lừa đảo chiếm tài khoản.",
            "Tránh bấm link lạ."
          ],
          "solution": "Không bấm vào các đường link lạ để tránh mất tài khoản và mã độc."
        }
      ],
      "exams": [
        {
          "id": "th7-15p",
          "title": "Kiểm tra 15 phút – Tin học 7",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "th7-ex1",
            "th7-ex2",
            "th7-ex3",
            "th7-ex4",
            "th7-ex5"
          ]
        }
      ]
    },
    {
      "id": "congnghe7",
      "name": "Công nghệ 7",
      "icon": "🌱",
      "subtitle": "Trồng trọt, Lâm nghiệp, Chăn nuôi & Thủy sản",
      "accent": "#0284c7",
      "lang": "vi",
      "curriculum": [
        {
          "id": "cn7-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Trồng trọt, Bảo vệ rừng & Chăn nuôi – Thủy sản",
          "topicKey": "cong-nghe-7",
          "description": "Quy trình trồng trọt, chăm sóc rừng và nuôi dưỡng vật nuôi, thủy sản an toàn.",
          "lessons": [
            {
              "id": "cn7-b1",
              "title": "Bài 1: Quy trình trồng trọt & Bảo vệ rừng",
              "objectives": [
                "Nêu được các bước chính trong quy trình trồng trọt.",
                "Hiểu vai trò của rừng và các biện pháp bảo vệ rừng."
              ],
              "coreKnowledge": [
                "<strong>Quy trình trồng trọt:</strong> Làm đất, bón phân lót $\\rightarrow$ Gieo trồng $\\rightarrow$ Chăm sóc (tưới nước, làm cỏ, bón thúc, phòng trừ sâu bệnh) $\\rightarrow$ Thu hoạch.",
                "<strong>Bảo vệ rừng:</strong> Không chặt phá rừng bừa bãi, phòng chống cháy rừng và tích cực trồng cây gây rừng."
              ],
              "realLife": "Ưu tiên dùng phân bón hữu cơ và biện pháp sinh học để bảo vệ đất và tạo nông sản sạch.",
              "simpleExplain": "Làm đất tốt giống như chuẩn bị ngôi nhà êm ái cho hạt giống nảy mầm khỏe mạnh.",
              "advancedAnalysis": "Rừng phòng hộ đầu nguồn giúp giữ đất, chống xói mòn và hạn chế lũ lụt.",
              "quickCheck": {
                "question": "Bước đầu tiên trong quy trình trồng trọt là gì?",
                "options": [
                  "Thu hoạch",
                  "Làm đất và bón phân lót",
                  "Phòng trừ sâu bệnh",
                  "Tưới nước"
                ],
                "answerIndex": 1,
                "explain": "Phải làm đất tơi xốp và bón phân lót trước khi gieo hạt/trồng cây."
              }
            },
            {
              "id": "cn7-b2",
              "title": "Bài 2: Chăn nuôi & Thủy sản bền vững",
              "objectives": [
                "Biết quy trình nuôi dưỡng, chăm sóc vật nuôi và bảo vệ môi trường thủy sản."
              ],
              "coreKnowledge": [
                "<strong>Chăm sóc vật nuôi:</strong> Cho ăn đủ chất dinh dưỡng, vệ sinh chuồng trại, tiêm phòng vắc-xin định kì.",
                "<strong>Thủy sản:</strong> Quản lí chất lượng nước ao nuôi và thu hoạch đúng lứa."
              ],
              "realLife": "Tiêm phòng dịch bệnh cho vật nuôi giúp bảo vệ đàn vật nuôi và sức khỏe con người.",
              "simpleExplain": "Phòng bệnh bằng tiêm phòng và vệ sinh chuồng trại luôn tốt hơn chữa bệnh!",
              "advancedAnalysis": "Nuôi trồng thủy sản theo tiêu chuẩn VietGAP giúp nâng cao chất lượng xuất khẩu.",
              "quickCheck": {
                "question": "Biện pháp nào quan trọng nhất để phòng chống dịch bệnh cho vật nuôi?",
                "options": [
                  "Không dọn chuồng trại",
                  "Thả rông vật nuôi ốm chung với đàn",
                  "Cho vật nuôi uống nước bẩn",
                  "Tiêm phòng vắc-xin định kì và giữ chuồng trại sạch sẽ, thoáng mát"
                ],
                "answerIndex": 3,
                "explain": "Tiêm phòng và vệ sinh chuồng trại là biện pháp phòng bệnh hiệu quả nhất."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-cn7-order",
          "title": "Sắp xếp Quy trình Trồng trọt",
          "template": "orderMatch",
          "goal": "Xếp đúng thứ tự 4 bước trong quy trình trồng trọt.",
          "data": {
            "items": [
              "1. Làm đất và bón phân lót",
              "2. Gieo hạt hoặc trồng cây con",
              "3. Chăm sóc (tưới nước, làm cỏ, bón phân thúc)",
              "4. Thu hoạch và bảo quản nông sản"
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "cn7-ex1",
          "topicKey": "cong-nghe-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Loại rừng nào có vai trò chính là điều hòa nguồn nước, chống xói mòn đất và hạn chế lũ lụt?",
          "options": [
            "Rừng phòng hộ",
            "Vườn cây ăn quả",
            "Rừng đặc dụng",
            "Rừng sản xuất"
          ],
          "answer": 0,
          "hints": [
            "Tên gọi thể hiện chức năng bảo vệ, che chắn.",
            "Rừng phòng hộ."
          ],
          "solution": "Rừng phòng hộ giúp bảo vệ nguồn nước, chống xói mòn và thiên tai."
        },
        {
          "id": "cn7-ex2",
          "topicKey": "cong-nghe-7",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Công việc nào thuộc bước 'Chăm sóc cây trồng'?",
          "options": [
            "Cày bừa đất",
            "Tưới nước, làm cỏ, bón phân thúc",
            "Thu hoạch lúa",
            "Đóng gói sản phẩm"
          ],
          "answer": 1,
          "hints": [
            "Thực hiện sau khi gieo trồng và trước khi thu hoạch.",
            "Tưới nước, làm cỏ, bón thúc."
          ],
          "solution": "Tưới nước, làm cỏ, vun xới, bón phân thúc thuộc khâu chăm sóc."
        },
        {
          "id": "cn7-ex3",
          "topicKey": "cong-nghe-7",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Biện pháp nào giúp bảo vệ môi trường trong chăn nuôi và thủy sản?",
          "options": [
            "Xả trực tiếp chất thải xuống sông",
            "Đốt rác thải nhựa gần chuồng",
            "Dùng chất cấm để vật nuôi lớn nhanh",
            "Xây dựng hầm biogas xử lí chất thải và nuôi theo tiêu chuẩn an toàn sinh học"
          ],
          "answer": 3,
          "hints": [
            "Xử lí chất thải sạch sẽ, tận dụng khí đốt sinh học.",
            "Hầm biogas."
          ],
          "solution": "Xây hầm biogas và áp dụng an toàn sinh học giúp bảo vệ môi trường."
        },
        {
          "id": "cn7-ex4",
          "topicKey": "cong-nghe-7",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Trong trồng trọt, phân bón hữu cơ có ưu điểm gì?",
          "options": [
            "Không cung cấp chất dinh dưỡng",
            "Làm đất nhanh bạc màu",
            "Làm đất tơi xốp, cải tạo đất và an toàn cho môi trường",
            "Gây ô nhiễm nguồn nước nặng nề"
          ],
          "answer": 2,
          "hints": [
            "Nguồn gốc tự nhiên (phân chuồng ủ hoai, phân xanh).",
            "Cải tạo đất tốt."
          ],
          "solution": "Phân hữu cơ giúp cải tạo độ phì nhiêu và làm đất tơi xốp bền vững."
        },
        {
          "id": "cn7-ex5",
          "topicKey": "cong-nghe-7",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "Để phòng chống cháy rừng vào mùa khô, người dân cần làm gì?",
          "options": [
            "Tuân thủ quy định phòng cháy, phát quang đường băng cản lửa và không mang lửa vào rừng",
            "Vứt tàn thuốc trong rừng",
            "Đốt thực bì bừa bãi khi gió lớn",
            "Không cần tuần tra bảo vệ rừng"
          ],
          "answer": 0,
          "hints": [
            "Kiểm soát nguồn lửa trong mùa hanh khô.",
            "Đường băng cản lửa."
          ],
          "solution": "Không mang lửa vào rừng và làm đường băng cản lửa giúp ngăn cháy rừng."
        }
      ],
      "exams": [
        {
          "id": "cn7-15p",
          "title": "Kiểm tra 15 phút – Công nghệ 7",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "cn7-ex1",
            "cn7-ex2",
            "cn7-ex3",
            "cn7-ex4",
            "cn7-ex5"
          ]
        }
      ]
    }
  ]
};
