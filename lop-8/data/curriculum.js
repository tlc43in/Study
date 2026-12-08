// Toán 8 KNTT – 10 chương theo SGK (trường sgk.bai = số bài).
window.MATH8_DATA = window.MATH8_DATA || {};

window.MATH8_DATA.curriculum = [
  {
    "id": "ch1",
    "week": "Tuần 1 – 4",
    "title": "Chương I: Đa thức",
    "topicKey": "dai-so",
    "description": "Tập 1 – SGK Bài 1–5.",
    "lessons": [
      {
        "id": "ch1-b1",
        "title": "Bài 1–5: Đơn thức, đa thức; Phép cộng, trừ, nhân, chia đa thức",
        "objectives": [
          "Nhận biết đơn thức, đa thức thu gọn, bậc của đơn thức và đa thức.",
          "Thực hiện thành thạo phép cộng, trừ, nhân đa thức và chia đa thức cho đơn thức."
        ],
        "coreKnowledge": [
          "Đơn thức là biểu thức đại số chỉ gồm một số, một biến, hoặc tích giữa các số và các biến.",
          "Đa thức là tổng của những đơn thức; mỗi đơn thức trong tổng gọi là một hạng tử.",
          "Muốn nhân một đơn thức với một đa thức, ta nhân đơn thức với từng hạng tử của đa thức rồi cộng các tích lại: $A(B + C) = AB + AC$.",
          "Muốn nhân hai đa thức, ta nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia rồi cộng các tích lại: $(A+B)(C+D) = AC + AD + BC + BD$."
        ],
        "formulas": [
          {
            "name": "Nhân đơn thức với đa thức",
            "expr": "$$A(B + C - D) = AB + AC - AD$$",
            "cond": "Áp dụng với mọi biểu thức đại số $A, B, C, D$."
          },
          {
            "name": "Chia đa thức cho đơn thức",
            "expr": "$$(A + B) : C = A : C + B : C$$",
            "cond": "$C \\neq 0$ và mỗi hạng tử của đa thức đều chia hết cho $C$."
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 440 150\" width=\"420\" height=\"145\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"20\" y=\"20\" width=\"240\" height=\"110\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\" rx=\"6\"/>\n          <rect x=\"260\" y=\"20\" width=\"140\" height=\"110\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\" rx=\"6\"/>\n          <text x=\"140\" y=\"78\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#1e3a8a\">A · B</text>\n          <text x=\"330\" y=\"78\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#14532d\">A · C</text>\n          <text x=\"10\" y=\"78\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#334155\">A</text>\n          <text x=\"140\" y=\"146\" text-anchor=\"middle\" font-size=\"14\" fill=\"#334155\">B</text>\n          <text x=\"330\" y=\"146\" text-anchor=\"middle\" font-size=\"14\" fill=\"#334155\">C</text>\n        </svg>",
        "example": {
          "problem": "Rút gọn biểu thức: $P = 2x(x - 3) - (x + 1)(2x - 5)$.",
          "steps": [
            "Bước 1: Nhân đơn thức với đa thức: $2x(x - 3) = 2x^2 - 6x$.",
            "Bước 2: Nhân hai đa thức: $(x + 1)(2x - 5) = 2x^2 - 5x + 2x - 5 = 2x^2 - 3x - 5$.",
            "Bước 3: Trừ hai kết quả (chú ý đổi dấu): $P = (2x^2 - 6x) - (2x^2 - 3x - 5) = 2x^2 - 6x - 2x^2 + 3x + 5 = -3x + 5$."
          ]
        },
        "realLife": "Một mảnh vườn hình chữ nhật có chiều dài $(x + 5)\\text{ m}$ và chiều rộng $(x - 2)\\text{ m}$. Diện tích mảnh vườn được biểu diễn bởi đa thức $S = (x+5)(x-2) = x^2 + 3x - 10\\text{ (m}^2\\text{)}$.",
        "simpleExplain": "Hãy tưởng tượng bạn phát kẹo cho cả lớp: mỗi bạn trong nhóm $(B + C)$ đều nhận được phần quà $A$, nên tổng số kẹo là $A\\cdot B + A\\cdot C$. Đừng quên quy tắc dấu ngoặc: trước dấu ngoặc có dấu trừ thì phải đổi dấu tất cả hạng tử bên trong!",
        "advancedAnalysis": "Trong các bài toán nâng cao, phép nhân đa thức thường kết hợp với tính giá trị biểu thức tại điểm đặc biệt hoặc chứng minh biểu thức không phụ thuộc vào biến (các hạng tử chứa $x$ triệt tiêu hoàn toàn).",
        "quickCheck": {
          "question": "Kết quả của phép tính $(x - 2)(x + 3)$ là:",
          "options": [
            "$x^2 + x - 6$",
            "$x^2 - x - 6$",
            "$x^2 + 5x - 6$",
            "$x^2 - 6$"
          ],
          "answerIndex": 0,
          "explain": "$(x - 2)(x + 3) = x^2 + 3x - 2x - 6 = x^2 + x - 6$."
        },
        "sgk": {
          "bai": [
            1,
            2,
            3,
            4,
            5
          ]
        }
      }
    ]
  },
  {
    "id": "ch2",
    "week": "Tuần 5 – 8",
    "title": "Chương II: Hằng đẳng thức đáng nhớ và ứng dụng",
    "topicKey": "dai-so",
    "description": "Tập 1 – SGK Bài 6–9.",
    "lessons": [
      {
        "id": "ch1-b2",
        "title": "Bài 6–9: Hằng đẳng thức đáng nhớ & Phân tích đa thức thành nhân tử",
        "objectives": [
          "Thuộc và vận dụng linh hoạt 7 hằng đẳng thức đáng nhớ theo cả hai chiều (khai triển và thu gọn).",
          "Phân tích đa thức thành nhân tử bằng phương pháp đặt nhân tử chung, dùng hằng đẳng thức, nhóm hạng tử."
        ],
        "coreKnowledge": [
          "Hằng đẳng thức giúp tính nhẩm nhanh, rút gọn biểu thức và biến đổi đa thức thành tích.",
          "Phân tích đa thức thành nhân tử là biến đổi đa thức đó thành một tích của những đa thức."
        ],
        "formulas": [
          {
            "name": "1. Bình phương của một tổng",
            "expr": "$$(A + B)^2 = A^2 + 2AB + B^2$$",
            "cond": "Mọi $A, B$"
          },
          {
            "name": "2. Bình phương của một hiệu",
            "expr": "$$(A - B)^2 = A^2 - 2AB + B^2$$",
            "cond": "Mọi $A, B$"
          },
          {
            "name": "3. Hiệu hai bình phương",
            "expr": "$$A^2 - B^2 = (A - B)(A + B)$$",
            "cond": "Mọi $A, B$"
          },
          {
            "name": "4. Lập phương của một tổng",
            "expr": "$$(A + B)^3 = A^3 + 3A^2B + 3AB^2 + B^3$$",
            "cond": "Mọi $A, B$"
          },
          {
            "name": "5. Lập phương của một hiệu",
            "expr": "$$(A - B)^3 = A^3 - 3A^2B + 3AB^2 - B^3$$",
            "cond": "Mọi $A, B$"
          },
          {
            "name": "6. Tổng hai lập phương",
            "expr": "$$A^3 + B^3 = (A + B)(A^2 - AB + B^2)$$",
            "cond": "Mọi $A, B$"
          },
          {
            "name": "7. Hiệu hai lập phương",
            "expr": "$$A^3 - B^3 = (A - B)(A^2 + AB + B^2)$$",
            "cond": "Mọi $A, B$"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 360 180\" width=\"360\" height=\"175\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"30\" y=\"15\" width=\"95\" height=\"95\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n          <rect x=\"125\" y=\"15\" width=\"50\" height=\"95\" fill=\"#fde68a\" stroke=\"#d97706\" stroke-width=\"2\"/>\n          <rect x=\"30\" y=\"110\" width=\"95\" height=\"50\" fill=\"#fde68a\" stroke=\"#d97706\" stroke-width=\"2\"/>\n          <rect x=\"125\" y=\"110\" width=\"50\" height=\"50\" fill=\"#bbf7d0\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n          <text x=\"77\" y=\"66\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#1e3a8a\">a²</text>\n          <text x=\"150\" y=\"66\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#92400e\">ab</text>\n          <text x=\"77\" y=\"139\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#92400e\">ab</text>\n          <text x=\"150\" y=\"139\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#14532d\">b²</text>\n          <text x=\"270\" y=\"85\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#334155\">(a+b)² = a² + 2ab + b²</text>\n        </svg>",
        "example": {
          "problem": "Phân tích đa thức thành nhân tử: $x^2 - 4y^2 + 2x + 1$.",
          "steps": [
            "Bước 1: Nhóm các hạng tử tạo hằng đẳng thức: $(x^2 + 2x + 1) - 4y^2$.",
            "Bước 2: Thu gọn: $(x + 1)^2 - (2y)^2$.",
            "Bước 3: Áp dụng $A^2 - B^2 = (A-B)(A+B)$: $(x + 1 - 2y)(x + 1 + 2y)$."
          ]
        },
        "realLife": "Tính nhanh diện tích phần còn lại của một tấm thép vuông cạnh $105\\text{ cm}$ sau khi khoét một hình vuông cạnh $5\\text{ cm}$: $105^2 - 5^2 = (105 - 5)(105 + 5) = 100 \\cdot 110 = 11000\\text{ cm}^2$.",
        "simpleExplain": "Đừng cố nhớ vẹt! Hãy nhớ $(A+B)^2$ giống diện tích hình vuông cạnh $A+B$ gồm 1 ô $A^2$, 1 ô $B^2$ và 2 hình chữ nhật $AB$. Còn $A^2 - B^2$ luôn tách thành $(A-B)(A+B)$.",
        "advancedAnalysis": "Kỹ thuật thêm bớt hạng tử (như $x^4 + 4 = (x^2+2)^2 - 4x^2$), tách hạng tử bậc hai, hoặc đặt ẩn phụ là chìa khóa xử lý các bài toán HSG về phân tích đa thức.",
        "quickCheck": {
          "question": "Khai triển $(2x - 3)^2$ bằng:",
          "options": [
            "$4x^2 - 12x + 9$",
            "$4x^2 - 6x + 9$",
            "$2x^2 - 12x + 9$",
            "$4x^2 + 12x + 9$"
          ],
          "answerIndex": 0,
          "explain": "$(2x)^2 - 2\\cdot 2x \\cdot 3 + 3^2 = 4x^2 - 12x + 9$."
        },
        "sgk": {
          "bai": [
            6,
            7,
            8,
            9
          ]
        }
      }
    ]
  },
  {
    "id": "ch3",
    "week": "Tuần 9 – 13",
    "title": "Chương III: Tứ giác",
    "topicKey": "hinh-hoc",
    "description": "Tập 1 – SGK Bài 10–14.",
    "lessons": [
      {
        "id": "ch5-b1",
        "title": "Bài 10–12: Tứ giác; Hình thang cân; Hình bình hành",
        "objectives": [
          "Vận dụng định lí tổng 4 góc trong một tứ giác bằng $360^\\circ$.",
          "Nhận biết và chứng minh hình thang, hình thang cân, hình bình hành."
        ],
        "coreKnowledge": [
          "Tổng bốn góc của một tứ giác bằng $360^\\circ$.",
          "Hình thang là tứ giác có hai cạnh đối song song. Hình thang cân là hình thang có hai góc kề một đáy bằng nhau (hoặc hai đường chéo bằng nhau).",
          "Hình bình hành là tứ giác có các cạnh đối song song."
        ],
        "formulas": [
          {
            "name": "Tổng góc tứ giác",
            "expr": "$$\\widehat{A} + \\widehat{B} + \\widehat{C} + \\widehat{D} = 360^\\circ$$",
            "cond": "Mọi tứ giác lồi $ABCD$"
          },
          {
            "name": "Diện tích hình thang",
            "expr": "$$S = \\frac{(a + b) \\cdot h}{2}$$",
            "cond": "$a, b$ là hai đáy, $h$ là chiều cao"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 400 130\" width=\"380\" height=\"125\" xmlns=\"http://www.w3.org/2000/svg\">\n          <polygon points=\"60,25 170,25 145,105 35,105\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n          <text x=\"103\" y=\"70\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#1e3a8a\">Hình bình hành</text>\n          <polygon points=\"240,25 325,25 365,105 200,105\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n          <text x=\"282\" y=\"70\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#14532d\">Hình thang cân</text>\n        </svg>",
        "example": {
          "problem": "Cho tứ giác $ABCD$ có $\\widehat{A}=80^\\circ, \\widehat{B}=110^\\circ, \\widehat{C}=95^\\circ$. Tính $\\widehat{D}$.",
          "steps": [
            "Áp dụng định lí tổng các góc của tứ giác: $\\widehat{A}+\\widehat{B}+\\widehat{C}+\\widehat{D}=360^\\circ$.",
            "Suy ra $\\widehat{D} = 360^\\circ - (80^\\circ + 110^\\circ + 95^\\circ) = 75^\\circ$."
          ]
        },
        "realLife": "Cửa xếp, giàn nâng chữ X hoạt động dựa trên tính chất hình bình hành: các thanh đối luôn song song và bằng nhau giúp khung nâng lên hạ xuống giữ thăng bằng.",
        "simpleExplain": "Hãy nhớ cây gia phả tứ giác: Tứ giác → (2 cạnh đối song song) → Hình thang → (thêm cặp cạnh đối kia song song) → Hình bình hành.",
        "advancedAnalysis": "Trong hình học HSG, hình bình hành thường dùng kết hợp đường trung bình tam giác để chứng minh 3 điểm thẳng hàng hoặc 3 đường đồng quy.",
        "quickCheck": {
          "question": "Dấu hiệu nào KHÔNG đủ để kết luận tứ giác $ABCD$ là hình bình hành?",
          "options": [
            "Hai đường chéo bằng nhau",
            "Các cạnh đối bằng nhau",
            "Một cặp cạnh đối vừa song song vừa bằng nhau",
            "Hai đường chéo cắt nhau tại trung điểm mỗi đường"
          ],
          "answerIndex": 0,
          "explain": "Hình thang cân cũng có hai đường chéo bằng nhau nhưng không phải hình bình hành."
        },
        "sgk": {
          "bai": [
            10,
            11,
            12
          ]
        }
      },
      {
        "id": "ch5-b2",
        "title": "Bài 13–14: Hình chữ nhật; Hình thoi và hình vuông",
        "objectives": [
          "Phân biệt tính chất và dấu hiệu nhận biết hình chữ nhật, hình thoi, hình vuông.",
          "Áp dụng tính chất đường trung tuyến ứng với cạnh huyền trong tam giác vuông."
        ],
        "coreKnowledge": [
          "Hình chữ nhật: Tứ giác có 4 góc vuông (hoặc HBH có 1 góc vuông / 2 đường chéo bằng nhau).",
          "Hình thoi: Tứ giác có 4 cạnh bằng nhau (hoặc HBH có 2 cạnh kề bằng nhau / 2 đường chéo vuông góc).",
          "Hình vuông: Vừa là hình chữ nhật vừa là hình thoi."
        ],
        "formulas": [
          {
            "name": "Diện tích hình thoi",
            "expr": "$$S = \\frac{1}{2} d_1 \\cdot d_2$$",
            "cond": "$d_1, d_2$ là độ dài hai đường chéo"
          },
          {
            "name": "Trung tuyến tam giác vuông",
            "expr": "$$AM = \\frac{1}{2} BC$$",
            "cond": "$\\triangle ABC$ vuông tại $A$, $M$ là trung điểm $BC$"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 420 120\" width=\"400\" height=\"115\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"20\" y=\"25\" width=\"100\" height=\"65\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n          <text x=\"70\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">HCN</text>\n          <polygon points=\"200,15 255,58 200,100 145,58\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n          <text x=\"200\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Hình thoi</text>\n          <rect x=\"295\" y=\"20\" width=\"75\" height=\"75\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"2\"/>\n          <text x=\"332\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Hình vuông</text>\n        </svg>",
        "example": {
          "problem": "Cho hình thoi $ABCD$ có hai đường chéo $AC = 8\\text{ cm}, BD = 6\\text{ cm}$. Tính độ dài cạnh hình thoi.",
          "steps": [
            "Gọi $O$ là giao điểm hai đường chéo. Vì $ABCD$ là hình thoi nên $AC \\perp BD$ tại $O$ và $O$ là trung điểm mỗi đường.",
            "Suy ra $OA = 4\\text{ cm}, OB = 3\\text{ cm}$.",
            "Áp dụng định lí Pythagore trong $\\triangle OAB$ vuông tại $O$: $AB = \\sqrt{4^2 + 3^2} = 5\\text{ cm}$."
          ]
        },
        "realLife": "Người thợ mộc kiểm tra khung cửa có vuông góc hay không bằng cách đo hai đường chéo: nếu các cạnh đối bằng nhau và hai đường chéo bằng nhau thì khung cửa là hình chữ nhật chuẩn.",
        "simpleExplain": "Hình vuông là 'con chung' của Hình chữ nhật (4 góc vuông) và Hình thoi (4 cạnh bằng nhau). Mọi tính chất tốt nhất của hai hình kia thì hình vuông đều có!",
        "advancedAnalysis": "Bài toán chứng minh điểm cố định hoặc quỹ tích thường sử dụng tính chất trung điểm đường chéo hình chữ nhật / hình bình hành.",
        "quickCheck": {
          "question": "Trong tam giác vuông có hai cạnh góc vuông là $6\\text{ cm}$ và $8\\text{ cm}$, độ dài đường trung tuyến ứng với cạnh huyền là:",
          "options": [
            "$5\\text{ cm}$",
            "$10\\text{ cm}$",
            "$7\\text{ cm}$",
            "$4\\text{ cm}$"
          ],
          "answerIndex": 0,
          "explain": "Cạnh huyền là $\\sqrt{6^2+8^2} = 10\\text{ cm}$, trung tuyến ứng với cạnh huyền bằng $\\frac{10}{2} = 5\\text{ cm}$."
        },
        "sgk": {
          "bai": [
            13,
            14
          ]
        }
      }
    ]
  },
  {
    "id": "ch4",
    "week": "Tuần 14 – 16",
    "title": "Chương IV: Định lí Thalès",
    "topicKey": "ta-let-dong-dang",
    "description": "Tập 1 – SGK Bài 15–17.",
    "lessons": [
      {
        "id": "ch6-b1",
        "title": "Bài 15, 17: Định lí Thalès trong tam giác; Tính chất đường phân giác của tam giác",
        "objectives": [
          "Phát biểu và vận dụng định lí Thalès thuận, đảo, hệ quả để tính độ dài đoạn thẳng và chứng minh song song.",
          "Áp dụng tính chất đường phân giác của tam giác."
        ],
        "coreKnowledge": [
          "Nếu một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ.",
          "Trong tam giác, đường phân giác của một góc chia cạnh đối diện thành hai đoạn thẳng tỉ lệ với hai cạnh kề hai đoạn ấy."
        ],
        "formulas": [
          {
            "name": "Định lí Thalès",
            "expr": "$$MN \\parallel BC \\Rightarrow \\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$",
            "cond": "$M \\in AB, N \\in AC$"
          },
          {
            "name": "Đường phân giác",
            "expr": "$$AD \\text{ là phân giác } \\widehat{A} \\Rightarrow \\frac{DB}{DC} = \\frac{AB}{AC}$$",
            "cond": "$D \\in BC$"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 320 150\" width=\"300\" height=\"145\" xmlns=\"http://www.w3.org/2000/svg\">\n          <polygon points=\"160,15 45,135 275,135\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n          <line x1=\"102\" y1=\"75\" x2=\"218\" y2=\"75\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n          <text x=\"160\" y=\"12\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">A</text>\n          <text x=\"35\" y=\"142\" font-size=\"12\" font-weight=\"bold\">B</text>\n          <text x=\"280\" y=\"142\" font-size=\"12\" font-weight=\"bold\">C</text>\n          <text x=\"86\" y=\"75\" font-size=\"12\" font-weight=\"bold\" fill=\"#dc2626\">M</text>\n          <text x=\"225\" y=\"75\" font-size=\"12\" font-weight=\"bold\" fill=\"#dc2626\">N</text>\n        </svg>",
        "example": {
          "problem": "Cho $\\triangle ABC$ có $MN \\parallel BC$ ($M \\in AB, N \\in AC$). Biết $AM = 3, MB = 6, AN = 4$. Tính $NC$.",
          "steps": [
            "Vì $MN \\parallel BC$, theo định lí Thalès ta có: $\\frac{AM}{MB} = \\frac{AN}{NC}$.",
            "Thay số: $\\frac{3}{6} = \\frac{4}{NC} \\Rightarrow NC = \\frac{4 \\cdot 6}{3} = 8$."
          ]
        },
        "realLife": "Đo chiều cao cây hoặc cột cờ bằng bóng nắng: tỉ số giữa chiều cao cây và chiều cao cái cọc bằng tỉ số giữa độ dài bóng cây và độ dài bóng cọc tại cùng thời điểm.",
        "simpleExplain": "Định lí Thalès giống như máy phóng to/thu nhỏ: khi cắt ngang tam giác bằng đường song song đáy, tam giác nhỏ bên trên là bản thu nhỏ chuẩn tỉ lệ của tam giác lớn!",
        "advancedAnalysis": "Kết hợp Thalès với định lí Menelaus hoặc Ceva giúp giải nhanh nhiều bài toán đồng quy, thẳng hàng trong đề thi HSG.",
        "quickCheck": {
          "question": "Cho $\\triangle ABC$, phân giác $AD$ ($D \\in BC$). Biết $AB = 6, AC = 9, BD = 4$. Độ dài $DC$ là:",
          "options": [
            "$6$",
            "$5$",
            "$4$",
            "$8$"
          ],
          "answerIndex": 0,
          "explain": "$\\frac{DB}{DC} = \\frac{AB}{AC} \\Rightarrow \\frac{4}{DC} = \\frac{6}{9} \\Rightarrow DC = 6$."
        },
        "sgk": {
          "bai": [
            15,
            17
          ]
        }
      },
      {
        "id": "m-b16",
        "title": "Bài 16: Đường trung bình của tam giác",
        "sgk": {
          "bai": [
            16
          ]
        },
        "objectives": [
          "Nhận biết đường trung bình của tam giác.",
          "Vận dụng tính chất đường trung bình để tính độ dài, chứng minh song song."
        ],
        "coreKnowledge": [
          "<strong>Định nghĩa:</strong> đường trung bình của tam giác là đoạn thẳng nối trung điểm hai cạnh của tam giác.",
          "<strong>Tính chất:</strong> đường trung bình của tam giác thì song song với cạnh thứ ba và bằng nửa cạnh ấy.",
          "<strong>Nhận biết:</strong> đường thẳng đi qua trung điểm một cạnh và song song với cạnh thứ hai thì đi qua trung điểm cạnh thứ ba."
        ],
        "formulas": [
          {
            "name": "Đường trung bình $MN$ của $\\triangle ABC$",
            "expr": "$$MN \\parallel BC,\\quad MN = \\frac{BC}{2}$$",
            "cond": "$M$, $N$ lần lượt là trung điểm của $AB$, $AC$"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 300 170\" width=\"300\" height=\"170\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"150,15 30,155 270,155\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"90\" y1=\"85\" x2=\"210\" y2=\"85\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"146\" y=\"12\" font-size=\"13\">A</text><text x=\"16\" y=\"165\" font-size=\"13\">B</text><text x=\"274\" y=\"165\" font-size=\"13\">C</text><text x=\"74\" y=\"88\" font-size=\"13\">M</text><text x=\"214\" y=\"88\" font-size=\"13\">N</text></svg>",
        "example": {
          "problem": "Cho $\\triangle ABC$ có $BC = 12\\text{ cm}$; $M$, $N$ là trung điểm $AB$, $AC$. Tính $MN$.",
          "steps": [
            "$MN$ là đường trung bình của $\\triangle ABC$.",
            "Theo tính chất: $MN = \\frac{BC}{2} = \\frac{12}{2} = 6\\text{ cm}$."
          ]
        },
        "realLife": "Đo gián tiếp khoảng cách hai điểm bị vật cản (ví dụ hai bờ ao) bằng cách lấy trung điểm hai cạnh của một tam giác dựng trên mặt đất.",
        "simpleExplain": "Nối trung điểm hai cạnh, ta được đoạn thẳng song song với cạnh còn lại và dài đúng một nửa cạnh đó.",
        "advancedAnalysis": "Đường trung bình là trường hợp đặc biệt của định lí Thalès với tỉ số $\\frac{1}{2}$; hay dùng để chứng minh tứ giác là hình bình hành.",
        "quickCheck": {
          "question": "Cho $\\triangle ABC$ có $BC = 8\\text{ cm}$, $MN$ là đường trung bình ($M \\in AB$, $N \\in AC$). Độ dài $MN$ là:",
          "options": [
            "$4\\text{ cm}$",
            "$8\\text{ cm}$",
            "$16\\text{ cm}$",
            "$2\\text{ cm}$"
          ],
          "answerIndex": 0,
          "explain": "$MN = \\frac{BC}{2} = 4\\text{ cm}$."
        }
      }
    ]
  },
  {
    "id": "ch5",
    "week": "Tuần 17 – 18",
    "title": "Chương V: Dữ liệu và biểu đồ",
    "topicKey": "thong-ke",
    "description": "Tập 1 – SGK Bài 18–20.",
    "lessons": [
      {
        "id": "m-b18",
        "title": "Bài 18–20: Thu thập và phân loại dữ liệu; Biểu diễn dữ liệu bằng bảng, biểu đồ; Phân tích số liệu thống kê dựa vào biểu đồ",
        "sgk": {
          "bai": [
            18,
            19,
            20
          ]
        },
        "objectives": [
          "Đọc và phân tích dữ liệu trên biểu đồ cột, biểu đồ đoạn thẳng, biểu đồ quạt tròn.",
          "Phân loại được dữ liệu định tính và định lượng; nhận ra dữ liệu không hợp lí."
        ],
        "coreKnowledge": [
          "<strong>Thu thập dữ liệu:</strong> quan sát, lập phiếu hỏi, phỏng vấn, lấy từ nguồn có sẵn (sách báo, Internet).",
          "<strong>Phân loại dữ liệu:</strong> dữ liệu định lượng (là số, ví dụ chiều cao) và dữ liệu định tính (không phải số, ví dụ màu yêu thích).",
          "<strong>Biểu diễn:</strong> bảng thống kê, biểu đồ cột, cột kép, đoạn thẳng, hình quạt tròn; chọn biểu đồ phù hợp với mục đích.",
          "<strong>Phân tích:</strong> đọc số liệu từ biểu đồ, so sánh, nhận xét xu hướng, phát hiện số liệu không hợp lí."
        ],
        "formulas": [
          {
            "name": "Tỉ lệ phần trăm trong biểu đồ quạt",
            "expr": "$$\\text{Tỉ lệ} = \\frac{\\text{giá trị thành phần}}{\\text{tổng}} \\cdot 100\\%$$",
            "cond": "Tổng các tỉ lệ bằng $100\\%$"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 360 120\" width=\"340\" height=\"115\" xmlns=\"http://www.w3.org/2000/svg\">\n          <line x1=\"40\" y1=\"100\" x2=\"320\" y2=\"100\" stroke=\"#475569\" stroke-width=\"2\"/>\n          <rect x=\"65\" y=\"50\" width=\"35\" height=\"50\" fill=\"#3b82f6\"/>\n          <rect x=\"130\" y=\"25\" width=\"35\" height=\"75\" fill=\"#10b981\"/>\n          <rect x=\"195\" y=\"65\" width=\"35\" height=\"35\" fill=\"#f59e0b\"/>\n          <rect x=\"260\" y=\"40\" width=\"35\" height=\"60\" fill=\"#8b5cf6\"/>\n        </svg>",
        "example": {
          "problem": "Lớp 8A có 40 học sinh, 14 bạn chọn bóng đá là môn yêu thích. Trên biểu đồ quạt tròn, phần bóng đá chiếm bao nhiêu phần trăm?",
          "steps": [
            "Tỉ lệ $= \\frac{14}{40} \\cdot 100\\% = 35\\%$."
          ]
        },
        "realLife": "Báo cáo kết quả khảo sát của lớp, theo dõi điểm số qua các tháng, đọc biểu đồ dân số trên báo.",
        "simpleExplain": "Thống kê là thu thập số liệu, sắp xếp vào bảng, vẽ biểu đồ rồi đọc biểu đồ để rút ra nhận xét.",
        "advancedAnalysis": "Một biểu đồ có thể gây hiểu nhầm nếu trục tung không bắt đầu từ 0 hoặc tỉ lệ không đều; cần đọc kĩ trước khi kết luận.",
        "quickCheck": {
          "question": "Dữ liệu nào sau đây là dữ liệu định tính?",
          "options": [
            "Môn thể thao yêu thích của học sinh",
            "Chiều cao của học sinh",
            "Số anh chị em ruột",
            "Điểm kiểm tra Toán"
          ],
          "answerIndex": 0,
          "explain": "Môn thể thao yêu thích không phải là số – dữ liệu định tính."
        }
      }
    ]
  },
  {
    "id": "ch6",
    "week": "Tuần 19 – 22",
    "title": "Chương VI: Phân thức đại số",
    "topicKey": "phan-thuc",
    "description": "Tập 2 – SGK Bài 21–24.",
    "lessons": [
      {
        "id": "ch2-b1",
        "title": "Bài 21–22: Phân thức đại số; Tính chất cơ bản của phân thức đại số",
        "objectives": [
          "Tìm được điều kiện xác định (ĐKXĐ) của phân thức.",
          "Áp dụng tính chất cơ bản để rút gọn phân thức và quy đồng mẫu thức."
        ],
        "coreKnowledge": [
          "Phân thức đại số có dạng $\\frac{A}{B}$ với $A, B$ là các đa thức và $B \\neq 0$.",
          "Điều kiện xác định của $\\frac{A}{B}$ là $B \\neq 0$.",
          "Muốn rút gọn phân thức, ta phân tích tử và mẫu thành nhân tử rồi chia cả tử và mẫu cho nhân tử chung."
        ],
        "formulas": [
          {
            "name": "Tính chất cơ bản",
            "expr": "$$\\frac{A}{B} = \\frac{A \\cdot M}{B \\cdot M} = \\frac{A : N}{B : N}$$",
            "cond": "$M \\neq 0$, $N$ là nhân tử chung khác $0$."
          },
          {
            "name": "Quy tắc đổi dấu",
            "expr": "$$\\frac{A}{B} = \\frac{-A}{-B} = -\\frac{-A}{B}$$",
            "cond": "$B \\neq 0$"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 420 120\" width=\"400\" height=\"115\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"15\" y=\"25\" width=\"115\" height=\"65\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n          <text x=\"72\" y=\"53\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#0369a1\">1. Phân tích</text>\n          <text x=\"72\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" fill=\"#0369a1\">Tử &amp; Mẫu</text>\n          <path d=\"M135 58 L165 58\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#arr)\"/>\n          <rect x=\"170\" y=\"25\" width=\"110\" height=\"65\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n          <text x=\"225\" y=\"53\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#92400e\">2. Tìm nhân tử</text>\n          <text x=\"225\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" fill=\"#92400e\">chung (ĐKXĐ)</text>\n          <path d=\"M285 58 L310 58\" stroke=\"#475569\" stroke-width=\"2\"/>\n          <rect x=\"315\" y=\"25\" width=\"90\" height=\"65\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n          <text x=\"360\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#14532d\">3. Chia bỏ</text>\n        </svg>",
        "example": {
          "problem": "Tìm ĐKXĐ và rút gọn phân thức $A = \\frac{x^2 - 9}{x^2 + 6x + 9}$.",
          "steps": [
            "Bước 1 (ĐKXĐ): $x^2 + 6x + 9 = (x+3)^2 \\neq 0 \\Leftrightarrow x \\neq -3$.",
            "Bước 2: Phân tích tử: $x^2 - 9 = (x-3)(x+3)$.",
            "Bước 3: Rút gọn nhân tử chung $(x+3)$: $A = \\frac{(x-3)(x+3)}{(x+3)^2} = \\frac{x-3}{x+3}$."
          ]
        },
        "realLife": "Vận tốc trung bình của một ca nô đi quãng đường $s = x^2 - 4\\text{ (km)}$ trong thời gian $t = x - 2\\text{ (giờ)}$ là $v = \\frac{x^2-4}{x-2} = x + 2\\text{ (km/h)}$ (với $x > 2$).",
        "simpleExplain": "Phân thức giống như phân số, nhưng tử và mẫu là đa thức! Nhớ quy tắc vàng: luôn tìm ĐKXĐ (mẫu khác 0) trước khi rút gọn và KHÔNG BAO GIỜ rút gọn số hạng cộng trừ, chỉ rút gọn thừa số nhân.",
        "advancedAnalysis": "Khi rút gọn biểu thức hữu tỉ phức tạp, chú ý đổi dấu $(a-b) = -(b-a)$ và phân tích mẫu thức chung tối giản để tránh tính toán cồng kềnh.",
        "quickCheck": {
          "question": "Điều kiện xác định của phân thức $\\frac{x+1}{x^2-4}$ là:",
          "options": [
            "$x \\neq 2$ và $x \\neq -2$",
            "$x \\neq 4$",
            "$x \\neq -1$",
            "$x \\neq 2$"
          ],
          "answerIndex": 0,
          "explain": "$x^2 - 4 \\neq 0 \\Leftrightarrow (x-2)(x+2) \\neq 0 \\Leftrightarrow x \\neq \\pm 2$."
        },
        "sgk": {
          "bai": [
            21,
            22
          ]
        }
      },
      {
        "id": "ch2-b2",
        "title": "Bài 23–24: Phép cộng, trừ, nhân, chia phân thức đại số",
        "objectives": [
          "Thực hiện đúng quy tắc cộng, trừ các phân thức cùng mẫu và khác mẫu.",
          "Thực hiện phép nhân, chia phân thức và bài toán biến đổi biểu thức tổng hợp."
        ],
        "coreKnowledge": [
          "Cộng/trừ cùng mẫu: giữ nguyên mẫu, cộng/trừ các tử thức.",
          "Cộng/trừ khác mẫu: quy đồng mẫu thức rồi thực hiện như cùng mẫu.",
          "Nhân hai phân thức: nhân tử với tử, mẫu với mẫu. Chia phân thức: nhân với phân thức nghịch đảo."
        ],
        "formulas": [
          {
            "name": "Cộng phân thức",
            "expr": "$$\\frac{A}{M} + \\frac{B}{M} = \\frac{A + B}{M}$$",
            "cond": "$M \\neq 0$"
          },
          {
            "name": "Nhân & Chia",
            "expr": "$$\\frac{A}{B} \\cdot \\frac{C}{D} = \\frac{AC}{BD}; \\quad \\frac{A}{B} : \\frac{C}{D} = \\frac{A}{B} \\cdot \\frac{D}{C}$$",
            "cond": "$B, C, D \\neq 0$"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 400 100\" width=\"380\" height=\"95\" xmlns=\"http://www.w3.org/2000/svg\">\n          <text x=\"200\" y=\"38\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#2563eb\">Thứ tự rút gọn biểu thức hữu tỉ:</text>\n          <text x=\"200\" y=\"65\" text-anchor=\"middle\" font-size=\"13\" fill=\"#334155\">ĐKXĐ → Trong ngoặc trước → Nhân/Chia → Cộng/Trừ → Rút gọn cuối</text>\n        </svg>",
        "example": {
          "problem": "Tính: $B = \\frac{1}{x - 1} - \\frac{1}{x + 1}$.",
          "steps": [
            "Bước 1 (ĐKXĐ): $x \\neq 1$ và $x \\neq -1$.",
            "Bước 2: Mẫu thức chung là $(x-1)(x+1)$.",
            "Bước 3: $B = \\frac{x + 1 - (x - 1)}{(x-1)(x+1)} = \\frac{2}{x^2 - 1}$."
          ]
        },
        "realLife": "Nếu vòi A chảy đầy bể trong $x$ giờ, vòi B chảy đầy bể trong $x+2$ giờ, thì trong 1 giờ cả hai vòi chảy được $\\frac{1}{x} + \\frac{1}{x+2} = \\frac{2x+2}{x(x+2)}$ bể.",
        "simpleExplain": "Cộng trừ phân thức y hệt cộng trừ phân số ở tiểu học: cùng mẫu thì giữ mẫu, khác mẫu thì quy đồng! Riêng phép trừ nhớ đóng ngoặc tử thức thứ hai để không sai dấu.",
        "advancedAnalysis": "Các bài toán HSG thường yêu cầu tìm $x \\in \\mathbb{Z}$ để biểu thức sau rút gọn nhận giá trị nguyên (tách phần nguyên $a + \\frac{k}{f(x)}$) hoặc tìm GTLN/GTNN của phân thức.",
        "quickCheck": {
          "question": "Kết quả phép chia $\\frac{2x}{3y} : \\frac{4x^2}{9y^2}$ (với $x,y \\neq 0$) là:",
          "options": [
            "$\\frac{3y}{2x}$",
            "$\\frac{2x}{3y}$",
            "$\\frac{8x^3}{27y^3}$",
            "$\\frac{3x}{2y}$"
          ],
          "answerIndex": 0,
          "explain": "$\\frac{2x}{3y} \\cdot \\frac{9y^2}{4x^2} = \\frac{18xy^2}{12x^2y} = \\frac{3y}{2x}$."
        },
        "sgk": {
          "bai": [
            23,
            24
          ]
        }
      }
    ]
  },
  {
    "id": "ch7",
    "week": "Tuần 23 – 25",
    "title": "Chương VII (phần 1): Phương trình bậc nhất một ẩn",
    "topicKey": "phuong-trinh",
    "description": "Tập 2 – SGK Bài 25–26.",
    "lessons": [
      {
        "id": "ch3-b1",
        "title": "Bài 25: Phương trình bậc nhất một ẩn (kèm mở rộng: phương trình tích)",
        "objectives": [
          "Giải thành thạo phương trình bậc nhất $ax + b = 0$ ($a \\neq 0$) và phương trình đưa được về dạng này.",
          "Giải phương trình tích $A(x)\\cdot B(x) = 0$."
        ],
        "coreKnowledge": [
          "Phương trình dạng $ax + b = 0$ với $a, b$ là hai số đã cho và $a \\neq 0$ được gọi là phương trình bậc nhất một ẩn.",
          "Quy tắc chuyển vế: Khi chuyển một hạng tử từ vế này sang vế kia thì phải đổi dấu hạng tử đó.",
          "<em>[Mở rộng – không phải nội dung chính Bài 25 SGK]</em> Phương trình tích: $A(x)\\cdot B(x) = 0 \\Leftrightarrow A(x) = 0$ hoặc $B(x) = 0$."
        ],
        "formulas": [
          {
            "name": "Nghiệm PT bậc nhất",
            "expr": "$$ax + b = 0 \\; (a \\neq 0) \\Leftrightarrow x = -\\frac{b}{a}$$",
            "cond": "$a \\neq 0$"
          },
          {
            "name": "Phương trình tích",
            "expr": "$$A(x) \\cdot B(x) = 0 \\Leftrightarrow \\left[\\begin{matrix} A(x) = 0 \\\\ B(x) = 0 \\end{matrix}\\right.$$",
            "cond": "Mọi biểu thức xác định"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 360 110\" width=\"350\" height=\"105\" xmlns=\"http://www.w3.org/2000/svg\">\n          <line x1=\"40\" y1=\"75\" x2=\"320\" y2=\"75\" stroke=\"#64748b\" stroke-width=\"2\"/>\n          <polygon points=\"180,75 168,95 192,95\" fill=\"#2563eb\"/>\n          <rect x=\"65\" y=\"42\" width=\"75\" height=\"30\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n          <text x=\"102\" y=\"62\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#1e3a8a\">2x + 3</text>\n          <rect x=\"220\" y=\"42\" width=\"75\" height=\"30\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n          <text x=\"257\" y=\"62\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#14532d\">11</text>\n          <text x=\"180\" y=\"25\" text-anchor=\"middle\" font-size=\"12\" fill=\"#475569\">Cân bằng hai vế: trừ 3 ở cả hai đĩa cân</text>\n        </svg>",
        "example": {
          "problem": "Giải phương trình: $x^2 - 5x + 6 = 0$.",
          "steps": [
            "Bước 1: Tách hạng tử $-5x = -2x - 3x$: $x^2 - 2x - 3x + 6 = 0$.",
            "Bước 2: Phân tích thành nhân tử: $x(x - 2) - 3(x - 2) = 0 \\Leftrightarrow (x - 2)(x - 3) = 0$.",
            "Bước 3: Suy ra $x - 2 = 0$ hoặc $x - 3 = 0 \\Leftrightarrow x = 2$ hoặc $x = 3$. Vậy $S = \\{2; 3\\}$."
          ]
        },
        "realLife": "Cước taxi gồm $12\\,000$ đồng mở cửa và $14\\,000$ đồng mỗi km. Nếu trả $152\\,000$ đồng thì đi được: $12000 + 14000x = 152000 \\Rightarrow x = 10\\text{ km}$.",
        "simpleExplain": "Phương trình giống như chiếc cân thăng bằng: bạn thêm, bớt, nhân hay chia CÙNG MỘT SỐ khác 0 ở cả hai bên thì cân vẫn thăng bằng. Còn gặp dạng tích $A\\cdot B = 0$, chỉ cần ít nhất một thừa số bằng 0 là đủ!",
        "advancedAnalysis": "Với phương trình bậc cao hơn bậc nhất (bậc 3, bậc 4 đối xứng, hồi quy), ta dùng phân tích nhân tử, đặt ẩn phụ hoặc đánh giá hai vế.",
        "quickCheck": {
          "question": "Tập nghiệm của phương trình $(2x - 4)(x + 5) = 0$ là:",
          "options": [
            "$S = \\{2; -5\\}$",
            "$S = \\{-2; 5\\}$",
            "$S = \\{2; 5\\}$",
            "$S = \\{4; -5\\}$"
          ],
          "answerIndex": 0,
          "explain": "$2x - 4 = 0 \\Leftrightarrow x = 2$; $x + 5 = 0 \\Leftrightarrow x = -5$."
        },
        "sgk": {
          "bai": [
            25
          ]
        }
      },
      {
        "id": "ch3-b2",
        "title": "Bài 26: Giải bài toán bằng cách lập phương trình",
        "objectives": [
          "Nắm vững 3 bước giải bài toán bằng cách lập phương trình bậc nhất một ẩn.",
          "Biết đặt ẩn, chọn điều kiện thích hợp và lập phương trình cho bài toán chuyển động, năng suất, phần trăm."
        ],
        "coreKnowledge": [
          "Bước 1 (Lập phương trình): Chọn ẩn số và đặt điều kiện thích hợp cho ẩn; biểu diễn các đại lượng chưa biết theo ẩn và các đại lượng đã biết; lập phương trình biểu thị mối quan hệ giữa các đại lượng.",
          "Bước 2 (Giải phương trình): Áp dụng quy tắc chuyển vế và quy tắc nhân để tìm nghiệm.",
          "Bước 3 (Kiểm tra và kết luận): Kiểm tra nghiệm tìm được có thỏa mãn điều kiện của ẩn không rồi trả lời bài toán."
        ],
        "formulas": [
          {
            "name": "Công thức chuyển động",
            "expr": "$$S = v \\cdot t; \\quad v = \\frac{S}{t}; \\quad t = \\frac{S}{v}$$",
            "cond": "$t > 0, v > 0$"
          },
          {
            "name": "Chuyển động dòng nước",
            "expr": "$$v_{\\text{xuôi}} = v_{\\text{thực}} + v_{\\text{nước}}; \\quad v_{\\text{ngược}} = v_{\\text{thực}} - v_{\\text{nước}}$$",
            "cond": "$v_{\\text{thực}} > v_{\\text{nước}}$"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 400 100\" width=\"380\" height=\"95\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"20\" y=\"25\" width=\"110\" height=\"45\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/>\n          <text x=\"75\" y=\"52\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#92400e\">1. Chọn ẩn &amp; ĐK</text>\n          <rect x=\"145\" y=\"25\" width=\"110\" height=\"45\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\"/>\n          <text x=\"200\" y=\"52\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">2. Lập &amp; Giải PT</text>\n          <rect x=\"270\" y=\"25\" width=\"110\" height=\"45\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#16a34a\"/>\n          <text x=\"325\" y=\"52\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#14532d\">3. Đối chiếu ĐK</text>\n        </svg>",
        "example": {
          "problem": "Một người đi xe đạp từ A đến B với vận tốc $15\\text{ km/h}$, lúc về đi với vận tốc $12\\text{ km/h}$ nên thời gian về nhiều hơn thời gian đi $30$ phút ($0{,}5$ giờ). Tính quãng đường AB.",
          "steps": [
            "Bước 1: Gọi quãng đường AB là $x\\text{ (km)}$ ($x > 0$). Thời gian đi là $\\frac{x}{15}\\text{ (h)}$, thời gian về là $\\frac{x}{12}\\text{ (h)}$.",
            "Bước 2: Lập phương trình: $\\frac{x}{12} - \\frac{x}{15} = 0{,}5 \\Leftrightarrow \\frac{5x - 4x}{60} = 0{,}5 \\Leftrightarrow x = 30$.",
            "Bước 3: Giá trị $x = 30 > 0$ thỏa mãn điều kiện. Vậy quãng đường AB dài $30\\text{ km}$."
          ]
        },
        "realLife": "Bài toán lập phương trình giúp tính toán chi phí hóa đơn điện/nước theo bậc thang, dự toán thời gian di chuyển hoặc chia sản phẩm theo năng suất.",
        "simpleExplain": "Bí quyết lập phương trình: Hãy kẻ bảng 3 cột (ví dụ: Vận tốc – Thời gian – Quãng đường), điền hai đại lượng đã biết hoặc biểu diễn theo ẩn $x$, cột còn lại tự tính theo công thức rồi ghép thành phương trình!",
        "advancedAnalysis": "Với bài toán làm chung công việc, ta coi toàn bộ công việc là $1$ đơn vị; năng suất mỗi người trong $1$ giờ là nghịch đảo thời gian hoàn thành một mình.",
        "quickCheck": {
          "question": "Một hình chữ nhật có chiều dài hơn chiều rộng $4\\text{ cm}$ và chu vi bằng $28\\text{ cm}$. Nếu gọi chiều rộng là $x\\text{ (cm)}$ ($x > 0$), phương trình đúng là:",
          "options": [
            "$2(x + x + 4) = 28$",
            "$x(x + 4) = 28$",
            "$x + x + 4 = 28$",
            "$2(x + 4) = 28$"
          ],
          "answerIndex": 0,
          "explain": "Chiều dài là $x + 4$, chu vi hình chữ nhật bằng $2(\\text{dài} + \\text{rộng}) = 2(x + x + 4) = 28$."
        },
        "sgk": {
          "bai": [
            26
          ]
        }
      }
    ]
  },
  {
    "id": "ch7b",
    "week": "Tuần 26 – 27",
    "title": "Chương VII (phần 2): Hàm số và đồ thị",
    "topicKey": "ham-so-bac-nhat",
    "description": "Tập 2 – SGK Bài 27–29.",
    "lessons": [
      {
        "id": "m-b27",
        "title": "Bài 27: Khái niệm hàm số và đồ thị của hàm số",
        "sgk": {
          "bai": [
            27
          ]
        },
        "objectives": [
          "Nhận biết khái niệm hàm số, giá trị của hàm số.",
          "Xác định được toạ độ điểm trên mặt phẳng toạ độ và nhận biết đồ thị của hàm số."
        ],
        "coreKnowledge": [
          "<strong>Hàm số:</strong> nếu đại lượng $y$ phụ thuộc vào đại lượng thay đổi $x$ sao cho với mỗi giá trị của $x$ ta luôn xác định được chỉ một giá trị tương ứng của $y$ thì $y$ là hàm số của $x$, kí hiệu $y = f(x)$.",
          "<strong>Mặt phẳng toạ độ $Oxy$:</strong> trục hoành $Ox$, trục tung $Oy$ vuông góc tại gốc $O$; mỗi điểm $M$ ứng với một cặp số $(x_0; y_0)$.",
          "<strong>Đồ thị của hàm số</strong> $y = f(x)$ là tập hợp tất cả các điểm $(x; f(x))$ trên mặt phẳng toạ độ."
        ],
        "formulas": [
          {
            "name": "Giá trị của hàm số tại $x_0$",
            "expr": "$$y_0 = f(x_0)$$",
            "cond": "Thay $x = x_0$ vào công thức của hàm số"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 220 180\" width=\"220\" height=\"180\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"10\" y1=\"140\" x2=\"210\" y2=\"140\" stroke=\"#475569\"/><line x1=\"60\" y1=\"170\" x2=\"60\" y2=\"10\" stroke=\"#475569\"/><circle cx=\"120\" cy=\"80\" r=\"4\" fill=\"#dc2626\"/><line x1=\"120\" y1=\"80\" x2=\"120\" y2=\"140\" stroke=\"#dc2626\" stroke-dasharray=\"4\"/><line x1=\"120\" y1=\"80\" x2=\"60\" y2=\"80\" stroke=\"#dc2626\" stroke-dasharray=\"4\"/><text x=\"126\" y=\"76\" font-size=\"12\">M(x₀; y₀)</text><text x=\"200\" y=\"155\" font-size=\"12\">x</text><text x=\"66\" y=\"18\" font-size=\"12\">y</text><text x=\"46\" y=\"155\" font-size=\"12\">O</text></svg>",
        "example": {
          "problem": "Cho hàm số $y = f(x) = 2x - 1$. Tính $f(3)$.",
          "steps": [
            "Thay $x = 3$: $f(3) = 2 \\cdot 3 - 1 = 5$."
          ]
        },
        "realLife": "Tiền taxi phụ thuộc quãng đường đi; nhiệt độ thay đổi theo giờ trong ngày – đều có thể mô tả bằng hàm số.",
        "simpleExplain": "Hàm số giống một \"cỗ máy\": cho vào một giá trị $x$, cỗ máy trả ra đúng một giá trị $y$.",
        "advancedAnalysis": "Không phải mọi bảng giá trị đều là hàm số: nếu một giá trị $x$ ứng với hai giá trị $y$ khác nhau thì $y$ không phải là hàm số của $x$.",
        "quickCheck": {
          "question": "Cho hàm số $y = f(x) = x^2$. Giá trị $f(-2)$ bằng:",
          "options": [
            "$4$",
            "$-4$",
            "$2$",
            "$-2$"
          ],
          "answerIndex": 0,
          "explain": "$f(-2) = (-2)^2 = 4$."
        }
      },
      {
        "id": "ch4-b1",
        "title": "Bài 28–29: Hàm số bậc nhất và đồ thị; Hệ số góc của đường thẳng",
        "objectives": [
          "Nhận biết hàm số bậc nhất $y = ax + b$ ($a \\neq 0$), tính giá trị hàm số và vẽ đồ thị trên mặt phẳng tọa độ $Oxy$.",
          "Xác định hệ số góc $a$ và điều kiện hai đường thẳng song song, cắt nhau, trùng nhau."
        ],
        "coreKnowledge": [
          "<strong>Hàm số bậc nhất:</strong> Có dạng $y = ax + b$ với $a, b$ là các số cho trước và $a \\neq 0$.",
          "<strong>Đồ thị:</strong> Là một đường thẳng cắt trục tung tại điểm $(0; b)$ và cắt trục hoành tại $(-\\frac{b}{a}; 0)$.",
          "<strong>Vị trí tương đối của $(d): y = ax + b$ và $(d'): y = a'x + b'$:</strong> Song song khi $a = a', b \\neq b'$; Trùng nhau khi $a = a', b = b'$; Cắt nhau khi $a \\neq a'$."
        ],
        "formulas": [
          {
            "name": "Hàm số bậc nhất",
            "expr": "$$y = ax + b$$",
            "cond": "$a \\neq 0$"
          },
          {
            "name": "Hai đường thẳng song song",
            "expr": "$$a = a' \\text{ và } b \\neq b'$$",
            "cond": "$a, a' \\neq 0$"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 380 90\" width=\"360\" height=\"85\" xmlns=\"http://www.w3.org/2000/svg\">\n          <line x1=\"40\" y1=\"75\" x2=\"340\" y2=\"75\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n          <line x1=\"160\" y1=\"10\" x2=\"160\" y2=\"85\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n          <line x1=\"80\" y1=\"70\" x2=\"290\" y2=\"18\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n          <circle cx=\"160\" cy=\"50\" r=\"4\" fill=\"#dc2626\"/>\n          <text x=\"172\" y=\"54\" font-size=\"11\" fill=\"#dc2626\">(0; b)</text>\n          <text x=\"275\" y=\"16\" font-size=\"12\" font-weight=\"bold\" fill=\"#2563eb\">y = ax + b</text>\n        </svg>",
        "example": {
          "problem": "Tìm giá trị của $m$ để đường thẳng $y = (m - 1)x + 3$ song song với đường thẳng $y = 2x - 5$.",
          "steps": [
            "Bước 1: Điều kiện hàm số bậc nhất: $m - 1 \\neq 0 \\Leftrightarrow m \\neq 1$.",
            "Bước 2: Hai đường thẳng song song khi $a = a'$ và $b \\neq b'$, tức là $m - 1 = 2$ (và $3 \\neq -5$, luôn đúng).",
            "Bước 3: Giải ra $m = 3$ (thỏa mãn $m \\neq 1$)."
          ]
        },
        "realLife": "Cước taxi gồm $12\\,000$ đồng mở cửa cộng $14\\,000$ đồng mỗi km: tổng tiền $y = 14\\,000x + 12\\,000$ là một hàm số bậc nhất theo quãng đường $x$.",
        "simpleExplain": "Trong hàm số $y = ax + b$, số $a$ quyết định độ dốc (hệ số góc) của đường thẳng: cùng độ dốc $a = a'$ và khác điểm cắt $b \\neq b'$ thì hai đường thẳng song song!",
        "advancedAnalysis": "Khi $a > 0$, hàm số đồng biến (đồ thị đi lên từ trái sang phải); khi $a < 0$, hàm số nghịch biến (đồ thị đi xuống).",
        "quickCheck": {
          "question": "Đường thẳng $y = 3x - 2$ song song với đường thẳng nào sau đây?",
          "options": [
            "$y = 3x + 5$",
            "$y = -3x - 2$",
            "$y = 2x - 2$",
            "$y = 3x - 2$"
          ],
          "answerIndex": 0,
          "explain": "Hai đường thẳng $y = 3x - 2$ và $y = 3x + 5$ có cùng hệ số góc $a = 3$ và tung độ gốc khác nhau ($-2 \\neq 5$) nên song song."
        },
        "sgk": {
          "bai": [
            28,
            29
          ]
        }
      }
    ]
  },
  {
    "id": "ch8",
    "week": "Tuần 28 – 29",
    "title": "Chương VIII: Mở đầu về tính xác suất của biến cố",
    "topicKey": "xac-suat",
    "description": "Tập 2 – SGK Bài 30–32.",
    "lessons": [
      {
        "id": "ch8-b1",
        "title": "Bài 30–32: Kết quả có thể và kết quả thuận lợi; Cách tính xác suất bằng tỉ số; Mối liên hệ giữa xác suất thực nghiệm với xác suất và ứng dụng",
        "sgk": {
          "bai": [
            30,
            31,
            32
          ]
        },
        "objectives": [
          "Tính xác suất của biến cố ngẫu nhiên trong các phép thử đơn giản.",
          "Ước lượng được xác suất của một biến cố bằng xác suất thực nghiệm."
        ],
        "coreKnowledge": [
          "<strong>Kết quả có thể và kết quả thuận lợi:</strong> liệt kê các kết quả có thể của phép thử; kết quả làm cho biến cố xảy ra gọi là kết quả thuận lợi.",
          "Xác suất của biến cố $A$ (khi các kết quả đồng khả năng): $P(A) = \\frac{n(A)}{n(\\Omega)}$ với $0 \\le P(A) \\le 1$.",
          "Xác suất thực nghiệm của biến cố $A$ sau $n$ lần thử: $\\frac{k}{n}$ (trong đó $k$ là số lần $A$ xảy ra).",
          "<strong>Ứng dụng:</strong> khi số lần thử đủ lớn, xác suất thực nghiệm gần với xác suất lí thuyết; dùng để dự đoán số lần biến cố xảy ra."
        ],
        "formulas": [
          {
            "name": "Công thức xác suất",
            "expr": "$$P(A) = \\frac{\\text{Số kết quả thuận lợi cho } A}{\\text{Tổng số kết quả có thể}}$$",
            "cond": "Các kết quả có cùng khả năng xảy ra"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 360 120\" width=\"340\" height=\"115\" xmlns=\"http://www.w3.org/2000/svg\">\n          <line x1=\"40\" y1=\"100\" x2=\"320\" y2=\"100\" stroke=\"#475569\" stroke-width=\"2\"/>\n          <rect x=\"65\" y=\"50\" width=\"35\" height=\"50\" fill=\"#3b82f6\"/>\n          <rect x=\"130\" y=\"25\" width=\"35\" height=\"75\" fill=\"#10b981\"/>\n          <rect x=\"195\" y=\"65\" width=\"35\" height=\"35\" fill=\"#f59e0b\"/>\n          <rect x=\"260\" y=\"40\" width=\"35\" height=\"60\" fill=\"#8b5cf6\"/>\n        </svg>",
        "example": {
          "problem": "Gieo một con xúc xắc 6 mặt cân đối. Tính xác suất để xuất hiện mặt có số chấm là số chẵn.",
          "steps": [
            "Tổng số kết quả có thể: $6$ (mặt $1, 2, 3, 4, 5, 6$).",
            "Các kết quả thuận lợi (số chẵn): $3$ (mặt $2, 4, 6$).",
            "Xác suất: $P = \\frac{3}{6} = \\frac{1}{2} = 0{,}5$."
          ]
        },
        "realLife": "Dự báo thời tiết (xác suất mưa 70%), kiểm tra chất lượng sản phẩm lỗi trong nhà máy đều dùng thống kê và xác suất.",
        "simpleExplain": "Xác suất luôn nằm từ $0$ (chắc chắn không xảy ra) đến $1$ (chắc chắn xảy ra). Cứ lấy số trường hợp đẹp chia cho tổng số trường hợp có thể!",
        "advancedAnalysis": "Ở mức độ nâng cao, bài toán xác suất kết hợp quy tắc đếm (hoán vị, tổ hợp sơ cấp) và biến cố đối $P(\\overline{A}) = 1 - P(A)$.",
        "quickCheck": {
          "question": "Trong hộp có 3 bi đỏ, 5 bi xanh, 2 bi vàng. Lấy ngẫu nhiên 1 bi, xác suất lấy được bi đỏ là:",
          "options": [
            "$0{,}3$",
            "$0{,}5$",
            "$0{,}2$",
            "$0{,}33$"
          ],
          "answerIndex": 0,
          "explain": "Tổng số bi là $3+5+2=10$. Xác suất là $3/10 = 0{,}3$."
        }
      }
    ]
  },
  {
    "id": "ch9",
    "week": "Tuần 30 – 33",
    "title": "Chương IX: Tam giác đồng dạng",
    "topicKey": "ta-let-dong-dang",
    "description": "Tập 2 – SGK Bài 33–37.",
    "lessons": [
      {
        "id": "ch6-b2",
        "title": "Bài 33–34, 36–37: Hai tam giác đồng dạng; Ba trường hợp đồng dạng của hai tam giác; Các trường hợp đồng dạng của hai tam giác vuông; Hình đồng dạng",
        "objectives": [
          "Nhận biết và chứng minh hai tam giác đồng dạng theo 3 trường hợp: c.c.c, c.g.c, g.g.",
          "Vận dụng tỉ số đồng dạng, tỉ số chu vi và tỉ số diện tích."
        ],
        "coreKnowledge": [
          "Hai tam giác đồng dạng có các góc tương ứng bằng nhau và các cạnh tương ứng tỉ lệ theo tỉ số đồng dạng $k$.",
          "Ba trường hợp đồng dạng: (1) c.c.c; (2) c.g.c; (3) g.g (hay dùng nhất!)."
        ],
        "formulas": [
          {
            "name": "Tỉ số chu vi & diện tích",
            "expr": "$$\\frac{C_{A'B'C'}}{C_{ABC}} = k; \\quad \\frac{S_{A'B'C'}}{S_{ABC}} = k^2$$",
            "cond": "$\\triangle A'B'C' \\sim \\triangle ABC$ theo tỉ số $k$"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 380 130\" width=\"360\" height=\"125\" xmlns=\"http://www.w3.org/2000/svg\">\n          <polygon points=\"30,110 110,110 60,30\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n          <polygon points=\"180,110 340,110 240,15\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n          <text x=\"145\" y=\"75\" font-size=\"18\" font-weight=\"bold\">∽</text>\n          <text x=\"275\" y=\"95\" font-size=\"12\" fill=\"#14532d\">k = 2 → S tăng 4 lần</text>\n        </svg>",
        "example": {
          "problem": "Cho $\\triangle ABC \\sim \\triangle DEF$ với tỉ số đồng dạng $k = \\frac{2}{3}$. Biết $S_{DEF} = 45\\text{ cm}^2$. Tính $S_{ABC}$.",
          "steps": [
            "Áp dụng tính chất: $\\frac{S_{ABC}}{S_{DEF}} = k^2 = \\left(\\frac{2}{3}\\right)^2 = \\frac{4}{9}$.",
            "Suy ra $S_{ABC} = 45 \\cdot \\frac{4}{9} = 20\\text{ cm}^2$."
          ]
        },
        "realLife": "Các kỹ sư trắc địa dùng giác kế và tam giác đồng dạng để đo khoảng cách qua sông rộng mà không cần bơi qua.",
        "simpleExplain": "Đồng dạng nghĩa là 'cùng hình dáng, khác kích thước'. Khi cạnh tăng $k$ lần thì diện tích tăng $k^2$ lần (gấp cạnh 2 lần thì diện tích gấp 4 lần!).",
        "advancedAnalysis": "Tam giác đồng dạng là công cụ chủ lực để chứng minh đẳng thức tích dạng $AB \\cdot AC = AD \\cdot AE$ hay $AH^2 = BH \\cdot CH$.",
        "quickCheck": {
          "question": "Nếu hai tam giác đồng dạng có tỉ số chu vi là $\\frac{3}{5}$ thì tỉ số diện tích của chúng là:",
          "options": [
            "$\\frac{9}{25}$",
            "$\\frac{3}{5}$",
            "$\\frac{6}{10}$",
            "$\\frac{25}{9}$"
          ],
          "answerIndex": 0,
          "explain": "Tỉ số diện tích bằng bình phương tỉ số đồng dạng: $(3/5)^2 = 9/25$."
        },
        "sgk": {
          "bai": [
            33,
            34,
            36,
            37
          ]
        }
      },
      {
        "id": "m-b35",
        "title": "Bài 35: Định lí Pythagore và ứng dụng",
        "sgk": {
          "bai": [
            35
          ]
        },
        "objectives": [
          "Phát biểu được định lí Pythagore và định lí Pythagore đảo.",
          "Vận dụng để tính độ dài cạnh tam giác vuông và nhận biết tam giác vuông."
        ],
        "coreKnowledge": [
          "<strong>Định lí Pythagore:</strong> trong một tam giác vuông, bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông.",
          "<strong>Định lí Pythagore đảo:</strong> nếu một tam giác có bình phương một cạnh bằng tổng bình phương hai cạnh kia thì tam giác đó là tam giác vuông.",
          "<strong>Ứng dụng:</strong> tính khoảng cách, chiều cao, đường chéo trong thực tế."
        ],
        "formulas": [
          {
            "name": "Định lí Pythagore ($\\triangle ABC$ vuông tại $A$)",
            "expr": "$$BC^2 = AB^2 + AC^2$$",
            "cond": "$BC$ là cạnh huyền"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 240 170\" width=\"240\" height=\"170\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"30,150 30,30 210,150\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2\"/><rect x=\"30\" y=\"136\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"#059669\"/><text x=\"16\" y=\"162\" font-size=\"13\">A</text><text x=\"16\" y=\"30\" font-size=\"13\">B</text><text x=\"212\" y=\"162\" font-size=\"13\">C</text></svg>",
        "example": {
          "problem": "Tam giác $ABC$ vuông tại $A$ có $AB = 6\\text{ cm}$, $AC = 8\\text{ cm}$. Tính $BC$.",
          "steps": [
            "$BC^2 = AB^2 + AC^2 = 36 + 64 = 100$.",
            "$BC = 10\\text{ cm}$."
          ]
        },
        "realLife": "Thợ xây dùng bộ ba số $3 – 4 – 5$ để kiểm tra góc vuông; tính chiều dài thang cần dựa vào tường.",
        "simpleExplain": "Trong tam giác vuông: (cạnh huyền)² = (cạnh góc vuông thứ nhất)² + (cạnh góc vuông thứ hai)².",
        "advancedAnalysis": "Định lí đảo giúp chứng minh một tam giác vuông chỉ từ độ dài ba cạnh, không cần đo góc.",
        "quickCheck": {
          "question": "Tam giác có ba cạnh nào sau đây là tam giác vuông?",
          "options": [
            "$5\\text{ cm}, 12\\text{ cm}, 13\\text{ cm}$",
            "$4\\text{ cm}, 5\\text{ cm}, 6\\text{ cm}$",
            "$2\\text{ cm}, 3\\text{ cm}, 4\\text{ cm}$",
            "$6\\text{ cm}, 7\\text{ cm}, 8\\text{ cm}$"
          ],
          "answerIndex": 0,
          "explain": "$5^2 + 12^2 = 25 + 144 = 169 = 13^2$ nên là tam giác vuông (định lí Pythagore đảo)."
        }
      }
    ]
  },
  {
    "id": "ch10",
    "week": "Tuần 34 – 35",
    "title": "Chương X: Một số hình khối trong thực tiễn",
    "topicKey": "hinh-khong-gian",
    "description": "Tập 2 – SGK Bài 38–39.",
    "lessons": [
      {
        "id": "ch7-b1",
        "title": "Bài 38–39: Hình chóp tam giác đều; Hình chóp tứ giác đều",
        "objectives": [
          "Nhận biết đỉnh, cạnh bên, mặt bên, mặt đáy, chiều cao và trung đoạn của hình chóp tam giác đều và hình chóp tứ giác đều.",
          "Tính đúng diện tích xung quanh và thể tích trong các bài toán thực tế."
        ],
        "coreKnowledge": [
          "Hình chóp tam giác đều có đáy là tam giác đều và 3 mặt bên là các tam giác cân bằng nhau chung đỉnh.",
          "Hình chóp tứ giác đều có đáy là hình vuông và 4 mặt bên là các tam giác cân bằng nhau chung đỉnh."
        ],
        "formulas": [
          {
            "name": "Diện tích xung quanh",
            "expr": "$$S_{\\text{xq}} = p \\cdot d$$",
            "cond": "$p$: nửa chu vi đáy, $d$: trung đoạn"
          },
          {
            "name": "Thể tích hình chóp đều",
            "expr": "$$V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h$$",
            "cond": "$S_{\\text{đáy}}$: diện tích đáy, $h$: chiều cao"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 360 140\" width=\"340\" height=\"135\" xmlns=\"http://www.w3.org/2000/svg\">\n          <polygon points=\"90,25 35,115 145,115\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n          <line x1=\"90\" y1=\"25\" x2=\"90\" y2=\"115\" stroke=\"#dc2626\" stroke-dasharray=\"4\" stroke-width=\"2\"/>\n          <text x=\"90\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\">Chóp tam giác đều</text>\n          <polygon points=\"260,22 205,105 285,115 320,90\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n          <line x1=\"260\" y1=\"22\" x2=\"262\" y2=\"102\" stroke=\"#dc2626\" stroke-dasharray=\"4\" stroke-width=\"2\"/>\n          <text x=\"262\" y=\"133\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\">Chóp tứ giác đều</text>\n        </svg>",
        "example": {
          "problem": "Một hình chóp tứ giác đều có cạnh đáy $6\\text{ cm}$, chiều cao $4\\text{ cm}$. Tính thể tích hình chóp.",
          "steps": [
            "Diện tích đáy hình vuông: $S_{\\text{đáy}} = 6^2 = 36\\text{ cm}^2$.",
            "Thể tích hình chóp: $V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h = \\frac{1}{3} \\cdot 36 \\cdot 4 = 48\\text{ cm}^3$."
          ]
        },
        "realLife": "Kim tự tháp kính bảo tàng Louvre (Pháp) hay lều trại cắm trại thường có dạng hình chóp tứ giác đều; khối rubik kim tự tháp (Pyraminx) có dạng hình chóp tam giác đều.",
        "simpleExplain": "Diện tích xung quanh hình chóp đều bằng tổng diện tích các mặt bên (các tam giác cân bằng nhau): $S_{\\text{xq}} = p \\cdot d$ (nửa chu vi đáy nhân trung đoạn).",
        "advancedAnalysis": "Khi tính diện tích xung quanh hình chóp đều, cần phân biệt rõ chiều cao $h$ (vuông góc đáy) và trung đoạn $d$ (chiều cao mặt bên), liên hệ qua định lí Pythagore.",
        "quickCheck": {
          "question": "Thể tích hình chóp tứ giác đều có diện tích đáy $15\\text{ cm}^2$ và chiều cao $8\\text{ cm}$ là:",
          "options": [
            "$40\\text{ cm}^3$",
            "$120\\text{ cm}^3$",
            "$60\\text{ cm}^3$",
            "$23\\text{ cm}^3$"
          ],
          "answerIndex": 0,
          "explain": "$V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h = \\frac{1}{3} \\cdot 15 \\cdot 8 = 40\\text{ cm}^3$."
        },
        "sgk": {
          "bai": [
            38,
            39
          ]
        }
      }
    ]
  },
  {
    "id": "ch-kn",
    "week": "Bổ trợ",
    "title": "Kĩ năng giải toán (bổ trợ)",
    "topicKey": "ky-nang",
    "description": "Không phải một chương trong SGK.",
    "lessons": [
      {
        "id": "ch9-b1",
        "title": "[Bổ trợ] Chiến lược đọc đề, chứng minh & trình bày bài thi",
        "objectives": [
          "Biết tóm tắt đề bài, vẽ hình chính xác và phân tích ngược từ kết luận.",
          "Trình bày lời giải mạch lạc, có căn cứ, tránh mất điểm oan."
        ],
        "coreKnowledge": [
          "Quy trình 5 bước giải toán: (1) Đọc kỹ & gạch chân dữ kiện; (2) Vẽ hình/đặt ẩn; (3) Tìm hướng đi (phân tích ngược); (4) Trình bày từng bước có lý do; (5) Kiểm tra lại điều kiện và đáp số.",
          "Khi chứng minh hình học: mỗi khẳng định phải kèm theo căn cứ ('theo giả thiết', 'vì hai góc đối đỉnh', 'theo định lí Thalès'...)."
        ],
        "formulas": [
          {
            "name": "Sơ đồ phân tích ngược",
            "expr": "$$\\text{Cần chứng minh } X \\Leftarrow \\text{Cần có } Y \\Leftarrow \\text{Đã biết } Z \\text{ (từ giả thiết)}$$",
            "cond": "Phương pháp tư duy cốt lõi"
          }
        ],
        "svgDiagram": "<svg viewBox=\"0 0 400 100\" width=\"380\" height=\"95\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"10\" y=\"25\" width=\"110\" height=\"50\" rx=\"8\" fill=\"#ede9fe\" stroke=\"#7c3aed\"/>\n          <text x=\"65\" y=\"54\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Đọc đề &amp; Vẽ hình</text>\n          <rect x=\"145\" y=\"25\" width=\"110\" height=\"50\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\"/>\n          <text x=\"200\" y=\"54\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Phân tích ngược</text>\n          <rect x=\"280\" y=\"25\" width=\"110\" height=\"50\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\"/>\n          <text x=\"335\" y=\"54\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Trình bày &amp; Thử lại</text>\n        </svg>",
        "example": {
          "problem": "Làm sao để chứng minh 3 điểm $M, N, P$ thẳng hàng trong bài hình học?",
          "steps": [
            "Hướng 1: Chứng minh $\\widehat{MNP} = 180^\\circ$ hoặc $\\widehat{MNx} + \\widehat{xNP} = 180^\\circ$.",
            "Hướng 2: Chứng minh $MN$ và $NP$ cùng song song (hoặc cùng vuông góc) với một đường thẳng thứ ba (tiên đề Euclid).",
            "Hướng 3: Chứng minh $N$ là trung điểm của đường chéo trong hình bình hành chứa $M, P$."
          ]
        },
        "realLife": "Kỹ năng phân tích ngược và trình bày logic giúp bạn không chỉ học tốt Toán mà còn giải quyết vấn đề khoa học, lập trình và thuyết trình.",
        "simpleExplain": "Đừng đọc đề 1 lần rồi lao vào làm ngay! Hãy đọc 2 lần, gạch chân từ khóa, vẽ hình thật to rõ và hỏi: 'Để có cái cần chứng minh, mình cần điều gì trước đó?'",
        "advancedAnalysis": "Trong kỳ thi HSG, điểm trình bày và sự chặt chẽ (xét đủ trường hợp hình vẽ, không ngộ nhận tính chất chưa chứng minh) quyết định 20–30% số điểm.",
        "quickCheck": {
          "question": "Để chứng minh $AB \\cdot AC = AD \\cdot AE$ trong hình học, hướng tiếp cận phổ biến nhất ở lớp 8 là:",
          "options": [
            "Đưa về tỉ lệ thức $\\frac{AB}{AD} = \\frac{AE}{AC}$ và chứng minh 2 tam giác đồng dạng",
            "Đo trực tiếp trên hình vẽ",
            "Áp dụng định lí Pythagore",
            "Tính tổng bốn góc tứ giác"
          ],
          "answerIndex": 0,
          "explain": "Lập tỉ lệ thức rồi chọn 2 tam giác chứa các đoạn thẳng đó để chứng minh đồng dạng."
        },
        "sgk": {
          "boTro": true
        }
      }
    ]
  }
];
