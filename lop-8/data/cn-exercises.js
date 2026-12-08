window.CN8_DATA = window.CN8_DATA || {};

window.CN8_DATA.exercises = (function () {
  const seeds = [
    ["ve-ki-thuat", "Nhận biết", "Trắc nghiệm", "Khổ giấy A4 có kích thước tiêu chuẩn là:", ["210 × 297 mm", "297 × 420 mm", "420 × 594 mm", "594 × 841 mm"], 0, "Khổ A4 chuẩn là 210 × 297 mm."],
    ["ve-ki-thuat", "Nhận biết", "Trắc nghiệm", "Nét liền đậm trên bản vẽ kĩ thuật dùng để vẽ:", ["Cạnh thấy, đường bao thấy", "Cạnh khuất", "Đường tâm", "Đường kích thước"], 0, "Nét liền đậm biểu diễn cạnh thấy và đường bao thấy."],
    ["ve-ki-thuat", "Thông hiểu", "Trắc nghiệm", "Tỉ lệ 2:1 trên bản vẽ kĩ thuật có nghĩa là:", ["Tỉ lệ phóng to gấp 2 lần kích thước thật", "Tỉ lệ thu nhỏ 2 lần", "Tỉ lệ nguyên hình", "Không đo được"], 0, "2:1 là tỉ lệ phóng to (bản vẽ lớn gấp 2 lần vật thật)."],
    ["ve-ki-thuat", "Thông hiểu", "Trắc nghiệm", "Chiếu vật thể theo hướng từ trên xuống dưới ta thu được hình chiếu nào?", ["Hình chiếu bằng", "Hình chiếu đứng", "Hình chiếu cạnh", "Hình cắt"], 0, "Từ trên xuống thu được hình chiếu bằng (đặt dưới hình chiếu đứng)."],
    ["ve-ki-thuat", "Vận dụng", "Điền từ", "Một tờ giấy A1 có thể cắt được thành ____ tờ giấy A4.", "8", "A1 = 2 A2 = 4 A3 = 8 A4."],
    ["ve-ki-thuat", "Thông hiểu", "Trắc nghiệm", "Đơn vị độ dài mặc định ghi trên bản vẽ cơ khí (nếu không ghi đơn vị) là:", ["Milimét (mm)", "Mét (m)", "Kilômét (km)", "Xen-ti-mét (cm)"], 0, "Trên bản vẽ cơ khí, kích thước độ dài mặc định tính bằng mm."],
    ["ve-ki-thuat", "Nhận biết", "Trắc nghiệm", "Bản vẽ nào dùng để thể hiện hình dạng bên trong và vị trí phòng ốc của ngôi nhà?", ["Mặt bằng", "Mặt đứng", "Bản vẽ lắp xe đạp", "Sơ đồ khối"], 0, "Mặt bằng là hình cắt bằng thể hiện vị trí tường, cửa, phòng ốc."],
    ["ve-ki-thuat", "Vận dụng", "Trắc nghiệm", "Trên bản vẽ có ghi kích thước là 50 với tỉ lệ 1:2. Kích thước thực tế của chi tiết là:", ["50 mm (trên bản vẽ luôn ghi kích thước thật)", "25 mm", "100 mm", "200 mm"], 0, "Con số kích thước ghi trên bản vẽ luôn là kích thước THẬT của vật thể, không phụ thuộc tỉ lệ."],
    ["ve-ki-thuat", "Vận dụng cao", "Trắc nghiệm", "Trình tự đọc bản vẽ chi tiết đúng quy chuẩn là:", ["Khung tên → Hình biểu diễn → Kích thước → Yêu cầu kĩ thuật", "Kích thước → Khung tên → Yêu cầu kĩ thuật → Hình biểu diễn", "Yêu cầu kĩ thuật → Khung tên → Hình biểu diễn", "Đọc ngẫu nhiên"], 0, "Trình tự chuẩn: Khung tên → Hình biểu diễn → Kích thước → Yêu cầu kĩ thuật."],
    ["ve-ki-thuat", "Thông hiểu", "Đúng/sai", "Khối tròn xoay (hình trụ, hình nón, hình cầu) luôn có hai hình chiếu giống nhau và một hình chiếu là hình tròn. Nhận định này Đúng hay Sai?", ["Đúng", "Sai"], 0, "Đúng. Ví dụ hình trụ có 2 hình chiếu là hình chữ nhật và 1 hình chiếu là hình tròn."],

    ["co-khi", "Nhận biết", "Trắc nghiệm", "Vật liệu nào thuộc nhóm kim loại màu?", ["Nhôm và Đồng", "Gang và Thép", "Nhựa PVC", "Cao su"], 0, "Nhôm, đồng và hợp kim của chúng thuộc nhóm kim loại màu."],
    ["co-khi", "Thông hiểu", "Trắc nghiệm", "Gang khác thép chủ yếu ở đặc điểm nào?", ["Hàm lượng cacbon lớn hơn 2,14% nên cứng và giòn hơn", "Dẻo hơn thép", "Là phi kim loại", "Không chứa sắt"], 0, "Gang có C > 2,14% nên giòn; Thép có C ≤ 2,14% nên dẻo dai."],
    ["co-khi", "Nhận biết", "Trắc nghiệm", "Dụng cụ nào dùng để đo đường kính ngoài, đường kính trong và chiều sâu lỗ chính xác đến 0,02–0,05 mm?", ["Thước cặp", "Thước dây vải", "Búa nguội", "Dũa dẹt"], 0, "Thước cặp dùng đo chính xác kích thước chi tiết cơ khí."],
    ["co-khi", "Vận dụng", "Điền từ", "Bánh dẫn có $D_1 = 30\\text{ cm}$, bánh bị dẫn có $D_2 = 15\\text{ cm}$. Tỉ số truyền $i =$ ____.", "2", "$i = D_1 / D_2 = 30 / 15 = 2$."],
    ["co-khi", "Vận dụng", "Điền từ", "Bánh dẫn $Z_1 = 40$ răng quay $60\\text{ vòng/phút}$, bánh bị dẫn $Z_2 = 20$ răng quay ____ vòng/phút.", "120", "$n_2 = (40/20) \\times 60 = 120\\text{ vòng/phút}$."],
    ["co-khi", "Vận dụng cao", "Trắc nghiệm", "Nếu muốn giảm tốc độ quay (bánh bị dẫn quay chậm hơn bánh dẫn) thì ta phải chọn:", ["Bánh bị dẫn có đường kính/số răng lớn hơn bánh dẫn", "Bánh bị dẫn nhỏ hơn bánh dẫn", "Hai bánh bằng nhau", "Không cần bánh bị dẫn"], 0, "Khi $D_2 > D_1$ thì $i = D_1/D_2 < 1$, tức giảm tốc độ quay."],
    ["co-khi", "Thông hiểu", "Trắc nghiệm", "Bộ truyền động nào giữ tỉ số truyền chính xác tuyệt đối nhờ ăn khớp răng?", ["Truyền động bánh răng / Truyền động xích", "Truyền động đai dẹt", "Truyền động ma sát trụ", "Dây cao su"], 0, "Truyền động ăn khớp (bánh răng, xích) không bị trượt nên giữ đúng tỉ số truyền."],
    ["co-khi", "Nhận biết", "Trắc nghiệm", "Cơ cấu biến chuyển động quay tròn thành chuyển động tịnh tiến qua lại là:", ["Cơ cấu tay quay – con trượt", "Bộ truyền động đai", "Bộ truyền động xích", "Bánh răng nón"], 0, "Tay quay – con trượt biến quay tròn thành tịnh tiến (pít-tông, máy khâu)."],
    ["co-khi", "Thông hiểu", "Đúng/sai", "Khi cưa kim loại, ta phải kẹp chặt vật cần cưa trên ê tô để đảm bảo an toàn và đường cưa thẳng. Nhận định này Đúng hay Sai?", ["Đúng", "Sai"], 0, "Đúng. Kẹp chặt phôi trên ê tô là quy tắc an toàn cơ khí bắt buộc."],
    ["co-khi", "Vận dụng", "Trắc nghiệm", "Thép không gỉ (inox) thường được dùng làm đồ dùng nhà bếp và dụng cụ y tế vì tính chất nổi bật nào?", ["Chống ăn mòn, sáng bóng và bền cơ học", "Rất giòn dễ vỡ", "Cách điện hoàn toàn như nhựa", "Mềm như cao su"], 0, "Inox chống gỉ sét tốt và bền chắc."],

    ["ki-thuat-dien", "Nhận biết", "Trắc nghiệm", "Khoảng cách an toàn tối thiểu khi tiếp xúc gần dây điện cao áp là do yêu cầu:", ["Phòng tránh phóng điện cao áp gây nguy hiểm tính mạng", "Để tiết kiệm điện", "Để dây điện mát hơn", "Không cần giữ khoảng cách"], 0, "Điện cao áp có thể phóng qua không khí gây tai nạn chết người."],
    ["ki-thuat-dien", "Nhận biết", "Trắc nghiệm", "Dụng cụ bảo hộ nào có tác dụng cách điện khi thao tác sửa chữa điện hạ áp?", ["Găng tay cao su cách điện và kìm bọc nhựa cách điện", "Găng tay vải ướt", "Thước sắt", "Dây đồng trần"], 0, "Cao su và nhựa là vật liệu cách điện an toàn."],
    ["ki-thuat-dien", "Thông hiểu", "Trắc nghiệm", "Trong sơ đồ khối mạch điện điều khiển, khối nào có nhiệm vụ tiếp nhận tín hiệu từ môi trường (ánh sáng, nhiệt độ)?", ["Khối cảm biến", "Khối nguồn điện", "Khối phụ tải", "Dây dẫn"], 0, "Cảm biến chuyển đổi đại lượng môi trường thành tín hiệu điện."],
    ["ki-thuat-dien", "Vận dụng", "Trắc nghiệm", "Cảm biến nhiệt độ phù hợp để ứng dụng trong thiết bị nào sau đây?", ["Bình đun nước tự ngắt hoặc quạt tự bật khi phòng nóng", "Đèn tự bật khi trời tối", "Cân điện tử", "Khóa cửa vân tay"], 0, "Cảm biến nhiệt độ đo nhiệt độ để điều khiển làm nóng/làm mát."],
    ["ki-thuat-dien", "Vận dụng", "Điền từ", "Số điện thoại gọi cấp cứu y tế khẩn cấp tại Việt Nam khi có người bị tai nạn điện giật là ____.", "115", "115 là số cấp cứu y tế; 114 là cứu hỏa/cứu nạn."],
    ["ki-thuat-dien", "Thông hiểu", "Đúng/sai", "Có thể dùng sào tre hoặc gậy gỗ khô để gạt dây điện đang chạm vào nạn nhân khi đứng trên ván gỗ khô. Nhận định này Đúng hay Sai?", ["Đúng", "Sai"], 0, "Đúng. Gỗ/tre khô là vật cách điện giúp tách nạn nhân an toàn nếu không kịp cắt cầu dao."],
    ["ki-thuat-dien", "Vận dụng cao", "Trắc nghiệm", "Chức năng chính của cầu dao tự động chống giật (Aptomat RCCB) trong gia đình là:", ["Tự động ngắt mạch nhanh chóng khi phát hiện dòng điện rò qua người hoặc xuống đất", "Tăng điện áp lên 500V", "Làm đèn sáng hơn", "Đo lượng nước tiêu thụ"], 0, "Aptomat chống giật bảo vệ tính mạng khi có sự cố rò điện."],
    ["ki-thuat-dien", "Nhận biết", "Trắc nghiệm", "Đâu là vật liệu DẪN ĐIỆN thường dùng làm lõi dây điện dân dụng?", ["Đồng và Nhôm", "Nhựa PVC", "Thủy tinh", "Gỗ khô"], 0, "Đồng và nhôm dẫn điện tốt."],
    ["ki-thuat-dien", "Thông hiểu", "Trắc nghiệm", "Khi lắp mạch điện điều khiển dùng mô đun cảm biến ánh sáng bật đèn, nguồn điện 12V DC cần chú ý điều gì?", ["Đấu đúng cực dương (+) và cực âm (-) của nguồn một chiều", "Đấu ngược cực cũng được", "Nhúng mạch vào nước", "Cắm trực tiếp vào ổ 220V không qua bộ đổi nguồn"], 0, "Mạch điện tử cảm biến 12V DC phải cấp đúng nguồn một chiều và đúng cực +/-."],
    ["ki-thuat-dien", "Vận dụng", "Trắc nghiệm", "Lắp bóng đèn học dùng cảm biến tiệm cận (siêu âm) giúp giải quyết vấn đề gì?", ["Tự bật/tắt khi có người ngồi vào bàn học, tránh quên tắt đèn gây lãng phí điện", "Làm tăng hóa đơn tiền điện", "Phát nhạc thay loa", "Thay thế máy tính"], 0, "Tự động hóa tiết kiệm điện năng và tiện lợi."],

    ["thiet-ke-ki-thuat", "Nhận biết", "Trắc nghiệm", "Quy trình thiết kế kĩ thuật cơ bản gồm bao nhiêu bước chính?", ["5 bước", "2 bước", "1 bước", "10 bước"], 0, "5 bước: Xác định vấn đề → Tìm hiểu & đề xuất giải pháp → Lựa chọn & lập hồ sơ → Chế tạo nguyên mẫu → Thử nghiệm & hoàn thiện."],
    ["thiet-ke-ki-thuat", "Thông hiểu", "Trắc nghiệm", "Mục đích của bước 'Chế tạo nguyên mẫu và thử nghiệm' là gì?", ["Kiểm tra khả năng hoạt động thực tế của sản phẩm để phát hiện lỗi và cải tiến", "Trang trí cho đẹp rồi bỏ đi", "Bỏ qua bản vẽ", "Tăng giá bán"], 0, "Thử nghiệm nguyên mẫu giúp kiểm chứng thiết kế trước khi hoàn thiện."],
    ["thiet-ke-ki-thuat", "Vận dụng", "Trắc nghiệm", "Khi thiết kế một giá đỡ điện thoại học trực tuyến, tiêu chí nào quan trọng nhất về công năng?", ["Đứng vững chắc, góc nghiêng dễ nhìn màn hình và không che nút bấm", "Phải nặng 20 kg", "Phải làm bằng vàng", "Không đặt được điện thoại"], 0, "Thiết kế luôn ưu tiên công năng sử dụng an toàn và tiện lợi."],
    ["thiet-ke-ki-thuat", "Thông hiểu", "Đúng/sai", "Thiết kế kĩ thuật chỉ cần làm một lần từ đầu đến cuối, không bao giờ phải quay lại chỉnh sửa bản vẽ nếu thử nghiệm chưa đạt. Nhận định này Đúng hay Sai?", ["Sai", "Đúng"], 0, "Sai. Quá trình thiết kế mang tính lặp, có thể quay lại chỉnh sửa giải pháp/bản vẽ khi thử nghiệm chưa đạt."],
    ["thiet-ke-ki-thuat", "Nhận biết", "Trắc nghiệm", "Ngành nghề nào chuyên thiết kế bản vẽ kiến trúc nhà ở, công trình dân dụng?", ["Kiến trúc sư", "Thợ sửa đồng hồ", "Kĩ sư hóa dầu", "Bác sĩ nha khoa"], 0, "Kiến trúc sư thiết kế không gian và bản vẽ công trình."],
    ["thiet-ke-ki-thuat", "Vận dụng", "Trắc nghiệm", "Sử dụng gỗ vụn, tre hoặc nhựa tái chế trong thiết kế sản phẩm học tập thể hiện tiêu chí nào?", ["Thân thiện với môi trường và tiết kiệm chi phí", "Gây ô nhiễm hơn", "Làm sản phẩm nhanh hỏng", "Lãng phí tài nguyên"], 0, "Tái chế vật liệu giúp bảo vệ môi trường và giảm chi phí."],

    // === Bổ sung 24 bài tập đạt đủ 60 câu (15 câu/chương) ===
    ["ve-ki-thuat", "Thông hiểu", "Trắc nghiệm", "Khổ giấy A0 có diện tích gấp bao nhiêu lần khổ giấy A4?", ["16 lần", "8 lần", "4 lần", "32 lần"], 0, "$A0 = 2A1 = 4A2 = 8A3 = 16A4$."],
    ["ve-ki-thuat", "Nhận biết", "Trắc nghiệm", "Loại nét vẽ nào dùng để vẽ đường trục đối xứng và đường tâm vòng tròn trên bản vẽ kĩ thuật?", ["Nét gạch dài chấm mảnh", "Nét liền đậm", "Nét đứt mảnh", "Nét liền mảnh"], 0, "Nét gạch dài chấm mảnh dùng để biểu diễn đường tâm và trục đối xứng."],
    ["ve-ki-thuat", "Thông hiểu", "Trắc nghiệm", "Trong bản vẽ nhà, mặt biểu diễn nào thể hiện hình dáng mặt ngoài (mặt chính, mặt bên) của ngôi nhà?", ["Mặt đứng", "Mặt bằng", "Mặt cắt", "Khung tên"], 0, "Mặt đứng diễn tả hình dáng kiến trúc bên ngoài ngôi nhà."],
    ["ve-ki-thuat", "Vận dụng", "Điền từ", "Chiều dài thật của chi tiết là 120 mm, vẽ theo tỉ lệ thu nhỏ 1:2 thì chiều dài đo trên bản vẽ bằng ____ mm.", "60", "$120 / 2 = 60\\text{ mm}$."],
    ["ve-ki-thuat", "Vận dụng cao", "Tự luận", "Trình bày cách phân biệt công dụng giữa Bản vẽ chi tiết và Bản vẽ lắp, đồng thời nêu vai trò của bảng kê trong bản vẽ lắp.", "isOpenEnded", "Bài mẫu: Bản vẽ chi tiết dùng để chế tạo và kiểm tra từng chi tiết máy riêng lẻ; còn Bản vẽ lắp dùng để lắp ráp hoàn chỉnh sản phẩm. Bảng kê trong bản vẽ lắp liệt kê đầy đủ thứ tự, tên gọi, số lượng và vật liệu của các chi tiết giúp thợ lắp ráp đối chiếu chính xác."],

    ["co-khi", "Nhận biết", "Trắc nghiệm", "Khi gia công dũa kim loại bằng tay, bước tạo lực cắt chính diễn ra ở hành trình nào?", ["Đẩy dũa tiến về phía trước", "Kéo dũa lùi về", "Xoay tròn cây dũa tại chỗ", "Nhấc dũa lên cao"], 0, "Răng dũa chỉ cắt vật liệu khi đẩy dũa tiến về trước; khi kéo lùi cần giảm lực để bảo vệ lưỡi dũa."],
    ["co-khi", "Thông hiểu", "Trắc nghiệm", "Đĩa xe đạp có $Z_1 = 48$ răng, líp có $Z_2 = 16$ răng. Tỉ số truyền $i$ bằng:", ["3", "0,33", "32", "64"], 0, "$i = Z_1 / Z_2 = 48 / 16 = 3$."],
    ["co-khi", "Vận dụng", "Trắc nghiệm", "Trên bộ truyền động đai, vì sao không được dùng tay chạm vào dây đai khi động cơ đang quay?", ["Dây đai đang chuyển động với lực căng lớn rất dễ cuốn kẹt tay gây chấn thương", "Vì làm dây đai đổi màu", "Vì làm tăng tốc độ động cơ", "Vì dây đai không di chuyển"], 0, "Dễ bị cuốn kẹt tay vào bánh đai khi đang vận hành."],
    ["co-khi", "Vận dụng", "Điền từ", "Chiếc kìm và cây kéo là ứng dụng quen thuộc của cơ cấu đòn ________ trong cơ khí.", "bẩy", "Cơ cấu đòn bẩy giúp khuếch đại lực cắt/kẹp."],
    ["co-khi", "Vận dụng cao", "Tự luận", "Giải thích vì sao xích xe đạp cần được tra dầu mỡ định kì và lắp hộp chắn xích.", "isOpenEnded", "Bài mẫu: Tra dầu mỡ giúp giảm ma sát, chống gỉ sét giữa các mắt xích và răng đĩa/líp giúp đạp xe nhẹ và tăng tuổi thọ bộ truyền động. Lắp hộp chắn xích giúp ngăn bụi bẩn bắn vào xích và tránh quần áo bị cuốn kẹt khi đạp xe."],

    ["ki-thuat-dien", "Nhận biết", "Trắc nghiệm", "Bút thử điện dùng để kiểm tra đại lượng nào trước khi sửa chữa ổ cắm điện?", ["Kiểm tra xem dây dẫn hoặc vỏ thiết bị có điện áp rò/nguồn điện hay không", "Đo chiều dài dây điện", "Đo nhiệt độ bóng đèn", "Cắt dây đồng"], 0, "Đèn neon trong bút thử điện sáng giúp nhận biết chỗ có điện để tránh điện giật."],
    ["ki-thuat-dien", "Thông hiểu", "Trắc nghiệm", "Khi thấy người bị điện giật đang nằm dưới nền nhà ẩm ướt và đã ngắt được nguồn điện, hành động nào ĐÚNG tiếp theo?", ["Kiểm tra hô hấp, nhịp thở, gọi cấp cứu 115 và thực hiện sơ cứu nếu cần", "Đổ nước lạnh lên người nạn nhân", "Lấy đất cát đắp lên người nạn nhân", "Kéo chân chạy vòng quanh"], 0, "Kiểm tra tình trạng hô hấp, thông thoáng đường thở, gọi 115 và hô hấp nhân tạo/ép tim ngoài lồng ngực khi nạn nhân ngừng thở."],
    ["ki-thuat-dien", "Thông hiểu", "Trắc nghiệm", "Mô đun cảm biến ánh sáng dùng để điều khiển bật/tắt hệ thống nào sau đây là hợp lí nhất?", ["Đèn chiếu sáng sân vườn tự bật khi trời tối và tắt khi trời sáng", "Bình đun nước siêu tốc tự ngắt khi sôi", "Quạt điện quay mạnh hơn khi trời nóng", "Còi báo khói cháy"], 0, "Cảm biến ánh sáng phát hiện cường độ sáng tối để đóng ngắt đèn chiếu sáng."],
    ["ki-thuat-dien", "Vận dụng", "Điền từ", "Số điện thoại gọi Cảnh sát Phòng cháy chữa cháy khi có sự cố chập cháy điện là ____.", "114", "114 là số gọi Cứu hỏa / Cứu nạn."],
    ["ki-thuat-dien", "Vận dụng cao", "Tự luận", "Phân tích vai trò của từng khối (Nguồn điện, Cảm biến, Khối xử lí, Phụ tải) trong mạch tự động bật quạt khi nhiệt độ phòng vượt quá 30°C.", "isOpenEnded", "Bài mẫu: (1) Nguồn điện cung cấp năng lượng nuôi toàn mạch; (2) Cảm biến nhiệt độ đo nhiệt độ không khí và gửi tín hiệu về khối xử lí; (3) Khối xử lí so sánh nếu > 30°C sẽ phát lệnh đóng rơ-le; (4) Phụ tải (quạt điện) nhận điện quay làm mát phòng."],

    ["thiet-ke-ki-thuat", "Nhận biết", "Trắc nghiệm", "Bước ĐẦU TIÊN trong quy trình thiết kế kĩ thuật gồm 5 bước là:", ["Xác định vấn đề, nhu cầu cần giải quyết", "Chế tạo ngay sản phẩm hàng loạt", "Vẽ màu trang trí bao bì", "Đem sản phẩm đi bán"], 0, "Mọi dự án thiết kế đều bắt đầu từ việc xác định rõ vấn đề thực tế và yêu cầu đặt ra."],
    ["thiet-ke-ki-thuat", "Thông hiểu", "Trắc nghiệm", "Trong giai đoạn 'Tìm hiểu và đề xuất các giải pháp', người thiết kế nên làm gì?", ["Đưa ra nhiều phương án khác nhau rồi so sánh ưu – nhược điểm để chọn phương án tối ưu", "Chỉ nghĩ đúng 1 cách và làm luôn không cần so sánh", "Bỏ qua chi phí vật liệu", "Sao chép nguyên mẫu hỏng"], 0, "So sánh nhiều giải pháp giúp chọn được phương án hiệu quả, an toàn và kinh tế nhất."],
    ["thiet-ke-ki-thuat", "Thông hiểu", "Trắc nghiệm", "Hồ sơ kĩ thuật (bản vẽ thiết kế) được lập ở bước thứ mấy trong quy trình thiết kế kĩ thuật?", ["Bước 3: Lựa chọn giải pháp và lập hồ sơ thiết kế", "Bước 1", "Bước 5", "Không cần lập hồ sơ"], 0, "Sau khi chọn giải pháp tối ưu, người thiết kế lập bản vẽ và bảng dự trù vật liệu ở bước 3 trước khi chế tạo nguyên mẫu."],
    ["thiet-ke-ki-thuat", "Nhận biết", "Trắc nghiệm", "Tiêu chí 'công thái học' khi thiết kế chiếc ghế ngồi học cho học sinh lớp 8 hướng tới điều gì?", ["Phù hợp chiều cao cơ thể, tựa lưng thoải mái chống gù lưng và mỏi cổ", "Màu sắc sặc sỡ nhất", "Giá thành đắt nhất", "Nặng trên 50 kg"], 0, "Thiết kế phù hợp kích thước và tư thế tự nhiên của người dùng giúp bảo vệ sức khỏe."],
    ["thiet-ke-ki-thuat", "Thông hiểu", "Đúng/sai", "Thử nghiệm nguyên mẫu thất bại hoặc chưa đạt yêu cầu là cơ hội để phân tích lỗi và hoàn thiện thiết kế tốt hơn. Nhận định này Đúng hay Sai?", ["Đúng", "Sai"], 0, "Đúng. Thử nghiệm và phản hồi cải tiến là bản chất cốt lõi của thiết kế kĩ thuật."],
    ["thiet-ke-ki-thuat", "Vận dụng", "Trắc nghiệm", "Khi lập dự toán chi phí cho mô hình đèn học tái chế, ngoài vật liệu chính (bìa, vỏ chai), cần tính thêm yếu tố nào?", ["Linh kiện điện an toàn (đui đèn, bóng LED 5V/12V, công tắc, dây dẫn) và dụng cụ gia công", "Tiền mua cả phòng học", "Chỉ tính mỗi tiền keo dán", "Không cần dự toán"], 0, "Dự toán đầy đủ linh kiện và vật tư giúp kiểm soát ngân sách chế tạo."],
    ["thiet-ke-ki-thuat", "Vận dụng", "Điền từ", "Giai đoạn tạo ra sản phẩm mẫu đầu tiên để chạy thử trước khi sản xuất gọi là chế tạo ____.", "nguyên mẫu", "Bước 4 là Chế tạo nguyên mẫu (prototype) và thử nghiệm."],
    ["thiet-ke-ki-thuat", "Vận dụng", "Trắc nghiệm", "Ngành nghề nào chuyên nghiên cứu thiết kế mạch điện tử, cảm biến và hệ thống điều khiển tự động?", ["Kĩ sư kĩ thuật điện – tự động hóa", "Nhân viên kế toán", "Hướng dẫn viên du lịch", "Biên tập viên văn học"], 0, "Kĩ sư điện – tự động hóa thiết kế mạch điều khiển và hệ thống cảm biến."],
    ["thiet-ke-ki-thuat", "Vận dụng cao", "Tự luận", "Đề xuất ý tưởng thiết kế 1 dụng cụ sắp xếp dây sạc và bút gọn gàng trên bàn học theo 5 bước thiết kế kĩ thuật.", "isOpenEnded", "Bài mẫu: (1) Vấn đề: dây sạc hay rối, bút dễ rơi khỏi bàn; (2) Đề xuất: hộp chia ngăn có khe kẹp dây bằng gỗ ép hoặc hộp giấy cứng tái chế; (3) Bản vẽ: hộp chữ nhật 20×10×8 cm có 3 rãnh kẹp dây bên hông; (4) Chế tạo mẫu từ bìa cứng/gỗ mỏng; (5) Thử đặt 5 cây bút và 3 dây sạc để kiểm tra độ vững, gia cố đế chống trượt."]
  ];

  const out = [];
  for (let i = 0; i < seeds.length; i++) {
    const s = seeds[i];
    const [topicKey, level, type, q, optOrAns, ansOrSol, solMaybe] = s;
    const isOpen = optOrAns === "isOpenEnded";
    const isFill = !isOpen && typeof optOrAns === "string";
    out.push({
      id: `cnex-${String(i + 1).padStart(2, "0")}`,
      topicKey,
      level,
      type,
      question: q,
      options: (isFill || isOpen) ? undefined : optOrAns,
      answer: (isFill || isOpen) ? undefined : ansOrSol,
      accepts: isFill ? [optOrAns] : undefined,
      isOpenEnded: isOpen || undefined,
      hints: [
        "Bước 1: Xác định chủ đề bài học (Vẽ KT / Cơ khí / Điện / Thiết kế).",
        "Bước 2: Nhớ lại tiêu chuẩn, công thức hoặc quy tắc an toàn tương ứng.",
        "Bước 3: Đối chiếu hoặc trình bày đủ ý theo bài mẫu."
      ],
      solution: isOpen ? ansOrSol : (isFill ? ansOrSol : (typeof ansOrSol === "string" ? ansOrSol : solMaybe))
    });
  }
  return out;
})();
