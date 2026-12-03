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
                  "$60^\\circ$",
                  "$80^\\circ$"
                ],
                "answerIndex": 2,
                "explain": "Tổng 3 góc bằng $180^\\circ$, nên góc thứ ba là $180^\\circ - (50^\\circ + 70^\\circ) = 60^\\circ$."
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
            "t7-adv1",
            "t7-adv2"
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
              "12",
              "20",
              "15",
              "24"
            ],
            "answer": 1,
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
                  "Hoán dụ",
                  "Nói quá",
                  "Chơi chữ"
                ],
                "answerIndex": 2,
                "explain": "'Tát biển Đông cũng cạn' phóng đại sức mạnh đoàn kết -> biện pháp nói quá."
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
            "Danh từ",
            "Số từ",
            "Quan hệ từ",
            "Phó từ"
          ],
          "answer": 3,
          "hints": [
            "'đã' đứng trước động từ 'hoàn thành' để chỉ thời gian quá khứ.",
            "Từ chuyên đi kèm động từ, tính từ là phó từ."
          ],
          "solution": "'đã' là phó từ chỉ thời gian đi kèm động từ 'hoàn thành'."
        }
      ],
      "exams": [
        {
          "id": "nv7-15p",
          "title": "Kiểm tra 15 phút – Ngữ văn 7",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "nv7-ex1"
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
            "Because",
            "However",
            "Although",
            "Despite"
          ],
          "answer": 2,
          "hints": [
            "Hai vế có nghĩa tương phản (mưa to – vẫn đi lễ hội).",
            "Theo sau là mệnh đề (S + V) nên dùng 'Although'."
          ],
          "solution": "'Although' đứng trước mệnh đề để chỉ sự nhượng bộ (Mặc dù...)."
        }
      ],
      "exams": [
        {
          "id": "e7-15p",
          "title": "Kiểm tra 15 phút – Tiếng Anh 7",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "e7-ex1"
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
                  "$10\\text{ m/s}$",
                  "$1000\\text{ m/s}$",
                  "$0{,}1\\text{ m/s}$",
                  "$10\\text{ km/h}$"
                ],
                "answerIndex": 0,
                "explain": "$v = s : t = 100 : 10 = 10\\text{ m/s}$."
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
            "Proton",
            "Neutron",
            "Electron",
            "Hạt nhân"
          ],
          "answer": 2,
          "hints": [
            "Hạt chuyển động ở lớp vỏ nguyên tử.",
            "Kí hiệu là e (-)."
          ],
          "solution": "Electron nằm ở lớp vỏ và mang điện tích âm."
        }
      ],
      "exams": [
        {
          "id": "kh7-15p",
          "title": "Kiểm tra 15 phút – KHTN 7",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "kh7-ex1"
          ]
        }
      ]
    },
    {
      "id": "lichsu7",
      "name": "Lịch sử 7",
      "icon": "🏺",
      "subtitle": "Trung đại Thế giới & Đại Việt (Lý – Trần – Lê – Tây Sơn)",
      "accent": "#b91c1c",
      "lang": "vi",
      "curriculum": [
        {
          "id": "ls7-c1",
          "week": "Tuần 1 – 35",
          "title": "Chủ đề: Đại Việt thời Lý, Trần, Lê sơ & Tây Sơn",
          "topicKey": "lich-su-7",
          "description": "Các triều đại phong kiến Việt Nam từ thế kỉ XI đến đầu thế kỉ XIX.",
          "lessons": [
            {
              "id": "ls7-b1",
              "title": "Bài 1: Lý – Trần – Khởi nghĩa Lam Sơn & Quang Trung",
              "objectives": [
                "Nêu được những thắng lợi chống ngoại xâm tiêu biểu thời Lý, Trần, Lê sơ, Tây Sơn.",
                "Biết công lao của Lý Thường Kiệt, Trần Hưng Đạo, Lê Lợi, Nguyễn Trãi, Quang Trung."
              ],
              "coreKnowledge": [
                "<strong>Thời Lý:</strong> Lý Thường Kiệt chủ động 'Tiên phát chế nhân', lập phòng tuyến sông Như Nguyệt (1077).",
                "<strong>Khởi nghĩa Lam Sơn (1418–1427):</strong> Lê Lợi và Nguyễn Trãi đánh đuổi quân Minh, lập triều Lê sơ.",
                "<strong>Quang Trung – Nguyễn Huệ (1789):</strong> Đại thắng Ngọc Hồi – Đống Đa đánh tan 29 vạn quân Thanh."
              ],
              "realLife": "Kỉ niệm Chiến thắng Ngọc Hồi – Đống Đa vào mùng 5 Tết âm lịch hằng năm.",
              "simpleExplain": "Lịch sử Đại Việt nổi bật với tinh thần 'lấy ít địch nhiều, lấy đại nghĩa thắng hung tàn'.",
              "advancedAnalysis": "Bài 'Bình Ngô đại cáo' của Nguyễn Trãi được xem là bản Tuyên ngôn Độc lập thứ hai của nước ta.",
              "quickCheck": {
                "question": "Chiến thắng Ngọc Hồi – Đống Đa năm 1789 đánh tan quân xâm lược nào?",
                "options": [
                  "Quân Tống",
                  "Quân Thanh",
                  "Quân Nguyên",
                  "Quân Minh"
                ],
                "answerIndex": 1,
                "explain": "Vua Quang Trung chỉ huy quân Tây Sơn đại thắng 29 vạn quân Thanh vào Tết Kỷ Dậu 1789."
              }
            }
          ]
        }
      ],
      "simulations": [
        {
          "id": "sim-ls7-order",
          "title": "Thứ tự các triều đại Đại Việt",
          "template": "orderMatch",
          "goal": "Xếp các triều đại phong kiến theo đúng trình tự thời gian.",
          "data": {
            "items": [
              "1. Nhà Lý (1009 – 1225)",
              "2. Nhà Trần (1226 – 1400)",
              "3. Nhà Lê sơ (1428 – 1527)",
              "4. Triều Tây Sơn – Quang Trung (cuối TK XVIII)"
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
        }
      ],
      "exams": [
        {
          "id": "ls7-15p",
          "title": "Kiểm tra 15 phút – Lịch sử 7",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "ls7-ex1"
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
                  "Châu Âu",
                  "Châu Á",
                  "Châu Phi",
                  "Châu Mỹ"
                ],
                "answerIndex": 1,
                "explain": "Châu Á là châu lục rộng lớn nhất và có số dân đông nhất thế giới."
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
            "Châu Nam Cực",
            "Châu Mỹ (Nam Mỹ)"
          ],
          "answer": 3,
          "hints": [
            "Rừng A-ma-dôn thuộc khu vực Nam Mỹ.",
            "Chọn Châu Mỹ."
          ],
          "solution": "Rừng A-ma-dôn ở Nam Mỹ (Châu Mỹ) là rừng nhiệt đới lớn nhất thế giới."
        }
      ],
      "exams": [
        {
          "id": "dl7-15p",
          "title": "Kiểm tra 15 phút – Địa lí 7",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "dl7-ex1"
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
                  "Quay video đăng lên mạng xã hội",
                  "Làm ngơ đi chỗ khác",
                  "Báo ngay cho giáo viên chủ nhiệm, ban giám hiệu hoặc người lớn tin cậy",
                  "Cổ vũ hai bên"
                ],
                "answerIndex": 2,
                "explain": "Báo cho thầy cô và người lớn kịp thời là cách xử lí đúng đắn và an toàn nhất."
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
            "Lập kế hoạch chi tiêu và trích một phần để tiết kiệm",
            "Vay mượn bạn bè để mua đồ chơi đắt tiền",
            "Mua mọi món đồ thấy quảng cáo trên mạng"
          ],
          "answer": 1,
          "hints": [
            "Chi tiêu có kế hoạch và biết tiết kiệm.",
            "Chọn phương án hợp lí nhất."
          ],
          "solution": "Lập kế hoạch chi tiêu và tiết kiệm là cách quản lí tài chính cá nhân thông minh."
        }
      ],
      "exams": [
        {
          "id": "cd7-15p",
          "title": "Kiểm tra 15 phút – GDCD 7",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "cd7-ex1"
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
                  "=SUM(A1:A5)",
                  "=AVERAGE(A1:A5)",
                  "=MAX(A1:A5)",
                  "=MIN(A1:A5)"
                ],
                "answerIndex": 1,
                "explain": "Hàm `AVERAGE` dùng để tính trung bình cộng của các số trong vùng chọn."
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
        }
      ],
      "exams": [
        {
          "id": "th7-15p",
          "title": "Kiểm tra 15 phút – Tin học 7",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "th7-ex1"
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
                  "Phòng trừ sâu bệnh",
                  "Làm đất và bón phân lót",
                  "Tưới nước"
                ],
                "answerIndex": 2,
                "explain": "Phải làm đất tơi xốp và bón phân lót trước khi gieo hạt/trồng cây."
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
            "Rừng sản xuất",
            "Rừng phòng hộ",
            "Rừng đặc dụng",
            "Vườn cây ăn quả"
          ],
          "answer": 1,
          "hints": [
            "Tên gọi thể hiện chức năng bảo vệ, che chắn.",
            "Rừng phòng hộ."
          ],
          "solution": "Rừng phòng hộ giúp bảo vệ nguồn nước, chống xói mòn và thiên tai."
        }
      ],
      "exams": [
        {
          "id": "cn7-15p",
          "title": "Kiểm tra 15 phút – Công nghệ 7",
          "mode": "15 phút",
          "durationMin": 15,
          "questions": [
            "cn7-ex1"
          ]
        }
      ]
    }
  ]
};
