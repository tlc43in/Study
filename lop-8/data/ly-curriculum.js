// Vật lí – KHTN 8 KNTT Chương III–VI (Bài 13–29). Chương l-chx: nội dung ngoài chương trình lớp 8, chỉ ôn tập/mở rộng.
window.LY8_DATA = window.LY8_DATA || {};

window.LY8_DATA.curriculum = [
  {
    "id": "l-ch3",
    "week": "Tuần 1 – 8",
    "title": "Chương III: Khối lượng riêng và áp suất",
    "topicKey": "klr-ap-suat",
    "description": "Khối lượng riêng, thực hành xác định khối lượng riêng, áp suất trên bề mặt, áp suất chất lỏng, áp suất khí quyển, lực đẩy Archimedes (SGK KHTN 8 Bài 13–17).",
    "lessons": [
      {
        "id": "l-b13",
        "title": "Bài 13–14: Khối lượng riêng & Thực hành xác định khối lượng riêng",
        "sgk": {
          "bai": [
            13,
            14
          ]
        },
        "objectives": [
          "Nêu được định nghĩa khối lượng riêng, công thức $D = \\frac{m}{V}$ và đơn vị $\\text{kg/m}^3$, $\\text{g/cm}^3$.",
          "Thực hiện được thí nghiệm xác định khối lượng riêng của vật rắn và chất lỏng bằng cân và bình chia độ."
        ],
        "coreKnowledge": [
          "<strong>Khối lượng riêng ($D$):</strong> là khối lượng của một đơn vị thể tích chất đó: $D = \\frac{m}{V}$ (đơn vị chuẩn $\\text{kg/m}^3$; $1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3$).",
          "<strong>Thực hành xác định D của vật rắn không thấm nước:</strong> dùng cân đo khối lượng $m$; thả vật vào bình chia độ, thể tích vật $V = V_2 - V_1$ (mực nước sau trừ mực nước trước); tính $D = \\frac{m}{V}$.",
          "<strong>Thực hành xác định D của chất lỏng:</strong> đo khối lượng cốc rỗng và cốc có chất lỏng để suy ra khối lượng chất lỏng; đo thể tích bằng bình chia độ; tính $D$.",
          "<strong>Khối lượng riêng của nước:</strong> $D = 1000\\text{ kg/m}^3 = 1\\text{ g/cm}^3$."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 462 110\" width=\"462\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Cân: đo m</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#0284c7\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#0284c7\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"231\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Bình chia độ: V</text><text x=\"231\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">= V2 − V1</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#0284c7\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#0284c7\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"387\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">D = m : V</text></svg>",
        "formulas": [
          {
            "name": "Khối lượng riêng",
            "expr": "$$D = \\frac{m}{V}$$",
            "cond": "$m$: kg, $V$: $\\text{m}^3$, $D$: $\\text{kg/m}^3$"
          },
          {
            "name": "Thể tích vật rắn đo bằng bình chia độ",
            "expr": "$$V = V_2 - V_1$$",
            "cond": "$V_1$: mực nước ban đầu, $V_2$: mực nước khi thả vật"
          }
        ],
        "example": {
          "problem": "Một khối nhôm có thể tích $200\\text{ cm}^3$ và khối lượng $540\\text{ g}$. Tính khối lượng riêng của nhôm theo $\\text{g/cm}^3$ và $\\text{kg/m}^3$.",
          "steps": [
            "Áp dụng công thức: $D = \\frac{m}{V} = \\frac{540}{200} = 2{,}7\\text{ g/cm}^3$.",
            "Đổi đơn vị: $2{,}7\\text{ g/cm}^3 = 2700\\text{ kg/m}^3$."
          ]
        },
        "realLife": "Thợ kim hoàn kiểm tra vàng thật bằng cách đo khối lượng và thể tích; người ta dùng khối lượng riêng để chọn vật liệu nhẹ cho máy bay.",
        "safetyNote": "Đặt bình chia độ trên mặt phẳng, đọc vạch ở đáy mặt cong của nước, nhìn ngang tầm mắt; thả vật nhẹ nhàng để nước không bắn ra ngoài.",
        "simpleExplain": "Khối lượng riêng cho biết 1 m³ (hay 1 cm³) chất đó nặng bao nhiêu. Muốn đo, chỉ cần biết khối lượng và thể tích rồi chia cho nhau.",
        "advancedAnalysis": "Các vật cùng chất có cùng khối lượng riêng dù to hay nhỏ; vì vậy khối lượng riêng giúp nhận biết chất. Vật có khối lượng riêng nhỏ hơn nước thì nổi trong nước.",
        "quickCheck": {
          "question": "Một khối kim loại có khối lượng $780\\text{ g}$ và thể tích $100\\text{ cm}^3$. Khối lượng riêng của kim loại là:",
          "options": [
            "$7{,}8\\text{ g/cm}^3$",
            "$78\\text{ g/cm}^3$",
            "$0{,}78\\text{ g/cm}^3$",
            "$780\\text{ g/cm}^3$"
          ],
          "answerIndex": 0,
          "explain": "$D = \\frac{m}{V} = \\frac{780}{100} = 7{,}8\\text{ g/cm}^3$."
        }
      },
      {
        "id": "l-b15",
        "title": "Bài 15–16: Áp suất trên một bề mặt; Áp suất chất lỏng, áp suất khí quyển",
        "objectives": [
          "Phân biệt áp lực và áp suất; tính được áp suất chất rắn $p = \\frac{F}{S}$ và áp suất chất lỏng $p = d \\cdot h$.",
          "Giải thích nguyên tắc bình thông nhau và hiện tượng áp suất khí quyển."
        ],
        "coreKnowledge": [
          "<strong>Áp suất chất rắn:</strong> $p = \\frac{F}{S}$ (đơn vị $\\text{N/m}^2$ hay Pascal, ký hiệu $\\text{Pa}$). Muốn tăng áp suất thì tăng áp lực $F$ hoặc giảm diện tích bị ép $S$.",
          "<strong>Áp suất chất lỏng:</strong> Tác dụng lên mọi phương (đáy bình, thành bình và các vật trong lòng chất lỏng). Tại cùng một độ sâu $h$ trong cùng một chất lỏng đứng yên, áp suất đều bằng nhau.",
          "<strong>Bình thông nhau:</strong> Trong bình thông nhau chứa cùng một chất lỏng đứng yên, các mặt thoáng luôn ở cùng một độ cao."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 360 115\" width=\"340\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"40\" y=\"20\" width=\"90\" height=\"80\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n          <path d=\"M130 45 Q155 48 165 65\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n          <path d=\"M130 85 Q185 88 205 100\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"3\"/>\n          <text x=\"265\" y=\"55\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#1e3a8a\">p = d · h</text>\n          <text x=\"265\" y=\"78\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Càng sâu, tia nước càng mạnh!</text>\n        </svg>",
        "formulas": [
          "Áp suất chất rắn: $p = \\frac{F}{S}$ ($F$: áp lực [N], $S$: diện tích bị ép [$\\text{m}^2$], $p$: áp suất [Pa]).",
          "Áp suất chất lỏng: $p = d \\cdot h$ ($d$: trọng lượng riêng [$\\text{N/m}^3$], $h$: độ sâu tính từ mặt thoáng [m]). Với nước $d_{\\text{nước}} \\approx 10\\,000\\text{ N/m}^3$."
        ],
        "realLife": "Lưỡi dao được mài sắc (giảm $S$) để tăng áp suất cắt dễ; quai cặp sách làm bản to (tăng $S$) để giảm áp suất lên vai; người thợ lặn phải mặc đồ chịu áp suất cao khi xuống sâu.",
        "safetyNote": "Thay đổi áp suất đột ngột khi lặn sâu hoặc lên núi cao có thể gây ù tai, nguy hiểm sức khỏe nếu không thích nghi đúng cách.",
        "simpleExplain": "Cầm mũi bút chì ấn vào tay thấy đau hơn cầm đầu tẩy ấn cùng một lực — vì diện tích tiếp xúc $S$ nhỏ hơn nên áp suất $p$ lớn hơn rất nhiều!",
        "advancedAnalysis": "Áp suất khí quyển ở mặt biển xấp xỉ $760\\text{ mmHg} \\approx 101\\,300\\text{ Pa}$ (tương đương cột nước cao hơn $10\\text{ m}$).",
        "quickCheck": {
          "question": "Một thùng cao $1.2\\text{ m}$ đựng đầy nước ($d = 10\\,000\\text{ N/m}^3$). Áp suất nước tác dụng lên đáy thùng là:",
          "options": [
            "$12\\,000\\text{ Pa}$",
            "$1\\,200\\text{ Pa}$",
            "$120\\,000\\text{ Pa}$",
            "$8\\,333\\text{ Pa}$"
          ],
          "answerIndex": 0,
          "explain": "$p = d \\cdot h = 10\\,000 \\cdot 1.2 = 12\\,000\\text{ Pa}$."
        },
        "sgk": {
          "bai": [
            15,
            16
          ]
        }
      },
      {
        "id": "l-b17",
        "title": "Bài 17: Lực đẩy Archimedes",
        "objectives": [
          "Hiểu bản chất và công thức tính lực đẩy Ác-si-mét $F_A = d \\cdot V$.",
          "Xác định được điều kiện vật nổi, vật chìm, vật lơ lửng khi nhúng vào chất lỏng."
        ],
        "coreKnowledge": [
          "<strong>Lực đẩy Ác-si-mét:</strong> Mọi vật nhúng vào chất lỏng (hoặc khí) đều bị đẩy thẳng đứng từ dưới lên với lực có độ lớn bằng trọng lượng phần chất lỏng bị vật chiếm chỗ.",
          "<strong>Điều kiện nổi – chìm</strong> (so sánh trọng lượng vật $P$ và lực đẩy $F_A$, hoặc trọng lượng riêng $d_{\\text{vật}}$ và $d_{\\text{lỏng}}$):<br/>• $P > F_A$ ($d_{\\text{vật}} > d_{\\text{lỏng}}$): Vật <strong>chìm xuống</strong>.<br/>• $P = F_A$ ($d_{\\text{vật}} = d_{\\text{lỏng}}$): Vật <strong>lơ lửng</strong>.<br/>• $P < F_A$ ($d_{\\text{vật}} < d_{\\text{lỏng}}$): Vật <strong>nổi lên</strong>."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 360 115\" width=\"340\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"40\" y=\"25\" width=\"120\" height=\"80\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n          <rect x=\"80\" y=\"45\" width=\"40\" height=\"30\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"2\"/>\n          <line x1=\"100\" y1=\"45\" x2=\"100\" y2=\"15\" stroke=\"#16a34a\" stroke-width=\"3\"/>\n          <text x=\"115\" y=\"22\" font-size=\"11\" font-weight=\"bold\" fill=\"#16a34a\">F_A</text>\n          <line x1=\"100\" y1=\"75\" x2=\"100\" y2=\"100\" stroke=\"#dc2626\" stroke-width=\"3\"/>\n          <text x=\"115\" y=\"96\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">P</text>\n          <text x=\"255\" y=\"62\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">F_A = d · V</text>\n        </svg>",
        "formulas": [
          "Lực đẩy Ác-si-mét: $F_A = d \\cdot V$ ($d$: trọng lượng riêng của CHẤT LỎNG [$\\text{N/m}^3$], $V$: thể tích phần chất lỏng bị vật chiếm chỗ [$\\text{m}^3$])."
        ],
        "realLife": "Tàu thủy làm bằng thép (nặng hơn nước) nhưng vẫn nổi vì được thiết kế rỗng bên trong để có thể tích chiếm chỗ lớn, tạo lực đẩy $F_A$ đủ thắng trọng lượng tàu.",
        "safetyNote": "Khi bơi ở hồ bơi hay sông nước, áo phao làm tăng thể tích chiếm nước mà khối lượng nhẹ nên giúp người nổi an toàn.",
        "simpleExplain": "Cầm hòn đá dưới nước thấy nhẹ hơn trên cạn vì nước đang dùng lực đẩy Ác-si-mét nâng đỡ giúp bạn từ dưới lên!",
        "advancedAnalysis": "Khi vật nổi cân bằng trên mặt thoáng chất lỏng thì $F_A = P_{\\text{vật}}$, với $F_A = d_{\\text{lỏng}} \\cdot V_{\\text{chìm}}$ (lưu ý $V_{\\text{chìm}} < V_{\\text{vật}}$).",
        "quickCheck": {
          "question": "Một khối sắt có thể tích $0.002\\text{ m}^3$ nhúng chìm hoàn toàn trong nước ($d = 10\\,000\\text{ N/m}^3$). Lực đẩy Ác-si-mét tác dụng lên khối sắt là:",
          "options": [
            "$20\\text{ N}$",
            "$200\\text{ N}$",
            "$2\\text{ N}$",
            "$5000\\text{ N}$"
          ],
          "answerIndex": 0,
          "explain": "$F_A = d \\cdot V = 10\\,000 \\cdot 0.002 = 20\\text{ N}$."
        },
        "sgk": {
          "bai": [
            17
          ]
        }
      }
    ]
  },
  {
    "id": "l-ch4",
    "week": "Tuần 9 – 11",
    "title": "Chương IV: Tác dụng làm quay của lực",
    "topicKey": "moment-luc",
    "description": "Moment lực, đòn bẩy và ứng dụng (SGK KHTN 8 Bài 18–19).",
    "lessons": [
      {
        "id": "l-b18",
        "title": "Bài 18–19: Tác dụng làm quay của lực. Moment lực & Đòn bẩy và ứng dụng",
        "sgk": {
          "bai": [
            18,
            19
          ]
        },
        "objectives": [
          "Nêu được tác dụng làm quay của lực và moment lực đặc trưng cho tác dụng làm quay.",
          "Mô tả được cấu tạo đòn bẩy, điều kiện để đòn bẩy cho lợi về lực và lấy ví dụ ứng dụng."
        ],
        "coreKnowledge": [
          "<strong>Moment lực:</strong> Tác dụng làm quay của lực lên một vật quanh một trục hay một điểm cố định gọi là <strong>moment lực</strong>. Lực càng lớn và giá của lực càng xa trục quay (cánh tay đòn càng lớn) thì moment lực càng lớn.",
          "<strong>Đòn bẩy</strong> gồm 3 yếu tố: điểm tựa O, điểm tác dụng của lực $F_1$ (O₁) và điểm tác dụng của lực $F_2$ (O₂).",
          "<strong>Điều kiện lợi về lực:</strong> khi khoảng cách từ điểm tựa tới giá của lực tác dụng lớn hơn khoảng cách từ điểm tựa tới giá của trọng lượng vật thì lực tác dụng nhỏ hơn trọng lượng vật.",
          "<strong>Đòn bẩy:</strong> Dùng đòn bẩy giúp thay đổi hướng hoặc độ lớn của lực tác dụng (kìm, kéo, búa nhổ đinh, xà beng)."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 462 110\" width=\"462\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Lực F₁</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#0284c7\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#0284c7\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"231\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Điểm tựa O</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#0284c7\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#0284c7\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"387\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Vật nặng F₂</text></svg>",
        "formulas": [
          {
            "name": "Moment lực",
            "expr": "$$M = F \\cdot d$$",
            "cond": "$d$: khoảng cách từ trục quay tới giá của lực (m)"
          },
          {
            "name": "Đòn bẩy cân bằng",
            "expr": "$$F_1 \\cdot d_1 = F_2 \\cdot d_2$$",
            "cond": "$d_1, d_2$: cánh tay đòn của $F_1, F_2$"
          }
        ],
        "realLife": "Tay nắm cửa đặt xa bản lề, cái kéo, bập bênh, xà beng nhổ đinh, cần câu đều dùng tác dụng làm quay của lực.",
        "safetyNote": "Khi dùng xà beng hoặc đòn bẩy nâng vật nặng, đặt điểm tựa vững, không đứng ở phía vật có thể rơi.",
        "simpleExplain": "Lực càng lớn và đặt càng xa trục quay thì vật càng dễ quay. Muốn nâng vật nặng bằng lực nhỏ, hãy đặt tay xa điểm tựa hơn vật.",
        "advancedAnalysis": "Đòn bẩy lợi bao nhiêu lần về lực thì thiệt bấy nhiêu lần về đường đi; tỉ số $\\frac{F_2}{F_1} = \\frac{d_1}{d_2}$.",
        "quickCheck": {
          "question": "Dùng đòn bẩy để nâng vật nặng $600\\text{ N}$; cánh tay đòn của lực nâng là $1{,}2\\text{ m}$, của trọng lượng vật là $0{,}3\\text{ m}$. Lực nâng tối thiểu là:",
          "options": [
            "$150\\text{ N}$",
            "$600\\text{ N}$",
            "$2400\\text{ N}$",
            "$300\\text{ N}$"
          ],
          "answerIndex": 0,
          "explain": "$F_1 = \\frac{F_2 \\cdot d_2}{d_1} = \\frac{600 \\cdot 0{,}3}{1{,}2} = 150\\text{ N}$."
        }
      }
    ]
  },
  {
    "id": "l-ch5",
    "week": "Tuần 12 – 20",
    "title": "Chương V: Điện",
    "topicKey": "dien-hoc",
    "description": "Nhiễm điện, dòng điện, nguồn điện, mạch điện, tác dụng của dòng điện, cường độ dòng điện và hiệu điện thế (SGK KHTN 8 Bài 20–25).",
    "lessons": [
      {
        "id": "l-b20",
        "title": "Bài 20–22: Hiện tượng nhiễm điện do cọ xát; Dòng điện, nguồn điện; Mạch điện đơn giản",
        "objectives": [
          "Giải thích được hiện tượng nhiễm điện do cọ xát và phân biệt vật dẫn điện – vật cách điện.",
          "Nắm được khái niệm dòng điện, chiều quy ước của dòng điện, các tác dụng của dòng điện và cách đo cường độ dòng điện (ampe kế), hiệu điện thế (vôn kế)."
        ],
        "coreKnowledge": [
          "<strong>Nhiễm điện do cọ xát:</strong> Vật sau khi cọ xát có khả năng hút các vật nhẹ (như mẩu giấy vụn). Có hai loại điện tích: dương (+) và âm (-); cùng dấu đẩy nhau, khác dấu hút nhau.",
          "<strong>Dòng điện</strong> là dòng chuyển dời có hướng của các hạt mang điện. Chiều quy ước: từ cực dương (+) qua dây dẫn và các thiết bị điện tới cực âm (-) của nguồn điện.",
          "<strong>Tác dụng của dòng điện:</strong> tác dụng nhiệt (bàn là, bếp điện), phát sáng (đèn LED), hóa học (mạ điện), sinh lí (châm cứu điện, điện giật).",
          "<strong>Đo lường điện:</strong> Ampe kế mắc <strong>nối tiếp</strong> để đo cường độ dòng điện ($I$, đơn vị Ampe – A); Vôn kế mắc <strong>song song</strong> để đo hiệu điện thế ($U$, đơn vị Vôn – V)."
        ],
        "formulas": [
          {
            "name": "Đổi đơn vị cường độ dòng điện",
            "expr": "$$1\\text{ A} = 1000\\text{ mA}$$",
            "cond": "Đo bằng Ampe kế (mắc nối tiếp)"
          },
          {
            "name": "Đổi đơn vị hiệu điện thế",
            "expr": "$$1\\text{ kV} = 1000\\text{ V}; \\quad 1\\text{ V} = 1000\\text{ mV}$$",
            "cond": "Đo bằng Vôn kế (mắc song song)"
          }
        ],
        "example": {
          "problem": "Đổi đơn vị: $0{,}25\\text{ A} = ?\\text{ mA}$ và $1500\\text{ mV} = ?\\text{ V}$.",
          "steps": [
            "$0{,}25\\text{ A} = 0{,}25 \\cdot 1000 = 250\\text{ mA}$.",
            "$1500\\text{ mV} = 1500 : 1000 = 1{,}5\\text{ V}$."
          ]
        },
        "realLife": "Cầu chì hoặc aptomat tự ngắt mạch khi quá tải để phòng cháy nổ; lớp vỏ nhựa của dây điện là chất cách điện bảo vệ người dùng.",
        "safetyNote": "Tuyệt đối không chạm tay ướt vào ổ điện, không tự ý sửa chữa thiết bị đang cắm điện lưới $220\\text{ V}$.",
        "simpleExplain": "Dòng điện giống như dòng nước chảy trong ống: nguồn điện (pin/ắc quy) là máy bơm tạo hiệu điện thế (V), còn cường độ dòng điện (A) là lượng nước chảy qua mỗi giây.",
        "advancedAnalysis": "Trong kim loại, dòng điện là dòng chuyển dời có hướng của các electron tự do (mang điện tích âm) đi từ cực âm sang cực dương, ngược với chiều quy ước của dòng điện.",
        "quickCheck": {
          "question": "Để đo cường độ dòng điện chạy qua một bóng đèn, ta mắc Ampe kế như thế nào vào mạch điện?",
          "options": [
            "Mắc nối tiếp với bóng đèn (chốt + hướng về cực dương nguồn điện)",
            "Mắc song song trực tiếp hai đầu nguồn điện",
            "Không cần nối vào mạch điện",
            "Mắc ngược cực dương và cực âm"
          ],
          "answerIndex": 0,
          "explain": "Ampe kế luôn mắc nối tiếp với thiết bị cần đo, chốt (+) hướng về cực dương nguồn điện."
        },
        "sgk": {
          "bai": [
            20,
            21,
            22
          ]
        }
      },
      {
        "id": "l-b23",
        "title": "Bài 23: Tác dụng của dòng điện",
        "sgk": {
          "bai": [
            23
          ]
        },
        "objectives": [
          "Nêu được các tác dụng của dòng điện: nhiệt, phát sáng, từ, hoá học, sinh lí.",
          "Lấy được ví dụ thiết bị hoạt động dựa trên từng tác dụng."
        ],
        "coreKnowledge": [
          "<strong>Tác dụng nhiệt:</strong> dòng điện làm vật dẫn nóng lên (bàn là, nồi cơm điện, ấm điện).",
          "<strong>Tác dụng phát sáng:</strong> dòng điện làm đèn LED, bóng đèn sáng.",
          "<strong>Tác dụng từ:</strong> cuộn dây có dòng điện hút sắt như nam châm (nam châm điện, chuông điện, cần cẩu điện).",
          "<strong>Tác dụng hoá học:</strong> dòng điện qua dung dịch muối kim loại tạo lớp kim loại bám điện cực (mạ điện).",
          "<strong>Tác dụng sinh lí:</strong> dòng điện qua cơ thể gây co cơ, có thể nguy hiểm tính mạng; được ứng dụng có kiểm soát trong y học."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 774 110\" width=\"640\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Nhiệt</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#0284c7\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#0284c7\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"231\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Phát sáng</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#0284c7\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#0284c7\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"387\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Từ</text><line x1=\"454\" y1=\"55\" x2=\"474\" y2=\"55\" stroke=\"#0284c7\" stroke-width=\"2\"/><polygon points=\"474,50 480,55 474,60\" fill=\"#0284c7\"/><rect x=\"478\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"543\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Hoá học</text><line x1=\"610\" y1=\"55\" x2=\"630\" y2=\"55\" stroke=\"#0284c7\" stroke-width=\"2\"/><polygon points=\"630,50 636,55 630,60\" fill=\"#0284c7\"/><rect x=\"634\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"699\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Sinh lí</text></svg>",
        "formulas": [],
        "realLife": "Chuông điện ở trường dùng tác dụng từ; mạ vàng, mạ kẽm dùng tác dụng hoá học; máy sấy tóc dùng tác dụng nhiệt.",
        "safetyNote": "Không chạm tay vào dây trần, ổ điện; tác dụng sinh lí của dòng điện có thể gây điện giật nguy hiểm.",
        "simpleExplain": "Dòng điện \"làm được việc\" nhờ 5 tác dụng: làm nóng, làm sáng, hút sắt, mạ kim loại và tác động lên cơ thể.",
        "advancedAnalysis": "Một thiết bị có thể dùng nhiều tác dụng cùng lúc, ví dụ bóng đèn sợi đốt vừa phát sáng vừa toả nhiệt; tác dụng nhiệt làm tiêu hao điện năng ở dây dẫn.",
        "quickCheck": {
          "question": "Chuông điện hoạt động chủ yếu dựa vào tác dụng nào của dòng điện?",
          "options": [
            "Tác dụng từ",
            "Tác dụng hoá học",
            "Tác dụng phát sáng",
            "Tác dụng sinh lí"
          ],
          "answerIndex": 0,
          "explain": "Cuộn dây có dòng điện trở thành nam châm điện, hút thanh sắt gõ vào chuông."
        }
      },
      {
        "id": "l-b24",
        "title": "Bài 24–25: Cường độ dòng điện và hiệu điện thế & Thực hành đo cường độ dòng điện, hiệu điện thế",
        "sgk": {
          "bai": [
            24,
            25
          ]
        },
        "objectives": [
          "Nêu được cường độ dòng điện (A), hiệu điện thế (V) và dụng cụ đo tương ứng.",
          "Mắc đúng ampe kế nối tiếp, vôn kế song song và đọc được số chỉ trong thực hành."
        ],
        "coreKnowledge": [
          "<strong>Cường độ dòng điện I</strong> cho biết mức độ mạnh yếu của dòng điện, đơn vị ampe (A); $1\\text{ A} = 1000\\text{ mA}$. Đo bằng <strong>ampe kế mắc nối tiếp</strong> với vật cần đo.",
          "<strong>Hiệu điện thế U</strong> giữa hai cực nguồn điện hoặc hai đầu dụng cụ điện, đơn vị vôn (V); $1\\text{ kV} = 1000\\text{ V}$. Đo bằng <strong>vôn kế mắc song song</strong>.",
          "<strong>Chú ý khi đo:</strong> chọn dụng cụ có giới hạn đo phù hợp; chốt (+) của dụng cụ nối về phía cực dương của nguồn.",
          "<strong>Số vôn ghi trên nguồn</strong> (ví dụ pin $1{,}5\\text{ V}$) là hiệu điện thế giữa hai cực khi chưa mắc vào mạch."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 618 110\" width=\"618\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Nguồn</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#0284c7\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#0284c7\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"231\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Ampe kế nối tiếp</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#0284c7\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#0284c7\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"387\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Đèn</text><line x1=\"454\" y1=\"55\" x2=\"474\" y2=\"55\" stroke=\"#0284c7\" stroke-width=\"2\"/><polygon points=\"474,50 480,55 474,60\" fill=\"#0284c7\"/><rect x=\"478\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0284c7\" stroke-width=\"2\"/><text x=\"543\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Vôn kế song song</text></svg>",
        "formulas": [
          {
            "name": "Đổi đơn vị dòng điện",
            "expr": "$$1\\text{ A} = 1000\\text{ mA}$$",
            "cond": ""
          },
          {
            "name": "Đổi đơn vị hiệu điện thế",
            "expr": "$$1\\text{ kV} = 1000\\text{ V};\\ 1\\text{ V} = 1000\\text{ mV}$$",
            "cond": ""
          }
        ],
        "realLife": "Ổ điện gia đình có hiệu điện thế $220\\text{ V}$; pin tiểu $1{,}5\\text{ V}$; thợ điện dùng đồng hồ vạn năng để đo dòng điện và hiệu điện thế.",
        "safetyNote": "Không mắc trực tiếp ampe kế vào hai cực nguồn điện; ngắt mạch khi đổi cách mắc dụng cụ đo.",
        "simpleExplain": "Ampe kế đứng \"chung đường\" với dòng điện (nối tiếp), vôn kế đứng \"hai bên\" dụng cụ (song song).",
        "advancedAnalysis": "Hiệu điện thế giữa hai đầu bóng đèn càng lớn thì dòng điện qua đèn càng lớn và đèn càng sáng (trong giới hạn hiệu điện thế định mức).",
        "quickCheck": {
          "question": "Để đo cường độ dòng điện chạy qua một bóng đèn, ta mắc ampe kế:",
          "options": [
            "Nối tiếp với bóng đèn",
            "Song song với bóng đèn",
            "Song song với nguồn điện",
            "Trực tiếp vào hai cực nguồn"
          ],
          "answerIndex": 0,
          "explain": "Ampe kế luôn mắc nối tiếp với vật cần đo cường độ dòng điện."
        }
      }
    ]
  },
  {
    "id": "l-ch6",
    "week": "Tuần 21 – 26",
    "title": "Chương VI: Nhiệt",
    "topicKey": "nhiet-hoc",
    "description": "Năng lượng nhiệt, nội năng, thực hành joulemeter, sự truyền nhiệt, sự nở vì nhiệt (SGK KHTN 8 Bài 26–29).",
    "lessons": [
      {
        "id": "l-b26",
        "title": "Bài 26–27: Năng lượng nhiệt và nội năng & Thực hành đo năng lượng nhiệt bằng joulemeter",
        "sgk": {
          "bai": [
            26,
            27
          ]
        },
        "objectives": [
          "Nêu được khái niệm năng lượng nhiệt, nội năng và mối liên hệ với chuyển động của phân tử.",
          "Sử dụng joulemeter để đo năng lượng nhiệt cung cấp cho vật trong thực hành."
        ],
        "coreKnowledge": [
          "Các chất được cấu tạo từ các hạt riêng biệt (nguyên tử, phân tử) luôn chuyển động hỗn độn không ngừng; nhiệt độ càng cao thì chuyển động càng nhanh.",
          "<strong>Nội năng</strong> của vật là tổng động năng và thế năng của các phân tử cấu tạo nên vật; nhiệt độ càng cao, phân tử chuyển động càng nhanh, nội năng càng lớn.",
          "<strong>Thay đổi nội năng:</strong> bằng thực hiện công (cọ xát) hoặc bằng truyền nhiệt (đun nóng).",
          "<strong>Joulemeter</strong> đo năng lượng điện cung cấp cho dây đốt nóng (đơn vị jun, J), từ đó biết năng lượng nhiệt truyền cho vật."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 618 110\" width=\"618\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Nguồn điện</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#dc2626\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"231\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Joulemeter (J)</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#dc2626\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"387\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Dây đốt nóng</text><line x1=\"454\" y1=\"55\" x2=\"474\" y2=\"55\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"474,50 480,55 474,60\" fill=\"#dc2626\"/><rect x=\"478\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"543\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Nước nóng lên</text></svg>",
        "formulas": [
          {
            "name": "Đơn vị năng lượng",
            "expr": "$$1\\text{ kJ} = 1000\\text{ J}$$",
            "cond": ""
          }
        ],
        "realLife": "Xoa hai tay vào nhau thấy ấm (thực hiện công); đặt thìa vào cốc nước nóng thì thìa nóng lên (truyền nhiệt).",
        "safetyNote": "Khi thực hành với dây đốt nóng, không chạm tay vào dây và nước nóng; ngắt điện trước khi tháo lắp.",
        "simpleExplain": "Mọi vật đều có các hạt nhỏ luôn chuyển động; vật càng nóng, các hạt chuyển động càng nhanh và vật có càng nhiều năng lượng nhiệt.",
        "advancedAnalysis": "Cùng một năng lượng cung cấp (đo bằng joulemeter), khối nước càng lớn thì nhiệt độ tăng càng ít.",
        "quickCheck": {
          "question": "Xoa hai bàn tay vào nhau thấy ấm lên. Nội năng của bàn tay đã thay đổi bằng cách nào?",
          "options": [
            "Thực hiện công",
            "Truyền nhiệt",
            "Bức xạ nhiệt",
            "Không thay đổi"
          ],
          "answerIndex": 0,
          "explain": "Cọ xát là thực hiện công làm tăng nội năng của bàn tay."
        }
      },
      {
        "id": "l-b28",
        "title": "Bài 28: Sự truyền nhiệt",
        "objectives": [
          "Giải thích hiện tượng khuếch tán dựa vào chuyển động hỗn độn của nguyên tử, phân tử.",
          "Phân biệt 3 hình thức truyền nhiệt: Dẫn nhiệt, Đối lưu và Bức xạ nhiệt."
        ],
        "coreKnowledge": [
          "Các chất được cấu tạo từ các hạt riêng biệt (nguyên tử, phân tử) luôn chuyển động hỗn độn không ngừng; nhiệt độ càng cao thì chuyển động càng nhanh.",
          "<strong>Nhiệt năng</strong> là tổng động năng của các phân tử cấu tạo nên vật. Có 2 cách làm thay đổi nhiệt năng: <em>Thực hiện công</em> và <em>Truyền nhiệt</em>.",
          "<strong>3 hình thức truyền nhiệt:</strong><br/>• <em>Dẫn nhiệt:</em> chủ yếu ở chất rắn (kim loại dẫn nhiệt tốt nhất).<br/>• <em>Đối lưu:</em> hình thức truyền nhiệt chủ yếu ở chất lỏng và chất khí.<br/>• <em>Bức xạ nhiệt:</em> truyền nhiệt bằng tia nhiệt đi thẳng (truyền được cả trong chân không)."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 380 95\" width=\"360\" height=\"90\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"15\" y=\"20\" width=\"105\" height=\"55\" rx=\"8\" fill=\"#fee2e2\" stroke=\"#dc2626\"/>\n          <text x=\"67\" y=\"52\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\">Dẫn nhiệt (Rắn)</text>\n          <rect x=\"137\" y=\"20\" width=\"105\" height=\"55\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\"/>\n          <text x=\"189\" y=\"52\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\">Đối lưu (Lỏng/Khí)</text>\n          <rect x=\"259\" y=\"20\" width=\"105\" height=\"55\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\"/>\n          <text x=\"311\" y=\"52\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\">Bức xạ (Chân không)</text>\n        </svg>",
        "formulas": [
          "Nhiệt độ tăng $\\Rightarrow$ phân tử chuyển động nhanh hơn $\\Rightarrow$ nhiệt năng tăng."
        ],
        "realLife": "Nồi nấu làm bằng kim loại (dẫn nhiệt tốt), quai nồi bọc nhựa/gỗ (cách nhiệt); máy điều hòa lắp trên cao để tạo dòng đối lưu khí lạnh đi xuống.",
        "safetyNote": "Không chạm tay trần vào vật kim loại đang đun nóng; dùng găng tay cách nhiệt khi cầm xoong nồi.",
        "simpleExplain": "Nắng Mặt Trời truyền xuống Trái Đất qua khoảng không vũ trụ bằng Bức xạ nhiệt; đun nước trong ấm nóng đều nhờ Đối lưu; còn thìa inox để trong bát canh nóng lên nhờ Dẫn nhiệt!",
        "advancedAnalysis": "Vật có bề mặt xù xì, màu sẫm hấp thụ tia nhiệt tốt hơn vật có bề mặt nhẵn, sáng màu.",
        "quickCheck": {
          "question": "Hình thức truyền nhiệt nào có thể xảy ra được trong môi trường chân không?",
          "options": [
            "Bức xạ nhiệt",
            "Dẫn nhiệt",
            "Đối lưu",
            "Cả dẫn nhiệt và đối lưu"
          ],
          "answerIndex": 0,
          "explain": "Bức xạ nhiệt truyền bằng các tia nhiệt đi thẳng nên không cần môi trường vật chất."
        },
        "sgk": {
          "bai": [
            28
          ]
        }
      },
      {
        "id": "l-b29",
        "title": "Bài 29: Sự nở vì nhiệt",
        "sgk": {
          "bai": [
            29
          ]
        },
        "objectives": [
          "Nêu được các chất rắn, lỏng, khí nở ra khi nóng lên, co lại khi lạnh đi.",
          "Giải thích được một số hiện tượng và ứng dụng của sự nở vì nhiệt."
        ],
        "coreKnowledge": [
          "<strong>Sự nở vì nhiệt:</strong> hầu hết các chất nở ra khi nóng lên và co lại khi lạnh đi.",
          "<strong>So sánh:</strong> chất khí nở vì nhiệt nhiều nhất, chất lỏng nở ít hơn, chất rắn nở ít nhất; các chất rắn khác nhau nở vì nhiệt khác nhau.",
          "<strong>Ứng dụng và lưu ý:</strong> chừa khe hở ở chỗ nối đường ray, đầu cầu; nhiệt kế chất lỏng; băng kép (hai kim loại nở khác nhau) dùng đóng ngắt mạch điện trong bàn là, nồi cơm điện."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 618 110\" width=\"618\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Nóng lên</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#dc2626\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"231\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Nở ra</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#dc2626\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"387\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Lạnh đi</text><line x1=\"454\" y1=\"55\" x2=\"474\" y2=\"55\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"474,50 480,55 474,60\" fill=\"#dc2626\"/><rect x=\"478\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"543\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Co lại</text></svg>",
        "formulas": [],
        "realLife": "Đường ray xe lửa có khe hở nhỏ; dây điện mùa hè võng hơn mùa đông; quả bóng bàn bị móp thả vào nước nóng phồng lên.",
        "safetyNote": "Không đun nóng chai, lọ đậy kín; khí bên trong nở ra có thể làm vỡ chai gây nguy hiểm.",
        "simpleExplain": "Nóng thì nở, lạnh thì co. Khí nở nhiều nhất, rồi đến lỏng, rắn nở ít nhất.",
        "advancedAnalysis": "Khi sự nở vì nhiệt bị ngăn cản, vật có thể sinh ra lực rất lớn làm cong, vỡ kết cấu; vì vậy kĩ sư phải tính trước khe co giãn.",
        "quickCheck": {
          "question": "Vì sao chỗ nối hai thanh ray xe lửa phải để một khe hở nhỏ?",
          "options": [
            "Để ray có chỗ nở ra khi trời nóng mà không bị cong",
            "Để tiết kiệm sắt thép",
            "Để tàu chạy êm hơn",
            "Để nước mưa thoát nhanh"
          ],
          "answerIndex": 0,
          "explain": "Khi nóng lên, thanh ray dài ra; khe hở giúp ray nở mà không bị cong vênh."
        }
      }
    ]
  },
  {
    "id": "l-chx",
    "week": "Tự chọn",
    "title": "Ôn tập & mở rộng (ngoài chương trình KHTN 8)",
    "topicKey": "ngoai-ct",
    "description": "Nội dung không thuộc phần Vật lí KHTN 8 KNTT: tốc độ (KHTN 7), lực và ma sát, công – công suất – cơ năng (KHTN 9), nhiệt lượng và cân bằng nhiệt. Chỉ dùng để ôn tập hoặc mở rộng, không có trong đề kiểm tra lớp 8.",
    "lessons": [
      {
        "id": "l-x1",
        "title": "[Ôn tập KHTN 7] Chuyển động cơ học & Vận tốc",
        "objectives": [
          "Nhận biết chuyển động cơ học có tính tương đối (phụ thuộc vật làm mốc).",
          "Nắm vững công thức tính vận tốc $v = \\frac{s}{t}$, đổi đơn vị giữa $\\text{m/s}$ và $\\text{km/h}$."
        ],
        "coreKnowledge": [
          "<strong>Chuyển động cơ học:</strong> sự thay đổi vị trí của một vật theo thời gian so với vật khác (gọi là vật mốc).",
          "<strong>Vận tốc</strong> cho biết mức độ nhanh hay chậm của chuyển động, được xác định bằng quãng đường đi được trong một đơn vị thời gian.",
          "<strong>Vận tốc trung bình:</strong> $v_{\\text{tb}} = \\frac{s_1 + s_2 + \\dots}{t_1 + t_2 + \\dots}$ (KHÔNG lấy trung bình cộng hai vận tốc!)."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 380 95\" width=\"360\" height=\"90\" xmlns=\"http://www.w3.org/2000/svg\">\n          <line x1=\"25\" y1=\"65\" x2=\"355\" y2=\"65\" stroke=\"#475569\" stroke-width=\"2.5\"/>\n          <rect x=\"65\" y=\"38\" width=\"60\" height=\"24\" rx=\"5\" fill=\"#4f46e5\"/>\n          <circle cx=\"80\" cy=\"64\" r=\"6\" fill=\"#0f172a\"/><circle cx=\"110\" cy=\"64\" r=\"6\" fill=\"#0f172a\"/>\n          <path d=\"M135 50 L215 50\" stroke=\"#dc2626\" stroke-width=\"3\"/>\n          <polygon points=\"215,50 205,45 205,55\" fill=\"#dc2626\"/>\n          <text x=\"175\" y=\"40\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#dc2626\">v = s / t</text>\n          <text x=\"295\" y=\"54\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">1 m/s = 3.6 km/h</text>\n        </svg>",
        "formulas": [
          "Vận tốc: $v = \\frac{s}{t} \\Rightarrow s = v \\cdot t; \\quad t = \\frac{s}{v}$ ($s$: quãng đường [m hoặc km], $t$: thời gian [s hoặc h], $v$: vận tốc [m/s hoặc km/h]).",
          "Đổi đơn vị: $1\\text{ m/s} = 3.6\\text{ km/h}$; muốn đổi $\\text{km/h} \\rightarrow \\text{m/s}$ ta chia cho $3.6$."
        ],
        "realLife": "Đồng hồ tốc độ (tốc kế) trên xe máy, ô tô chỉ vận tốc tức thời theo đơn vị km/h; khi chạy xe qua khu dân cư phải tuân thủ biển báo giới hạn tốc độ.",
        "safetyNote": "Vận tốc càng lớn thì quãng đường phanh càng dài; khi đi xe đạp/xe điện không đi quá nhanh và giữ khoảng cách an toàn.",
        "simpleExplain": "Đứng trên tàu hỏa đang chạy, bạn ngồi yên so với toa tàu nhưng lại đang lao đi rất nhanh so với hàng cây bên đường — đó gọi là tính tương đối của chuyển động!",
        "advancedAnalysis": "Trên đồ thị quãng đường – thời gian ($s-t$), độ dốc của đường thẳng biểu diễn độ lớn của vận tốc: đường càng dốc thì vật đi càng nhanh.",
        "quickCheck": {
          "question": "Một người đi xe đạp quãng đường $18\\text{ km}$ trong $1.5\\text{ giờ}$. Vận tốc của người đó là:",
          "options": [
            "$12\\text{ km/h}$",
            "$27\\text{ km/h}$",
            "$12\\text{ m/s}$",
            "$9\\text{ km/h}$"
          ],
          "answerIndex": 0,
          "explain": "$v = \\frac{s}{t} = \\frac{18}{1.5} = 12\\text{ km/h}$."
        },
        "sgk": {
          "ngoaiChuongTrinh": true
        }
      },
      {
        "id": "l-x2",
        "title": "[Ôn tập KHTN 6–7] Biểu diễn Lực, Hai lực cân bằng, Quán tính & Lực ma sát",
        "objectives": [
          "Biết biểu diễn lực bằng một mũi tên (vectơ) với 4 yếu tố: gốc, phương, chiều và độ lớn.",
          "Hiểu tác dụng của hai lực cân bằng, quán tính và các loại lực ma sát (trượt, lăn, nghỉ)."
        ],
        "coreKnowledge": [
          "<strong>Biểu diễn lực $\\vec{F}$:</strong> Gốc tại điểm đặt lực; phương và chiều trùng với phương chiều của lực; độ dài biểu thị cường độ theo tỉ xích (đơn vị Niutơn, ký hiệu $\\text{N}$).",
          "<strong>Quán tính:</strong> Mọi vật đều có xu hướng bảo toàn vận tốc (cả về hướng và độ lớn) nên không thể thay đổi vận tốc đột ngột.",
          "<strong>Lực ma sát:</strong> Ma sát trượt (phanh xe), Ma sát lăn (bánh xe lăn), Ma sát nghỉ (giữ vật đứng yên trên mặt nghiêng)."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 380 95\" width=\"360\" height=\"90\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"60\" y=\"30\" width=\"60\" height=\"40\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n          <circle cx=\"90\" cy=\"50\" r=\"4\" fill=\"#dc2626\"/>\n          <line x1=\"90\" y1=\"50\" x2=\"220\" y2=\"50\" stroke=\"#dc2626\" stroke-width=\"3\"/>\n          <polygon points=\"220,50 208,44 208,56\" fill=\"#dc2626\"/>\n          <text x=\"165\" y=\"38\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#dc2626\">F = 30 N</text>\n          <text x=\"295\" y=\"54\" text-anchor=\"middle\" font-size=\"12\" fill=\"#334155\">Tỉ xích: 1 cm = 10 N</text>\n        </svg>",
        "formulas": [
          "Trọng lượng của vật: $P = 10 \\cdot m$ ($m$: khối lượng [kg], $P$: trọng lượng [N]).",
          "Hai lực cân bằng: cùng đặt lên 1 vật, cùng độ lớn, cùng phương nhưng NGƯỢC CHIỀU → vật đang đứng yên sẽ tiếp tục đứng yên, đang chuyển động sẽ chuyển động thẳng đều."
        ],
        "realLife": "Khi xe buýt phanh gấp, hành khách bị chúi người về phía trước do quán tính; đế giày và lốp xe có khía rãnh để tăng ma sát nghỉ/trượt chống trơn trượt.",
        "safetyNote": "Luôn thắt dây an toàn khi ngồi ô tô để tránh chấn thương do quán tính khi phanh gấp; không chạy nhanh trên sàn ướt (ma sát giảm mạnh).",
        "simpleExplain": "Quán tính giống như 'tính lười thay đổi': xe đang đứng yên mà phóng vụt đi thì bạn ngã ngửa ra sau; xe đang chạy mà phanh kít thì bạn lao về phía trước!",
        "advancedAnalysis": "Lực ma sát vừa có hại (mài mòn ổ trục → dùng vòng bi biến ma sát trượt thành ma sát lăn để giảm lực cản) vừa có lợi (giúp người đi bộ, xe lăn bánh không bị trượt).",
        "quickCheck": {
          "question": "Khi ô tô đang chạy thẳng đều bỗng rẽ ngoặt sang phải, người ngồi trên xe có xu hướng nghiêng về phía nào do quán tính?",
          "options": [
            "Nghiêng sang bên trái",
            "Nghiêng sang bên phải",
            "Không nghiêng",
            "Ngã về phía trước"
          ],
          "answerIndex": 0,
          "explain": "Theo quán tính, người vẫn giữ hướng chuyển động thẳng cũ nên bị nghiêng sang bên trái so với xe rẽ phải."
        },
        "sgk": {
          "ngoaiChuongTrinh": true
        }
      },
      {
        "id": "l-x3",
        "title": "[Mở rộng KHTN 9] Công cơ học, Định luật về Công & Công suất",
        "objectives": [
          "Hiểu khi nào có công cơ học và tính được công $A = F \\cdot s$.",
          "Vận dụng Định luật về công và tính công suất $\\mathcal{P} = \\frac{A}{t}$."
        ],
        "coreKnowledge": [
          "<strong>Công cơ học:</strong> Chỉ có công cơ học khi có lực tác dụng vào vật VÀ làm cho vật chuyển dời theo phương không vuông góc với phương của lực.",
          "<strong>Định luật về công:</strong> Không một máy cơ đơn giản nào cho ta lợi về công; được lợi bao nhiêu lần về lực thì thiệt bấy nhiêu lần về đường đi.",
          "<strong>Công suất:</strong> Công thực hiện được trong một đơn vị thời gian (đo bằng Oát, ký hiệu $\\text{W}$)."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 360 95\" width=\"340\" height=\"90\" xmlns=\"http://www.w3.org/2000/svg\">\n          <polygon points=\"40,75 210,75 210,25\" fill=\"#e0e7ff\" stroke=\"#4f46e5\" stroke-width=\"2\"/>\n          <text x=\"140\" y=\"65\" font-size=\"11\" font-weight=\"bold\" fill=\"#3730a3\">Mặt phẳng nghiêng</text>\n          <text x=\"285\" y=\"45\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#1e3a8a\">A = F · s (J)</text>\n          <text x=\"285\" y=\"68\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#dc2626\">P = A / t (W)</text>\n        </svg>",
        "formulas": [
          "Công cơ học: $A = F \\cdot s$ ($F$: lực [N], $s$: quãng đường dịch chuyển theo hướng lực [m], $A$: công [Jun, J]).",
          "Công suất: $\\mathcal{P} = \\frac{A}{t}$ ($t$: thời gian [s], $\\mathcal{P}$: công suất [W], $1\\text{ kW} = 1000\\text{ W}$)."
        ],
        "realLife": "Đẩy xe hàng lên dốc thoai thoải (mặt phẳng nghiêng) cần lực nhỏ hơn nhấc thẳng đứng nhưng quãng đường đi dài hơn, nên tổng công vẫn như nhau.",
        "safetyNote": "Khi nâng vật nặng, sử dụng ròng rọc hoặc mặt phẳng nghiêng đúng kỹ thuật để tránh chấn thương cột sống do quá sức.",
        "simpleExplain": "Nếu bạn đẩy bức tường bê tông suốt 1 tiếng mà tường không nhúc nhích ($s = 0$), thì dù rất mệt nhưng công cơ học $A = F \\cdot 0 = 0\\text{ J}$! Còn công suất giống như tốc độ làm việc nhanh hay chậm.",
        "advancedAnalysis": "Công suất còn có thể tính nhanh theo công thức $\\mathcal{P} = \\frac{F \\cdot s}{t} = F \\cdot v$ khi vật chuyển động đều với vận tốc $v$.",
        "quickCheck": {
          "question": "Một cần cẩu thực hiện một công $60\\,000\\text{ J}$ để nâng kiện hàng lên cao trong $20\\text{ giây}$. Công suất của cần cẩu là:",
          "options": [
            "$3\\,000\\text{ W}$ ($3\\text{ kW}$)",
            "$1\\,200\\,000\\text{ W}$",
            "$300\\text{ W}$",
            "$6\\,000\\text{ W}$"
          ],
          "answerIndex": 0,
          "explain": "$\\mathcal{P} = \\frac{A}{t} = \\frac{60\\,000}{20} = 3\\,000\\text{ W} = 3\\text{ kW}$."
        },
        "sgk": {
          "ngoaiChuongTrinh": true
        }
      },
      {
        "id": "l-x4",
        "title": "[Mở rộng KHTN 9] Cơ năng (Động năng, Thế năng) & Chuyển hóa năng lượng",
        "objectives": [
          "Phân biệt thế năng trọng trường, thế năng đàn hồi và động năng.",
          "Giải thích được sự chuyển hóa qua lại giữa động năng và thế năng trong các hiện tượng thực tế."
        ],
        "coreKnowledge": [
          "<strong>Thế năng trọng trường:</strong> phụ thuộc vào khối lượng $m$ và độ cao $h$ của vật so với mốc chọn.",
          "<strong>Thế năng đàn hồi:</strong> phụ thuộc vào độ biến dạng đàn hồi (lò xo bị nén/giãn, dây cung kéo căng).",
          "<strong>Động năng:</strong> cơ năng có được do vật đang chuyển động, phụ thuộc vào khối lượng $m$ và vận tốc $v$.",
          "<strong>Bảo toàn cơ năng:</strong> Động năng và thế năng có thể chuyển hóa qua lại cho nhau."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 360 100\" width=\"340\" height=\"95\" xmlns=\"http://www.w3.org/2000/svg\">\n          <path d=\"M50 25 Q180 110 310 25\" fill=\"none\" stroke=\"#4f46e5\" stroke-width=\"2.5\"/>\n          <circle cx=\"50\" cy=\"25\" r=\"8\" fill=\"#dc2626\"/>\n          <circle cx=\"180\" cy=\"68\" r=\"8\" fill=\"#16a34a\"/>\n          <text x=\"65\" y=\"20\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">Thế năng max</text>\n          <text x=\"180\" y=\"90\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#16a34a\">Động năng max</text>\n        </svg>",
        "formulas": [
          "Tổng cơ năng: $W = W_{\\text{đ}} + W_{\\text{t}}$ (trong điều kiện bỏ qua ma sát, cơ năng được bảo toàn)."
        ],
        "realLife": "Thủy điện tích nước trên đập cao (thế năng) cho chảy xuống làm quay tua-bin (động năng) rồi phát ra điện năng.",
        "safetyNote": "Không đứng dưới vật nặng treo trên cao vì vật có thế năng lớn, nếu rơi xuống sẽ chuyển hóa thành động năng gây nguy hiểm.",
        "simpleExplain": "Quả bóng ở trên cao có 'năng lượng dự trữ' (thế năng). Khi thả rơi xuống, độ cao giảm nhưng tốc độ tăng — thế năng đã biến thành động năng!",
        "advancedAnalysis": "Khi có lực ma sát, một phần cơ năng chuyển hóa thành nhiệt năng làm vật nóng lên.",
        "quickCheck": {
          "question": "Khi một quả bóng được ném thẳng đứng lên cao (trong giai đoạn đang bay lên), năng lượng chuyển hóa như thế nào?",
          "options": [
            "Động năng giảm dần, Thế năng trọng trường tăng dần",
            "Động năng tăng dần, Thế năng giảm dần",
            "Cả hai cùng tăng",
            "Không có sự chuyển hóa"
          ],
          "answerIndex": 0,
          "explain": "Khi bay lên cao, vận tốc giảm (động năng giảm) và độ cao tăng (thế năng tăng)."
        },
        "sgk": {
          "ngoaiChuongTrinh": true
        }
      },
      {
        "id": "l-x5",
        "title": "[Mở rộng – không có bài riêng trong KHTN 8] Công thức Nhiệt lượng, Cân bằng nhiệt & Thực hành đo đạc",
        "objectives": [
          "Vận dụng công thức $Q = m \\cdot c \\cdot \\Delta t$ và phương trình cân bằng nhiệt $Q_{\\text{tỏa}} = Q_{\\text{thu}}$.",
          "Biết cách đo lực, đo vận tốc, đo nhiệt độ và đánh giá sai số trong thực hành."
        ],
        "coreKnowledge": [
          "<strong>Nhiệt lượng vật thu vào để nóng lên:</strong> $Q = m \\cdot c \\cdot \\Delta t = m \\cdot c \\cdot (t_2 - t_1)$.",
          "<strong>Phương trình cân bằng nhiệt:</strong> Khi hai vật trao đổi nhiệt với nhau trong hệ cô lập: $Q_{\\text{tỏa ra}} = Q_{\\text{thu vào}}$.",
          "<strong>Kỹ năng thực hành:</strong> Đo nhiều lần (3–5 lần) rồi tính giá trị trung bình $\\bar{x} = \\frac{x_1+x_2+\\dots+x_n}{n}$ để giảm sai số ngẫu nhiên; đọc kết quả vuông góc với vạch chia."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 380 95\" width=\"360\" height=\"90\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"25\" y=\"20\" width=\"150\" height=\"55\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\"/>\n          <text x=\"100\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\">Q = m · c · Δt (J)</text>\n          <rect x=\"200\" y=\"20\" width=\"155\" height=\"55\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\"/>\n          <text x=\"277\" y=\"52\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\">Q_tỏa = Q_thu</text>\n        </svg>",
        "formulas": [
          "Nhiệt lượng: $Q = m \\cdot c \\cdot \\Delta t$ ($m$: khối lượng [kg], $c$: nhiệt dung riêng [J/kg.K], $\\Delta t$: độ tăng/giảm nhiệt độ [$^\\circ\\text{C}$ hoặc K]). Với nước: $c_{\\text{nước}} = 4200\\text{ J/kg.K}$.",
          "Năng suất tỏa nhiệt nhiên liệu: $Q = q \\cdot m$ ($q$: năng suất tỏa nhiệt [J/kg])."
        ],
        "realLife": "Pha nước ấm để tắm: trộn nước nóng và nước lạnh, nước nóng tỏa nhiệt, nước lạnh thu nhiệt cho đến khi đạt nhiệt độ cân bằng dễ chịu.",
        "safetyNote": "Không dùng nhiệt kế thủy ngân làm vỡ; khi đo nhiệt độ nước sôi, cẩn thận tránh bỏng hơi nước.",
        "simpleExplain": "Nhiệt dung riêng $c$ giống như 'độ lì' trước nhiệt độ: nước có $c = 4200$ rất lớn nên nóng lên chậm và nguội đi cũng chậm, giúp điều hòa khí hậu Trái Đất!",
        "advancedAnalysis": "Trong thực tế, một phần nhiệt lượng tỏa ra bị thất thoát ra môi trường nên hiệu suất đun nóng $H = \\frac{Q_{\\text{ích}}}{Q_{\\text{toàn phần}}} \\cdot 100\\% < 100\\%$.",
        "quickCheck": {
          "question": "Nhiệt lượng cần thiết để đun nóng $2\\text{ kg}$ nước ($c = 4200\\text{ J/kg.K}$) từ $20^\\circ\\text{C}$ lên $70^\\circ\\text{C}$ là:",
          "options": [
            "$420\\,000\\text{ J}$ ($420\\text{ kJ}$)",
            "$42\\,000\\text{ J}$",
            "$588\\,000\\text{ J}$",
            "$168\\,000\\text{ J}$"
          ],
          "answerIndex": 0,
          "explain": "$Q = m \\cdot c \\cdot \\Delta t = 2 \\cdot 4200 \\cdot (70 - 20) = 420\\,000\\text{ J} = 420\\text{ kJ}$."
        },
        "sgk": {
          "ngoaiChuongTrinh": true
        }
      }
    ]
  }
];
