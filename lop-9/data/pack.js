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
          "week": "Tuần 1 – 18",
          "title": "Chương 1 & 2: Căn bậc hai, Hệ phương trình & Tỉ số lượng giác",
          "topicKey": "can-thuc-he-pt-9",
          "description": "Căn bậc hai/bậc ba, giải hệ phương trình bậc nhất hai ẩn và tỉ số lượng giác góc nhọn.",
          "lessons": [
            {
              "id": "t9-b1",
              "title": "Bài 1: Căn thức bậc hai & Tỉ số lượng giác góc nhọn",
              "objectives": [
                "Tìm đúng điều kiện xác định của $\\sqrt{A}$ ($A \\ge 0$) và rút gọn biểu thức chứa căn.",
                "Tính được $\\sin, \\cos, \\tan, \\cot$ trong tam giác vuông."
              ],
              "coreKnowledge": [
                "<strong>Điều kiện xác định:</strong> $\\sqrt{A}$ có nghĩa khi $A \\ge 0$; $\\sqrt{A^2} = |A|$.",
                "<strong>Tỉ số lượng giác góc nhọn $\\alpha$:</strong> $\\sin\\alpha = \\frac{\\text{Đối}}{\\text{Huyền}}$; $\\cos\\alpha = \\frac{\\text{Kề}}{\\text{Huyền}}$; $\\tan\\alpha = \\frac{\\text{Đối}}{\\text{Kề}}$; $\\cot\\alpha = \\frac{\\text{Kề}}{\\text{Đối}}$."
              ],
              "realLife": "Đo chiều cao tòa nhà hoặc cột cờ dựa vào bóng nắng và góc nâng mặt trời bằng $\\tan\\alpha$.",
              "simpleExplain": "Nhớ câu thần chú: 'Sin đi học (Đối/Huyền), Cos không hư (Kề/Huyền), Tan đoàn kết (Đối/Kề), Cot kết đoàn (Kề/Đối)'.",
              "advancedAnalysis": "Với mọi góc nhọn $\\alpha$: $\\sin^2\\alpha + \\cos^2\\alpha = 1$ và $\\tan\\alpha \\cdot \\cot\\alpha = 1$.",
              "quickCheck": {
                "question": "Biểu thức $\\sqrt{x - 3}$ xác định khi nào?",
                "options": [
                  "$x > 3$",
                  "$x \\ge 3$",
                  "$x \\le 3$",
                  "$x \\ne 3$"
                ],
                "answerIndex": 1,
                "explain": "$\\sqrt{A}$ xác định khi $A \\ge 0 \\Rightarrow x - 3 \\ge 0 \\Rightarrow x \\ge 3$."
              }
            }
          ]
        },
        {
          "id": "t9-c2",
          "week": "Tuần 19 – 35",
          "title": "Chương 3 & 4: Phương trình bậc hai, Vi-ét & Đường tròn",
          "topicKey": "pt-bac-hai-duong-tron-9",
          "description": "Công thức nghiệm phương trình bậc hai, định lí Vi-ét, tứ giác nội tiếp và hình trụ – nón – cầu.",
          "lessons": [
            {
              "id": "t9-b2",
              "title": "Bài 2: Phương trình bậc hai & Hệ thức Vi-ét",
              "objectives": [
                "Giải thành thạo phương trình bậc hai $ax^2 + bx + c = 0$ ($a \\ne 0$) bằng biệt thức $\\Delta$.",
                "Vận dụng hệ thức Vi-ét tính tổng và tích hai nghiệm."
              ],
              "coreKnowledge": [
                "<strong>Biệt thức:</strong> $\\Delta = b^2 - 4ac$. Nếu $\\Delta > 0$: 2 nghiệm phân biệt; $\\Delta = 0$: nghiệm kép; $\\Delta < 0$: vô nghiệm.",
                "<strong>Hệ thức Vi-ét:</strong> Nếu $x_1, x_2$ là nghiệm của $ax^2 + bx + c = 0$ thì $x_1 + x_2 = -\\frac{b}{a}$ và $x_1 \\cdot x_2 = \\frac{c}{a}$."
              ],
              "realLife": "Tìm kích thước mảnh vườn hình chữ nhật biết chu vi (tổng) và diện tích (tích) bằng định lí Vi-ét.",
              "simpleExplain": "Nhớ Vi-ét: Tổng hai nghiệm là $-b/a$ (có dấu trừ!), Tích hai nghiệm là $c/a$.",
              "advancedAnalysis": "Mẹo nhẩm nghiệm nhanh: Nếu $a + b + c = 0$ thì $x_1 = 1, x_2 = \\frac{c}{a}$; nếu $a - b + c = 0$ thì $x_1 = -1, x_2 = -\\frac{c}{a}$.",
              "quickCheck": {
                "question": "Phương trình $x^2 - 5x + 6 = 0$ có tổng hai nghiệm $x_1 + x_2$ và tích $x_1 \\cdot x_2$ lần lượt là:",
                "options": [
                  "$-5$ và $6$",
                  "$5$ và $-6$",
                  "$5$ và $6$",
                  "$-5$ và $-6$"
                ],
                "answerIndex": 2,
                "explain": "$x_1 + x_2 = -\\frac{-5}{1} = 5$ và $x_1 \\cdot x_2 = \\frac{6}{1} = 6$."
              }
            },
            {
              "id": "t9-b3",
              "title": "Bài 3: Góc nội tiếp & Tứ giác nội tiếp đường tròn",
              "objectives": [
                "Biết số đo góc nội tiếp bằng nửa số đo cung bị chắn (bằng nửa góc ở tâm cùng chắn một cung).",
                "Chứng minh được tứ giác nội tiếp (tổng hai góc đối bằng $180^\\circ$)."
              ],
              "coreKnowledge": [
                "<strong>Góc nội tiếp:</strong> Có đỉnh nằm trên đường tròn, hai cạnh chứa hai dây cung; số đo bằng $\\frac{1}{2}$ số đo cung bị chắn.",
                "<strong>Tứ giác nội tiếp:</strong> Tứ giác có 4 đỉnh nằm trên một đường tròn khi và chỉ khi tổng hai góc đối bằng $180^\\circ$."
              ],
              "realLife": "Góc nội tiếp chắn nửa đường tròn luôn bằng $90^\\circ$ — ứng dụng kiểm tra góc vuông trong kĩ thuật.",
              "simpleExplain": "Chứng minh 4 điểm cùng thuộc đường tròn nhanh nhất là chỉ ra 2 góc đối cộng lại bằng $180^\\circ$ (như $90^\\circ + 90^\\circ$).",
              "advancedAnalysis": "Hai đỉnh kề nhau cùng nhìn cạnh chứa hai đỉnh còn lại dưới một góc bằng nhau cũng suy ra tứ giác nội tiếp.",
              "quickCheck": {
                "question": "Góc nội tiếp chắn nửa đường tròn có số đo bằng bao nhiêu độ?",
                "options": [
                  "$45^\\circ$",
                  "$60^\\circ$",
                  "$180^\\circ$",
                  "$90^\\circ$"
                ],
                "answerIndex": 3,
                "explain": "Nửa đường tròn có số đo $180^\\circ$, nên góc nội tiếp chắn nửa đường tròn bằng $180^\\circ : 2 = 90^\\circ$."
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
            "$(3; 2)$",
            "$(4; 1)$",
            "$(1; 4)$"
          ],
          "answer": 1,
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
        }
      ],
      "exams": [
        {
          "id": "t9-15p",
          "title": "Đề luyện nhanh Vào 10 – Toán 9 (KNTT)",
          "mode": "Ôn vào 10",
          "durationMin": 20,
          "questions": [
            "t9-ex1",
            "t9-ex2",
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
              "44",
              "28",
              "20"
            ],
            "answer": 2,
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
                  "Tả cảnh ngụ tình",
                  "Chơi chữ",
                  "Nói quá"
                ],
                "answerIndex": 1,
                "explain": "Nguyễn Du miêu tả cảnh vật thiên nhiên để bộc lộ nỗi buồn sâu thẳm của Thúy Kiều (tả cảnh ngụ tình)."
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
        }
      ],
      "exams": [
        {
          "id": "nv9-15p",
          "title": "Kiểm tra 15 phút – Ngữ văn 9",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "nv9-ex1"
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
                  "who",
                  "whom"
                ],
                "answerIndex": 2,
                "explain": "Thay thế cho danh từ chỉ người ('The boy') làm chủ ngữ của động từ 'won' nên dùng 'who'."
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
        }
      ],
      "exams": [
        {
          "id": "e9-15p",
          "title": "15-Minute Practice – English 9 (Vào 10)",
          "mode": "Ôn vào 10",
          "durationMin": 15,
          "questions": [
            "e9-ex1"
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
                  "$3\\text{ A}$",
                  "$8\\text{ A}$",
                  "$0{,}33\\text{ A}$"
                ],
                "answerIndex": 1,
                "explain": "Theo Định luật Ôm: $I = U : R = 12 : 4 = 3\\text{ A}$."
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
        }
      ],
      "exams": [
        {
          "id": "kh9-15p",
          "title": "Kiểm tra 15 phút – KHTN 9",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "kh9-ex1"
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
            "Chiến dịch Biên giới",
            "Chiến dịch Điện Biên Phủ",
            "Chiến dịch Hồ Chí Minh"
          ],
          "answer": 3,
          "hints": [
            "Diễn ra cuối tháng 4 năm 1975 tại Sài Gòn – Gia Định.",
            "Mang tên Chủ tịch Hồ Chí Minh."
          ],
          "solution": "Chiến dịch Hồ Chí Minh toàn thắng trưa 30/4/1975."
        }
      ],
      "exams": [
        {
          "id": "ls9-15p",
          "title": "Kiểm tra 15 phút – Lịch sử 9",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "ls9-ex1"
          ]
        }
      ]
    },
    {
      "id": "diali9",
      "name": "Địa lí 9",
      "icon": "🗺️",
      "subtitle": "Địa lí dân cư, Kinh tế & 7 Vùng kinh tế Việt Nam",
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
                "<strong>Đông Nam Bộ:</strong> Vùng phát triển công nghiệp – dịch vụ năng động hàng đầu cả nước (TP.HCM, Bình Dương, Đồng Nai).",
                "<strong>Đồng bằng sông Cửu Long:</strong> Vùng sản xuất lương thực (lúa gạo) và thủy sản lớn nhất Việt Nam."
              ],
              "realLife": "Gạo ST25 và trái cây miền Tây xuất khẩu đi nhiều nước trên thế giới.",
              "simpleExplain": "Đông Nam Bộ mạnh nhất về công nghiệp, dịch vụ; Đồng bằng sông Cửu Long là 'vựa lúa, vựa thủy sản' lớn nhất cả nước.",
              "advancedAnalysis": "Việt Nam có 54 dân tộc anh em, trong đó dân tộc Kinh chiếm khoảng 85% dân số.",
              "quickCheck": {
                "question": "Vùng nào là vựa lúa và vùng nuôi trồng thủy sản lớn nhất nước ta?",
                "options": [
                  "Tây Nguyên",
                  "Đồng bằng sông Cửu Long",
                  "Trung du và miền núi Bắc Bộ",
                  "Đông Nam Bộ"
                ],
                "answerIndex": 1,
                "explain": "Đồng bằng sông Cửu Long dẫn đầu cả nước về sản lượng lúa gạo và thủy sản."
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
            "52 dân tộc",
            "54 dân tộc",
            "56 dân tộc",
            "63 dân tộc"
          ],
          "answer": 1,
          "hints": [
            "Con số quen thuộc khi nhắc đến đại gia đình các dân tộc Việt Nam.",
            "54 dân tộc."
          ],
          "solution": "Việt Nam có 54 dân tộc anh em cùng sinh sống."
        }
      ],
      "exams": [
        {
          "id": "dl9-15p",
          "title": "Kiểm tra 15 phút – Địa lí 9",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "dl9-ex1"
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
                  "Chỉ bán hàng cho người thân",
                  "Nộp thuế đầy đủ, đúng hạn theo quy định pháp luật",
                  "Không cần đăng kí kinh doanh",
                  "Tự ý thay đổi nhãn mác hàng hóa"
                ],
                "answerIndex": 1,
                "explain": "Công dân kinh doanh phải tuân thủ pháp luật và thực hiện đầy đủ nghĩa vụ nộp thuế."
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
            "Rộng lòng tha thứ cho người khác khi họ biết hối hận và sửa chữa",
            "Bao che cho hành vi vi phạm pháp luật",
            "Ghen ghét thành công của bạn"
          ],
          "answer": 1,
          "hints": [
            "Khoan dung là biết tha thứ khi người khác nhận lỗi và sửa lỗi.",
            "Không đồng nghĩa với bao che cái xấu."
          ],
          "solution": "Khoan dung là rộng lòng tha thứ cho người biết hối cải và sửa chữa."
        }
      ],
      "exams": [
        {
          "id": "cd9-15p",
          "title": "Kiểm tra 15 phút – GDCD 9",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "cd9-ex1"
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
                  "=COUNTIF(C2:C40, \">=8\")",
                  "=IF(C2:C40, \">=8\")",
                  "=AVERAGE(C2:C40, \">=8\")"
                ],
                "answerIndex": 1,
                "explain": "Hàm `COUNTIF` dùng để đếm số ô thỏa mãn điều kiện cho trước."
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
            "Chưa đạt",
            "6.5",
            "Đạt",
            "Lỗi #VALUE!"
          ],
          "answer": 2,
          "hints": [
            "Kiểm tra điều kiện: $6{,}5 \\ge 5$ là Đúng.",
            "Nếu Đúng thì lấy tham số thứ hai (\"Đạt\")."
          ],
          "solution": "Vì $6{,}5 \\ge 5$ đúng nên hàm IF trả về \"Đạt\"."
        }
      ],
      "exams": [
        {
          "id": "th9-15p",
          "title": "Kiểm tra 15 phút – Tin học 9",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "th9-ex1"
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
                  "Ổ cắm điện",
                  "Aptomat (CB)",
                  "Phích cắm"
                ],
                "answerIndex": 2,
                "explain": "Aptomat vừa có chức năng đóng cắt bằng tay vừa tự động ngắt bảo vệ quá tải, ngắn mạch."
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
            "Dây trung tính (dây nguội)",
            "Dây pha (dây nóng)",
            "Dây tiếp địa",
            "Mắc song song với bóng đèn"
          ],
          "answer": 1,
          "hints": [
            "Để khi tắt công tắc, đèn không còn mang điện áp nguy hiểm.",
            "Phải mắc trên dây pha."
          ],
          "solution": "Công tắc luôn mắc nối tiếp trên dây pha (dây nóng) để đảm bảo an toàn điện."
        }
      ],
      "exams": [
        {
          "id": "cn9-15p",
          "title": "Kiểm tra 15 phút – Công nghệ 9",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "cn9-ex1"
          ]
        }
      ]
    }
  ]
};
