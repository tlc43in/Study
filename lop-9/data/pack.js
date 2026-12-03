window.APP_PACK = {
  "appId": "studyai-lop9-kntt",
  "appName": "StudyAI Lớp 9 – Kết Nối Tri Thức (Ôn Thi Vào 10)",
  "shortName": "StudyAI 9",
  "grade": 9,
  "bookSeries": "Kết nối tri thức",
  "themeColor": "#dc2626",
  "subjects": [
    {
      "id": "toan9",
      "name": "Toán học 9",
      "icon": "📐",
      "subtitle": "Căn thức, Hệ phương trình, Vi-ét & Đường tròn (Ôn vào 10)",
      "accent": "#2563eb",
      "lang": "vi",
      "curriculum": [
        {
          "id": "t9-c1",
          "week": "Tập 1 • Chương I – II",
          "title": "Chương I & II: Hệ phương trình bậc nhất hai ẩn & Bất phương trình bậc nhất một ẩn",
          "topicKey": "can-thuc-he-pt-9",
          "description": "Phương trình & hệ hai phương trình bậc nhất hai ẩn; bất đẳng thức và bất phương trình bậc nhất một ẩn.",
          "lessons": [
            {
              "id": "t9-b1",
              "title": "Bài 1–6: Hệ hai phương trình bậc nhất hai ẩn & Bất phương trình",
              "objectives": [
                "Giải được hệ phương trình bậc nhất hai ẩn bằng phương pháp thế và cộng đại số.",
                "Giải được bất phương trình bậc nhất một ẩn $ax + b > 0$ (chú ý đổi chiều khi nhân/chia số âm)."
              ],
              "coreKnowledge": [
                "<strong>Hệ phương trình:</strong> $\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$ giải bằng cộng đại số hoặc thế.",
                "<strong>Bất phương trình:</strong> Khi nhân hoặc chia cả hai vế với cùng một số <strong>âm</strong> thì phải <strong>đổi chiều</strong> bất đẳng thức."
              ],
              "realLife": "Giải bài toán chuyển động, năng suất hoặc lập ngân sách chi tiêu tối thiểu bằng hệ phương trình / bất phương trình.",
              "simpleExplain": "Cộng hai phương trình để khử bớt 1 ẩn; với bất phương trình thì nhớ: chia cho số ÂM phải ĐỔI CHIỀU!",
              "advancedAnalysis": "Phương trình tích $(ax + b)(cx + d) = 0$ giải bằng cách cho từng thừa số bằng $0$.",
              "quickCheck": {
                "question": "Nghiệm của bất phương trình $-2x > 6$ là:",
                "options": [
                  "$x > -3$",
                  "$x < -3$",
                  "$x > 3$",
                  "$x < 3$"
                ],
                "answerIndex": 1,
                "explain": "Chia cả hai vế cho $-2$ (số âm) phải đổi chiều bất đẳng thức: $x < -3$."
              }
            }
          ]
        },
        {
          "id": "t9-c2",
          "week": "Tập 1 • Chương III – V",
          "title": "Chương III, IV & V: Căn thức, Hệ thức lượng tam giác vuông & Đường tròn",
          "topicKey": "can-thuc-he-pt-9",
          "description": "Căn bậc hai, căn bậc ba, tỉ số lượng giác góc nhọn, cung – dây – tiếp tuyến đường tròn.",
          "lessons": [
            {
              "id": "t9-b2",
              "title": "Bài 7–17: Căn thức bậc hai, Tỉ số lượng giác & Đường tròn",
              "objectives": [
                "Tìm điều kiện xác định của $\\sqrt{A}$ ($A \\ge 0$) và rút gọn biểu thức chứa căn.",
                "Tính được $\\sin, \\cos, \\tan, \\cot$ trong tam giác vuông và nắm tính chất tiếp tuyến đường tròn."
              ],
              "coreKnowledge": [
                "<strong>Căn thức:</strong> $\\sqrt{A}$ xác định khi $A \\ge 0$; $\\sqrt{A^2} = |A|$.",
                "<strong>Tỉ số lượng giác góc nhọn $\\alpha$:</strong> $\\sin\\alpha = \\frac{\\text{Đối}}{\\text{Huyền}}$; $\\cos\\alpha = \\frac{\\text{Kề}}{\\text{Huyền}}$; $\\tan\\alpha = \\frac{\\text{Đối}}{\\text{Kề}}$; $\\cot\\alpha = \\frac{\\text{Kề}}{\\text{Đối}}$.",
                "<strong>Độ dài cung tròn $n^\\circ$:</strong> $l = \\frac{\\pi R n}{180}$; Diện tích hình quạt: $S_q = \\frac{\\pi R^2 n}{360}$."
              ],
              "simpleExplain": "Đo chiều cao cột cờ nhờ góc nâng mặt trời bằng $\\tan\\alpha$.",
              "advancedAnalysis": "Với mọi góc nhọn $\\alpha$: $\\sin^2\\alpha + \\cos^2\\alpha = 1$.",
              "quickCheck": {
                "question": "Biểu thức $\\sqrt{x - 3}$ xác định khi nào?",
                "options": [
                  "$x > 3$",
                  "$x \\ne 3$",
                  "$x \\le 3$",
                  "$x \\ge 3$"
                ],
                "answerIndex": 3,
                "explain": "$\\sqrt{A}$ xác định khi $A \\ge 0 \\Rightarrow x - 3 \\ge 0 \\Rightarrow x \\ge 3$."
              }
            }
          ]
        },
        {
          "id": "t9-c3",
          "week": "Tập 2 • Chương VI – X",
          "title": "Chương VI – X: Hàm số $y = ax^2$, Vi-ét, Thống kê – Xác suất, Tứ giác nội tiếp & Hình khối",
          "topicKey": "pt-bac-hai-duong-tron-9",
          "description": "Phương trình bậc hai, định lí Vi-ét, tần số – xác suất, góc nội tiếp – tứ giác nội tiếp và hình trụ, nón, cầu.",
          "lessons": [
            {
              "id": "t9-b3",
              "title": "Bài 18–26: Phương trình bậc hai, Định lí Vi-ét & Xác suất",
              "objectives": [
                "Giải thành thạo $ax^2 + bx + c = 0$ bằng $\\Delta = b^2 - 4ac$ và vận dụng định lí Vi-ét.",
                "Tính được tần số tương đối và xác suất biến cố đơn giản."
              ],
              "coreKnowledge": [
                "<strong>Biệt thức:</strong> $\\Delta = b^2 - 4ac$ ($\\Delta > 0$: 2 nghiệm; $\\Delta = 0$: nghiệm kép; $\\Delta < 0$: vô nghiệm).",
                "<strong>Định lí Vi-ét:</strong> $x_1 + x_2 = -\\frac{b}{a}$; $x_1 \\cdot x_2 = \\frac{c}{a}$."
              ],
              "realLife": "Tìm kích thước mảnh vườn biết chu vi và diện tích bằng Vi-ét.",
              "simpleExplain": "Tổng hai nghiệm là $-b/a$, tích hai nghiệm là $c/a$.",
              "advancedAnalysis": "Nếu $a + b + c = 0$ thì $x_1 = 1, x_2 = c/a$.",
              "quickCheck": {
                "question": "Phương trình $x^2 - 5x + 6 = 0$ có tổng hai nghiệm $x_1 + x_2$ và tích $x_1 \\cdot x_2$ là:",
                "options": [
                  "$-5$ và $6$",
                  "$5$ và $-6$",
                  "$5$ và $6$",
                  "$-5$ và $-6$"
                ],
                "answerIndex": 2,
                "explain": "$x_1 + x_2 = 5$ và $x_1 \\cdot x_2 = 6$."
              }
            },
            {
              "id": "t9-b4",
              "title": "Bài 27–32: Tứ giác nội tiếp & Hình trụ, Hình nón, Hình cầu",
              "objectives": [
                "Chứng minh được tứ giác nội tiếp (tổng hai góc đối bằng $180^\\circ$).",
                "Tính được diện tích xung quanh và thể tích hình trụ, hình nón, hình cầu."
              ],
              "coreKnowledge": [
                "<strong>Góc nội tiếp:</strong> Số đo bằng $\\frac{1}{2}$ số đo cung bị chắn; góc nội tiếp chắn nửa đường tròn bằng $90^\\circ$.",
                "<strong>Tứ giác nội tiếp:</strong> Tổng hai góc đối bằng $180^\\circ$.",
                "<strong>Thể tích:</strong> Hình trụ $V = \\pi R^2 h$; Hình nón $V = \\frac{1}{3}\\pi R^2 h$; Hình cầu $V = \\frac{4}{3}\\pi R^3$."
              ],
              "realLife": "Tính thể tích lon nước hình trụ hoặc chiếc nón lá hình nón.",
              "simpleExplain": "Thể tích hình nón đúng bằng $\\frac{1}{3}$ thể tích hình trụ có cùng đáy và chiều cao!",
              "advancedAnalysis": "Diện tích mặt cầu bán kính $R$ là $S = 4\\pi R^2$.",
              "quickCheck": {
                "question": "Góc nội tiếp chắn nửa đường tròn có số đo bằng bao nhiêu độ?",
                "options": [
                  "$90^\\circ$",
                  "$60^\\circ$",
                  "$180^\\circ$",
                  "$45^\\circ$"
                ],
                "answerIndex": 0,
                "explain": "Nửa đường tròn có số đo $180^\\circ$, góc nội tiếp bằng nửa cung bị chắn nên bằng $90^\\circ$."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-t9-delta",
          "title": "Máy tính Biệt thức Delta ($\\Delta = b^2 - 4ac$)",
          "template": "formulaLab",
          "goal": "Thay đổi các hệ số $a, b, c$ của phương trình $ax^2 + bx + c = 0$ để xét dấu của $\\Delta$.",
          "data": {
            "params": [
              {
                "key": "a",
                "label": "Hệ số a",
                "min": 1,
                "max": 5,
                "step": 1,
                "default": 1
              },
              {
                "key": "b",
                "label": "Hệ số b",
                "min": -10,
                "max": 10,
                "step": 1,
                "default": -5
              },
              {
                "key": "c",
                "label": "Hệ số c",
                "min": -10,
                "max": 10,
                "step": 1,
                "default": 6
              }
            ],
            "formulaDesc": "$\\Delta = b^2 - 4ac$ ($\\Delta > 0$: 2 nghiệm; $\\Delta = 0$: nghiệm kép; $\\Delta < 0$: vô nghiệm)",
            "evalExpr": "b * b - 4 * a * c",
            "unit": ""
          }
        },
        {
          "id": "sim-t9-flash",
          "title": "Flashcards Ôn thi vào 10 – Toán 9",
          "template": "flashcards",
          "goal": "Ôn nhanh các công thức hay ra nhất trong đề tuyển sinh lớp 10.",
          "data": {
            "cards": [
              {
                "front": "Hệ thức Vi-ét ($ax^2 + bx + c = 0$)",
                "back": "$x_1 + x_2 = -b/a$ và $x_1 x_2 = c/a$"
              },
              {
                "front": "Thể tích hình trụ bán kính $R$, cao $h$",
                "back": "$V = \\pi R^2 h$"
              },
              {
                "front": "Thể tích hình nón bán kính $R$, cao $h$",
                "back": "$V = \\frac{1}{3}\\pi R^2 h$"
              }
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "t9-ex1",
          "topicKey": "can-thuc-he-pt-9",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Nghiệm của hệ phương trình $\\begin{cases} x + y = 5 \\\\ x - y = 1 \\end{cases}$ là:",
          "options": [
            "$(2; 3)$",
            "$(4; 1)$",
            "$(3; 2)$",
            "$(1; 4)$"
          ],
          "answer": 2,
          "hints": [
            "Cộng hai phương trình vế theo vế: $2x = 6 \\Rightarrow x = 3$.",
            "Thay $x = 3$ tìm $y = 2$."
          ],
          "solution": "$2x = 6 \\Rightarrow x = 3$, suy ra $y = 5 - 3 = 2$. Nghiệm là $(3; 2)$."
        },
        {
          "id": "t9-ex2",
          "topicKey": "pt-bac-hai-duong-tron-9",
          "level": "Thông hiểu",
          "type": "Điền đáp án",
          "question": "Tính biệt thức $\\Delta$ của phương trình $2x^2 - 4x + 1 = 0$. Nhập giá trị của $\\Delta$:",
          "accepts": [
            "8"
          ],
          "hints": [
            "$a = 2, b = -4, c = 1$.",
            "$\\Delta = (-4)^2 - 4 \\cdot 2 \\cdot 1 = 16 - 8$."
          ],
          "solution": "$\\Delta = (-4)^2 - 4 \\cdot 2 \\cdot 1 = 16 - 8 = 8$."
        },
        {
          "id": "t9-ex3",
          "topicKey": "can-thuc-he-pt-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Trong tam giác vuông có cạnh góc vuông đối diện góc $\\alpha$ dài $3\\text{ cm}$ và cạnh huyền dài $5\\text{ cm}$. Giá trị $\\sin\\alpha$ bằng:",
          "options": [
            "$\\frac{4}{5}$",
            "$\\frac{3}{5}$",
            "$\\frac{3}{4}$",
            "$\\frac{5}{3}$"
          ],
          "answer": 1,
          "hints": [
            "$\\sin\\alpha = \\text{Đối} / \\text{Huyền}$.",
            "$3 / 5$."
          ],
          "solution": "$\\sin\\alpha = \\frac{3}{5}$."
        },
        {
          "id": "t9-ex4",
          "topicKey": "pt-bac-hai-duong-tron-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Hình trụ có bán kính đáy $R = 3\\text{ cm}$ và chiều cao $h = 5\\text{ cm}$ có thể tích là:",
          "options": [
            "$15\\pi\\text{ cm}^3$",
            "$9\\pi\\text{ cm}^3$",
            "$30\\pi\\text{ cm}^3$",
            "$45\\pi\\text{ cm}^3$"
          ],
          "answer": 3,
          "hints": [
            "$V = \\pi R^2 h$.",
            "$\\pi \\cdot 3^2 \\cdot 5 = 45\\pi$."
          ],
          "solution": "$V = \\pi \\cdot 3^2 \\cdot 5 = 45\\pi\\text{ cm}^3$."
        },
        {
          "id": "t9-ex5",
          "topicKey": "pt-bac-hai-duong-tron-9",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Tứ giác $ABCD$ nội tiếp đường tròn có $\\widehat{A} = 75^\\circ$. Số đo góc đối diện $\\widehat{C}$ là:",
          "options": [
            "$105^\\circ$",
            "$75^\\circ$",
            "$90^\\circ$",
            "$115^\\circ$"
          ],
          "answer": 0,
          "hints": [
            "Tổng hai góc đối của tứ giác nội tiếp bằng $180^\\circ$.",
            "$180^\\circ - 75^\\circ = ?$"
          ],
          "solution": "$\\widehat{C} = 180^\\circ - 75^\\circ = 105^\\circ$."
        }
      ],
      "exams": [
        {
          "id": "t9-15p",
          "title": "Kiểm tra 15 phút – Toán 9 (KNTT)",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "t9-ex1",
            "t9-ex2",
            "t9-ex3",
            "t9-ex4",
            "t9-ex5"
          ]
        },
        {
          "id": "t9-vao10",
          "title": "Đề tổng hợp Ôn thi vào 10 – Toán 9",
          "mode": "Ôn vào 10",
          "durationMin": 45,
          "questions": [
            "t9-ex1",
            "t9-ex2",
            "t9-ex3",
            "t9-ex4",
            "t9-ex5",
            "t9-adv1",
            "t9-adv2"
          ]
        }
      ],
      "advanced": {
        "enabled": true,
        "exercises": [
          {
            "id": "t9-adv1",
            "topicKey": "pt-bac-hai-duong-tron-9",
            "level": "Vận dụng cao",
            "type": "Trắc nghiệm",
            "question": "Cho phương trình $x^2 - 6x + 4 = 0$ có hai nghiệm $x_1, x_2$. Giá trị của biểu thức $A = x_1^2 + x_2^2$ là:",
            "options": [
              "36",
              "28",
              "44",
              "20"
            ],
            "answer": 1,
            "hints": [
              "Theo Vi-ét: $x_1 + x_2 = 6$, $x_1 x_2 = 4$.",
              "$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 6^2 - 2 \\cdot 4$."
            ],
            "solution": "$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 36 - 8 = 28$."
          },
          {
            "id": "t9-adv2",
            "topicKey": "can-thuc-he-pt-9",
            "level": "Vận dụng cao",
            "type": "Điền đáp án",
            "question": "Rút gọn biểu thức $M = \\sqrt{18} + \\sqrt{8} - 5\\sqrt{2}$ được kết quả là bao nhiêu?",
            "accepts": [
              "0"
            ],
            "hints": [
              "$\\sqrt{18} = 3\\sqrt{2}$; $\\sqrt{8} = 2\\sqrt{2}$.",
              "$M = 3\\sqrt{2} + 2\\sqrt{2} - 5\\sqrt{2}$."
            ],
            "solution": "$M = 3\\sqrt{2} + 2\\sqrt{2} - 5\\sqrt{2} = 0$."
          }
        ]
      }
    },
    {
      "id": "nguvan9",
      "name": "Ngữ văn 9",
      "icon": "📖",
      "subtitle": "Truyện Kiều, Song thất lục bát, Nghị luận & Cách dẫn",
      "accent": "#ea580c",
      "lang": "vi",
      "curriculum": [
        {
          "id": "nv9-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Truyện thơ Nôm & Tiếng Việt 9 (Cách dẫn, Biện pháp tu từ)",
          "topicKey": "ngu-van-9",
          "description": "Truyện Kiều (Nguyễn Du), cách dẫn trực tiếp/gián tiếp, chơi chữ, điệp thanh và nghị luận.",
          "lessons": [
            {
              "id": "nv9-b1",
              "title": "Bài 1: Truyện Kiều & Cách dẫn trực tiếp, gián tiếp",
              "objectives": [
                "Nắm được giá trị nhân đạo và nghệ thuật tả cảnh ngụ tình trong Truyện Kiều.",
                "Phân biệt và chuyển đổi được giữa cách dẫn trực tiếp và cách dẫn gián tiếp."
              ],
              "coreKnowledge": [
                "<strong>Truyện Kiều (Nguyễn Du):</strong> Tác phẩm kiệt xuất viết bằng chữ Nôm theo thể lục bát; nổi bật bút pháp 'tả cảnh ngụ tình'.",
                "<strong>Dẫn trực tiếp:</strong> Nhắc lại nguyên văn lời nói/ý nghĩ, đặt trong dấu ngoặc kép (\"...\").",
                "<strong>Dẫn gián tiếp:</strong> Thuật lại ý, không đặt trong dấu ngoặc kép (thường dùng từ <em>rằng, là</em>)."
              ],
              "realLife": "Trích dẫn nguyên văn câu thơ trong bài văn nghị luận cần đặt trong dấu ngoặc kép (dẫn trực tiếp).",
              "simpleExplain": "Dẫn trực tiếp thì chép nguyên văn bỏ vào ngoặc kép; dẫn gián tiếp thì kể lại bằng lời của mình.",
              "advancedAnalysis": "Chơi chữ là lợi dụng đặc sắc về âm, về nghĩa của từ ngữ để tạo sắc thái dí dỏm, hài hước.",
              "quickCheck": {
                "question": "Bút pháp nghệ thuật đặc sắc trong 8 câu cuối đoạn trích 'Kiều ở lầu Ngưng Bích' (Buồn trông...) là gì?",
                "options": [
                  "Tả thực thuần túy",
                  "Nói quá",
                  "Chơi chữ",
                  "Tả cảnh ngụ tình"
                ],
                "answerIndex": 3,
                "explain": "Nguyễn Du miêu tả cảnh vật thiên nhiên để bộc lộ nỗi buồn sâu thẳm của Thúy Kiều (tả cảnh ngụ tình)."
              }
            },
            {
              "id": "nv9-b2",
              "title": "Bài 2: Truyện truyền kì, Thơ song thất lục bát & Thành phần biệt lập",
              "objectives": [
                "Phân biệt yếu tố kì ảo trong truyện truyền kì.",
                "Nhận biết thành phần tình thái, cảm thán, gọi–đáp, phụ chú."
              ],
              "coreKnowledge": [
                "<strong>Song thất lục bát:</strong> Mỗi khổ 4 câu gồm 2 câu 7 tiếng và 1 cặp lục bát (6–8 tiếng).",
                "<strong>Thành phần biệt lập:</strong> Không tham gia diễn đạt nghĩa sự việc của câu mà nêu thái độ, cảm xúc, gọi–đáp hoặc chú thích."
              ],
              "realLife": "Dùng thành phần phụ chú trong ngoặc đơn để giải thích rõ thuật ngữ khi viết bài nghị luận.",
              "simpleExplain": "Thành phần biệt lập tách khỏi nòng cốt Chủ–Vị để thể hiện thái độ hoặc chú thích thêm.",
              "advancedAnalysis": "Chú ý sự đan xen vần trắc – vần bằng đặc trưng của thể song thất lục bát.",
              "quickCheck": {
                "question": "Từ 'có lẽ' trong câu 'Có lẽ trời sắp mưa rồi' là thành phần biệt lập nào?",
                "options": [
                  "Cảm thán",
                  "Gọi – đáp",
                  "Tình thái",
                  "Phụ chú"
                ],
                "answerIndex": 2,
                "explain": "'có lẽ' thể hiện độ tin cậy của người nói đối với sự việc -> thành phần tình thái."
              }
            },
            {
              "id": "nv9-b3",
              "title": "Bài 3: Nghị luận Xã hội & Nghị luận Văn học (Ôn vào 10)",
              "objectives": [
                "Biết cách lập dàn ý bài văn nghị luận xã hội và phân tích tác phẩm văn học."
              ],
              "coreKnowledge": [
                "<strong>Nghị luận xã hội:</strong> Giải thích vấn đề $\\rightarrow$ Phân tích, chứng minh (lí lẽ + dẫn chứng thực tế) $\\rightarrow$ Phản đề (bàn luận mở rộng) $\\rightarrow$ Bài học nhận thức và hành động."
              ],
              "realLife": "Viết bài văn bàn về tinh thần tự học hoặc ứng xử văn minh trên mạng xã hội.",
              "simpleExplain": "Bài nghị luận hay cần có luận điểm rõ ràng, dẫn chứng tiêu biểu và liên hệ bản thân chân thực.",
              "advancedAnalysis": "Tránh kể lể dài dòng khi phân tích dẫn chứng văn học.",
              "quickCheck": {
                "question": "Yếu tố nào KHÔNG thể thiếu để bài văn nghị luận có sức thuyết phục?",
                "options": [
                  "Luận điểm rõ ràng, lí lẽ chặt chẽ và bằng chứng xác thực",
                  "Chỉ kể lại cốt truyện từ đầu đến cuối",
                  "Dùng thật nhiều từ cảm thán",
                  "Viết một đoạn duy nhất"
                ],
                "answerIndex": 0,
                "explain": "Bài nghị luận cần luận điểm, lí lẽ và bằng chứng thuyết phục."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-nv9-cards",
          "title": "Kiến thức Tiếng Việt & Văn học 9",
          "template": "hotspotCards",
          "goal": "Bấm vào từng mục để ôn tập nhanh.",
          "data": {
            "cards": [
              {
                "icon": "💬",
                "title": "Dẫn trực tiếp",
                "detail": "Chép nguyên văn lời/ý và đặt trong dấu ngoặc kép (\"...\")."
              },
              {
                "icon": "🗣️",
                "title": "Dẫn gián tiếp",
                "detail": "Thuật lại nội dung lời/ý, không dùng ngoặc kép."
              },
              {
                "icon": "🎭",
                "title": "Chơi chữ",
                "detail": "Dùng từ đồng âm, trái nghĩa, gần âm để tạo nét hóm hỉnh, sâu sắc."
              }
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "nv9-ex1",
          "topicKey": "ngu-van-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Cách dẫn nào dưới đây là CÁCH DẪN TRỰC TIẾP?",
          "options": [
            "Bác Hồ căn dặn thanh niên phải không ngừng học tập.",
            "Cô giáo nhắc chúng em rằng tuần sau sẽ kiểm tra giữa kì.",
            "Nam nói với tôi: \"Ngày mai mình sẽ đi thư viện cùng bạn.\"",
            "An bảo rằng hôm nay trời rất mát."
          ],
          "answer": 2,
          "hints": [
            "Dẫn trực tiếp trích nguyên văn sau dấu hai chấm và đặt trong ngoặc kép.",
            "Tìm câu có dấu ngoặc kép (\"...\")."
          ],
          "solution": "Câu của Nam có dấu hai chấm và dấu ngoặc kép trích nguyên văn là dẫn trực tiếp."
        },
        {
          "id": "nv9-ex2",
          "topicKey": "ngu-van-9",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Tác phẩm 'Truyện Kiều' của Nguyễn Du được viết theo thể thơ nào?",
          "options": [
            "Thất ngôn bát cú",
            "Lục bát",
            "Song thất lục bát",
            "Thơ tự do"
          ],
          "answer": 1,
          "hints": [
            "Thể thơ truyền thống 6–8 của dân tộc.",
            "Lục bát."
          ],
          "solution": "Truyện Kiều gồm 3254 câu thơ lục bát."
        },
        {
          "id": "nv9-ex3",
          "topicKey": "ngu-van-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Thành phần biệt lập nào dùng để bộc lộ tâm lí, cảm xúc của người nói (như 'Ôi', 'Chao ôi', 'Trời ơi')?",
          "options": [
            "Thành phần gọi – đáp",
            "Thành phần tình thái",
            "Thành phần phụ chú",
            "Thành phần cảm thán"
          ],
          "answer": 3,
          "hints": [
            "Bộc lộ cảm xúc trực tiếp.",
            "Cảm thán."
          ],
          "solution": "Thành phần cảm thán dùng để bộc lộ trực tiếp cảm xúc của người nói."
        },
        {
          "id": "nv9-ex4",
          "topicKey": "ngu-van-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Thể thơ song thất lục bát có quy luật số tiếng ở mỗi khổ 4 dòng là:",
          "options": [
            "7 - 7 - 6 - 8",
            "6 - 8 - 6 - 8",
            "5 - 5 - 6 - 8",
            "7 - 7 - 7 - 7"
          ],
          "answer": 0,
          "hints": [
            "Song thất = hai câu 7, lục bát = 6 và 8.",
            "7 - 7 - 6 - 8."
          ],
          "solution": "Song thất lục bát gồm 2 câu 7 tiếng và 1 cặp lục bát (6–8 tiếng)."
        },
        {
          "id": "nv9-ex5",
          "topicKey": "ngu-van-9",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "Câu 'Lặn lội thân cò khi quãng vắng / Eo sèo mặt nước buổi đò đông' sử dụng biện pháp gì để gợi hình ảnh người vợ vất vả?",
          "options": [
            "Chơi chữ",
            "Ẩn dụ",
            "Liệt kê",
            "Nói giảm"
          ],
          "answer": 1,
          "hints": [
            "Hình ảnh 'thân cò' ví với người phụ nữ tảo tần.",
            "Ẩn dụ."
          ],
          "solution": "'Thân cò' là hình ảnh ẩn dụ cho người phụ nữ chịu thương chịu khó."
        }
      ],
      "exams": [
        {
          "id": "nv9-15p",
          "title": "Kiểm tra 15 phút – Ngữ văn 9",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "nv9-ex1",
            "nv9-ex2",
            "nv9-ex3",
            "nv9-ex4",
            "nv9-ex5"
          ]
        }
      ]
    },
    {
      "id": "tienganh9",
      "name": "Tiếng Anh 9",
      "icon": "🌍",
      "subtitle": "Global Success – Wish, Reported Speech & Relative Clauses",
      "accent": "#0d9488",
      "lang": "en",
      "curriculum": [
        {
          "id": "e9-c1",
          "week": "Units 1 – 12",
          "title": "Module 1: Wish Sentences, Reported Speech & Relative Clauses",
          "topicKey": "english-9",
          "description": "Chuyên đề trọng tâm ôn thi vào lớp 10: Câu ước Wish, Câu tường thuật và Mệnh đề quan hệ.",
          "lessons": [
            {
              "id": "e9-b1",
              "title": "Lesson 1: 'Wish' in the Present & Relative Clauses",
              "objectives": [
                "Viết được câu ước ở hiện tại: `S + wish(es) + S + V-ed / were`.",
                "Sử dụng đúng đại từ quan hệ `who, whom, which, whose, that`."
              ],
              "coreKnowledge": [
                "<strong>Câu ước hiện tại:</strong> <em>I wish I spoke English fluently.</em> / <em>I wish I were taller.</em>",
                "<strong>Mệnh đề quan hệ:</strong> <em>who</em> (chỉ người làm chủ ngữ), <em>which</em> (chỉ vật), <em>whose</em> (chỉ sở hữu)."
              ],
              "realLife": "Diễn đạt mong ước cá nhân và miêu tả chi tiết một địa điểm du lịch bằng mệnh đề quan hệ.",
              "simpleExplain": "Ước điều không có thật ở hiện tại thì lùi 1 thì về quá khứ (động từ to be dùng 'were' cho mọi ngôi!).",
              "advancedAnalysis": "Không dùng 'that' sau dấu phẩy trong mệnh đề quan hệ không xác định.",
              "quickCheck": {
                "question": "The boy ______ won the first prize in the English contest is my classmate.",
                "options": [
                  "which",
                  "whose",
                  "whom",
                  "who"
                ],
                "answerIndex": 3,
                "explain": "Thay thế cho danh từ chỉ người ('The boy') làm chủ ngữ của động từ 'won' nên dùng 'who'."
              }
            },
            {
              "id": "e9-b2",
              "title": "Lesson 2: Reported Speech & Modal Verbs in Conditional Type 1",
              "objectives": [
                "Chuyển câu kể và câu hỏi Yes/No sang câu tường thuật.",
                "Dùng 'must/should/can' trong câu điều kiện loại 1."
              ],
              "coreKnowledge": [
                "<strong>Tường thuật:</strong> Lùi thì (Present $\\rightarrow$ Past, will $\\rightarrow$ would), đổi đại từ và trạng từ (now $\\rightarrow$ then, today $\\rightarrow$ that day).",
                "<strong>Yes/No:</strong> <em>asked + O + if/whether + S + V</em>."
              ],
              "realLife": "Kể lại lời khuyên của giáo viên hoặc bác sĩ cho bố mẹ nghe.",
              "simpleExplain": "Tường thuật câu hỏi nhớ bỏ trợ động từ 'do/does/did' và đưa động từ về dạng trần thuật!",
              "advancedAnalysis": "Câu tường thuật có từ để hỏi: 'asked + O + Wh-word + S + V (lùi thì)'.",
              "quickCheck": {
                "question": "'Where do you live?' she asked me. → She asked me ______.",
                "options": [
                  "where did I live",
                  "where do I live",
                  "where I lived",
                  "if I lived"
                ],
                "answerIndex": 2,
                "explain": "Tường thuật câu hỏi Wh- đưa về trật tự S + V và lùi về quá khứ: 'where I lived'."
              }
            },
            {
              "id": "e9-b3",
              "title": "Lesson 3: Present Perfect & Natural Wonders / World Englishes",
              "objectives": [
                "Phân biệt Past Simple (mốc thời gian quá khứ) và Present Perfect (since/for, trải nghiệm)."
              ],
              "coreKnowledge": [
                "<strong>Present Perfect:</strong> <em>have/has + V3/ed</em> (<em>since, for, yet, already, ever, never</em>)."
              ],
              "realLife": "Nói về trải nghiệm đáng nhớ: 'I have never visited Ha Long Bay before.'",
              "simpleExplain": "'since + mốc thời gian' (since 2020), 'for + khoảng thời gian' (for 5 years).",
              "advancedAnalysis": "Cấu trúc nhấn mạnh trải nghiệm: 'This is the first time I have + V3/ed.'",
              "quickCheck": {
                "question": "My uncle has worked as an engineer ______ ten years.",
                "options": [
                  "for",
                  "since",
                  "ago",
                  "in"
                ],
                "answerIndex": 0,
                "explain": "'ten years' là khoảng thời gian nên dùng 'for'."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-e9-flash",
          "title": "Flashcards Ngữ pháp Ôn thi vào 10 – Tiếng Anh 9",
          "template": "flashcards",
          "goal": "Ôn nhanh 3 điểm ngữ pháp xuất hiện nhiều nhất trong đề thi vào 10.",
          "data": {
            "cards": [
              {
                "front": "Present Wish",
                "back": "S + wish(es) + S + V2/ed (to be -> were)"
              },
              {
                "front": "Reported Speech (Yes/No)",
                "back": "S + asked + O + if / whether + S + V (lùi thì)"
              },
              {
                "front": "Relative Pronoun 'whose'",
                "back": "Chỉ sở hữu: whose + Noun (VD: the girl whose father is a doctor)"
              }
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "e9-ex1",
          "topicKey": "english-9",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "I don't have a laptop to study online. I wish I ______ a laptop now.",
          "options": [
            "have",
            "will have",
            "had",
            "has"
          ],
          "answer": 2,
          "hints": [
            "Câu ước ở hiện tại phải lùi động từ về Quá khứ đơn.",
            "Quá khứ của 'have' là 'had'."
          ],
          "solution": "Câu ước hiện tại dùng thì quá khứ đơn: 'I wish I had a laptop now.'."
        },
        {
          "id": "e9-ex2",
          "topicKey": "english-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "She asked me ______ I liked learning English.",
          "options": [
            "that",
            "if",
            "what",
            "who"
          ],
          "answer": 1,
          "hints": [
            "Câu tường thuật dạng Yes/No question.",
            "Dùng 'if' hoặc 'whether'."
          ],
          "solution": "Tường thuật câu hỏi Yes/No dùng 'asked + O + if/whether + S + V'."
        },
        {
          "id": "e9-ex3",
          "topicKey": "english-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "The girl ______ father is a famous doctor studies very well.",
          "options": [
            "which",
            "whom",
            "who",
            "whose"
          ],
          "answer": 3,
          "hints": [
            "Đứng trước danh từ 'father' để chỉ quan hệ sở hữu.",
            "Dùng 'whose'."
          ],
          "solution": "'whose + Noun' chỉ sự sở hữu của người/vật."
        },
        {
          "id": "e9-ex4",
          "topicKey": "english-9",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "If you want to get good grades, you ______ review your lessons regularly.",
          "options": [
            "must",
            "would",
            "could have",
            "were"
          ],
          "answer": 0,
          "hints": [
            "Câu điều kiện loại 1 kết hợp động từ khuyết thiếu.",
            "Chọn 'must' (phải)."
          ],
          "solution": "Mệnh đề chính câu điều kiện loại 1 có thể dùng modal verb ('must', 'should', 'can')."
        },
        {
          "id": "e9-ex5",
          "topicKey": "english-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "We ______ in this city since 2018.",
          "options": [
            "live",
            "have lived",
            "are living",
            "lived"
          ],
          "answer": 1,
          "hints": [
            "Dấu hiệu 'since 2018' -> thì Hiện tại hoàn thành.",
            "have/has + V3/ed."
          ],
          "solution": "'since + mốc thời gian' dùng thì Hiện tại hoàn thành: 'have lived'."
        }
      ],
      "exams": [
        {
          "id": "e9-15p",
          "title": "15-Minute Practice – English 9 (Vào 10)",
          "mode": "Ôn vào 10",
          "durationMin": 15,
          "questions": [
            "e9-ex1",
            "e9-ex2",
            "e9-ex3",
            "e9-ex4",
            "e9-ex5"
          ]
        }
      ]
    },
    {
      "id": "khtn9",
      "name": "Khoa học tự nhiên 9",
      "icon": "🔬",
      "subtitle": "Định luật Ôm, Quang học, Hóa hữu cơ & Di truyền Mendel",
      "accent": "#059669",
      "lang": "vi",
      "curriculum": [
        {
          "id": "kh9-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Định luật Ôm, Hợp chất hữu cơ & Di truyền học",
          "topicKey": "khtn-9",
          "description": "Định luật Ôm $I = U/R$, công suất điện, alkane – ethylic alcohol – acetic acid và quy luật Mendel, DNA.",
          "lessons": [
            {
              "id": "kh9-b1",
              "title": "Bài 1: Định luật Ôm, Công suất điện & Di truyền DNA",
              "objectives": [
                "Vận dụng được Định luật Ôm $I = \\frac{U}{R}$ và công thức đoạn mạch nối tiếp, song song.",
                "Nêu được nguyên tắc bổ sung trong cấu trúc DNA: $A = T$, $G = C$."
              ],
              "coreKnowledge": [
                "<strong>Định luật Ôm:</strong> $I = \\frac{U}{R}$ (I: cường độ dòng điện tính bằng A; U: hiệu điện thế tính bằng V; R: điện trở tính bằng $\\Omega$).",
                "<strong>Công suất điện:</strong> $P = U \\cdot I$ (W).",
                "<strong>DNA (nguyên tắc bổ sung):</strong> $A$ liên kết với $T$; $G$ liên kết với $C$."
              ],
              "realLife": "Tính điện trở của bóng đèn ghi $220\\text{ V} - 110\\text{ W}$ hoặc hiểu cơ chế di truyền đặc điểm từ bố mẹ sang con.",
              "simpleExplain": "Cường độ dòng điện tỉ lệ thuận với hiệu điện thế $U$ và tỉ lệ nghịch với điện trở $R$; trong DNA thì $A$ luôn đi với $T$, $G$ đi với $C$.",
              "advancedAnalysis": "Đoạn mạch mắc nối tiếp: $R_{tđ} = R_1 + R_2$; mắc song song: $\\frac{1}{R_{tđ}} = \\frac{1}{R_1} + \\frac{1}{R_2}$.",
              "quickCheck": {
                "question": "Đặt hiệu điện thế $12\\text{ V}$ vào hai đầu điện trở $R = 4\\;\\Omega$. Cường độ dòng điện chạy qua điện trở là:",
                "options": [
                  "$48\\text{ A}$",
                  "$8\\text{ A}$",
                  "$0{,}33\\text{ A}$",
                  "$3\\text{ A}$"
                ],
                "answerIndex": 3,
                "explain": "Theo Định luật Ôm: $I = U : R = 12 : 4 = 3\\text{ A}$."
              }
            },
            {
              "id": "kh9-b2",
              "title": "Bài 2: Quang học (Khúc xạ ánh sáng, Thấu kính hội tụ & phân kì)",
              "objectives": [
                "Phân biệt thấu kính hội tụ và phân kì; hiểu hiện tượng khúc xạ ánh sáng."
              ],
              "coreKnowledge": [
                "<strong>Khúc xạ ánh sáng:</strong> Tia sáng truyền xiên góc qua mặt phân cách hai môi trường trong suốt bị gãy khúc.",
                "<strong>Thấu kính hội tụ:</strong> Phần giữa dày hơn phần rìa; cho ảnh thật (ngược chiều) hoặc ảnh ảo (cùng chiều, lớn hơn vật)."
              ],
              "realLife": "Kính lúp dùng thấu kính hội tụ để phóng to chữ nhỏ; người cận thị đeo kính phân kì.",
              "simpleExplain": "Hội tụ: giữa dày rìa mỏng (gom tia sáng lại); Phân kì: giữa mỏng rìa dày (tách tia sáng ra)!",
              "advancedAnalysis": "Ánh sáng trắng qua lăng kính bị tán sắc thành dải màu cầu vồng từ đỏ đến tím.",
              "quickCheck": {
                "question": "Người bị cận thị cần đeo loại thấu kính nào để nhìn rõ vật ở xa?",
                "options": [
                  "Thấu kính hội tụ",
                  "Gương cầu lồi",
                  "Thấu kính phân kì",
                  "Tấm kính phẳng"
                ],
                "answerIndex": 2,
                "explain": "Kính cận là thấu kính phân kì giúp đưa ảnh về đúng võng mạc."
              }
            },
            {
              "id": "kh9-b3",
              "title": "Bài 3: Hóa hữu cơ (Alkane, Alkene, Ethylic alcohol, Acetic acid)",
              "objectives": [
                "Nhận biết công thức và tính chất đặc trưng của $CH_4, C_2H_4, C_2H_5OH, CH_3COOH$."
              ],
              "coreKnowledge": [
                "<strong>Ethylic alcohol ($C_2H_5OH$):</strong> Tác dụng với Na giải phóng $H_2$.",
                "<strong>Acetic acid ($CH_3COOH$):</strong> Có tính acid (làm quỳ tím hóa đỏ), tác dụng với alcohol tạo ester có mùi thơm."
              ],
              "realLife": "Giấm ăn là dung dịch acetic acid loãng nồng độ 2–5% dùng trong nấu ăn.",
              "simpleExplain": "Ethylene ($C_2H_4$) có nối đôi nên làm mất màu dung dịch nước bromine!",
              "advancedAnalysis": "Phản ứng ester hóa giữa $CH_3COOH$ và $C_2H_5OH$ cần xúc tác $H_2SO_4$ đặc và đun nóng.",
              "quickCheck": {
                "question": "Dung dịch chất nào làm quỳ tím chuyển sang màu ĐỎ?",
                "options": [
                  "$CH_3COOH$ (Acetic acid)",
                  "$C_2H_5OH$ (Ethylic alcohol)",
                  "$CH_4$ (Methane)",
                  "$C_2H_4$ (Ethylene)"
                ],
                "answerIndex": 0,
                "explain": "Acetic acid ($CH_3COOH$) là acid hữu cơ nên làm quỳ tím hóa đỏ."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-kh9-ohm",
          "title": "Mô phỏng Định luật Ôm ($I = U / R$)",
          "template": "formulaLab",
          "goal": "Thay đổi hiệu điện thế $U$ (V) và điện trở $R$ ($\\Omega$) để quan sát cường độ dòng điện $I$ (A).",
          "data": {
            "params": [
              {
                "key": "U",
                "label": "Hiệu điện thế U (V)",
                "min": 2,
                "max": 24,
                "step": 2,
                "default": 12
              },
              {
                "key": "R",
                "label": "Điện trở R (Ω)",
                "min": 1,
                "max": 20,
                "step": 1,
                "default": 4
              }
            ],
            "formulaDesc": "$I = U / R$ (Ampe: A)",
            "evalExpr": "round((U / R) * 100) / 100",
            "unit": "A"
          }
        }
      ],
      "exercises": [
        {
          "id": "kh9-ex1",
          "topicKey": "khtn-9",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Trong phân tử DNA mạch kép, theo nguyên tắc bổ sung thì Ađênin (A) liên kết với loại nuclêôtit nào?",
          "options": [
            "Guanin (G)",
            "Xitôzin (C)",
            "Timin (T)",
            "Uraxin (U)"
          ],
          "answer": 2,
          "hints": [
            "Nhớ cặp liên kết chuẩn trong DNA: A–T và G–C.",
            "U chỉ có ở RNA."
          ],
          "solution": "Trong DNA, A liên kết bổ sung với T (A–T), G liên kết với C (G–C)."
        },
        {
          "id": "kh9-ex2",
          "topicKey": "khtn-9",
          "level": "Thông hiểu",
          "type": "Điền đáp án",
          "question": "Đặt hiệu điện thế $24\\text{ V}$ vào điện trở $R = 6\\;\\Omega$. Cường độ dòng điện qua điện trở là bao nhiêu Ampe (A)?",
          "accepts": [
            "4",
            "4 A",
            "4A"
          ],
          "hints": [
            "Áp dụng $I = U : R$.",
            "$24 : 6 = ?$"
          ],
          "solution": "$I = 24 : 6 = 4\\text{ A}$."
        },
        {
          "id": "kh9-ex3",
          "topicKey": "khtn-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Thấu kính hội tụ có đặc điểm nhận biết nào ở phần rìa và phần giữa?",
          "options": [
            "Phần rìa dày hơn phần giữa",
            "Phần giữa dày hơn phần rìa",
            "Độ dày đều nhau",
            "Không cho ánh sáng đi qua"
          ],
          "answer": 1,
          "hints": [
            "Ngược với thấu kính phân kì.",
            "Giữa dày hơn rìa."
          ],
          "solution": "Thấu kính hội tụ có phần rìa mỏng hơn phần giữa."
        },
        {
          "id": "kh9-ex4",
          "topicKey": "khtn-9",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Công thức hóa học của Ethylic alcohol (rượu etylic) là:",
          "options": [
            "$CH_4$",
            "$CH_3COOH$",
            "$C_2H_4$",
            "$C_2H_5OH$"
          ],
          "answer": 3,
          "hints": [
            "Có nhóm -OH đặc trưng của alcohol.",
            "$C_2H_5OH$."
          ],
          "solution": "Ethylic alcohol có công thức phân tử $C_2H_5OH$."
        },
        {
          "id": "kh9-ex5",
          "topicKey": "khtn-9",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "Hai điện trở $R_1 = 4\\;\\Omega$ và $R_2 = 6\\;\\Omega$ mắc NỐI TIẾP. Điện trở tương đương của đoạn mạch là:",
          "options": [
            "$10\\;\\Omega$",
            "$24\\;\\Omega$",
            "$2\\;\\Omega$",
            "$2{,}4\\;\\Omega$"
          ],
          "answer": 0,
          "hints": [
            "Đoạn mạch nối tiếp: $R_{tđ} = R_1 + R_2$.",
            "$4 + 6 = ?$"
          ],
          "solution": "$R_{tđ} = 4 + 6 = 10\\;\\Omega$."
        }
      ],
      "exams": [
        {
          "id": "kh9-15p",
          "title": "Kiểm tra 15 phút – KHTN 9",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "kh9-ex1",
            "kh9-ex2",
            "kh9-ex3",
            "kh9-ex4",
            "kh9-ex5"
          ]
        }
      ]
    },
    {
      "id": "lichsu9",
      "name": "Lịch sử 9",
      "icon": "🏺",
      "subtitle": "Thế giới từ 1918 & Việt Nam Hiện đại (1918 – nay)",
      "accent": "#b91c1c",
      "lang": "vi",
      "curriculum": [
        {
          "id": "ls9-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Cách mạng Việt Nam 1930 – 1975 & Công cuộc Đổi mới",
          "topicKey": "lich-su-9",
          "description": "Đảng Cộng sản Việt Nam 1930, Cách mạng tháng Tám 1945, kháng chiến chống Pháp, chống Mỹ và Đổi mới 1986.",
          "lessons": [
            {
              "id": "ls9-b1",
              "title": "Bài 1: Bước ngoặt 1930 & Hai cuộc kháng chiến vĩ đại",
              "objectives": [
                "Nêu được ý nghĩa lịch sử sự ra đời của Đảng Cộng sản Việt Nam (3/2/1930).",
                "Nắm vững các mốc 1945, 1954, 1975 và đường lối Đổi mới (12/1986)."
              ],
              "coreKnowledge": [
                "<strong>3/2/1930:</strong> Nguyễn Ái Quốc chủ trì Hội nghị hợp nhất các tổ chức cộng sản, thành lập Đảng Cộng sản Việt Nam.",
                "<strong>1945 – 1975:</strong> Tổng khởi nghĩa tháng Tám (1945), Điện Biên Phủ (1954), Chiến dịch Hồ Chí Minh (30/4/1975).",
                "<strong>Đại hội VI (12/1986):</strong> Đề ra đường lối Đổi mới toàn diện đất nước."
              ],
              "realLife": "Hiểu giá trị của hòa bình, độc lập dân tộc và hội nhập quốc tế hiện nay.",
              "simpleExplain": "1930 (thành lập Đảng) → 1945 (giành độc lập) → 1954 (thắng Pháp) → 1975 (thống nhất) → 1986 (Đổi mới).",
              "advancedAnalysis": "Cách mạng tháng Tám 1945 thắng lợi nhanh chóng nhờ sự chuẩn bị chu đáo và chớp đúng thời cơ 'ngàn năm có một'.",
              "quickCheck": {
                "question": "Hội nghị thành lập Đảng Cộng sản Việt Nam đầu năm 1930 do ai chủ trì?",
                "options": [
                  "Trần Phú",
                  "Nguyễn Ái Quốc",
                  "Phạm Văn Đồng",
                  "Võ Nguyên Giáp"
                ],
                "answerIndex": 1,
                "explain": "Nguyễn Ái Quốc triệu tập và chủ trì Hội nghị thành lập Đảng đầu năm 1930 tại Hương Cảng (Trung Quốc)."
              }
            },
            {
              "id": "ls9-b2",
              "title": "Bài 2: Thế giới từ 1918 đến nay (Thế chiến II & Chiến tranh lạnh)",
              "objectives": [
                "Nắm nguyên nhân, hậu quả Chiến tranh thế giới thứ hai và cục diện Chiến tranh lạnh."
              ],
              "coreKnowledge": [
                "<strong>Thế chiến II (1939–1945):</strong> Kết thúc với sự sụp đổ của chủ nghĩa phát xít (Đức, Ý, Nhật) và sự ra đời của Liên hợp quốc (1945).",
                "<strong>Xu thế hiện nay:</strong> Hòa bình, hợp tác, đa cực và toàn cầu hóa."
              ],
              "realLife": "Liên hợp quốc (UN) đóng vai trò duy trì hòa bình, an ninh quốc tế và hợp tác phát triển.",
              "simpleExplain": "Sau Thế chiến II, thế giới trải qua thời kì đối đầu Đông – Tây (Chiến tranh lạnh) rồi chuyển sang hợp tác phát triển.",
              "advancedAnalysis": "Việt Nam là thành viên tích cực, có trách nhiệm của Liên hợp quốc từ năm 1977.",
              "quickCheck": {
                "question": "Tổ chức quốc tế lớn nhất được thành lập năm 1945 nhằm duy trì hòa bình và an ninh thế giới là:",
                "options": [
                  "ASEAN",
                  "EU",
                  "WTO",
                  "Liên hợp quốc (UN)"
                ],
                "answerIndex": 3,
                "explain": "Liên hợp quốc chính thức thành lập năm 1945 sau Chiến tranh thế giới thứ hai."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-ls9-order",
          "title": "Dòng thời gian Lịch sử Việt Nam 1930 – 1986",
          "template": "orderMatch",
          "goal": "Xếp các sự kiện lịch sử lớn theo đúng trình tự thời gian.",
          "data": {
            "items": [
              "1. Thành lập Đảng Cộng sản Việt Nam (1930)",
              "2. Cách mạng tháng Tám thành công (1945)",
              "3. Chiến thắng lịch sử Điện Biên Phủ (1954)",
              "4. Giải phóng miền Nam, thống nhất đất nước (1975)",
              "5. Khởi xướng công cuộc Đổi mới (1986)"
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "ls9-ex1",
          "topicKey": "lich-su-9",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Chiến dịch quân sự nào đã kết thúc thắng lợi cuộc kháng chiến chống Mỹ, cứu nước ngày 30/4/1975?",
          "options": [
            "Chiến dịch Việt Bắc",
            "Chiến dịch Điện Biên Phủ",
            "Chiến dịch Hồ Chí Minh",
            "Chiến dịch Biên giới"
          ],
          "answer": 2,
          "hints": [
            "Diễn ra cuối tháng 4 năm 1975 tại Sài Gòn – Gia Định.",
            "Mang tên Chủ tịch Hồ Chí Minh."
          ],
          "solution": "Chiến dịch Hồ Chí Minh toàn thắng trưa 30/4/1975."
        },
        {
          "id": "ls9-ex2",
          "topicKey": "lich-su-9",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Đảng Cộng sản Việt Nam được thành lập vào ngày tháng năm nào?",
          "options": [
            "3/2/1930",
            "19/8/1945",
            "2/9/1945",
            "7/5/1954"
          ],
          "answer": 0,
          "hints": [
            "Đầu xuân năm 1930.",
            "Ngày 3/2/1930."
          ],
          "solution": "Đảng Cộng sản Việt Nam thành lập ngày 3/2/1930."
        },
        {
          "id": "ls9-ex3",
          "topicKey": "lich-su-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Chiến thắng nào năm 1954 buộc thực dân Pháp phải kí Hiệp định Giơ-ne-vơ?",
          "options": [
            "Chiến thắng Việt Bắc 1947",
            "Chiến thắng Biên giới 1950",
            "Chiến thắng Điện Biên Phủ 7/5/1954",
            "Chiến thắng Điện Biên Phủ trên không 1972"
          ],
          "answer": 2,
          "hints": [
            "Lừng lẫy năm châu, chấn động địa cầu.",
            "Điện Biên Phủ 7/5/1954."
          ],
          "solution": "Chiến thắng Điện Biên Phủ 7/5/1954 quyết định thắng lợi tại Hội nghị Giơ-ne-vơ."
        },
        {
          "id": "ls9-ex4",
          "topicKey": "lich-su-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Công cuộc Đổi mới toàn diện đất nước ở Việt Nam được đề ra từ Đại hội lần thứ mấy của Đảng?",
          "options": [
            "Đại hội V (1982)",
            "Đại hội VI (12/1986)",
            "Đại hội IV (1976)",
            "Đại hội VII (1991)"
          ],
          "answer": 1,
          "hints": [
            "Tháng 12 năm 1986.",
            "Đại hội VI."
          ],
          "solution": "Đại hội VI (12/1986) khởi xướng đường lối Đổi mới."
        },
        {
          "id": "ls9-ex5",
          "topicKey": "lich-su-9",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Sự kiện nào đánh dấu Chiến tranh thế giới thứ hai (1939–1945) kết thúc hoàn toàn ở châu Á – Thái Bình Dương?",
          "options": [
            "Đức đầu hàng (5/1945)",
            "Mĩ tham chiến (1941)",
            "Liên Xô phản công (1943)",
            "Nhật Bản đầu hàng không điều kiện (15/8/1945)"
          ],
          "answer": 3,
          "hints": [
            "Tháng 8 năm 1945.",
            "Nhật Bản đầu hàng."
          ],
          "solution": "Ngày 15/8/1945, Nhật Bản tuyên bố đầu hàng không điều kiện, kết thúc Thế chiến II."
        }
      ],
      "exams": [
        {
          "id": "ls9-15p",
          "title": "Kiểm tra 15 phút – Lịch sử 9",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "ls9-ex1",
            "ls9-ex2",
            "ls9-ex3",
            "ls9-ex4",
            "ls9-ex5"
          ]
        }
      ]
    },
    {
      "id": "diali9",
      "name": "Địa lí 9",
      "icon": "🗺️",
      "subtitle": "Địa lí dân cư, Kinh tế & Địa giới 34 tỉnh thành mới",
      "accent": "#0891b2",
      "lang": "vi",
      "curriculum": [
        {
          "id": "dl9-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Dân cư & Các vùng kinh tế Việt Nam",
          "topicKey": "dia-li-9",
          "description": "Đặc điểm dân số Việt Nam, chuyển dịch cơ cấu kinh tế và các vùng kinh tế trọng điểm.",
          "lessons": [
            {
              "id": "dl9-b1",
              "title": "Bài 1: Cơ cấu kinh tế & Vùng Đồng bằng sông Cửu Long, Đông Nam Bộ",
              "objectives": [
                "Nắm được xu hướng chuyển dịch cơ cấu kinh tế theo hướng công nghiệp hóa – hiện đại hóa.",
                "Nêu được thế mạnh của Đông Nam Bộ (công nghiệp, dịch vụ) và Đồng bằng sông Cửu Long (lương thực, thủy sản)."
              ],
              "coreKnowledge": [
                "<strong>Chuyển dịch cơ cấu:</strong> Giảm tỉ trọng Nông – Lâm – Thủy sản, tăng tỉ trọng Công nghiệp – Xây dựng và Dịch vụ.",
                "<strong>Đông Nam Bộ:</strong> Vùng phát triển công nghiệp – dịch vụ năng động hàng đầu cả nước (TP.HCM mới sau hợp nhất Bình Dương & Bà Rịa – Vũng Tàu, Đồng Nai, Tây Ninh).",
                "<strong>Đồng bằng sông Cửu Long:</strong> Vùng sản xuất lương thực (lúa gạo) và thủy sản lớn nhất Việt Nam."
              ],
              "realLife": "Gạo ST25 và trái cây miền Tây xuất khẩu đi nhiều nước trên thế giới.",
              "simpleExplain": "Đông Nam Bộ mạnh nhất về công nghiệp, dịch vụ; Đồng bằng sông Cửu Long là 'vựa lúa, vựa thủy sản' lớn nhất cả nước.",
              "advancedAnalysis": "Việt Nam có 54 dân tộc anh em, trong đó dân tộc Kinh chiếm khoảng 85% dân số.",
              "quickCheck": {
                "question": "Vùng nào là vựa lúa và vùng nuôi trồng thủy sản lớn nhất nước ta?",
                "options": [
                  "Đồng bằng sông Cửu Long",
                  "Tây Nguyên",
                  "Trung du và miền núi Bắc Bộ",
                  "Đông Nam Bộ"
                ],
                "answerIndex": 0,
                "explain": "Đồng bằng sông Cửu Long dẫn đầu cả nước về sản lượng lúa gạo và thủy sản."
              }
            },
            {
              "id": "dl9-b2",
              "title": "Bài 2: Cập nhật Địa giới Hành chính mới (34 Tỉnh, Thành phố từ 2025)",
              "objectives": [
                "Nắm được cơ cấu 34 đơn vị hành chính cấp tỉnh mới của Việt Nam theo Nghị quyết 202/2025/QH15.",
                "Hiểu mô hình chính quyền địa phương 2 cấp (cấp tỉnh và cấp xã/phường/đặc khu)."
              ],
              "coreKnowledge": [
                "<strong>34 đơn vị hành chính cấp tỉnh (từ 01/7/2025):</strong> Gồm <strong>28 tỉnh</strong> và <strong>06 thành phố trực thuộc Trung ương</strong> (Hà Nội, TP. Hồ Chí Minh, Hải Phòng, Đà Nẵng, Cần Thơ, Huế).",
                "<strong>Một số tỉnh/TP hợp nhất tiêu biểu:</strong> Hải Phòng + Hải Dương → <strong>TP. Hải Phòng</strong>; Đà Nẵng + Quảng Nam → <strong>TP. Đà Nẵng</strong>; Phú Thọ + Vĩnh Phúc + Hòa Bình → <strong>Tỉnh Phú Thọ</strong>; Ninh Bình + Hà Nam + Nam Định → <strong>Tỉnh Ninh Bình</strong>; Quảng Ngãi + Kon Tum → <strong>Tỉnh Quảng Ngãi</strong>.",
                "<strong>Mô hình 2 cấp:</strong> Kết thúc hoạt động cấp huyện, tổ chức bộ máy theo 2 cấp (tỉnh/TP trực thuộc TW và xã/phường/đặc khu)."
              ],
              "realLife": "Giúp học sinh cập nhật đúng bản đồ hành chính Việt Nam hiện đại khi làm bài tập Địa lí địa phương và kiến thức xã hội.",
              "simpleExplain": "Từ 63 tỉnh thành trước đây, Việt Nam tinh gọn còn 34 đơn vị cấp tỉnh (28 tỉnh + 6 thành phố trực thuộc Trung ương).",
              "advancedAnalysis": "Khi làm bài tập phân tích số liệu cũ trong SGK, cần chú ý đối chiếu với ranh giới các tỉnh sau sáp nhập năm 2025.",
              "quickCheck": {
                "question": "Theo sắp xếp đơn vị hành chính cấp tỉnh năm 2025, Việt Nam hiện có bao nhiêu tỉnh và thành phố trực thuộc Trung ương?",
                "options": [
                  "63 tỉnh, thành phố",
                  "34 đơn vị (28 tỉnh và 6 thành phố trực thuộc TW)",
                  "32 đơn vị",
                  "45 đơn vị"
                ],
                "answerIndex": 1,
                "explain": "Từ 01/7/2025 theo Nghị quyết 202/2025/QH15, cả nước có 34 đơn vị cấp tỉnh (28 tỉnh và 6 TP trực thuộc TW)."
              }
            },
            {
              "id": "dl9-b3",
              "title": "Bài 3: Kinh tế Biển đảo & Phát triển bền vững",
              "objectives": [
                "Nêu được các ngành kinh tế biển mũi nhọn và ý nghĩa bảo vệ chủ quyền biển đảo."
              ],
              "coreKnowledge": [
                "<strong>Kinh tế biển:</strong> Khai thác nuôi trồng hải sản, du lịch biển đảo, giao thông vận tải biển, khai thác khoáng sản biển.",
                "<strong>Phát triển bền vững:</strong> Gắn tăng trưởng kinh tế với bảo vệ môi trường biển."
              ],
              "realLife": "Các cảng biển nước sâu (Hải Phòng, Cái Mép – Thị Vải) giúp Việt Nam giao thương toàn cầu.",
              "simpleExplain": "Việt Nam có đường bờ biển dài $3260\\text{ km}$ và vùng biển rộng lớn giàu tiềm năng kinh tế.",
              "advancedAnalysis": "Phát triển kinh tế biển phải đi đôi với bảo vệ vững chắc chủ quyền Hoàng Sa, Trường Sa.",
              "quickCheck": {
                "question": "Ngành nào sau đây KHÔNG thuộc nhóm ngành kinh tế biển?",
                "options": [
                  "Du lịch biển đảo",
                  "Giao thông vận tải biển",
                  "Nuôi trồng thủy hải sản",
                  "Khai thác than đá vùng núi cao"
                ],
                "answerIndex": 3,
                "explain": "Khai thác khoáng sản trên núi cao không phải kinh tế biển."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-dl9-cards",
          "title": "Thế mạnh các Vùng kinh tế trọng điểm",
          "template": "hotspotCards",
          "goal": "Bấm vào từng vùng để xem ngành kinh tế mũi nhọn.",
          "data": {
            "cards": [
              {
                "icon": "🏭",
                "title": "Đông Nam Bộ",
                "detail": "Dẫn đầu cả nước về công nghiệp, dịch vụ và thu hút đầu tư nước ngoài."
              },
              {
                "icon": "🌾",
                "title": "ĐB sông Cửu Long",
                "detail": "Vựa lúa lớn nhất cả nước, thế mạnh cây ăn quả và thủy sản."
              },
              {
                "icon": "🏛️",
                "title": "ĐB sông Hồng",
                "detail": "Thủ đô Hà Nội, nguồn lao động dồi dào, trình độ cao."
              }
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "dl9-ex1",
          "topicKey": "dia-li-9",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Nước ta có bao nhiêu dân tộc cùng sinh sống?",
          "options": [
            "56 dân tộc",
            "52 dân tộc",
            "54 dân tộc",
            "63 dân tộc"
          ],
          "answer": 2,
          "hints": [
            "Con số quen thuộc khi nhắc đến đại gia đình các dân tộc Việt Nam.",
            "54 dân tộc."
          ],
          "solution": "Việt Nam có 54 dân tộc anh em cùng sinh sống."
        },
        {
          "id": "dl9-ex2",
          "topicKey": "dia-li-9",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Theo Nghị quyết 202/2025/QH15, từ 01/7/2025 Việt Nam có bao nhiêu đơn vị hành chính cấp tỉnh?",
          "options": [
            "34 đơn vị (28 tỉnh và 6 thành phố trực thuộc TW)",
            "63 đơn vị",
            "54 đơn vị",
            "40 đơn vị"
          ],
          "answer": 0,
          "hints": [
            "Gồm 28 tỉnh và 6 thành phố trực thuộc Trung ương.",
            "34 đơn vị."
          ],
          "solution": "Từ 01/7/2025, Việt Nam có 34 đơn vị hành chính cấp tỉnh."
        },
        {
          "id": "dl9-ex3",
          "topicKey": "dia-li-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Thành phố Huế trực thuộc Trung ương thuộc nhóm 6 thành phố trực thuộc Trung ương cùng với Hà Nội, TP.HCM, Hải Phòng, Đà Nẵng và thành phố nào?",
          "options": [
            "Buôn Ma Thuột",
            "Nha Trang",
            "Cần Thơ",
            "Vinh"
          ],
          "answer": 2,
          "hints": [
            "Thành phố trung tâm vùng Đồng bằng sông Cửu Long.",
            "Cần Thơ."
          ],
          "solution": "6 TP trực thuộc TW gồm Hà Nội, TP.HCM, Hải Phòng, Đà Nẵng, Cần Thơ và Huế."
        },
        {
          "id": "dl9-ex4",
          "topicKey": "dia-li-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Xu hướng chuyển dịch cơ cấu kinh tế theo ngành của nước ta hiện nay là:",
          "options": [
            "Tăng tỉ trọng Nông nghiệp, giảm Công nghiệp",
            "Giảm tỉ trọng Nông – Lâm – Thủy sản; tăng tỉ trọng Công nghiệp – Xây dựng và Dịch vụ",
            "Giữ nguyên tỉ trọng các ngành",
            "Chỉ phát triển Nông nghiệp"
          ],
          "answer": 1,
          "hints": [
            "Hướng công nghiệp hóa, hiện đại hóa.",
            "Tăng công nghiệp và dịch vụ."
          ],
          "solution": "Cơ cấu kinh tế chuyển dịch theo hướng tăng Công nghiệp – Xây dựng và Dịch vụ."
        },
        {
          "id": "dl9-ex5",
          "topicKey": "dia-li-9",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Vùng nào dẫn đầu cả nước về sản lượng lúa gạo và thủy sản nuôi trồng?",
          "options": [
            "Bắc Trung Bộ",
            "Đông Nam Bộ",
            "Tây Nguyên",
            "Đồng bằng sông Cửu Long"
          ],
          "answer": 3,
          "hints": [
            "Vựa lúa lớn nhất Việt Nam ở phía Nam.",
            "Đồng bằng sông Cửu Long."
          ],
          "solution": "Đồng bằng sông Cửu Long là vùng trọng điểm lúa gạo và thủy sản số 1 cả nước."
        }
      ],
      "exams": [
        {
          "id": "dl9-15p",
          "title": "Kiểm tra 15 phút – Địa lí 9",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "dl9-ex1",
            "dl9-ex2",
            "dl9-ex3",
            "dl9-ex4",
            "dl9-ex5"
          ]
        }
      ]
    },
    {
      "id": "gdcd9",
      "name": "GDCD 9",
      "icon": "🤝",
      "subtitle": "Lí tưởng sống, Bảo vệ hòa bình & Pháp luật cơ bản",
      "accent": "#d97706",
      "lang": "vi",
      "curriculum": [
        {
          "id": "cd9-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Lí tưởng sống, Hòa bình & Nghĩa vụ công dân",
          "topicKey": "gdcd-9",
          "description": "Sống có lí tưởng, khoan dung, bảo vệ hòa bình và quyền – nghĩa vụ kinh doanh, nộp thuế.",
          "lessons": [
            {
              "id": "cd9-b1",
              "title": "Bài 1: Sống có lí tưởng & Quyền tự do kinh doanh, nộp thuế",
              "objectives": [
                "Xác định được lí tưởng sống đúng đắn của thanh niên, học sinh lớp 9.",
                "Hiểu quyền tự do kinh doanh đi kèm nghĩa vụ kê khai trung thực và nộp thuế đúng hạn."
              ],
              "coreKnowledge": [
                "<strong>Sống có lí tưởng:</strong> Xác định mục tiêu cao đẹp, kiên trì phấn đấu học tập, rèn luyện vì bản thân, gia đình và xã hội.",
                "<strong>Kinh doanh và Thuế:</strong> Công dân có quyền tự do kinh doanh những ngành nghề pháp luật không cấm và có nghĩa vụ nộp thuế đầy đủ."
              ],
              "realLife": "Thuế đóng góp ngân sách nhà nước để xây dựng trường học, bệnh viện, đường sá.",
              "simpleExplain": "Kinh doanh hợp pháp là quyền của công dân, còn đóng thuế đầy đủ là nghĩa vụ bắt buộc để xây dựng đất nước.",
              "advancedAnalysis": "Thuế là nguồn thu chủ yếu của ngân sách nhà nước.",
              "quickCheck": {
                "question": "Nghĩa vụ nào sau đây là BẮT BUỘC đối với người kinh doanh hợp pháp?",
                "options": [
                  "Nộp thuế đầy đủ, đúng hạn theo quy định pháp luật",
                  "Không cần đăng kí kinh doanh",
                  "Chỉ bán hàng cho người thân",
                  "Tự ý thay đổi nhãn mác hàng hóa"
                ],
                "answerIndex": 0,
                "explain": "Công dân kinh doanh phải tuân thủ pháp luật và thực hiện đầy đủ nghĩa vụ nộp thuế."
              }
            },
            {
              "id": "cd9-b2",
              "title": "Bài 2: Khoan dung, Hòa bình & Quản lí thời gian hiệu quả",
              "objectives": [
                "Thực hành sống khoan dung, khách quan và lập kế hoạch thời gian hợp lí."
              ],
              "coreKnowledge": [
                "<strong>Quản lí thời gian:</strong> Xác định mục tiêu, sắp xếp việc theo thứ tự ưu tiên (khẩn cấp – quan trọng) và tránh trì hoãn."
              ],
              "realLife": "Chia nhỏ thời gian ôn thi vào 10 theo từng môn thay vì học dồn sát ngày thi.",
              "simpleExplain": "Làm việc quan trọng trước, tránh để điện thoại làm xao nhãng khi tự học!",
              "advancedAnalysis": "Khách quan công bằng đòi hỏi tôn trọng sự thật, không định kiến cá nhân.",
              "quickCheck": {
                "question": "Trong quản lí thời gian, công việc nào nên được ưu tiên làm TRƯỚC?",
                "options": [
                  "Việc giải trí không cần thiết",
                  "Việc vừa quan trọng vừa cấp bách",
                  "Lướt mạng xã hội",
                  "Việc có thể trì hoãn vô thời hạn"
                ],
                "answerIndex": 1,
                "explain": "Ưu tiên giải quyết các việc quan trọng và cấp bách trước."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-cd9-cards",
          "title": "Giá trị sống & Pháp luật Lớp 9",
          "template": "hotspotCards",
          "goal": "Bấm vào từng thẻ để xem ý nghĩa.",
          "data": {
            "cards": [
              {
                "icon": "🎯",
                "title": "Sống có lí tưởng",
                "detail": "Có mục tiêu rõ ràng, học tập nghiêm túc để cống hiến."
              },
              {
                "icon": "🕊️",
                "title": "Bảo vệ hòa bình",
                "detail": "Tôn trọng văn hóa các dân tộc, giải quyết bất đồng bằng thương lượng."
              },
              {
                "icon": "⚖️",
                "title": "Khách quan, công bằng",
                "detail": "Đánh giá sự việc đúng bản chất, không thiên vị."
              }
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "cd9-ex1",
          "topicKey": "gdcd-9",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Hành vi nào thể hiện lòng khoan dung?",
          "options": [
            "Luôn để bụng và trả thù khi bạn làm phật ý",
            "Ghen ghét thành công của bạn",
            "Bao che cho hành vi vi phạm pháp luật",
            "Rộng lòng tha thứ cho người khác khi họ biết hối hận và sửa chữa"
          ],
          "answer": 3,
          "hints": [
            "Khoan dung là biết tha thứ khi người khác nhận lỗi và sửa lỗi.",
            "Không đồng nghĩa với bao che cái xấu."
          ],
          "solution": "Khoan dung là rộng lòng tha thứ cho người biết hối cải và sửa chữa."
        },
        {
          "id": "cd9-ex2",
          "topicKey": "gdcd-9",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Hoạt động nào sau đây thể hiện trách nhiệm của công dân trong bảo vệ hòa bình?",
          "options": [
            "Kích động kì thị dân tộc",
            "Thờ ơ với vấn đề cộng đồng",
            "Tôn trọng văn hóa các dân tộc và giải quyết mâu thuẫn bằng đối thoại",
            "Ủng hộ xung đột vũ trang"
          ],
          "answer": 2,
          "hints": [
            "Hòa bình gắn với tôn trọng và đối thoại.",
            "Chọn phương án tích cực."
          ],
          "solution": "Tôn trọng sự đa dạng văn hóa và đối thoại hòa bình góp phần bảo vệ hòa bình."
        },
        {
          "id": "cd9-ex3",
          "topicKey": "gdcd-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Hành vi nào thể hiện tính khách quan, công bằng?",
          "options": [
            "Đánh giá sự việc dựa trên chứng cứ đúng sự thật, không thiên vị",
            "Thiên vị bạn thân khi chấm điểm thi đua",
            "Nghe tin đồn một chiều rồi kết luận",
            "Ghét ai thì đánh giá thấp người đó"
          ],
          "answer": 0,
          "hints": [
            "Không thiên vị, dựa vào sự thật.",
            "Khách quan, công bằng."
          ],
          "solution": "Đánh giá đúng sự thật và không thiên vị là biểu hiện của khách quan, công bằng."
        },
        {
          "id": "cd9-ex4",
          "topicKey": "gdcd-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Vì sao công dân kinh doanh có nghĩa vụ nộp thuế?",
          "options": [
            "Không có lợi ích gì cho xã hội",
            "Chỉ là tự nguyện không bắt buộc",
            "Để đóng góp ngân sách nhà nước xây dựng hạ tầng, giáo dục, y tế",
            "Chỉ người nước ngoài mới đóng"
          ],
          "answer": 2,
          "hints": [
            "Thuế là nguồn thu chủ yếu của ngân sách nhà nước.",
            "Xây dựng phúc lợi xã hội."
          ],
          "solution": "Thuế tạo nguồn lực ngân sách phục vụ an sinh xã hội và phát triển đất nước."
        },
        {
          "id": "cd9-ex5",
          "topicKey": "gdcd-9",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "Cách quản lí thời gian hiệu quả cho học sinh lớp 9 ôn thi vào 10 là:",
          "options": [
            "Thức khuya sát ngày thi mới học",
            "Lập thời gian biểu cân đối giữa học tập, nghỉ ngơi và ưu tiên việc quan trọng",
            "Làm nhiều việc cùng lúc không có kế hoạch",
            "Dành toàn bộ thời gian chơi game"
          ],
          "answer": 1,
          "hints": [
            "Lập kế hoạch và ưu tiên việc quan trọng.",
            "Cân đối học và nghỉ."
          ],
          "solution": "Lập thời gian biểu khoa học giúp ôn thi hiệu quả và giữ sức khỏe."
        }
      ],
      "exams": [
        {
          "id": "cd9-15p",
          "title": "Kiểm tra 15 phút – GDCD 9",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "cd9-ex1",
            "cd9-ex2",
            "cd9-ex3",
            "cd9-ex4",
            "cd9-ex5"
          ]
        }
      ]
    },
    {
      "id": "tinhoc9",
      "name": "Tin học 9",
      "icon": "💻",
      "subtitle": "Bảng tính nâng cao (IF, COUNTIF, SUMIF) & Mô phỏng số",
      "accent": "#7c3aed",
      "lang": "vi",
      "curriculum": [
        {
          "id": "th9-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Hàm điều kiện trong Bảng tính & Thế giới kĩ thuật số",
          "topicKey": "tin-hoc-9",
          "description": "Sử dụng hàm IF, COUNTIF, SUMIF để phân tích dữ liệu; đánh giá chất lượng thông tin số.",
          "lessons": [
            {
              "id": "th9-b1",
              "title": "Bài 1: Các hàm điều kiện IF, COUNTIF, SUMIF",
              "objectives": [
                "Viết đúng cú pháp hàm `IF` kiểm tra điều kiện rẽ nhánh.",
                "Sử dụng hàm `COUNTIF` (đếm có điều kiện) và `SUMIF` (tính tổng có điều kiện)."
              ],
              "coreKnowledge": [
                "<strong>Hàm IF:</strong> <code>=IF(điều_kiện, giá_trị_đúng, giá_trị_sai)</code>.",
                "<strong>Hàm COUNTIF:</strong> <code>=COUNTIF(vùng_kiểm_tra, điều_kiện)</code> — đếm số ô thỏa điều kiện.",
                "<strong>Hàm SUMIF:</strong> <code>=SUMIF(vùng_điều_kiện, điều_kiện, vùng_tính_tổng)</code> — cộng các ô thỏa điều kiện."
              ],
              "realLife": "Xếp loại học lực 'Đạt' / 'Chưa đạt' tự động bằng hàm `IF` hoặc đếm số học sinh Giỏi bằng `COUNTIF`.",
              "simpleExplain": "COUNTIF là đếm có điều kiện; SUMIF là cộng có điều kiện; IF là 'Nếu... thì... ngược lại...'.",
              "advancedAnalysis": "Điều kiện dạng văn bản hoặc có dấu so sánh (như `\">=8\"`) trong COUNTIF/SUMIF phải đặt trong dấu ngoặc kép.",
              "quickCheck": {
                "question": "Muốn đếm số ô trong vùng `C2:C40` có điểm từ `8` trở lên, ta dùng công thức nào?",
                "options": [
                  "=SUMIF(C2:C40, \">=8\")",
                  "=IF(C2:C40, \">=8\")",
                  "=AVERAGE(C2:C40, \">=8\")",
                  "=COUNTIF(C2:C40, \">=8\")"
                ],
                "answerIndex": 3,
                "explain": "Hàm `COUNTIF` dùng để đếm số ô thỏa mãn điều kiện cho trước."
              }
            },
            {
              "id": "th9-b2",
              "title": "Bài 2: Đánh giá thông tin số & Lập trình trực quan giải quyết bài toán",
              "objectives": [
                "Biết tiêu chí kiểm chứng thông tin trên Internet và sử dụng phần mềm mô phỏng."
              ],
              "coreKnowledge": [
                "<strong>4 tiêu chí thông tin chất lượng:</strong> Chính xác, Cập nhật (tính mới), Khách quan và Nguồn tin đáng tin cậy."
              ],
              "realLife": "Kiểm chứng tin tức từ nhiều nguồn chính thống trước khi chia sẻ trên mạng xã hội.",
              "simpleExplain": "Đừng tin ngay tin giật gân — hãy kiểm tra xem trang web đó có uy tín và dẫn nguồn rõ không!",
              "advancedAnalysis": "Tránh vi phạm bản quyền và pháp luật khi đăng tải thông tin trên không gian mạng.",
              "quickCheck": {
                "question": "Khi đọc một bài viết y tế trên mạng xã hội không rõ tác giả, em nên làm gì?",
                "options": [
                  "Kiểm chứng lại trên các trang thông tin y tế chính thống, uy tín",
                  "Chia sẻ ngay cho mọi người",
                  "Làm theo ngay lập tức",
                  "Tin tuyệt đối nếu có nhiều lượt thích"
                ],
                "answerIndex": 0,
                "explain": "Luôn kiểm chứng thông tin từ nguồn chính thống đáng tin cậy."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-th9-cards",
          "title": "Tra cứu Hàm Điều kiện Excel Lớp 9",
          "template": "hotspotCards",
          "goal": "Bấm vào từng hàm để xem cú pháp chuẩn.",
          "data": {
            "cards": [
              {
                "icon": "🔀",
                "title": "=IF(đk, đúng, sai)",
                "detail": "Trả về giá trị tùy theo điều kiện Đúng hay Sai."
              },
              {
                "icon": "🔢",
                "title": "=COUNTIF(vùng, đk)",
                "detail": "Đếm số lượng ô thỏa điều kiện (VD: đếm học sinh Giỏi)."
              },
              {
                "icon": "🧮",
                "title": "=SUMIF(vùng_đk, đk, vùng_tổng)",
                "detail": "Tính tổng các giá trị tương ứng với điều kiện."
              }
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "th9-ex1",
          "topicKey": "tin-hoc-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Công thức `=IF(A1>=5, \"Đạt\", \"Chưa đạt\")` trả về kết quả gì nếu ô `A1` có giá trị là `6.5`?",
          "options": [
            "6.5",
            "Đạt",
            "Chưa đạt",
            "Lỗi #VALUE!"
          ],
          "answer": 1,
          "hints": [
            "Kiểm tra điều kiện: $6{,}5 \\ge 5$ là Đúng.",
            "Nếu Đúng thì lấy tham số thứ hai (\"Đạt\")."
          ],
          "solution": "Vì $6{,}5 \\ge 5$ đúng nên hàm IF trả về \"Đạt\"."
        },
        {
          "id": "th9-ex2",
          "topicKey": "tin-hoc-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Hàm `=COUNTIF(B2:B20, \"Giỏi\")` có tác dụng gì?",
          "options": [
            "Tính tổng điểm các bạn Giỏi",
            "Tìm giá trị lớn nhất",
            "Sắp xếp danh sách",
            "Đếm số ô có nội dung là \"Giỏi\" trong vùng B2:B20"
          ],
          "answer": 3,
          "hints": [
            "COUNT nghĩa là Đếm, IF là Điều kiện.",
            "Đếm số ô thỏa điều kiện."
          ],
          "solution": "`COUNTIF` đếm số ô thỏa mãn điều kiện \"Giỏi\"."
        },
        {
          "id": "th9-ex3",
          "topicKey": "tin-hoc-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Muốn tính tổng tiền bán hàng chỉ riêng mặt hàng \"Sách\" trong bảng dữ liệu, ta dùng hàm nào?",
          "options": [
            "=COUNTIF(...)",
            "=IF(...)",
            "=SUMIF(...)",
            "=MIN(...)"
          ],
          "answer": 2,
          "hints": [
            "SUM là Tổng, IF là Điều kiện.",
            "SUMIF."
          ],
          "solution": "Hàm `SUMIF` tính tổng các giá trị thỏa mãn điều kiện cho trước."
        },
        {
          "id": "th9-ex4",
          "topicKey": "tin-hoc-9",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Tiêu chí nào giúp đánh giá chất lượng thông tin tìm được trên Internet?",
          "options": [
            "Tính chính xác, tính mới (cập nhật), tính khách quan và nguồn uy tín",
            "Chỉ cần bài viết có nhiều màu sắc",
            "Tiêu đề càng giật gân càng tốt",
            "Không cần kiểm tra tác giả"
          ],
          "answer": 0,
          "hints": [
            "Nguồn tin cậy, cập nhật và chính xác.",
            "Chọn tiêu chí chuẩn."
          ],
          "solution": "Thông tin chất lượng phải chính xác, cập nhật, khách quan và có nguồn uy tín."
        },
        {
          "id": "th9-ex5",
          "topicKey": "tin-hoc-9",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "Phần mềm mô phỏng (như mô phỏng thí nghiệm Vật lí, Hóa học) mang lại lợi ích gì?",
          "options": [
            "Không giúp ích cho học tập",
            "Làm hỏng thiết bị thật",
            "Giúp quan sát trực quan các hiện tượng khó/nguy hiểm một cách an toàn và tiết kiệm",
            "Chỉ dùng để chơi game"
          ],
          "answer": 2,
          "hints": [
            "Trực quan, an toàn, thử nghiệm nhiều lần.",
            "Lợi ích của mô phỏng."
          ],
          "solution": "Phần mềm mô phỏng giúp thực hành an toàn, trực quan và tiết kiệm."
        }
      ],
      "exams": [
        {
          "id": "th9-15p",
          "title": "Kiểm tra 15 phút – Tin học 9",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "th9-ex1",
            "th9-ex2",
            "th9-ex3",
            "th9-ex4",
            "th9-ex5"
          ]
        }
      ]
    },
    {
      "id": "congnghe9",
      "name": "Công nghệ 9",
      "icon": "⚡",
      "subtitle": "Lắp đặt mạng điện trong nhà & Định hướng nghề nghiệp",
      "accent": "#0284c7",
      "lang": "vi",
      "curriculum": [
        {
          "id": "cn9-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Mạng điện trong nhà & Hướng nghiệp",
          "topicKey": "cong-nghe-9",
          "description": "Thiết bị đóng cắt, bảo vệ mạng điện trong nhà, tính chọn dây dẫn và định hướng nghề nghiệp.",
          "lessons": [
            {
              "id": "cn9-b1",
              "title": "Bài 1: Thiết bị bảo vệ (Aptomat, Cầu chì) & Mạng điện trong nhà",
              "objectives": [
                "Nêu được chức năng của cầu chì, aptomat (CB) và công tơ điện.",
                "Biết cách lựa chọn và lắp đặt mạch điện trong nhà an toàn."
              ],
              "coreKnowledge": [
                "<strong>Công tơ điện:</strong> Đo lượng điện năng tiêu thụ (đơn vị kWh).",
                "<strong>Aptomat (CB) & Cầu chì:</strong> Tự động ngắt mạch khi xảy ra quá tải hoặc ngắn mạch (chập điện), bảo vệ an toàn cho người và thiết bị.",
                "<strong>Nguyên tắc an toàn:</strong> Cầu chì và công tắc luôn mắc nối tiếp trên <strong>dây pha (dây nóng)</strong>."
              ],
              "realLife": "Khi nhà bị chập điện hoặc quá tải, aptomat tự nhảy (ngắt điện) để phòng chống cháy nổ.",
              "simpleExplain": "Aptomat giống như 'người gác cổng' tự động cắt điện ngay lập tức khi có sự cố chập điện.",
              "advancedAnalysis": "Công tắc đặt trên dây pha để khi tắt công tắc, bóng đèn hoàn toàn bị ngắt khỏi nguồn điện cao thế.",
              "quickCheck": {
                "question": "Thiết bị nào dùng để tự động ngắt điện khi mạch bị quá tải hoặc ngắn mạch và có thể đóng lại bằng tay sau khi sửa?",
                "options": [
                  "Công tơ điện",
                  "Aptomat (CB)",
                  "Ổ cắm điện",
                  "Phích cắm"
                ],
                "answerIndex": 1,
                "explain": "Aptomat vừa có chức năng đóng cắt bằng tay vừa tự động ngắt bảo vệ quá tải, ngắn mạch."
              }
            },
            {
              "id": "cn9-b2",
              "title": "Bài 2: Định hướng nghề nghiệp Kĩ thuật – Công nghệ & Lắp đặt mạch điện",
              "objectives": [
                "Biết quy trình lắp đặt mạch điện bảng điện đơn giản và các yếu tố chọn nghề nghiệp."
              ],
              "coreKnowledge": [
                "<strong>Quy trình lắp mạch điện:</strong> Vạch dấu $\\rightarrow$ Khoan lỗ $\\rightarrow$ Lắp thiết bị điện lên bảng điện $\\rightarrow$ Nối dây $\\rightarrow$ Kiểm tra.",
                "<strong>Chọn nghề:</strong> Cân đối sở thích, năng lực bản thân và nhu cầu nhân lực xã hội."
              ],
              "realLife": "Tìm hiểu các ngành nghề mới như kĩ sư phần mềm, tự động hóa, năng lượng tái tạo.",
              "simpleExplain": "Kiểm tra mạch điện bằng đồng hồ vạn năng hoặc bút thử điện trước khi đóng nguồn!",
              "advancedAnalysis": "Mối nối dây dẫn phải chắc chắn, tiếp xúc tốt và được bọc cách điện an toàn.",
              "quickCheck": {
                "question": "Bước nào thực hiện CUỐI CÙNG trước khi cấp điện vào mạch điện bảng điện vừa lắp đặt?",
                "options": [
                  "Vạch dấu vị trí",
                  "Khoan lỗ bảng điện",
                  "Cắt dây dẫn",
                  "Kiểm tra lại toàn bộ mối nối và độ an toàn cách điện"
                ],
                "answerIndex": 3,
                "explain": "Phải kiểm tra kĩ mối nối và cách điện trước khi đóng điện để đảm bảo an toàn."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-cn9-cards",
          "title": "Thiết bị Mạng điện trong nhà",
          "template": "hotspotCards",
          "goal": "Bấm vào từng thiết bị để xem chức năng và vị trí lắp đặt.",
          "data": {
            "cards": [
              {
                "icon": "📟",
                "title": "Công tơ điện",
                "detail": "Đo điện năng tiêu thụ (kWh) của gia đình."
              },
              {
                "icon": "🛡️",
                "title": "Aptomat (CB)",
                "detail": "Tự động ngắt mạch khi quá tải hoặc chập điện."
              },
              {
                "icon": "🔌",
                "title": "Công tắc & Cầu chì",
                "detail": "Luôn mắc trên dây pha để đảm bảo an toàn khi sửa chữa."
              }
            ]
          }
        }
      ],
      "exercises": [
        {
          "id": "cn9-ex1",
          "topicKey": "cong-nghe-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Trong mạng điện sinh hoạt, công tắc điều khiển đèn phải được mắc trên dây nào?",
          "options": [
            "Dây pha (dây nóng)",
            "Mắc song song với bóng đèn",
            "Dây tiếp địa",
            "Dây trung tính (dây nguội)"
          ],
          "answer": 0,
          "hints": [
            "Để khi tắt công tắc, đèn không còn mang điện áp nguy hiểm.",
            "Phải mắc trên dây pha."
          ],
          "solution": "Công tắc luôn mắc nối tiếp trên dây pha (dây nóng) để đảm bảo an toàn điện."
        },
        {
          "id": "cn9-ex2",
          "topicKey": "cong-nghe-9",
          "level": "Nhận biết",
          "type": "Trắc nghiệm",
          "question": "Thiết bị nào dùng để đo lượng điện năng tiêu thụ (số kWh) của gia đình?",
          "options": [
            "Aptomat",
            "Công tơ điện",
            "Cầu chì",
            "Ổ cắm điện"
          ],
          "answer": 1,
          "hints": [
            "Thợ điện ghi chỉ số mỗi tháng để tính tiền điện.",
            "Công tơ điện."
          ],
          "solution": "Công tơ điện đo điện năng tiêu thụ theo đơn vị kWh."
        },
        {
          "id": "cn9-ex3",
          "topicKey": "cong-nghe-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Công dụng chính của cầu chì và aptomat trong mạng điện là gì?",
          "options": [
            "Đo cường độ dòng điện",
            "Tăng hiệu điện thế nguồn",
            "Làm bóng đèn sáng hơn",
            "Bảo vệ mạch điện khi xảy ra quá tải hoặc ngắn mạch"
          ],
          "answer": 3,
          "hints": [
            "Tự ngắt mạch khi dòng điện vượt quá mức cho phép.",
            "Bảo vệ quá tải, ngắn mạch."
          ],
          "solution": "Cầu chì và aptomat giúp ngắt mạch kịp thời khi quá tải hoặc chập điện."
        },
        {
          "id": "cn9-ex4",
          "topicKey": "cong-nghe-9",
          "level": "Thông hiểu",
          "type": "Trắc nghiệm",
          "question": "Khi lắp đặt ổ cắm điện trong nhà có trẻ nhỏ, cần chú ý điều gì?",
          "options": [
            "Lắp ở vị trí vừa tầm với của trẻ để trẻ tự cắm",
            "Để dây điện hở vỏ bọc",
            "Lắp ở độ cao an toàn hoặc dùng nắp che bảo vệ ổ cắm",
            "Lắp gần vòi nước"
          ],
          "answer": 2,
          "hints": [
            "Tránh nguy cơ trẻ em chọc tay vào ổ điện.",
            "Dùng nắp che an toàn."
          ],
          "solution": "Lắp cao hợp lí và dùng nắp che ổ cắm giúp phòng tránh tai nạn điện cho trẻ."
        },
        {
          "id": "cn9-ex5",
          "topicKey": "cong-nghe-9",
          "level": "Vận dụng",
          "type": "Trắc nghiệm",
          "question": "Khi chọn ngành nghề lĩnh vực kĩ thuật – công nghệ, học sinh lớp 9 cần căn cứ vào yếu tố nào?",
          "options": [
            "Sở thích, năng lực bản thân và nhu cầu nhân lực của xã hội",
            "Chỉ chọn theo trào lưu bạn bè",
            "Không cần tìm hiểu nội dung công việc",
            "Bỏ qua điều kiện sức khỏe"
          ],
          "answer": 0,
          "hints": [
            "Phù hợp năng lực, sở thích và nhu cầu xã hội.",
            "Định hướng nghề nghiệp đúng."
          ],
          "solution": "Cần kết hợp sở thích, năng lực cá nhân và nhu cầu thị trường lao động."
        }
      ],
      "exams": [
        {
          "id": "cn9-15p",
          "title": "Kiểm tra 15 phút – Công nghệ 9",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "cn9-ex1",
            "cn9-ex2",
            "cn9-ex3",
            "cn9-ex4",
            "cn9-ex5"
          ]
        }
      ]
    }
  ]
};
