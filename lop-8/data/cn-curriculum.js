// Công nghệ 8 KNTT – 5 chương theo SGK (Bài 1–20). Trường sgk.bai = số bài SGK được phủ.
window.CN8_DATA = window.CN8_DATA || {};

window.CN8_DATA.curriculum = [
  {
    "id": "cn-ch1",
    "week": "Tuần 1 – 7",
    "title": "Chương I: Vẽ kĩ thuật",
    "topicKey": "ve-ki-thuat",
    "description": "Tiêu chuẩn bản vẽ, hình chiếu vuông góc, bản vẽ chi tiết, bản vẽ lắp và bản vẽ nhà (SGK Bài 1–5).",
    "lessons": [
      {
        "id": "cn-b1",
        "title": "Bài 1–2: Một số tiêu chuẩn trình bày bản vẽ kĩ thuật & Hình chiếu vuông góc",
        "objectives": [
          "Nắm được 5 khổ giấy chính (A0, A1, A2, A3, A4), tỉ lệ thu nhỏ/nguyên hình/phóng to và các loại nét vẽ cơ bản.",
          "Hiểu phương pháp chiếu góc thứ nhất và vị trí 3 hình chiếu: Đứng (trước), Bằng (trên xuống, đặt dưới), Cạnh (trái sang, đặt phải)."
        ],
        "coreKnowledge": [
          "<strong>Khổ giấy:</strong> A4 ($210 \\times 297\\text{ mm}$) nhỏ nhất trong 5 khổ; mỗi khổ lớn hơn có diện tích gấp đôi khổ liền sau ($A0 = 2 A1 = 4 A2 = 8 A3 = 16 A4$).",
          "<strong>Các nét vẽ:</strong> Nét liền đậm (cạnh thấy, đường bao thấy), Nét đứt mảnh (cạnh khuất), Nét gạch dài chấm mảnh (đường tâm, trục đối xứng), Nét liền mảnh (đường kích thước, gióng).",
          "<strong>3 Hình chiếu vuông góc:</strong> Hình chiếu đứng (từ trước tới), Hình chiếu bằng (từ trên xuống, nằm ngay dưới hình chiếu đứng), Hình chiếu cạnh (từ trái sang, nằm bên phải hình chiếu đứng)."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 360 110\" width=\"340\" height=\"104\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"40\" y=\"15\" width=\"75\" height=\"38\" fill=\"#fed7aa\" stroke=\"#c2410c\" stroke-width=\"2\"/>\n          <text x=\"77\" y=\"38\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#9a3412\">HC Đứng</text>\n          <rect x=\"40\" y=\"62\" width=\"75\" height=\"32\" fill=\"#bbf7d0\" stroke=\"#15803d\" stroke-width=\"2\"/>\n          <text x=\"77\" y=\"82\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#166534\">HC Bằng</text>\n          <rect x=\"130\" y=\"15\" width=\"52\" height=\"38\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n          <text x=\"156\" y=\"38\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#1e40af\">HC Cạnh</text>\n          <text x=\"270\" y=\"35\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#334155\">Tỉ lệ 1:1 (Nguyên hình)</text>\n          <text x=\"270\" y=\"55\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#334155\">1:2 (Thu nhỏ) • 2:1 (Phóng to)</text>\n          <text x=\"270\" y=\"75\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#c2410c\">A4: 210 × 297 mm</text>\n        </svg>",
        "realLife": "Kĩ sư dùng bản vẽ chi tiết để gia công đúng kích thước ốc vít, và kiến trúc sư dùng bản vẽ nhà (mặt bằng, mặt đứng, mặt cắt) để thi công xây dựng.",
        "simpleExplain": "Hãy tưởng tượng bạn chiếu đèn pin vào một cái hộp từ 3 phía (trước, trên, trái) rồi in bóng lên tường — 3 cái bóng đó chính là 3 hình chiếu vuông góc!",
        "advancedAnalysis": "Quy ước trình tự đọc bản vẽ chi tiết: Khung tên → Hình biểu diễn → Kích thước → Yêu cầu kĩ thuật.",
        "quickCheck": {
          "question": "Trong phương pháp chiếu góc thứ nhất, hình chiếu BẰNG được đặt ở vị trí nào so với hình chiếu ĐỨNG?",
          "options": [
            "Ngay phía dưới hình chiếu đứng",
            "Bên phải hình chiếu đứng",
            "Bên trái hình chiếu đứng",
            "Phía trên hình chiếu đứng"
          ],
          "answerIndex": 0,
          "explain": "Hình chiếu bằng đặt ngay dưới hình chiếu đứng; hình chiếu cạnh đặt bên phải hình chiếu đứng."
        },
        "sgk": {
          "bai": [
            1,
            2
          ]
        }
      },
      {
        "id": "cn-b2",
        "title": "Bài 3–5: Bản vẽ chi tiết, Bản vẽ lắp & Bản vẽ nhà",
        "objectives": [
          "Phân biệt công dụng và nội dung của bản vẽ chi tiết, bản vẽ lắp và bản vẽ nhà.",
          "Đọc được các kí hiệu quy ước thông dụng trong bản vẽ nhà (cửa đi, cửa sổ, cầu thang)."
        ],
        "coreKnowledge": [
          "<strong>Bản vẽ chi tiết:</strong> Dùng để chế tạo và kiểm tra một chi tiết máy riêng lẻ (gồm hình biểu diễn, kích thước, yêu cầu kĩ thuật, khung tên).",
          "<strong>Bản vẽ lắp:</strong> Diễn tả hình dạng, kết cấu và vị trí tương quan của một nhóm chi tiết lắp với nhau (có thêm <em>bảng kê</em> tên chi tiết, số lượng, vật liệu).",
          "<strong>Bản vẽ nhà:</strong> Gồm mặt bằng (quan trọng nhất, thể hiện vị trí tường, cửa, phòng), mặt đứng (hình dáng bên ngoài) và mặt cắt (chiều cao tầng, mái)."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 360 90\" width=\"340\" height=\"86\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"15\" y=\"18\" width=\"100\" height=\"54\" rx=\"8\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"2\"/>\n          <text x=\"65\" y=\"42\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#9a3412\">BV Chi tiết</text>\n          <text x=\"65\" y=\"58\" text-anchor=\"middle\" font-size=\"9\" fill=\"#c2410c\">Chế tạo 1 chi tiết</text>\n          <rect x=\"130\" y=\"18\" width=\"100\" height=\"54\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n          <text x=\"180\" y=\"42\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#1e40af\">BV Lắp</text>\n          <text x=\"180\" y=\"58\" text-anchor=\"middle\" font-size=\"9\" fill=\"#1d4ed8\">Có Bảng kê lắp ráp</text>\n          <rect x=\"245\" y=\"18\" width=\"100\" height=\"54\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n          <text x=\"295\" y=\"42\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#166534\">BV Nhà</text>\n          <text x=\"295\" y=\"58\" text-anchor=\"middle\" font-size=\"9\" fill=\"#15803d\">Mặt bằng, đứng, cắt</text>\n        </svg>",
        "realLife": "Tờ hướng dẫn lắp ráp kệ sách hoặc mô hình LEGO chính là dạng đơn giản của bản vẽ lắp có bảng kê.",
        "simpleExplain": "Bản vẽ chi tiết giống như công thức làm từng viên gạch; bản vẽ lắp là sơ đồ ghép các bộ phận thành cái xe; bản vẽ nhà là sơ đồ thiết kế ngôi nhà.",
        "advancedAnalysis": "Trên mặt bằng ngôi nhà, cửa đi được vẽ bằng nét cung tròn biểu diễn hướng mở cánh cửa.",
        "quickCheck": {
          "question": "Nội dung nào chỉ có ở bản vẽ lắp mà không có ở bản vẽ chi tiết?",
          "options": [
            "Bảng kê các chi tiết",
            "Khung tên",
            "Kích thước chung",
            "Hình biểu diễn"
          ],
          "answerIndex": 0,
          "explain": "Bản vẽ lắp có thêm bảng kê để liệt kê số thứ tự, tên gọi, số lượng và vật liệu từng chi tiết."
        },
        "sgk": {
          "bai": [
            3,
            4,
            5
          ]
        }
      }
    ]
  },
  {
    "id": "cn-ch2",
    "week": "Tuần 8 – 15",
    "title": "Chương II: Cơ khí",
    "topicKey": "co-khi",
    "description": "Vật liệu cơ khí, truyền và biến đổi chuyển động, gia công cơ khí bằng tay, ngành nghề cơ khí và dự án gia công (SGK Bài 6–10).",
    "lessons": [
      {
        "id": "cn-b3",
        "title": "Bài 6: Vật liệu cơ khí",
        "sgk": {
          "bai": [
            6
          ]
        },
        "objectives": [
          "Phân biệt kim loại đen (gang, thép – chứa sắt và cacbon), kim loại màu (đồng, nhôm) và vật liệu phi kim (nhựa, cao su).",
          "Nhận biết tính chất cơ bản và ứng dụng của từng nhóm vật liệu trong đời sống, sản xuất."
        ],
        "coreKnowledge": [
          "<strong>Kim loại đen:</strong> Chủ yếu gồm sắt (Fe) và cacbon (C). <em>Thép</em> ($C \\le 2{,}14\\%$) dẻo dai, cứng; <em>Gang</em> ($C > 2{,}14\\%$) cứng nhưng giòn.",
          "<strong>Kim loại màu:</strong> Đồng (dẫn điện, nhiệt tốt), Nhôm (nhẹ, chống ăn mòn).",
          "<strong>Phi kim:</strong> Chất dẻo (nhẹ, cách điện), Cao su (đàn hồi tốt)."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 360 85\" width=\"340\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"15\" y=\"18\" width=\"105\" height=\"48\" rx=\"8\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/>\n          <text x=\"67\" y=\"40\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">Kim loại đen</text>\n          <text x=\"67\" y=\"55\" text-anchor=\"middle\" font-size=\"9\" fill=\"#334155\">Thép (≤2,14%C), Gang</text>\n          <rect x=\"130\" y=\"18\" width=\"105\" height=\"48\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n          <text x=\"182\" y=\"40\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#92400e\">Kim loại màu</text>\n          <text x=\"182\" y=\"55\" text-anchor=\"middle\" font-size=\"9\" fill=\"#b45309\">Đồng, Nhôm, Hợp kim</text>\n          <rect x=\"245\" y=\"18\" width=\"100\" height=\"48\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n          <text x=\"295\" y=\"40\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#166534\">Phi kim loại</text>\n          <text x=\"295\" y=\"55\" text-anchor=\"middle\" font-size=\"9\" fill=\"#15803d\">Nhựa, Cao su</text>\n        </svg>",
        "realLife": "Khung xe đạp làm bằng thép hoặc hợp kim nhôm cho nhẹ và bền; dây điện lõi đồng vỏ nhựa PVC.",
        "simpleExplain": "Vật liệu cơ khí chia làm hai nhóm lớn: kim loại (kim loại đen có sắt, kim loại màu không có sắt) và phi kim loại (chất dẻo, cao su). Chọn vật liệu theo yêu cầu: cần cứng chắc dùng thép, cần nhẹ dùng nhôm, cần cách điện dùng nhựa.",
        "advancedAnalysis": "Hàm lượng cacbon quyết định tính chất kim loại đen: cacbon càng nhiều thì càng cứng nhưng càng giòn, vì vậy gang đúc được nhưng khó rèn, còn thép dẻo dai hơn nên dùng làm kết cấu chịu lực.",
        "quickCheck": {
          "question": "Tiêu chí phân biệt giữa thép và gang trong nhóm kim loại đen là:",
          "options": [
            "Tỉ lệ phần trăm cacbon (Thép ≤ 2,14%, Gang > 2,14%)",
            "Màu sắc của dây đồng",
            "Tính đàn hồi của cao su",
            "Độ dẫn điện của nhựa"
          ],
          "answerIndex": 0,
          "explain": "Thép có hàm lượng cacbon $\\le 2{,}14\\%$, gang có hàm lượng cacbon $> 2{,}14\\%$."
        }
      },
      {
        "id": "cn-b4",
        "title": "Bài 7: Truyền và biến đổi chuyển động",
        "objectives": [
          "Tính được tỉ số truyền $i$ của bộ truyền động đai và bộ truyền động ăn khớp (bánh răng, xích).",
          "Phân biệt cơ cấu biến đổi chuyển động (tay quay – con trượt, tay quay – thanh lắc)."
        ],
        "coreKnowledge": [
          "<strong>Tỉ số truyền $i$:</strong> $i = \\frac{n_{bd}}{n_d} = \\frac{n_2}{n_1} = \\frac{D_1}{D_2} = \\frac{Z_1}{Z_2}$ ($n_1, D_1, Z_1$: bánh dẫn; $n_2, D_2, Z_2$: bánh bị dẫn).",
          "<strong>Nhận xét:</strong> Nếu $D_1 > D_2$ (hoặc $Z_1 > Z_2$) thì $i > 1$, bánh bị dẫn quay nhanh hơn bánh dẫn (ví dụ đĩa–líp xe đạp).",
          "<strong>Biến đổi chuyển động:</strong> Cơ cấu <em>tay quay – con trượt</em> biến quay tròn thành tịnh tiến (máy khâu, động cơ); <em>tay quay – thanh lắc</em> biến quay tròn thành lắc qua lại."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 360 85\" width=\"340\" height=\"80\" xmlns=\"http://www.w3.org/2000/svg\">\n          <circle cx=\"75\" cy=\"45\" r=\"24\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"2.5\"/>\n          <circle cx=\"185\" cy=\"45\" r=\"14\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"2.5\"/>\n          <line x1=\"75\" y1=\"21\" x2=\"185\" y2=\"31\" stroke=\"#334155\" stroke-width=\"2\"/>\n          <line x1=\"75\" y1=\"69\" x2=\"185\" y2=\"59\" stroke=\"#334155\" stroke-width=\"2\"/>\n          <text x=\"75\" y=\"49\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#9a3412\">D1 (Z1)</text>\n          <text x=\"185\" y=\"49\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"bold\" fill=\"#9a3412\">D2</text>\n          <text x=\"285\" y=\"40\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#c2410c\">i = n2/n1 = D1/D2</text>\n          <text x=\"285\" y=\"58\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">Z1 · n1 = Z2 · n2</text>\n        </svg>",
        "realLife": "Đĩa xe đạp ($Z_1 = 48$ răng) kéo líp ($Z_2 = 16$ răng) có $i = 48/16 = 3$, nghĩa là đạp 1 vòng đĩa thì bánh sau quay 3 vòng!",
        "simpleExplain": "Bánh răng to kéo bánh răng nhỏ thì bánh nhỏ quay tít nhanh hơn (giống đĩa xe đạp kéo líp). Ngược lại bánh nhỏ kéo bánh to thì quay chậm hơn nhưng khỏe hơn.",
        "advancedAnalysis": "Truyền động ma sát (đai) chạy êm và phòng quá tải nhờ trượt nhưng tỉ số truyền không tuyệt đối; truyền động ăn khớp (xích, bánh răng) giữ tỉ số truyền chính xác.",
        "quickCheck": {
          "question": "Một bộ truyền động bánh răng có bánh dẫn $Z_1 = 60$ răng quay $100\\text{ vòng/phút}$, bánh bị dẫn có $Z_2 = 20$ răng. Tốc độ quay của bánh bị dẫn là:",
          "options": [
            "300 vòng/phút",
            "33,3 vòng/phút",
            "120 vòng/phút",
            "600 vòng/phút"
          ],
          "answerIndex": 0,
          "explain": "$i = \\frac{Z_1}{Z_2} = \\frac{60}{20} = 3 \\Rightarrow n_2 = 3 \\times 100 = 300\\text{ vòng/phút}$."
        },
        "sgk": {
          "bai": [
            7
          ]
        }
      },
      {
        "id": "cn-b8g",
        "title": "Bài 8: Gia công cơ khí bằng tay",
        "sgk": {
          "bai": [
            8
          ]
        },
        "objectives": [
          "Biết công dụng và an toàn khi sử dụng búa, cưa, đục, dũa, thước cặp.",
          "Thực hiện đúng quy trình lấy dấu, cưa, đục, dũa và tuân thủ an toàn lao động."
        ],
        "coreKnowledge": [
          "<strong>Gia công cầm tay:</strong> Lấy dấu (vạch dấu) → Cưa kim loại → Đục → Dũa làm phẳng/nhẵn.",
          "<strong>Dụng cụ đo và vạch dấu:</strong> thước lá, thước cặp, mũi vạch, chấm dấu, compa.",
          "<strong>An toàn khi gia công:</strong> kẹp chặt phôi trên ê tô; cán dụng cụ phải chắc chắn; không dùng tay gạt hoặc miệng thổi phoi; đeo kính và găng tay bảo hộ."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 618 110\" width=\"618\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Lấy dấu</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#c2410c\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#c2410c\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"231\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Cưa</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#c2410c\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#c2410c\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"387\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Đục</text><line x1=\"454\" y1=\"55\" x2=\"474\" y2=\"55\" stroke=\"#c2410c\" stroke-width=\"2\"/><polygon points=\"474,50 480,55 474,60\" fill=\"#c2410c\"/><rect x=\"478\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"543\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Dũa</text></svg>",
        "realLife": "Thợ nguội sửa chữa khóa cửa, làm bản lề, giũa chìa khóa đều dùng các thao tác lấy dấu, cưa, đục, dũa.",
        "simpleExplain": "Muốn làm một chi tiết bằng tay: đánh dấu đường cần cắt, cưa theo vạch, đục bỏ phần thừa rồi dũa cho phẳng, nhẵn. Làm chậm, đúng tư thế và luôn kẹp chắc vật.",
        "advancedAnalysis": "Răng dũa và răng cưa chỉ cắt khi đẩy về phía trước; khi kéo về cần nhấc nhẹ hoặc giảm lực để không mòn răng và giữ đường gia công thẳng.",
        "quickCheck": {
          "question": "Khi dũa kim loại, lực cắt chính được tạo ra ở hành trình nào?",
          "options": [
            "Khi đẩy dũa về phía trước",
            "Khi kéo dũa về phía sau",
            "Cả khi đẩy và khi kéo như nhau",
            "Không ở hành trình nào"
          ],
          "answerIndex": 0,
          "explain": "Răng dũa hướng về phía trước nên chỉ cắt khi đẩy; khi kéo về chỉ cần giữ nhẹ tay."
        }
      },
      {
        "id": "cn-b9",
        "title": "Bài 9–10: Ngành nghề trong lĩnh vực cơ khí & Dự án: Gia công chi tiết bằng dụng cụ cầm tay",
        "sgk": {
          "bai": [
            9,
            10
          ]
        },
        "objectives": [
          "Kể tên được một số ngành nghề trong lĩnh vực cơ khí và nhận biết phẩm chất, năng lực cần có.",
          "Vận dụng quy trình gia công cầm tay để làm một chi tiết đơn giản theo bản vẽ và tự đánh giá sản phẩm."
        ],
        "coreKnowledge": [
          "<strong>Kĩ sư cơ khí:</strong> nghiên cứu, thiết kế, chỉ đạo chế tạo, lắp đặt và bảo trì máy móc, thiết bị.",
          "<strong>Kĩ thuật viên cơ khí:</strong> hỗ trợ kĩ sư; vận hành, kiểm tra, bảo dưỡng máy và quy trình sản xuất.",
          "<strong>Thợ cơ khí:</strong> trực tiếp gia công, lắp ráp, sửa chữa chi tiết máy (thợ nguội, thợ tiện, thợ hàn…).",
          "<strong>Các bước làm dự án gia công:</strong> đọc bản vẽ chi tiết → chuẩn bị vật liệu, dụng cụ → lấy dấu → cưa, đục, dũa theo kích thước → kiểm tra, hoàn thiện → đánh giá sản phẩm theo tiêu chí (đúng kích thước, bề mặt phẳng nhẵn, an toàn)."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 774 110\" width=\"640\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Đọc bản vẽ</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#c2410c\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#c2410c\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"231\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Chuẩn bị</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#c2410c\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#c2410c\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"387\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Gia công</text><line x1=\"454\" y1=\"55\" x2=\"474\" y2=\"55\" stroke=\"#c2410c\" stroke-width=\"2\"/><polygon points=\"474,50 480,55 474,60\" fill=\"#c2410c\"/><rect x=\"478\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"543\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Kiểm tra</text><line x1=\"610\" y1=\"55\" x2=\"630\" y2=\"55\" stroke=\"#c2410c\" stroke-width=\"2\"/><polygon points=\"630,50 636,55 630,60\" fill=\"#c2410c\"/><rect x=\"634\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#c2410c\" stroke-width=\"2\"/><text x=\"699\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Đánh giá</text></svg>",
        "realLife": "Các trường nghề, nhà máy ô tô, xưởng sửa chữa máy nông nghiệp luôn cần kĩ sư, kĩ thuật viên và thợ cơ khí lành nghề.",
        "simpleExplain": "Bài 9 giúp em biết ai làm việc gì trong ngành cơ khí; Bài 10 cho em tự tay làm một sản phẩm nhỏ để trải nghiệm công việc đó.",
        "advancedAnalysis": "Người làm nghề cơ khí cần tính cẩn thận, kiên nhẫn, chính xác và ý thức an toàn lao động; kĩ sư còn cần năng lực tính toán, thiết kế và sử dụng phần mềm vẽ kĩ thuật.",
        "quickCheck": {
          "question": "Người trực tiếp gia công, lắp ráp và sửa chữa chi tiết máy trong xưởng là:",
          "options": [
            "Thợ cơ khí",
            "Kiến trúc sư",
            "Kĩ sư phần mềm",
            "Nhà thiết kế thời trang"
          ],
          "answerIndex": 0,
          "explain": "Thợ cơ khí là người trực tiếp gia công, lắp ráp, sửa chữa; kĩ sư cơ khí lo thiết kế và chỉ đạo kĩ thuật."
        }
      }
    ]
  },
  {
    "id": "cn-ch3",
    "week": "Tuần 16 – 19",
    "title": "Chương III: An toàn điện",
    "topicKey": "an-toan-dien",
    "description": "Tai nạn điện, biện pháp an toàn điện, sơ cứu người bị tai nạn điện (SGK Bài 11–13).",
    "lessons": [
      {
        "id": "cn-b5",
        "title": "Bài 11–13: Tai nạn điện, Biện pháp an toàn điện & Sơ cứu người bị tai nạn điện",
        "objectives": [
          "Nhận biết nguyên nhân gây tai nạn điện và các biện pháp an toàn khi sử dụng, sửa chữa điện.",
          "Nắm vững quy trình tách nạn nhân khỏi nguồn điện an toàn và sơ cứu ban đầu."
        ],
        "coreKnowledge": [
          "<strong>Nguyên nhân tai nạn điện:</strong> Chạm trực tiếp vào dây trần mang điện; vỏ kim loại thiết bị bị rò điện; vi phạm khoảng cách an toàn lưới điện cao áp.",
          "<strong>Biện pháp an toàn:</strong> Ngắt cầu dao/aptomat trước khi sửa; dùng dụng cụ bọc cách điện; nối đất vỏ kim loại.",
          "<strong>Cứu người bị điện giật:</strong> (1) Nhanh chóng cắt nguồn điện (aptomat/cầu dao); nếu không kịp, đứng trên vật cách điện khô (ván gỗ) dùng sào gỗ/nhựa khô gạt dây điện ra — TUYỆT ĐỐI không chạm tay trần vào nạn nhân; (2) Đưa ra nơi thoáng, kiểm tra hô hấp/tim mạch và gọi 115."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 360 80\" width=\"340\" height=\"76\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"12\" y=\"16\" width=\"105\" height=\"48\" rx=\"8\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n          <text x=\"64\" y=\"38\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#991b1b\">1. Ngắt nguồn điện</text>\n          <text x=\"64\" y=\"54\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#b91c1c\">Cầu dao / Gậy gỗ khô</text>\n          <rect x=\"128\" y=\"16\" width=\"105\" height=\"48\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n          <text x=\"180\" y=\"38\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#92400e\">2. Kiểm tra nạn nhân</text>\n          <text x=\"180\" y=\"54\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#b45309\">Nơi thoáng, gọi 115</text>\n          <rect x=\"244\" y=\"16\" width=\"105\" height=\"48\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n          <text x=\"296\" y=\"38\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#166534\">3. Hô hấp nhân tạo</text>\n          <text x=\"296\" y=\"54\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#15803d\">Nếu ngừng thở/tim</text>\n        </svg>",
        "realLife": "Không dùng tay ướt cắm phích điện, không vừa sạc điện thoại vừa sử dụng để phòng rò điện.",
        "simpleExplain": "Gặp người bị điện giật, việc đầu tiên là cắt cầu dao hoặc dùng gậy gỗ khô gạt dây điện ra — tuyệt đối không nắm tay kéo trực tiếp kẻo bị giật theo!",
        "advancedAnalysis": "Aptomat chống giật (RCCB/RCBO) tự động ngắt mạch trong vài mili-giây khi phát hiện dòng rò qua cơ thể người.",
        "quickCheck": {
          "question": "Hành động nào ĐÚNG nhất khi phát hiện một người đang bị điện giật?",
          "options": [
            "Lập tức ngắt cầu dao/aptomat hoặc dùng sào gỗ khô tách dây điện ra",
            "Chạy lại nắm tay kéo nạn nhân ra ngay",
            "Tạt nước vào người nạn nhân",
            "Đứng chờ tự hết điện"
          ],
          "answerIndex": 0,
          "explain": "Phải cắt nguồn điện hoặc dùng vật cách điện khô tách nạn nhân khỏi nguồn điện."
        },
        "sgk": {
          "bai": [
            11,
            12,
            13
          ]
        }
      }
    ]
  },
  {
    "id": "cn-ch4",
    "week": "Tuần 20 – 27",
    "title": "Chương IV: Kĩ thuật điện",
    "topicKey": "ki-thuat-dien",
    "description": "Mạch điện, cảm biến, mạch điện điều khiển dùng mô đun cảm biến, ngành nghề kĩ thuật điện (SGK Bài 14–17).",
    "lessons": [
      {
        "id": "cn-b6",
        "title": "Bài 14–16: Khái quát về mạch điện, Cảm biến và mô đun cảm biến & Mạch điện điều khiển sử dụng mô đun cảm biến",
        "objectives": [
          "Mô tả được sơ đồ khối mạch điện điều khiển đơn giản (Nguồn → Cảm biến → Xử lí → Phụ tải).",
          "Phân biệt một số mô đun cảm biến phổ biến: ánh sáng, nhiệt độ, độ ẩm."
        ],
        "coreKnowledge": [
          "<strong>Khái quát về mạch điện:</strong> mạch điện gồm nguồn điện, bộ phận đóng cắt/điều khiển, phụ tải và dây dẫn nối các bộ phận.",
          "<strong>Cấu trúc mạch điện điều khiển:</strong> Nguồn điện → Khối cảm biến (thu tín hiệu môi trường) → Khối điều khiển/xử lí (rơ-le, vi điều khiển) → Phụ tải (đèn, bơm, còi).",
          "<strong>Cảm biến ánh sáng:</strong> Tự bật đèn đường khi trời tối, tắt khi trời sáng.",
          "<strong>Cảm biến nhiệt độ / độ ẩm:</strong> Tự bật quạt làm mát khi phòng nóng hoặc bơm tưới cây khi đất khô."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 360 75\" width=\"340\" height=\"72\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"10\" y=\"18\" width=\"72\" height=\"38\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.8\"/><text x=\"46\" y=\"41\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\">Nguồn điện</text>\n          <path d=\"M84 37 L98 37\" stroke=\"#334155\" stroke-width=\"2\"/>\n          <rect x=\"100\" y=\"18\" width=\"76\" height=\"38\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><text x=\"138\" y=\"41\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\">Cảm biến</text>\n          <path d=\"M178 37 L192 37\" stroke=\"#334155\" stroke-width=\"2\"/>\n          <rect x=\"194\" y=\"18\" width=\"76\" height=\"38\" rx=\"6\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"1.8\"/><text x=\"232\" y=\"41\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\">Xử lí</text>\n          <path d=\"M272 37 L286 37\" stroke=\"#334155\" stroke-width=\"2\"/>\n          <rect x=\"288\" y=\"18\" width=\"64\" height=\"38\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"1.8\"/><text x=\"320\" y=\"41\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\">Phụ tải</text>\n        </svg>",
        "realLife": "Hệ thống tưới rau tự động dùng cảm biến độ ẩm đất; đèn hành lang tự sáng khi trời tối.",
        "simpleExplain": "Cảm biến giống như 'giác quan' (mắt nhìn sáng tối, da cảm nhận nóng lạnh) giúp mạch điện tự bật/tắt thông minh mà không cần người bấm công tắc.",
        "advancedAnalysis": "Rơ-le điện từ cho phép tín hiệu dòng nhỏ từ mạch cảm biến đóng/ngắt an toàn phụ tải công suất lớn.",
        "quickCheck": {
          "question": "Để thiết kế hệ thống đèn sân vườn tự động bật khi trời tối và tắt khi trời sáng, ta cần dùng loại cảm biến nào?",
          "options": [
            "Cảm biến ánh sáng",
            "Cảm biến độ ẩm đất",
            "Cảm biến tốc độ gió",
            "Cảm biến khối lượng"
          ],
          "answerIndex": 0,
          "explain": "Cảm biến ánh sáng (quang trở) nhận biết cường độ sáng môi trường để đóng/ngắt đèn."
        },
        "sgk": {
          "bai": [
            14,
            15,
            16
          ]
        }
      },
      {
        "id": "cn-b17",
        "title": "Bài 17: Ngành nghề trong lĩnh vực kĩ thuật điện",
        "sgk": {
          "bai": [
            17
          ]
        },
        "objectives": [
          "Kể tên được một số ngành nghề trong lĩnh vực kĩ thuật điện và nội dung công việc chính.",
          "Nhận biết phẩm chất, năng lực cần có và tự đánh giá sự phù hợp của bản thân."
        ],
        "coreKnowledge": [
          "<strong>Nhóm nghề Điện – Tự động hóa:</strong> Thiết kế mạch điện, hệ thống truyền tải điện, điều khiển thông minh.",
          "<strong>Kĩ sư điện, kĩ sư điện tử:</strong> thiết kế, giám sát lắp đặt, vận hành hệ thống điện, thiết bị và mạch điện tử.",
          "<strong>Kĩ thuật viên, thợ điện:</strong> lắp đặt, bảo dưỡng, sửa chữa mạng điện và thiết bị điện dân dụng, công nghiệp.",
          "<strong>Yêu cầu chung:</strong> cẩn thận, kỉ luật, luôn tuân thủ quy tắc an toàn điện; có kiến thức về điện và khả năng làm việc nhóm."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 462 110\" width=\"462\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f5f3ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Kĩ sư điện</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#7c3aed\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f5f3ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"231\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Kĩ thuật viên</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#7c3aed\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#7c3aed\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f5f3ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/><text x=\"387\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Thợ điện</text></svg>",
        "realLife": "Điện lực địa phương, nhà máy, công trình xây dựng, các công ty lắp đặt điện năng lượng mặt trời đều cần nhân lực kĩ thuật điện.",
        "simpleExplain": "Ở đâu có điện là ở đó cần người thiết kế, lắp đặt và sửa chữa điện. Nghề này đòi hỏi trước hết là ý thức an toàn.",
        "advancedAnalysis": "Xu hướng nhà thông minh, ô tô điện và năng lượng tái tạo làm tăng nhu cầu kĩ sư điện – điện tử – tự động hóa; người học cần thêm kĩ năng lập trình vi điều khiển và đọc sơ đồ mạch.",
        "quickCheck": {
          "question": "Công việc lắp đặt, sửa chữa mạng điện trong nhà thuộc nghề nào?",
          "options": [
            "Thợ điện",
            "Kĩ sư xây dựng cầu đường",
            "Thợ may",
            "Nhà thiết kế đồ họa"
          ],
          "answerIndex": 0,
          "explain": "Thợ điện dân dụng lắp đặt, bảo dưỡng và sửa chữa mạng điện, thiết bị điện trong nhà."
        }
      }
    ]
  },
  {
    "id": "cn-ch5",
    "week": "Tuần 28 – 35",
    "title": "Chương V: Thiết kế kĩ thuật",
    "topicKey": "thiet-ke-ki-thuat",
    "description": "Giới thiệu thiết kế kĩ thuật, 5 bước cơ bản và dự án thiết kế hệ thống tưới cây tự động (SGK Bài 18–20).",
    "lessons": [
      {
        "id": "cn-b18",
        "title": "Bài 18: Giới thiệu về thiết kế kĩ thuật",
        "sgk": {
          "bai": [
            18
          ]
        },
        "objectives": [
          "Trình bày được mục đích, vai trò của thiết kế kĩ thuật.",
          "Kể tên được một số ngành nghề liên quan đến thiết kế."
        ],
        "coreKnowledge": [
          "<strong>Thiết kế kĩ thuật</strong> là hoạt động sáng tạo nhằm tìm ra ý tưởng, giải pháp đáp ứng nhu cầu của con người, giải quyết vấn đề trong đời sống và sản xuất.",
          "<strong>Vai trò:</strong> tạo ra sản phẩm mới, cải tiến sản phẩm sẵn có, góp phần nâng cao chất lượng cuộc sống và phát triển sản xuất.",
          "<strong>Ngành nghề liên quan:</strong> kiến trúc sư, nhà thiết kế công nghiệp và sản phẩm, nhà thiết kế nội thất, kĩ sư thiết kế cơ khí, điện – điện tử…"
        ],
        "svgDiagram": "<svg viewBox=\"0 0 618 110\" width=\"618\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0369a1\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Nhu cầu</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#0369a1\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#0369a1\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0369a1\" stroke-width=\"2\"/><text x=\"231\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Ý tưởng</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#0369a1\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#0369a1\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0369a1\" stroke-width=\"2\"/><text x=\"387\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Giải pháp</text><line x1=\"454\" y1=\"55\" x2=\"474\" y2=\"55\" stroke=\"#0369a1\" stroke-width=\"2\"/><polygon points=\"474,50 480,55 474,60\" fill=\"#0369a1\"/><rect x=\"478\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0369a1\" stroke-width=\"2\"/><text x=\"543\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Sản phẩm</text></svg>",
        "realLife": "Chiếc cáp treo, chiếc ghế học sinh, chiếc quạt có điều khiển từ xa đều là kết quả của thiết kế kĩ thuật.",
        "simpleExplain": "Thiết kế kĩ thuật là nghĩ ra cách giải quyết một vấn đề bằng một sản phẩm, rồi làm cho sản phẩm đó dùng được, an toàn và tiện lợi.",
        "advancedAnalysis": "Một thiết kế tốt phải cân đối nhiều tiêu chí: công năng, an toàn, thẩm mĩ, chi phí và tác động môi trường; vì vậy thiết kế luôn là quá trình lựa chọn và cải tiến.",
        "quickCheck": {
          "question": "Mục đích chính của thiết kế kĩ thuật là gì?",
          "options": [
            "Tìm ra giải pháp, sản phẩm đáp ứng nhu cầu và giải quyết vấn đề thực tiễn",
            "Chỉ để trang trí sản phẩm cho đẹp",
            "Sao chép nguyên mẫu sản phẩm của người khác",
            "Tăng giá bán sản phẩm"
          ],
          "answerIndex": 0,
          "explain": "Thiết kế kĩ thuật hướng tới giải pháp đáp ứng nhu cầu con người, giải quyết vấn đề trong đời sống và sản xuất."
        }
      },
      {
        "id": "cn-b7",
        "title": "Bài 19: Các bước cơ bản trong thiết kế kĩ thuật",
        "sgk": {
          "bai": [
            19
          ]
        },
        "objectives": [
          "Trình bày đúng 5 bước cơ bản trong thiết kế kĩ thuật theo thứ tự.",
          "Vận dụng các bước để thiết kế một sản phẩm đơn giản."
        ],
        "coreKnowledge": [
          "<strong>5 bước cơ bản (SGK Công nghệ 8):</strong> (1) Xác định vấn đề, xây dựng tiêu chí cần đạt của sản phẩm → (2) Tìm hiểu tổng quan, đề xuất và lựa chọn giải pháp → (3) Xây dựng nguyên mẫu → (4) Thử nghiệm và đánh giá → (5) Lập hồ sơ kĩ thuật.",
          "<strong>Bước 3 – Xây dựng nguyên mẫu:</strong> làm sản phẩm mẫu đầu tiên theo giải pháp đã chọn ở bước 2.",
          "<strong>Bước 4 – Thử nghiệm và đánh giá:</strong> kiểm tra nguyên mẫu theo tiêu chí ở bước 1; nếu chưa đạt thì quay lại điều chỉnh.",
          "<strong>Bước 5 – Lập hồ sơ kĩ thuật:</strong> bước cuối cùng, ghi lại bản vẽ, thông số, vật liệu, quy trình để sản xuất và sử dụng sản phẩm.",
          "<strong>Tiêu chí sản phẩm tốt:</strong> Đáp ứng đúng công năng, an toàn, thẩm mĩ, tiết kiệm chi phí và thân thiện môi trường."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 774 110\" width=\"640\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0369a1\" stroke-width=\"2\"/><text x=\"75\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">1. Vấn đề, tiêu</text><text x=\"75\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">chí</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#0369a1\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#0369a1\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0369a1\" stroke-width=\"2\"/><text x=\"231\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">2. Giải pháp</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#0369a1\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#0369a1\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0369a1\" stroke-width=\"2\"/><text x=\"387\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">3. Nguyên mẫu</text><line x1=\"454\" y1=\"55\" x2=\"474\" y2=\"55\" stroke=\"#0369a1\" stroke-width=\"2\"/><polygon points=\"474,50 480,55 474,60\" fill=\"#0369a1\"/><rect x=\"478\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0369a1\" stroke-width=\"2\"/><text x=\"543\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">4. Thử nghiệm</text><line x1=\"610\" y1=\"55\" x2=\"630\" y2=\"55\" stroke=\"#0369a1\" stroke-width=\"2\"/><polygon points=\"630,50 636,55 630,60\" fill=\"#0369a1\"/><rect x=\"634\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0f9ff\" stroke=\"#0369a1\" stroke-width=\"2\"/><text x=\"699\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">5. Hồ sơ KT</text></svg>",
        "realLife": "Thiết kế giá đỡ điện thoại bằng gỗ/nhựa tái chế hoặc đèn học chống cận tự điều chỉnh độ sáng.",
        "simpleExplain": "Nhớ thứ tự: biết mình cần gì (tiêu chí) → nghĩ cách làm (giải pháp) → làm thử (nguyên mẫu) → kiểm tra (thử nghiệm) → ghi lại hồ sơ. Hồ sơ kĩ thuật làm SAU CÙNG, khi sản phẩm đã đạt.",
        "advancedAnalysis": "Quá trình có tính lặp: nếu thử nghiệm ở bước 4 chưa đạt tiêu chí, người thiết kế quay lại bước 2 hoặc 3 để điều chỉnh, rồi mới lập hồ sơ kĩ thuật cho phương án cuối cùng.",
        "quickCheck": {
          "question": "Bước cuối cùng trong 5 bước cơ bản của thiết kế kĩ thuật là:",
          "options": [
            "Lập hồ sơ kĩ thuật",
            "Xây dựng nguyên mẫu",
            "Thử nghiệm và đánh giá",
            "Xác định vấn đề, xây dựng tiêu chí"
          ],
          "answerIndex": 0,
          "explain": "Thứ tự đúng: (1) Xác định vấn đề, xây dựng tiêu chí cần đạt của sản phẩm → (2) Tìm hiểu tổng quan, đề xuất và lựa chọn giải pháp → (3) Xây dựng nguyên mẫu → (4) Thử nghiệm và đánh giá → (5) Lập hồ sơ kĩ thuật."
        }
      },
      {
        "id": "cn-b20",
        "title": "Bài 20: Dự án: Thiết kế hệ thống tưới cây tự động",
        "sgk": {
          "bai": [
            20
          ]
        },
        "objectives": [
          "Vận dụng 5 bước thiết kế kĩ thuật để thiết kế hệ thống tưới cây tự động.",
          "Lựa chọn được cảm biến, bộ xử lí và phụ tải phù hợp, bảo đảm an toàn điện."
        ],
        "coreKnowledge": [
          "<strong>Bước 1:</strong> vấn đề – cây cần được tưới khi đất khô; tiêu chí – tự động, tiết kiệm nước, an toàn điện, chi phí thấp.",
          "<strong>Bước 2:</strong> giải pháp – cảm biến độ ẩm đất → mô đun xử lí (rơ-le/vi điều khiển) → máy bơm mini dùng nguồn một chiều điện áp thấp.",
          "<strong>Bước 3–4:</strong> lắp nguyên mẫu, thử nghiệm với đất khô và đất ẩm, điều chỉnh ngưỡng độ ẩm.",
          "<strong>Bước 5:</strong> lập hồ sơ kĩ thuật gồm sơ đồ khối, sơ đồ lắp ráp, danh mục linh kiện và hướng dẫn sử dụng."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 618 110\" width=\"618\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Nguồn</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#16a34a\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#16a34a\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"231\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Cảm biến độ ẩm</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#16a34a\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#16a34a\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"387\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Mô đun xử lí</text><line x1=\"454\" y1=\"55\" x2=\"474\" y2=\"55\" stroke=\"#16a34a\" stroke-width=\"2\"/><polygon points=\"474,50 480,55 474,60\" fill=\"#16a34a\"/><rect x=\"478\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"543\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Máy bơm</text></svg>",
        "realLife": "Vườn rau trên sân thượng, chậu cây ban công khi gia đình đi vắng có thể được tưới tự động, tiết kiệm nước.",
        "simpleExplain": "Khi đất khô, cảm biến báo cho bộ xử lí, bộ xử lí bật máy bơm; khi đất đủ ẩm thì tắt bơm.",
        "advancedAnalysis": "Nên dùng nguồn điện áp thấp (5–12 V) và giữ phần điện cách xa nước để an toàn; có thể đặt thời gian trễ để tránh bơm bật tắt liên tục quanh ngưỡng.",
        "quickCheck": {
          "question": "Trong hệ thống tưới cây tự động, bộ phận nào nhận biết đất khô hay ẩm?",
          "options": [
            "Cảm biến độ ẩm đất",
            "Máy bơm",
            "Ống dẫn nước",
            "Bình chứa nước"
          ],
          "answerIndex": 0,
          "explain": "Cảm biến độ ẩm đất đo độ ẩm và gửi tín hiệu cho mô đun xử lí điều khiển máy bơm."
        }
      }
    ]
  }
];
