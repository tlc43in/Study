// Tin học 8 KNTT – 6 chủ đề, Bài 1–16 (nhánh a/b Bài 8–11). Chương t-ot: ôn tập Tin 6–7.
window.TIN8_DATA = window.TIN8_DATA || {};

window.TIN8_DATA.curriculum = [
  {
    "id": "t-cd1",
    "week": "Tuần 1 – 2",
    "title": "Chủ đề 1: Máy tính và cộng đồng",
    "topicKey": "may-tinh",
    "description": "SGK Bài 1.",
    "lessons": [
      {
        "id": "t-b1",
        "title": "Bài 1: Lược sử công cụ tính toán",
        "sgk": {
          "bai": [
            1
          ]
        },
        "objectives": [
          "Trình bày được sơ lược lịch sử phát triển của công cụ tính toán.",
          "Nêu được sự thay đổi của máy tính điện tử qua các thế hệ và ảnh hưởng tới xã hội."
        ],
        "coreKnowledge": [
          "<strong>Công cụ tính toán thủ công và cơ học:</strong> bàn tính (abacus) được dùng từ rất sớm; năm 1642, Pascal chế tạo máy tính cơ học thực hiện phép cộng, trừ; thế kỉ XIX, Babbage thiết kế \"máy phân tích\" có ý tưởng gần với máy tính hiện đại.",
          "<strong>Máy tính điện tử:</strong> ENIAC (1946) là một trong những máy tính điện tử đầu tiên, dùng đèn điện tử chân không, rất lớn và tốn điện.",
          "<strong>Các thế hệ máy tính:</strong> đèn điện tử → bóng bán dẫn (transistor) → mạch tích hợp (IC) → vi xử lí mật độ tích hợp rất cao; máy tính ngày càng nhỏ, nhanh, rẻ và tiết kiệm năng lượng.",
          "<strong>Ảnh hưởng:</strong> máy tính thay đổi cách con người học tập, làm việc, giao tiếp, giải trí."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 774 110\" width=\"640\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Bàn tính</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#2563eb\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#2563eb\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"231\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Máy cơ học</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#2563eb\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#2563eb\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"387\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Đèn điện tử</text><line x1=\"454\" y1=\"55\" x2=\"474\" y2=\"55\" stroke=\"#2563eb\" stroke-width=\"2\"/><polygon points=\"474,50 480,55 474,60\" fill=\"#2563eb\"/><rect x=\"478\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"543\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Bán dẫn</text><line x1=\"610\" y1=\"55\" x2=\"630\" y2=\"55\" stroke=\"#2563eb\" stroke-width=\"2\"/><polygon points=\"630,50 636,55 630,60\" fill=\"#2563eb\"/><rect x=\"634\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"699\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Mạch tích hợp</text></svg>",
        "realLifeSteps": [
          "So sánh chiếc điện thoại thông minh hiện nay với máy ENIAC về kích thước, tốc độ, giá thành.",
          "Tìm hiểu một công cụ tính toán xưa (bàn tính) và thử thực hiện một phép cộng."
        ],
        "safetyNote": "Khi tìm hiểu lịch sử trên Internet, ưu tiên nguồn tin cậy (bảo tàng, trang giáo dục, bách khoa) và ghi rõ nguồn.",
        "simpleExplain": "Con người luôn tìm cách tính nhanh hơn: từ bàn tính, đến máy cơ học, rồi máy tính điện tử ngày càng nhỏ và mạnh.",
        "advancedAnalysis": "Mỗi bước tiến về linh kiện (đèn điện tử → bán dẫn → mạch tích hợp) đều làm máy tính nhỏ hơn, nhanh hơn và rẻ hơn, nhờ đó máy tính trở nên phổ biến trong đời sống.",
        "quickCheck": {
          "question": "Máy tính điện tử thế hệ đầu tiên (như ENIAC) sử dụng linh kiện chính nào?",
          "options": [
            "Đèn điện tử chân không",
            "Bóng bán dẫn",
            "Mạch tích hợp",
            "Vi xử lí"
          ],
          "answerIndex": 0,
          "explain": "Thế hệ thứ nhất dùng đèn điện tử chân không, kích thước rất lớn."
        }
      }
    ]
  },
  {
    "id": "t-cd2",
    "week": "Tuần 3 – 6",
    "title": "Chủ đề 2: Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
    "topicKey": "mang",
    "description": "SGK Bài 2–3.",
    "lessons": [
      {
        "id": "t-b2",
        "title": "Bài 2–3: Thông tin trong môi trường số; Thực hành: Khai thác thông tin số",
        "sgk": {
          "bai": [
            2,
            3
          ]
        },
        "objectives": [
          "Nêu được đặc điểm của thông tin số và cách đánh giá độ tin cậy của thông tin.",
          "Sử dụng được công cụ tìm kiếm, xử lí và trao đổi thông tin số để giải quyết một nhiệm vụ học tập."
        ],
        "coreKnowledge": [
          "<strong>Thông tin số</strong> được lưu trữ, xử lí, truyền qua thiết bị số; đặc điểm: nhiều người cùng truy cập, dễ nhân bản, lan truyền nhanh, lưu trữ lâu dài, khó xoá bỏ hoàn toàn.",
          "<strong>Độ tin cậy của thông tin:</strong> xem xét nguồn (trang chính thống, cơ quan, tổ chức), tác giả, thời gian đăng, có dẫn chứng hay không; đối chiếu nhiều nguồn.",
          "<strong>Khai thác thông tin số:</strong> chọn từ khoá phù hợp, dùng toán tử tìm kiếm (dấu ngoặc kép, site:), lưu và tổ chức tệp, thư mục khoa học.",
          "<strong>Trao đổi thông tin:</strong> chia sẻ đúng người, đúng mục đích; ghi nguồn khi sử dụng thông tin của người khác."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 618 110\" width=\"618\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Tìm kiếm</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#2563eb\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#2563eb\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"231\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Đánh giá độ tin</text><text x=\"231\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">cậy</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#2563eb\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#2563eb\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"387\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Lưu trữ</text><line x1=\"454\" y1=\"55\" x2=\"474\" y2=\"55\" stroke=\"#2563eb\" stroke-width=\"2\"/><polygon points=\"474,50 480,55 474,60\" fill=\"#2563eb\"/><rect x=\"478\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"543\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Chia sẻ</text></svg>",
        "realLifeSteps": [
          "Tìm thông tin về một danh lam thắng cảnh bằng từ khoá cụ thể.",
          "Kiểm tra nguồn, ngày đăng và đối chiếu ít nhất hai trang.",
          "Lưu tài liệu vào thư mục đặt tên rõ ràng và ghi lại nguồn."
        ],
        "safetyNote": "Không tải tệp từ trang lạ; không chia sẻ thông tin chưa kiểm chứng.",
        "simpleExplain": "Trên mạng có rất nhiều thông tin, nhưng không phải thông tin nào cũng đúng; em cần biết tìm, biết chọn lọc và biết chia sẻ có trách nhiệm.",
        "advancedAnalysis": "Vì thông tin số lan truyền nhanh và khó xoá, một tin sai có thể gây hậu quả lớn; kĩ năng kiểm chứng là một phần của năng lực số.",
        "quickCheck": {
          "question": "Đặc điểm nào là của thông tin số?",
          "options": [
            "Dễ nhân bản, lan truyền nhanh và khó xoá bỏ hoàn toàn",
            "Chỉ một người được xem tại một thời điểm",
            "Không thể sao chép",
            "Tự biến mất sau một ngày"
          ],
          "answerIndex": 0,
          "explain": "Thông tin số dễ nhân bản, lan truyền nhanh, lưu trữ lâu dài, khó xoá bỏ hoàn toàn."
        }
      }
    ]
  },
  {
    "id": "t-cd3",
    "week": "Tuần 7 – 8",
    "title": "Chủ đề 3: Đạo đức, pháp luật và văn hoá trong môi trường số",
    "topicKey": "an-toan",
    "description": "SGK Bài 4 và nội dung bổ trợ an toàn tài khoản.",
    "lessons": [
      {
        "id": "t-ch2-b1",
        "title": "Bài 4: Đạo đức và văn hoá trong sử dụng công nghệ kĩ thuật số",
        "objectives": [
          "Hiểu quy tắc ứng xử văn minh trên mạng, tôn trọng bản quyền tác giả và quyền riêng tư.",
          "Biết cách sử dụng công cụ AI hỗ trợ học tập một cách trung thực, có kiểm chứng."
        ],
        "coreKnowledge": [
          "<strong>Văn hóa số:</strong> Không bắt nạt qua mạng (cyberbullying), không phát tán tin giả, tôn trọng sự khác biệt.",
          "<strong>Bản quyền:</strong> Khi trích dẫn bài viết, hình ảnh, nhạc của người khác phải ghi rõ nguồn hoặc xin phép.",
          "<strong>AI có trách nhiệm:</strong> Dùng AI để gợi ý, giải thích kiến thức, kiểm tra lỗi; KHÔNG chép nguyên văn bài làm của AI để nộp thành bài của mình và luôn kiểm chứng thông tin AI tạo ra."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 400 100\" width=\"380\" height=\"95\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"20\" y=\"20\" width=\"110\" height=\"55\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\"/>\n          <text x=\"75\" y=\"52\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Tôn trọng</text>\n          <rect x=\"145\" y=\"20\" width=\"110\" height=\"55\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\"/>\n          <text x=\"200\" y=\"52\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Trung thực</text>\n          <rect x=\"270\" y=\"20\" width=\"110\" height=\"55\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\"/>\n          <text x=\"325\" y=\"52\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Kiểm chứng</text>\n        </svg>",
        "realLifeSteps": [
          "Khi làm bài thuyết trình: Tìm ảnh miễn phí bản quyền (hoặc ghi rõ 'Nguồn ảnh: ...' dưới chân trang slide).",
          "Khi dùng AI giải bài: Yêu cầu AI giải thích từng bước rồi tự trình bày lại theo hiểu biết của mình."
        ],
        "safetyNote": "Tuyệt đối không chia sẻ thông tin cá nhân nhạy cảm (số CCCD, địa chỉ nhà, mật khẩu, ảnh riêng tư) lên mạng xã hội hoặc công cụ AI công cộng.",
        "simpleExplain": "Trên mạng cũng như ngoài đời: lịch sự, không lấy đồ của người khác mà không xin phép (bản quyền), và nhờ AI làm gia sư chứ không nhờ làm bài hộ!",
        "advancedAnalysis": "AI tạo sinh có thể gặp hiện tượng 'ảo giác' (tạo thông tin sai nhưng nghe rất thuyết phục), vì vậy kỹ năng đối chiếu nguồn chính thống là bắt buộc.",
        "quickCheck": {
          "question": "Hành vi nào sau đây thể hiện việc sử dụng AI có trách nhiệm trong học tập?",
          "options": [
            "Nhờ AI giải thích khái niệm khó hiểu, kiểm chứng lại kiến thức rồi tự viết bài",
            "Nhờ AI viết hộ toàn bộ bài văn rồi nộp nguyên văn",
            "Nhập mật khẩu tài khoản cá nhân vào khung chat AI",
            "Dùng AI tạo tin đồn sai sự thật về bạn cùng lớp"
          ],
          "answerIndex": 0,
          "explain": "Dùng AI như công cụ hỗ trợ tư duy và luôn kiểm chứng là cách sử dụng AI đúng đắn."
        },
        "sgk": {
          "bai": [
            4
          ]
        }
      },
      {
        "id": "t-ch2-b2",
        "title": "[Bổ trợ Bài 4] Bảo mật tài khoản, chống lừa đảo & sao lưu dữ liệu",
        "objectives": [
          "Biết tạo mật khẩu mạnh, bật xác thực 2 yếu tố (2FA) và nhận diện chiêu trò lừa đảo (phishing).",
          "Thực hiện sao lưu dữ liệu theo nguyên tắc an toàn (3-2-1 hoặc lưu đám mây + ổ cứng)."
        ],
        "coreKnowledge": [
          "<strong>Mật khẩu mạnh:</strong> Dài ít nhất 8–12 ký tự, kết hợp chữ hoa, chữ thường, số và ký tự đặc biệt; không dùng ngày sinh hay '123456'.",
          "<strong>Nhận diện lừa đảo (Phishing):</strong> Đường link lạ giả mạo tên miền (vd: <em>faceb00k-login.com</em>), tin nhắn trúng thưởng, yêu cầu cung cấp mã OTP.",
          "<strong>Sao lưu (Backup):</strong> Lưu dự phòng tài liệu quan trọng lên ổ đĩa khác hoặc dịch vụ đám mây (Google Drive, OneDrive)."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 380 100\" width=\"360\" height=\"95\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"30\" y=\"20\" width=\"140\" height=\"55\" rx=\"8\" fill=\"#fee2e2\" stroke=\"#dc2626\"/>\n          <text x=\"100\" y=\"52\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Link lạ / Xin OTP ⚠️</text>\n          <rect x=\"210\" y=\"20\" width=\"140\" height=\"55\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\"/>\n          <text x=\"280\" y=\"52\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Mật khẩu mạnh + 2FA 🔒</text>\n        </svg>",
        "realLifeSteps": [
          "Đặt mật khẩu theo câu ghi nhớ: Ví dụ 'ToiThichHocTin8!' vừa dễ nhớ vừa có đủ hoa, thường, số, ký tự đặc biệt.",
          "Mỗi tuần đồng bộ thư mục bài tập lên Google Drive hoặc copy ra USB dự phòng."
        ],
        "safetyNote": "Mã OTP là khóa riêng tư tuyệt đối — ngân hàng, nhà trường hay công an KHÔNG BAO GIỜ gọi điện hỏi mã OTP hoặc mật khẩu của bạn.",
        "simpleExplain": "Mật khẩu yếu giống như khóa cửa bằng dây chun; còn bật xác thực 2 bước (2FA) giống như có thêm ổ khóa vân tay, kẻ xấu biết mật khẩu cũng không vào được!",
        "advancedAnalysis": "Kỹ thuật Social Engineering (tấn công phi kỹ thuật) lợi dụng tâm lý sợ hãi hoặc ham lợi của nạn nhân để dụ bấm vào link giả mạo.",
        "quickCheck": {
          "question": "Mật khẩu nào dưới đây an toàn nhất?",
          "options": [
            "HocTin8@2026!",
            "12345678",
            "nguyenvanan",
            "01012012"
          ],
          "answerIndex": 0,
          "explain": "'HocTin8@2026!' có độ dài tốt, kết hợp chữ hoa, chữ thường, chữ số và ký tự đặc biệt."
        },
        "sgk": {
          "boTro": true
        }
      }
    ]
  },
  {
    "id": "t-cd4",
    "week": "Tuần 9 – 24",
    "title": "Chủ đề 4: Ứng dụng tin học",
    "topicKey": "ung-dung",
    "description": "SGK Bài 5–7 và một nhánh tự chọn: 8a–11a (soạn thảo, trình chiếu nâng cao) hoặc 8b–11b (chỉnh sửa ảnh).",
    "lessons": [
      {
        "id": "t-ch3-b1",
        "title": "Bài 5: Sử dụng bảng tính giải quyết bài toán thực tế",
        "objectives": [
          "Sử dụng thành thạo địa chỉ ô, địa chỉ tuyệt đối (<code>$A$1</code>) và các hàm SUM, AVERAGE, MAX, MIN, IF.",
          "Biết chọn loại biểu đồ phù hợp (cột, đường, tròn) để trực quan hóa dữ liệu."
        ],
        "coreKnowledge": [
          "Mọi công thức/hàm trong bảng tính đều bắt đầu bằng dấu bằng <strong>=</strong>.",
          "<strong>Các hàm cơ bản:</strong> <code>=SUM(A1:A5)</code> (tổng), <code>=AVERAGE(A1:A5)</code> (trung bình), <code>=MAX(...)</code> (lớn nhất), <code>=MIN(...)</code> (nhỏ nhất), <code>=IF(điều_kiện, đúng, sai)</code>.",
          "<strong>Chọn biểu đồ:</strong> Biểu đồ cột (so sánh độ lớn), biểu đồ đường (xu hướng theo thời gian), biểu đồ tròn (tỉ lệ phần trăm)."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 380 110\" width=\"360\" height=\"105\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"20\" y=\"15\" width=\"160\" height=\"80\" fill=\"#f8fafc\" stroke=\"#64748b\"/>\n          <line x1=\"20\" y1=\"40\" x2=\"180\" y2=\"40\" stroke=\"#64748b\"/>\n          <line x1=\"90\" y1=\"15\" x2=\"90\" y2=\"95\" stroke=\"#64748b\"/>\n          <text x=\"55\" y=\"32\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\">Môn</text>\n          <text x=\"135\" y=\"32\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\">Điểm</text>\n          <text x=\"55\" y=\"60\" text-anchor=\"middle\" font-size=\"11\">Toán</text>\n          <text x=\"135\" y=\"60\" text-anchor=\"middle\" font-size=\"11\">9.0</text>\n          <text x=\"55\" y=\"84\" text-anchor=\"middle\" font-size=\"11\">Tin</text>\n          <text x=\"135\" y=\"84\" text-anchor=\"middle\" font-size=\"11\">9.5</text>\n          <rect x=\"220\" y=\"45\" width=\"30\" height=\"50\" fill=\"#0891b2\"/>\n          <rect x=\"270\" y=\"30\" width=\"30\" height=\"65\" fill=\"#2563eb\"/>\n          <line x1=\"205\" y1=\"95\" x2=\"340\" y2=\"95\" stroke=\"#334155\" stroke-width=\"2\"/>\n        </svg>",
        "realLifeSteps": [
          "Tính điểm trung bình học kỳ: Nhập <code>=AVERAGE(B2:B6)</code> thay vì cộng tay từng ô.",
          "Xếp loại tự động: <code>=IF(C2>=8, \"Giỏi\", \"Khá/Đạt\")</code>."
        ],
        "safetyNote": "Khi chia sẻ file bảng tính chứa điểm số hoặc danh sách lớp, cần đặt quyền 'Chỉ xem' (View only) để tránh người khác sửa nhầm công thức.",
        "simpleExplain": "Bảng tính giống như máy tính bỏ túi siêu thông minh: chỉ cần gõ dấu '=' rồi viết tên hàm như SUM hay AVERAGE, bảng tính sẽ tự tính lại mỗi khi bạn sửa số!",
        "advancedAnalysis": "Phân biệt địa chỉ tương đối (A1 – thay đổi khi sao chép công thức) và địa chỉ tuyệt đối (<code>$A$1</code> – cố định dòng và cột khi sao chép).",
        "quickCheck": {
          "question": "Công thức nào tính giá trị trung bình các ô từ B2 đến B6 trong bảng tính?",
          "options": [
            "=AVERAGE(B2:B6)",
            "=SUM(B2:B6)",
            "AVERAGE(B2:B6)",
            "=MAX(B2:B6)"
          ],
          "answerIndex": 0,
          "explain": "Công thức bắt đầu bằng dấu '=' và dùng hàm AVERAGE."
        },
        "sgk": {
          "bai": [
            5
          ]
        }
      },
      {
        "id": "t-b6",
        "title": "Bài 6: Sắp xếp và lọc dữ liệu",
        "sgk": {
          "bai": [
            6
          ]
        },
        "objectives": [
          "Thực hiện được sắp xếp dữ liệu tăng dần, giảm dần theo một hoặc nhiều cột.",
          "Sử dụng được công cụ lọc để hiển thị các hàng thoả mãn điều kiện."
        ],
        "coreKnowledge": [
          "<strong>Sắp xếp (Sort):</strong> chọn vùng dữ liệu (có hàng tiêu đề) → Data → Sort; chọn cột và thứ tự tăng dần (A→Z, nhỏ→lớn) hoặc giảm dần.",
          "<strong>Lọc (Filter):</strong> Data → Filter tạo nút lọc ở hàng tiêu đề; chọn giá trị hoặc điều kiện (lớn hơn, nhỏ hơn, top 10…) để chỉ hiện các hàng phù hợp.",
          "<strong>Lưu ý:</strong> phải chọn cả bảng khi sắp xếp để dữ liệu trên cùng một hàng không bị xáo trộn; lọc chỉ ẩn hàng, không xoá dữ liệu."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 618 110\" width=\"618\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Chọn bảng</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#16a34a\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#16a34a\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"231\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Data → Sort /</text><text x=\"231\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Filter</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#16a34a\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#16a34a\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"387\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Chọn cột, điều</text><text x=\"387\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">kiện</text><line x1=\"454\" y1=\"55\" x2=\"474\" y2=\"55\" stroke=\"#16a34a\" stroke-width=\"2\"/><polygon points=\"474,50 480,55 474,60\" fill=\"#16a34a\"/><rect x=\"478\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"543\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Kết quả</text></svg>",
        "realLifeSteps": [
          "Nhập bảng điểm của nhóm.",
          "Sắp xếp giảm dần theo cột Điểm trung bình để xếp hạng.",
          "Lọc các bạn có điểm Tin học từ 8 trở lên."
        ],
        "safetyNote": "Sao lưu tệp trước khi sắp xếp dữ liệu quan trọng để tránh mất thứ tự ban đầu.",
        "simpleExplain": "Sắp xếp giúp xếp thứ tự; lọc giúp chỉ nhìn thấy những dòng mình cần.",
        "advancedAnalysis": "Có thể sắp xếp theo nhiều mức (ví dụ theo Lớp, rồi theo Điểm) và lọc kết hợp nhiều cột để trả lời câu hỏi phức tạp hơn.",
        "quickCheck": {
          "question": "Khi dùng chức năng Lọc (Filter), các hàng không thoả mãn điều kiện sẽ:",
          "options": [
            "Bị ẩn tạm thời, không bị xoá",
            "Bị xoá vĩnh viễn",
            "Chuyển sang trang tính khác",
            "Đổi màu đỏ"
          ],
          "answerIndex": 0,
          "explain": "Lọc chỉ ẩn các hàng không phù hợp; bỏ lọc thì dữ liệu hiện lại đầy đủ."
        }
      },
      {
        "id": "t-b7",
        "title": "Bài 7: Trình bày dữ liệu bằng biểu đồ",
        "sgk": {
          "bai": [
            7
          ]
        },
        "objectives": [
          "Tạo được biểu đồ từ bảng dữ liệu và chọn loại biểu đồ phù hợp.",
          "Chỉnh sửa được tiêu đề, chú thích, nhãn dữ liệu của biểu đồ."
        ],
        "coreKnowledge": [
          "<strong>Các bước tạo biểu đồ:</strong> chọn vùng dữ liệu → Insert → chọn loại biểu đồ → chỉnh tiêu đề, chú thích, nhãn.",
          "<strong>Chọn loại biểu đồ:</strong> cột – so sánh giá trị; đường – thể hiện xu hướng theo thời gian; hình tròn – tỉ lệ các thành phần trong tổng thể.",
          "<strong>Biểu đồ tự cập nhật</strong> khi dữ liệu nguồn thay đổi."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 618 110\" width=\"618\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Chọn dữ liệu</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#16a34a\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#16a34a\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"231\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Insert → Chart</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#16a34a\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#16a34a\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"387\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Chọn loại</text><line x1=\"454\" y1=\"55\" x2=\"474\" y2=\"55\" stroke=\"#16a34a\" stroke-width=\"2\"/><polygon points=\"474,50 480,55 474,60\" fill=\"#16a34a\"/><rect x=\"478\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"543\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Chỉnh sửa</text></svg>",
        "realLifeSteps": [
          "Lập bảng số giờ tự học mỗi ngày trong tuần.",
          "Vẽ biểu đồ cột để so sánh các ngày.",
          "Thêm tiêu đề và nhãn dữ liệu."
        ],
        "safetyNote": "Ghi nguồn dữ liệu dưới biểu đồ khi dùng số liệu của người khác.",
        "simpleExplain": "Biểu đồ biến những con số khô khan thành hình ảnh dễ so sánh.",
        "advancedAnalysis": "Biểu đồ đẹp nhưng chọn sai loại sẽ gây hiểu nhầm; ví dụ không dùng biểu đồ tròn khi các phần không tạo thành một tổng thể.",
        "quickCheck": {
          "question": "Để thể hiện tỉ lệ phần trăm các loại học lực trong lớp, nên dùng biểu đồ nào?",
          "options": [
            "Biểu đồ hình tròn",
            "Biểu đồ đường",
            "Biểu đồ cột chồng theo thời gian",
            "Không cần biểu đồ"
          ],
          "answerIndex": 0,
          "explain": "Biểu đồ hình tròn thể hiện tỉ lệ các thành phần trong tổng thể."
        }
      },
      {
        "id": "t-ch3-b2",
        "title": "Bài 8a–11a (nhánh a): Soạn thảo văn bản và trình chiếu nâng cao",
        "objectives": [
          "Biết định dạng văn bản chuẩn, chèn bảng biểu, hình ảnh và đánh số trang.",
          "Nắm nguyên tắc thiết kế slide trình chiếu và chỉnh sửa hình ảnh/đồ họa cơ bản."
        ],
        "coreKnowledge": [
          "<strong>Bài 8a – Danh sách dạng liệt kê và hình ảnh:</strong> tạo danh sách số thứ tự (Numbering), kí hiệu (Bullets); chèn và căn chỉnh hình ảnh trong văn bản.",
          "<strong>Bài 9a – Đầu trang, chân trang:</strong> Insert → Header/Footer; chèn số trang, tên tài liệu, tên tác giả.",
          "<strong>Bài 10a – Định dạng nâng cao cho trang chiếu:</strong> phối màu, phông chữ thống nhất; hiệu ứng chuyển trang và hiệu ứng cho đối tượng ở mức vừa phải.",
          "<strong>Bài 11a – Sử dụng bản mẫu:</strong> chọn bản mẫu (template) có sẵn để tạo bài trình chiếu nhanh, đồng bộ.",
          "<strong>Soạn thảo văn bản:</strong> Căn lề đều (Justify) cho đoạn văn, dùng bảng (Table) để trình bày dữ liệu có hàng/cột, chèn ảnh với chế độ Wrap Text phù hợp.",
          "<strong>Trình chiếu (PowerPoint/Slides):</strong> Quy tắc 6x6 (tối đa ~6 dòng/slide, ngắn gọn từ khóa), cỡ chữ đủ lớn (≥ 24pt), tương phản màu chữ – nền rõ ràng.",
          "<strong>Đồ họa & Đa phương tiện:</strong> Phân biệt ảnh bitmap/raster (ảnh chụp, vỡ khi phóng quá to) và ảnh vector (vẽ bằng đường nét toán học, phóng to không vỡ)."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 380 100\" width=\"360\" height=\"95\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"20\" y=\"15\" width=\"150\" height=\"70\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n          <text x=\"95\" y=\"45\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Văn bản &amp; Bảng</text>\n          <text x=\"95\" y=\"65\" text-anchor=\"middle\" font-size=\"11\">Rõ ràng, chuẩn lề</text>\n          <rect x=\"210\" y=\"15\" width=\"150\" height=\"70\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n          <text x=\"285\" y=\"45\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Slide &amp; Đồ họa</text>\n          <text x=\"285\" y=\"65\" text-anchor=\"middle\" font-size=\"11\">Ít chữ, nhiều hình</text>\n        </svg>",
        "realLifeSteps": [
          "Thao tác nhanh soạn thảo: Ctrl+B (Đậm), Ctrl+I (Nghiêng), Ctrl+U (Gạch chân), Ctrl+S (Lưu bài).",
          "Thiết kế slide: Dùng nền sáng chữ đậm (hoặc nền tối chữ sáng), không nhồi cả trang chữ vào 1 slide."
        ],
        "safetyNote": "Luôn lưu bài định kỳ (Ctrl+S) và chỉ sử dụng hình ảnh, âm thanh có nguồn gốc rõ ràng, không vi phạm bản quyền.",
        "simpleExplain": "Văn bản để đọc kỹ nên trình bày ngay ngắn; còn Slide trình chiếu là để người xem nhìn lướt nhanh khi bạn đang nói, nên chỉ ghi ý chính thật to và đẹp!",
        "advancedAnalysis": "Ảnh vector (SVG) lưu trữ bằng tọa độ hình học nên giữ nguyên độ sắc nét ở mọi kích thước màn hình.",
        "quickCheck": {
          "question": "Nguyên tắc nào giúp bài trình chiếu (Slide) chuyên nghiệp và dễ theo dõi nhất?",
          "options": [
            "Mỗi slide chỉ nêu ý chính ngắn gọn, chữ to rõ ràng, kết hợp hình ảnh minh họa",
            "Chép toàn bộ văn bản dài 20 dòng lên 1 slide",
            "Dùng 10 phông chữ và màu sắc chói lóa trên cùng 1 trang",
            "Dùng hiệu ứng bay nhảy liên tục cho mọi chữ cái"
          ],
          "answerIndex": 0,
          "explain": "Slide cần ngắn gọn, tương phản tốt, chữ to và có hình minh họa trực quan."
        },
        "sgk": {
          "bai": [
            "8a",
            "9a",
            "10a",
            "11a"
          ]
        }
      },
      {
        "id": "t-b8b",
        "title": "Bài 8b–11b (nhánh b): Phần mềm chỉnh sửa ảnh",
        "sgk": {
          "bai": [
            "8b",
            "9b",
            "10b",
            "11b"
          ]
        },
        "objectives": [
          "Sử dụng được phần mềm chỉnh sửa ảnh để thay đổi khung hình, kích thước ảnh.",
          "Thêm được văn bản, hiệu ứng cho ảnh và thực hiện một sản phẩm tổng hợp."
        ],
        "coreKnowledge": [
          "<strong>Bài 8b – Phần mềm chỉnh sửa ảnh:</strong> làm quen giao diện, mở, lưu ảnh với các định dạng thông dụng (JPG, PNG).",
          "<strong>Bài 9b – Thay đổi khung hình, kích thước ảnh:</strong> cắt (crop), xoay, lật, thay đổi kích thước ảnh mà vẫn giữ tỉ lệ.",
          "<strong>Bài 10b – Thêm văn bản, tạo hiệu ứng:</strong> chèn chữ, điều chỉnh độ sáng, độ tương phản, bộ lọc màu.",
          "<strong>Bài 11b – Thực hành tổng hợp:</strong> thiết kế một sản phẩm (thiệp, áp phích) từ ảnh đã chỉnh sửa."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 618 110\" width=\"618\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#faf5ff\" stroke=\"#9333ea\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Mở ảnh</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#9333ea\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#9333ea\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#faf5ff\" stroke=\"#9333ea\" stroke-width=\"2\"/><text x=\"231\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Cắt, đổi kích</text><text x=\"231\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">thước</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#9333ea\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#9333ea\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#faf5ff\" stroke=\"#9333ea\" stroke-width=\"2\"/><text x=\"387\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Thêm chữ, hiệu</text><text x=\"387\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">ứng</text><line x1=\"454\" y1=\"55\" x2=\"474\" y2=\"55\" stroke=\"#9333ea\" stroke-width=\"2\"/><polygon points=\"474,50 480,55 474,60\" fill=\"#9333ea\"/><rect x=\"478\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#faf5ff\" stroke=\"#9333ea\" stroke-width=\"2\"/><text x=\"543\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Lưu sản phẩm</text></svg>",
        "realLifeSteps": [
          "Chọn một ảnh do em tự chụp.",
          "Cắt khung hình và chỉnh độ sáng.",
          "Thêm lời chúc để làm thiệp tặng thầy cô."
        ],
        "safetyNote": "Chỉ chỉnh sửa và chia sẻ ảnh của mình hoặc ảnh được phép sử dụng; không chỉnh sửa ảnh người khác để chế giễu, xúc phạm.",
        "simpleExplain": "Phần mềm chỉnh sửa ảnh giúp em cắt ảnh, làm ảnh sáng đẹp hơn và thêm chữ để tạo sản phẩm của riêng mình.",
        "advancedAnalysis": "Khi đổi kích thước ảnh, giữ nguyên tỉ lệ khung hình để ảnh không bị méo; lưu thêm bản gốc để có thể chỉnh lại.",
        "quickCheck": {
          "question": "Thao tác \"crop\" trong phần mềm chỉnh sửa ảnh dùng để:",
          "options": [
            "Cắt bớt phần ảnh không cần thiết",
            "Tăng độ sáng",
            "Thêm chữ vào ảnh",
            "Đổi định dạng tệp"
          ],
          "answerIndex": 0,
          "explain": "Crop là cắt khung hình, giữ lại phần ảnh cần thiết."
        }
      }
    ]
  },
  {
    "id": "t-cd5",
    "week": "Tuần 25 – 33",
    "title": "Chủ đề 5: Giải quyết vấn đề với sự trợ giúp của máy tính",
    "topicKey": "lap-trinh",
    "description": "SGK Bài 12–15.",
    "lessons": [
      {
        "id": "t-ch4-b1",
        "title": "Bài 12–14: Từ thuật toán đến chương trình; Biểu diễn dữ liệu; Cấu trúc điều khiển",
        "objectives": [
          "Biết mô tả thuật toán bằng liệt kê các bước hoặc sơ đồ khối.",
          "Phân biệt biến, hằng, kiểu dữ liệu (số, xâu ký tự, logic) và cấu trúc tuần tự, rẽ nhánh, lặp."
        ],
        "coreKnowledge": [
          "<strong>Thuật toán:</strong> Dãy hữu hạn các bước rõ ràng để giải quyết một bài toán từ Đầu vào (Input) → Đầu ra (Output).",
          "<strong>Biến:</strong> Vùng nhớ được đặt tên dùng để lưu trữ dữ liệu có thể thay đổi khi chương trình chạy.",
          "<strong>3 Cấu trúc điều khiển:</strong> (1) <em>Tuần tự</em> (làm từ trên xuống); (2) <em>Rẽ nhánh</em> (Nếu... thì... / Nếu... thì... không thì...); (3) <em>Lặp</em> (lặp với số lần biết trước hoặc lặp theo điều kiện)."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 400 120\" width=\"380\" height=\"115\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"20\" y=\"25\" width=\"100\" height=\"65\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n          <text x=\"70\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Tuần tự</text>\n          <polygon points=\"200,15 255,57 200,100 145,57\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n          <text x=\"200\" y=\"61\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\">Rẽ nhánh</text>\n          <circle cx=\"330\" cy=\"57\" r=\"36\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n          <text x=\"330\" y=\"61\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Vòng lặp</text>\n        </svg>",
        "realLifeSteps": [
          "Ví dụ rẽ nhánh: 'Nếu trời mưa thì mang áo mưa, không thì đội mũ'.",
          "Ví dụ vòng lặp: Tính tổng các số từ 1 đến 10: đặt <code>tong = 0</code>, lặp <code>i</code> từ 1 đến 10: <code>tong = tong + i</code>."
        ],
        "safetyNote": "Khi viết vòng lặp có điều kiện (while), luôn đảm bảo điều kiện dừng có thể xảy ra để tránh 'vòng lặp vô tận' làm treo trình duyệt/chương trình.",
        "simpleExplain": "Biến giống như chiếc hộp có dán nhãn tên để đựng số hoặc chữ. Còn 3 cấu trúc lập trình giống như đi đường: đi thẳng (tuần tự), gặp ngã ba (rẽ nhánh), và chạy quanh sân trường 5 vòng (vòng lặp)!",
        "advancedAnalysis": "Trong sơ đồ khối: hình thoi biểu diễn điều kiện rẽ nhánh, hình chữ nhật biểu diễn thao tác xử lý, hình bình hành biểu diễn nhập/xuất dữ liệu.",
        "quickCheck": {
          "question": "Trong sơ đồ khối thuật toán, hình thoi dùng để biểu diễn thao tác nào?",
          "options": [
            "Kiểm tra điều kiện (Rẽ nhánh)",
            "Nhập / Xuất dữ liệu",
            "Phép gán tính toán",
            "Bắt đầu / Kết thúc"
          ],
          "answerIndex": 0,
          "explain": "Hình thoi biểu diễn điều kiện (Đúng/Sai) để rẽ nhánh luồng thực hiện."
        },
        "sgk": {
          "bai": [
            12,
            13,
            14
          ]
        }
      },
      {
        "id": "t-b15",
        "title": "Bài 15: Gỡ lỗi",
        "sgk": {
          "bai": [
            15
          ]
        },
        "objectives": [
          "Nhận biết được lỗi cú pháp, lỗi khi chạy và lỗi logic trong chương trình.",
          "Biết cách tìm và sửa lỗi bằng chạy thử, kiểm tra từng bước."
        ],
        "coreKnowledge": [
          "<strong>Lỗi cú pháp:</strong> viết sai quy tắc của ngôn ngữ lập trình (thiếu dấu, sai tên lệnh) – chương trình không chạy được.",
          "<strong>Lỗi khi chạy:</strong> chương trình dừng giữa chừng (ví dụ chia cho 0).",
          "<strong>Lỗi logic:</strong> chương trình chạy nhưng cho kết quả sai (khởi tạo biến sai, điều kiện sai, vòng lặp thiếu bước tăng biến).",
          "<strong>Cách gỡ lỗi:</strong> chạy thử với bộ dữ liệu kiểm thử đã biết kết quả; theo dõi giá trị biến từng bước; sửa một chỗ rồi chạy lại."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 618 110\" width=\"618\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Chạy thử</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#dc2626\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"231\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Phát hiện sai</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#dc2626\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"387\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Tìm nguyên nhân</text><line x1=\"454\" y1=\"55\" x2=\"474\" y2=\"55\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"474,50 480,55 474,60\" fill=\"#dc2626\"/><rect x=\"478\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"543\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Sửa &amp; chạy lại</text></svg>",
        "realLifeSteps": [
          "Viết chương trình tính tổng 1 + 2 + … + n.",
          "Thử với n = 3 (kết quả đúng phải là 6).",
          "Nếu sai, in giá trị biến sau mỗi vòng lặp để tìm lỗi."
        ],
        "safetyNote": "Lưu bản chương trình chạy được trước khi sửa để có thể quay lại khi cần.",
        "simpleExplain": "Gỡ lỗi giống như làm thám tử: chạy thử, thấy kết quả sai thì lần theo từng bước để tìm chỗ sai.",
        "advancedAnalysis": "Bộ dữ liệu kiểm thử nên gồm trường hợp thông thường, trường hợp biên (0, số âm, danh sách rỗng) để phát hiện lỗi logic ẩn.",
        "quickCheck": {
          "question": "Chương trình chạy không báo lỗi nhưng kết quả tính tổng bị sai. Đây là loại lỗi gì?",
          "options": [
            "Lỗi logic",
            "Lỗi cú pháp",
            "Lỗi phần cứng",
            "Lỗi mạng"
          ],
          "answerIndex": 0,
          "explain": "Chương trình vẫn chạy nhưng cho kết quả sai là lỗi logic."
        }
      }
    ]
  },
  {
    "id": "t-cd6",
    "week": "Tuần 34 – 35",
    "title": "Chủ đề 6: Hướng nghiệp với tin học",
    "topicKey": "nghe-nghiep",
    "description": "SGK Bài 16.",
    "lessons": [
      {
        "id": "t-b16",
        "title": "Bài 16: Tin học với nghề nghiệp",
        "sgk": {
          "bai": [
            16
          ]
        },
        "objectives": [
          "Nêu được một số nghề nghiệp sử dụng tin học và những nghề thuộc lĩnh vực tin học.",
          "Nhận biết được vai trò của tin học đối với nhiều ngành nghề."
        ],
        "coreKnowledge": [
          "<strong>Nghề cần dùng tin học:</strong> hầu hết các nghề (kế toán, bác sĩ, kiến trúc sư, giáo viên, nhà báo…) đều sử dụng máy tính và phần mềm.",
          "<strong>Nghề thuộc lĩnh vực tin học:</strong> lập trình viên, kĩ sư phần mềm, quản trị mạng, chuyên gia an toàn thông tin, chuyên viên phân tích dữ liệu, thiết kế đồ hoạ…",
          "<strong>Phẩm chất, năng lực cần có:</strong> tư duy logic, kiên trì, học hỏi liên tục, làm việc nhóm, đạo đức nghề nghiệp."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 618 110\" width=\"618\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#ecfeff\" stroke=\"#0891b2\" stroke-width=\"2\"/><text x=\"75\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Lập trình viên</text><line x1=\"142\" y1=\"55\" x2=\"162\" y2=\"55\" stroke=\"#0891b2\" stroke-width=\"2\"/><polygon points=\"162,50 168,55 162,60\" fill=\"#0891b2\"/><rect x=\"166\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#ecfeff\" stroke=\"#0891b2\" stroke-width=\"2\"/><text x=\"231\" y=\"55\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Quản trị mạng</text><line x1=\"298\" y1=\"55\" x2=\"318\" y2=\"55\" stroke=\"#0891b2\" stroke-width=\"2\"/><polygon points=\"318,50 324,55 318,60\" fill=\"#0891b2\"/><rect x=\"322\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#ecfeff\" stroke=\"#0891b2\" stroke-width=\"2\"/><text x=\"387\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">An toàn thông</text><text x=\"387\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">tin</text><line x1=\"454\" y1=\"55\" x2=\"474\" y2=\"55\" stroke=\"#0891b2\" stroke-width=\"2\"/><polygon points=\"474,50 480,55 474,60\" fill=\"#0891b2\"/><rect x=\"478\" y=\"25\" width=\"130\" height=\"60\" rx=\"10\" fill=\"#ecfeff\" stroke=\"#0891b2\" stroke-width=\"2\"/><text x=\"543\" y=\"48\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Phân tích dữ</text><text x=\"543\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">liệu</text></svg>",
        "realLifeSteps": [
          "Phỏng vấn người thân về việc dùng máy tính trong công việc.",
          "Tìm hiểu một nghề thuộc lĩnh vực tin học và kĩ năng cần có."
        ],
        "safetyNote": "Khi tìm hiểu thông tin tuyển sinh, tuyển dụng trên mạng, cảnh giác với các trang lừa đảo thu phí.",
        "simpleExplain": "Ngày nay gần như nghề nào cũng cần tin học, và có những nghề mà công việc chính là làm với máy tính, phần mềm, dữ liệu.",
        "advancedAnalysis": "Sự phát triển của trí tuệ nhân tạo, dữ liệu lớn làm xuất hiện nhiều nghề mới; kĩ năng tin học trở thành năng lực cơ bản của người lao động.",
        "quickCheck": {
          "question": "Nghề nào sau đây thuộc lĩnh vực tin học?",
          "options": [
            "Quản trị mạng",
            "Đầu bếp",
            "Thợ may",
            "Nông dân trồng lúa"
          ],
          "answerIndex": 0,
          "explain": "Quản trị mạng là nghề thuộc lĩnh vực tin học."
        }
      }
    ]
  },
  {
    "id": "t-ot",
    "week": "Ôn tập",
    "title": "Ôn tập kiến thức Tin học 6–7",
    "topicKey": "mo-rong",
    "description": "Phần cứng, mạng máy tính, tìm kiếm nhị phân, sắp xếp – không thuộc Tin học 8 KNTT, dùng để ôn tập.",
    "lessons": [
      {
        "id": "t-ch1-b1",
        "title": "[Ôn tập Tin 6–7] Phần cứng, phần mềm & hệ điều hành",
        "objectives": [
          "Phân biệt được thiết bị phần cứng (CPU, RAM, ổ cứng, thiết bị vào/ra) và phần mềm (hệ thống, ứng dụng).",
          "Hiểu vai trò của Hệ điều hành trong việc điều phối tài nguyên và giao tiếp giữa người dùng với máy tính."
        ],
        "coreKnowledge": [
          "<strong>Phần cứng:</strong> Các bộ phận vật lý nhìn thấy được: CPU (bộ xử lý trung tâm), RAM (bộ nhớ trong tạm thời, mất dữ liệu khi tắt máy), SSD/HDD (bộ nhớ ngoài lưu lâu dài), thiết bị vào (bàn phím, chuột) và ra (màn hình, loa).",
          "<strong>Phần mềm hệ thống:</strong> Hệ điều hành (Windows, macOS, Linux, Android, iOS) quản lý phần cứng và chạy các phần mềm khác.",
          "<strong>Phần mềm ứng dụng:</strong> Phục vụ công việc cụ thể (soạn thảo Word, bảng tính Excel, trình duyệt web)."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 420 130\" width=\"400\" height=\"125\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"15\" y=\"35\" width=\"90\" height=\"60\" rx=\"8\" fill=\"#cffafe\" stroke=\"#0891b2\" stroke-width=\"2\"/>\n          <text x=\"60\" y=\"69\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Thiết bị vào</text>\n          <rect x=\"145\" y=\"20\" width=\"130\" height=\"90\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n          <text x=\"210\" y=\"55\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\">CPU &amp; RAM</text>\n          <text x=\"210\" y=\"78\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\">(Xử lý thông tin)</text>\n          <rect x=\"315\" y=\"35\" width=\"90\" height=\"60\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n          <text x=\"360\" y=\"69\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Thiết bị ra</text>\n          <line x1=\"105\" y1=\"65\" x2=\"145\" y2=\"65\" stroke=\"#334155\" stroke-width=\"2\"/>\n          <line x1=\"275\" y1=\"65\" x2=\"315\" y2=\"65\" stroke=\"#334155\" stroke-width=\"2\"/>\n        </svg>",
        "realLifeSteps": [
          "Ví dụ: Khi bạn mở bài tập trên trình duyệt, CPU đọc dữ liệu từ ổ cứng SSD đưa lên RAM để xử lý nhanh, rồi hiển thị kết quả lên màn hình.",
          "Thao tác mẫu kiểm tra cấu hình máy (Windows): Nhấn tổ hợp Ctrl + Shift + Esc mở Task Manager → chọn thẻ Performance để xem CPU, Memory (RAM), Disk."
        ],
        "safetyNote": "Không tự ý tháo lắp linh kiện khi máy đang cắm điện; không tải phần mềm bẻ khóa (crack) vì dễ chứa mã độc làm hỏng hệ điều hành.",
        "simpleExplain": "Hãy tưởng tượng máy tính như một đầu bếp: CPU là bộ não đầu bếp, RAM là mặt bàn bếp đang bày nguyên liệu làm ngay, còn Ổ cứng là tủ lạnh cất đồ dùng lâu dài!",
        "advancedAnalysis": "Tốc độ máy tính phụ thuộc đồng bộ vào xung nhịp CPU, dung lượng/tốc độ RAM và băng thông đọc ghi của ổ SSD (chuẩn NVMe nhanh hơn HDD cơ học nhiều lần).",
        "quickCheck": {
          "question": "Bộ phận nào mất hết dữ liệu đang làm việc nếu đột ngột bị mất điện (khi chưa kịp lưu)?",
          "options": [
            "RAM (Bộ nhớ trong)",
            "Ổ cứng SSD/HDD",
            "USB",
            "Thẻ nhớ"
          ],
          "answerIndex": 0,
          "explain": "RAM là bộ nhớ khả biến, chỉ lưu dữ liệu tạm thời khi có điện; ổ cứng SSD/HDD, USB lưu trữ lâu dài."
        },
        "sgk": {
          "onTap": true
        }
      },
      {
        "id": "t-ch1-b2",
        "title": "[Ôn tập Tin 6] Mạng máy tính & Internet",
        "objectives": [
          "Hiểu khái niệm mạng máy tính (LAN, WAN, Internet), vai trò của Router, Switch và gói tin.",
          "Biết cách tổ chức cây thư mục khoa học, tìm kiếm nâng cao và đánh giá độ tin cậy của nguồn tin."
        ],
        "coreKnowledge": [
          "<strong>Mạng máy tính:</strong> Tập hợp các máy tính và thiết bị kết nối với nhau để chia sẻ dữ liệu và tài nguyên (máy in, Internet).",
          "<strong>Internet:</strong> Mạng toàn cầu kết nối hàng tỷ thiết bị, truyền dữ liệu bằng cách chia nhỏ thành các <em>gói tin (packet)</em>.",
          "<strong>Đánh giá thông tin:</strong> Kiểm tra nguồn gốc (trang chính thống .gov, .edu, báo uy tín), ngày đăng, tác giả và đối chiếu nhiều nguồn."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 420 115\" width=\"400\" height=\"110\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"20\" y=\"30\" width=\"80\" height=\"50\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n          <text x=\"60\" y=\"59\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Máy gửi</text>\n          <circle cx=\"210\" cy=\"55\" r=\"26\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n          <text x=\"210\" y=\"59\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\">Router</text>\n          <rect x=\"320\" y=\"30\" width=\"80\" height=\"50\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n          <text x=\"360\" y=\"59\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\">Máy nhận</text>\n          <line x1=\"100\" y1=\"55\" x2=\"184\" y2=\"55\" stroke=\"#0891b2\" stroke-width=\"2\" stroke-dasharray=\"5\"/>\n          <line x1=\"236\" y1=\"55\" x2=\"320\" y2=\"55\" stroke=\"#0891b2\" stroke-width=\"2\" stroke-dasharray=\"5\"/>\n        </svg>",
        "realLifeSteps": [
          "Tìm kiếm chính xác trên Google: Đặt cụm từ cần tìm trong dấu ngoặc kép (vd: \"định lí Thalès lớp 8\") hoặc dùng site:edu.vn để lọc trang giáo dục.",
          "Tổ chức thư mục: Tạo cấu trúc Lop8 → Toan / NguVan / TinHoc → BaiTap / DeThi để tìm lại trong 3 giây."
        ],
        "safetyNote": "Không kết nối Wi-Fi công cộng không mật khẩu để đăng nhập tài khoản ngân hàng hoặc tài khoản quan trọng; luôn kiểm tra giao thức HTTPS (ổ khóa).",
        "simpleExplain": "Gửi tin nhắn qua Internet giống như gửi bưu phẩm: tin nhắn được chia thành nhiều gói nhỏ, Router là người chỉ đường giúp gói tin đi đúng địa chỉ nhà người nhận.",
        "advancedAnalysis": "Trong mô hình TCP/IP, mỗi thiết bị có địa chỉ IP riêng để định danh và định tuyến gói tin qua nhiều nút mạng trung gian.",
        "quickCheck": {
          "question": "Khi tìm kiếm trên Google, để tìm chính xác một cụm từ nguyên văn, ta đặt cụm từ đó trong dấu nào?",
          "options": [
            "Dấu ngoặc kép \"...\"",
            "Dấu ngoặc đơn (...)",
            "Dấu chấm than !",
            "Dấu hoa thị *"
          ],
          "answerIndex": 0,
          "explain": "Dấu ngoặc kép \"...\" buộc công cụ tìm kiếm chỉ trả về kết quả chứa đúng nguyên văn cụm từ đó."
        },
        "sgk": {
          "onTap": true
        }
      },
      {
        "id": "t-ch4-b2",
        "title": "[Ôn tập Tin 7] Thuật toán tìm kiếm & sắp xếp",
        "objectives": [
          "Hiểu nguyên lý thuật toán tìm kiếm tuần tự, tìm kiếm nhị phân và sắp xếp nổi bọt (Bubble Sort).",
          "Biết đọc vết chương trình và phát hiện lỗi cú pháp / lỗi logic đơn giản."
        ],
        "coreKnowledge": [
          "<strong>Tìm kiếm tuần tự:</strong> Kiểm tra lần lượt từ phần tử đầu đến cuối danh sách.",
          "<strong>Tìm kiếm nhị phân:</strong> Chỉ áp dụng khi danh sách ĐÃ SẮP XẾP; mỗi bước so sánh với phần tử giữa để bỏ đi một nửa danh sách.",
          "<strong>Sắp xếp nổi bọt (Bubble Sort):</strong> So sánh từng cặp phần tử kề nhau, nếu sai thứ tự thì hoán đổi."
        ],
        "svgDiagram": "<svg viewBox=\"0 0 380 95\" width=\"360\" height=\"90\" xmlns=\"http://www.w3.org/2000/svg\">\n          <rect x=\"25\" y=\"25\" width=\"45\" height=\"45\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"47\" y=\"52\" text-anchor=\"middle\" font-weight=\"bold\">3</text>\n          <rect x=\"85\" y=\"25\" width=\"45\" height=\"45\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"107\" y=\"52\" text-anchor=\"middle\" font-weight=\"bold\">8</text>\n          <rect x=\"145\" y=\"25\" width=\"45\" height=\"45\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/><text x=\"167\" y=\"52\" text-anchor=\"middle\" font-weight=\"bold\">5</text>\n          <rect x=\"205\" y=\"25\" width=\"45\" height=\"45\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"227\" y=\"52\" text-anchor=\"middle\" font-weight=\"bold\">12</text>\n          <text x=\"295\" y=\"52\" font-size=\"12\" font-weight=\"bold\" fill=\"#0e7490\">So sánh &amp; Đổi chỗ</text>\n        </svg>",
        "realLifeSteps": [
          "Tìm tên bạn trong danh sách lớp chưa sắp xếp → Tìm kiếm tuần tự. Tra từ điển tiếng Anh (đã xếp A–Z) → Tìm kiếm nhị phân!",
          "Kiểm tra lỗi (Debug): Chạy thử với bộ dữ liệu nhỏ (ví dụ mảng 3 phần tử) để xem giá trị từng biến sau mỗi bước."
        ],
        "safetyNote": "Luôn sao lưu phiên bản chạy ổn định trước khi sửa đổi lớn trên mã nguồn.",
        "simpleExplain": "Tìm kiếm nhị phân giống như trò đoán số từ 1 đến 100: lần đầu đoán ngay số 50 ở giữa để loại bỏ một nửa số lượng ngay lập tức!",
        "advancedAnalysis": "Tìm kiếm nhị phân có độ phức tạp $O(\\log_2 n)$ nhanh hơn rất nhiều so với $O(n)$ của tìm kiếm tuần tự trên dữ liệu lớn.",
        "quickCheck": {
          "question": "Điều kiện bắt buộc để áp dụng thuật toán tìm kiếm nhị phân là gì?",
          "options": [
            "Danh sách phải được sắp xếp theo thứ tự (tăng dần hoặc giảm dần)",
            "Danh sách chỉ được có tối đa 5 phần tử",
            "Tất cả phần tử phải là số chẵn",
            "Không cần điều kiện gì"
          ],
          "answerIndex": 0,
          "explain": "Tìm kiếm nhị phân chỉ hoạt động đúng khi danh sách đã được sắp xếp có thứ tự."
        },
        "sgk": {
          "onTap": true
        }
      }
    ]
  }
];
