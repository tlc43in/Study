window.LY8_DATA = window.LY8_DATA || {};

window.LY8_DATA.exams = {
  coreExams: [
    {
      id: "ly-15p",
      title: "Kiểm tra 15 phút – Chuyển động, Vận tốc & Lực",
      mode: "15p",
      durationMin: 15,
      level: "Trung bình",
      description: "Đề kiểm tra nhanh 15 phút gồm trắc nghiệm và tính toán cơ học cơ bản.",
      questions: [
        {
          id: "l15-1", type: "mcq", topicKey: "co-hoc", points: 2,
          question: "Công thức tính vận tốc là:",
          options: ["$v = \\frac{s}{t}$", "$v = s \\cdot t$", "$v = \\frac{t}{s}$", "$v = F \\cdot s$"],
          answer: 0,
          solution: "$v = \\frac{s}{t}$."
        },
        {
          id: "l15-2", type: "mcq", topicKey: "co-hoc", points: 2,
          question: "Khi xe buýt đột ngột tăng tốc (phóng nhanh về trước), hành khách đang đứng sẽ bị ngả người về phía nào do quán tính?",
          options: ["Ngả về phía sau", "Chúi về phía trước", "Nghiêng sang phải", "Đứng im hoàn toàn"],
          answer: 0,
          solution: "Chân theo xe tiến tới trước, thân trên theo quán tính giữ nguyên trạng thái đứng yên nên ngả ra sau."
        },
        {
          id: "l15-3", type: "mcq", topicKey: "co-hoc", points: 2,
          question: "Đơn vị chuẩn (SI) của lực là:",
          options: ["Niutơn (N)", "Jun (J)", "Oát (W)", "Paxcan (Pa)"],
          answer: 0,
          solution: "Đơn vị của lực là Niutơn (N)."
        },
        {
          id: "l15-4", type: "fill", topicKey: "co-hoc", points: 2,
          question: "Đổi đơn vị: $72\\text{ km/h} =$ ____ m/s.",
          accepts: ["20", "20m/s"],
          solution: "$72 : 3.6 = 20\\text{ m/s}$."
        },
        {
          id: "l15-5", type: "fill", topicKey: "co-hoc", points: 2,
          question: "Một xe đạp đi $300\\text{ m}$ trong $60\\text{ s}$. Vận tốc của xe là ____ m/s.",
          accepts: ["5", "5m/s"],
          solution: "$300 : 60 = 5\\text{ m/s}$."
        }
      ]
    },
    {
      id: "ly-45p",
      title: "Kiểm tra 45 phút – Áp suất, Lực đẩy Ác-si-mét & Công",
      mode: "45p",
      durationMin: 45,
      level: "Trung bình - Khá",
      description: "Đề kiểm tra 1 tiết kết hợp trắc nghiệm và bài toán tính áp suất, lực đẩy Ác-si-mét, công suất.",
      questions: [
        {
          id: "l45-1", type: "mcq", topicKey: "ap-suat", points: 1.5,
          question: "Công thức tính áp suất chất lỏng ở độ sâu $h$ là:",
          options: ["$p = d \\cdot h$", "$p = \\frac{F}{S}$", "$p = d \\cdot V$", "$p = F \\cdot s$"],
          answer: 0,
          solution: "$p = d \\cdot h$."
        },
        {
          id: "l45-2", type: "mcq", topicKey: "ap-suat", points: 1.5,
          question: "Điều kiện để một vật <strong>nổi lên</strong> trên mặt thoáng chất lỏng là:",
          options: ["$P < F_A$ (hay $d_{\\text{vật}} < d_{\\text{lỏng}}$)", "$P > F_A$", "$P = F_A$", "$F_A = 0$"],
          answer: 0,
          solution: "Khi $F_A > P$ (trọng lượng riêng vật nhỏ hơn chất lỏng), vật nổi lên."
        },
        {
          id: "l45-3", type: "mcq", topicKey: "cong-co-nang", points: 1.5,
          question: "Công suất được xác định bằng:",
          options: ["Công thực hiện được trong một đơn vị thời gian ($\\mathcal{P} = \\frac{A}{t}$)", "Tích của lực và quãng đường", "Thương của quãng đường và thời gian", "Tích của khối lượng và độ cao"],
          answer: 0,
          solution: "$\\mathcal{P} = \\frac{A}{t}$."
        },
        {
          id: "l45-4", type: "fill", topicKey: "ap-suat", points: 2,
          question: "Một vật có thể tích $0.004\\text{ m}^3$ chìm hoàn toàn trong nước ($d = 10\\,000\\text{ N/m}^3$). Lực đẩy Ác-si-mét tác dụng lên vật là ____ N.",
          accepts: ["40", "40N"],
          solution: "$F_A = 10\\,000 \\cdot 0.004 = 40\\text{ N}$."
        },
        {
          id: "l45-5", type: "essay", topicKey: "cong-co-nang", points: 3.5,
          question: "Tự luận tính toán: Một cần cẩu nâng một thùng hàng nặng $2000\\text{ N}$ lên độ cao $6\\text{ m}$ trong thời gian $24\\text{ giây}$. Tính công thực hiện và công suất của cần cẩu.",
          rubric: [
            "Tính đúng công cơ học: $A = F \\cdot s = 2000 \\cdot 6 = 12\\,000\\text{ J}$ (1.5 điểm).",
            "Tính đúng công suất: $\\mathcal{P} = \\frac{A}{t} = \\frac{12\\,000}{24} = 500\\text{ W}$ (1.5 điểm).",
            "Ghi đúng đơn vị J và W (0.5 điểm)."
          ],
          solution: "$A = 2000 \\cdot 6 = 12\\,000\\text{ J}$; $\\mathcal{P} = \\frac{12\\,000}{24} = 500\\text{ W}$."
        }
      ]
    },
    {
      id: "ly-chuong",
      title: "Đề ôn tập Chương 4 – Nhiệt học & Thực hành",
      mode: "chapter",
      durationMin: 30,
      level: "Khá",
      description: "Ôn tập trọng tâm cấu tạo chất, 3 hình thức truyền nhiệt, nhiệt lượng và phương trình cân bằng nhiệt.",
      questions: [
        {
          id: "lc-1", type: "mcq", topicKey: "nhiet-hoc", points: 2,
          question: "Hình thức truyền nhiệt chủ yếu của chất rắn (như thanh đồng, thìa inox) là:",
          options: ["Dẫn nhiệt", "Đối lưu", "Bức xạ nhiệt", "Bay hơi"],
          answer: 0,
          solution: "Dẫn nhiệt là hình thức truyền nhiệt chủ yếu ở chất rắn."
        },
        {
          id: "lc-2", type: "mcq", topicKey: "nhiet-hoc", points: 2,
          question: "Ánh nắng Mặt Trời truyền xuống Trái Đất qua khoảng chân không bằng hình thức nào?",
          options: ["Bức xạ nhiệt", "Dẫn nhiệt", "Đối lưu", "Thực hiện công"],
          answer: 0,
          solution: "Bức xạ nhiệt truyền được qua chân không."
        },
        {
          id: "lc-3", type: "fill", topicKey: "nhiet-hoc", points: 2,
          question: "Nhiệt lượng cần để đun $1\\text{ kg}$ nước ($c = 4200\\text{ J/kg.K}$) tăng từ $30^\\circ\\text{C}$ lên $80^\\circ\\text{C}$ là ____ kJ.",
          accepts: ["210", "210kj", "210000"],
          solution: "$Q = 1 \\cdot 4200 \\cdot 50 = 210\\,000\\text{ J} = 210\\text{ kJ}$."
        },
        {
          id: "lc-4", type: "essay", topicKey: "nhiet-hoc", points: 4,
          question: "Tự luận: Trộn $2\\text{ kg}$ nước ở $60^\\circ\\text{C}$ với $2\\text{ kg}$ nước ở $20^\\circ\\text{C}$ (bỏ qua hao phí). Tính nhiệt độ khi có cân bằng nhiệt.",
          rubric: [
            "Viết phương trình cân bằng nhiệt $Q_{\\text{tỏa}} = Q_{\\text{thu}}$ (1.5 điểm).",
            "Thay số đúng: $2\\cdot c\\cdot (60 - t) = 2\\cdot c\\cdot (t - 20)$ (1.5 điểm).",
            "Giải đúng $t = 40^\\circ\\text{C}$ (1 điểm)."
          ],
          solution: "$60 - t = t - 20 \\Rightarrow 2t = 80 \\Rightarrow t = 40^\\circ\\text{C}$."
        }
      ]
    },
    {
      id: "ly-final",
      title: "Đề Ôn Thi Tổng Hợp Hết Môn Vật Lý Lớp 8 (60 phút)",
      mode: "final",
      durationMin: 60,
      level: "Tổng hợp chuẩn",
      description: "Đề thi tổng hợp hết môn bao phủ Cơ học, Áp suất, Công – Công suất, Cơ năng và Nhiệt học.",
      questions: [
        {
          id: "lf-1", type: "mcq", topicKey: "co-hoc", points: 1.5,
          question: "Một người đi bộ đều với vận tốc $1.5\\text{ m/s}$ trong $100\\text{ s}$ đi được quãng đường là:",
          options: ["$150\\text{ m}$", "$15\\text{ m}$", "$1500\\text{ m}$", "$66.7\\text{ m}$"],
          answer: 0,
          solution: "$s = v \\cdot t = 1.5 \\cdot 100 = 150\\text{ m}$."
        },
        {
          id: "lf-2", type: "mcq", topicKey: "ap-suat", points: 1.5,
          question: "Một cái xẻng có đầu lưỡi vát mỏng, nhọn để làm gì?",
          options: ["Giảm diện tích tiếp xúc $S$ nhằm tăng áp suất $p$ giúp xắn đất dễ hơn", "Tăng diện tích $S$ để giảm áp suất", "Giảm khối lượng xẻng", "Tạo ma sát nghỉ"],
          answer: 0,
          solution: "Giảm $S$ giúp tăng áp suất $p = \\frac{F}{S}$."
        },
        {
          id: "lf-3", type: "mcq", topicKey: "cong-co-nang", points: 1.5,
          question: "Khi thả một hòn bi lăn từ đỉnh dốc xuống chân dốc (bỏ qua ma sát), năng lượng chuyển hóa như thế nào?",
          options: ["Thế năng chuyển hóa thành Động năng", "Động năng chuyển hóa thành Thế năng", "Cả hai cùng giảm", "Không có sự chuyển hóa"],
          answer: 0,
          solution: "Độ cao giảm (thế năng giảm), tốc độ tăng (động năng tăng)."
        },
        {
          id: "lf-4", type: "mcq", topicKey: "nhiet-hoc", points: 1.5,
          question: "Hiện tượng khuếch tán xảy ra nhanh hơn khi nhiệt độ tăng chứng tỏ điều gì?",
          options: [
            "Nhiệt độ càng cao thì các nguyên tử, phân tử chuyển động hỗn độn càng nhanh",
            "Các phân tử đứng yên khi lạnh",
            "Phân tử nước nở to ra",
            "Áp suất chất lỏng bằng 0"
          ],
          answer: 0,
          solution: "Chuyển động nhiệt của phân tử tỉ lệ thuận với nhiệt độ."
        },
        {
          id: "lf-5", type: "fill", topicKey: "cong-co-nang", points: 1.5,
          question: "Một động cơ có công suất $2\\text{ kW}$ ($2000\\text{ W}$) hoạt động trong $10\\text{ s}$ sinh ra công là ____ J.",
          accepts: ["20000", "20.000", "20kj"],
          solution: "$A = \\mathcal{P} \\cdot t = 2000 \\cdot 10 = 20\\,000\\text{ J}$."
        },
        {
          id: "lf-6", type: "essay", topicKey: "nhiet-hoc", points: 2.5,
          question: "Tự luận: Tính nhiệt lượng cần thiết để đun sôi $1.5\\text{ kg}$ nước ($c = 4200\\text{ J/kg.K}$) từ $20^\\circ\\text{C}$ lên $100^\\circ\\text{C}$.",
          rubric: [
            "Xác định đúng $\\Delta t = 100 - 20 = 80^\\circ\\text{C}$ (0.5 điểm).",
            "Viết đúng công thức $Q = m \\cdot c \\cdot \\Delta t$ (0.5 điểm).",
            "Tính đúng $Q = 1.5 \\cdot 4200 \\cdot 80 = 504\\,000\\text{ J}$ ($504\\text{ kJ}$) (1.5 điểm)."
          ],
          solution: "$Q = 1.5 \\cdot 4200 \\cdot (100 - 20) = 504\\,000\\text{ J} = 504\\text{ kJ}$."
        },
        {
          id: "lf-7", type: "mcq", topicKey: "dien-hoc", points: 1,
          question: "Một khối đá có thể tích $2\\text{ m}^3$ và khối lượng $5200\\text{ kg}$. Khối lượng riêng của đá là:",
          options: ["$2600\\text{ kg/m}^3$", "$10400\\text{ kg/m}^3$", "$260\\text{ kg/m}^3$", "$5200\\text{ kg/m}^3$"],
          answer: 0,
          solution: "$D = \\frac{m}{V} = \\frac{5200}{2} = 2600\\text{ kg/m}^3$."
        },
        {
          id: "lf-8", type: "mcq", topicKey: "dien-hoc", points: 1,
          question: "Thiết bị nào sau đây hoạt động dựa trên <strong>tác dụng nhiệt</strong> của dòng điện?",
          options: ["Bàn là điện và ấm siêu tốc", "Chuông điện kêu vang", "Nam châm điện nâng sắt", "Đèn LED báo hiệu không tỏa nhiệt đáng kể"],
          answer: 0,
          solution: "Bàn là điện và ấm siêu tốc biến đổi điện năng chủ yếu thành nhiệt năng nhờ tác dụng nhiệt của dòng điện."
        },
        {
          id: "lf-9", type: "mcq", topicKey: "co-hoc", points: 1,
          question: "Một vật có trọng lượng $P = 12\\text{ N}$ nhúng ngập trong nước chịu lực đẩy Ác-si-mét $F_A = 15\\text{ N}$. Khi buông tay, vật sẽ thế nào?",
          options: ["Nổi lên mặt thoáng", "Chìm xuống đáy", "Lơ lửng tại chỗ", "Đứng yên giữa bể"],
          answer: 0,
          solution: "Vì $F_A > P$ ($15\\text{ N} > 12\\text{ N}$) nên vật nổi lên."
        },
        {
          id: "lf-10", type: "fill", topicKey: "ap-suat", points: 1,
          question: "Tác dụng lực $F = 200\\text{ N}$ vuông góc lên diện tích bị ép $S = 0.04\\text{ m}^2$. Áp suất gây ra bằng ____ Pa.",
          accepts: ["5000", "5.000", "5000pa"],
          solution: "$p = \\frac{F}{S} = \\frac{200}{0.04} = 5000\\text{ Pa}$."
        }
      ]
    },
    {
      id: "ly-hsg",
      title: "Đề Bồi dưỡng HSG & Vận dụng cao – Vật Lí 8",
      mode: "hsg",
      durationMin: 45,
      level: "Vận dụng cao (HSG)",
      description: "Bài toán tổng hợp chuyển động, áp suất – lực đẩy Ác-si-mét, đòn bẩy, nhiệt học và mạch điện.",
      questions: [
        {
          id: "lhsg-1", type: "mcq", topicKey: "co-hoc", points: 1.5,
          question: "Một ô tô đi nửa quãng đường đầu với tốc độ $v_1 = 40\\text{ km/h}$ và nửa quãng đường sau với $v_2 = 60\\text{ km/h}$. Tốc độ trung bình trên cả quãng đường là:",
          options: ["$48\\text{ km/h}$", "$50\\text{ km/h}$", "$45\\text{ km/h}$", "$52\\text{ km/h}$"],
          answer: 0,
          solution: "$v_{\\text{tb}} = \\frac{2 v_1 v_2}{v_1 + v_2} = \\frac{2 \\cdot 40 \\cdot 60}{40 + 60} = 48\\text{ km/h}$."
        },
        {
          id: "lhsg-2", type: "mcq", topicKey: "ap-suat", points: 1.5,
          question: "Hai khối đặc A (khối lượng riêng $D_1$) và B (khối lượng riêng $D_2$) cùng thể tích được thả chìm hoàn toàn vào nước ($D_n$). Lực đẩy Ác-si-mét tác dụng lên hai khối như thế nào?",
          options: ["Bằng nhau vì cùng thể tích chìm trong cùng một chất lỏng", "Khối nặng hơn chịu lực đẩy lớn hơn", "Khối nhẹ hơn chịu lực đẩy lớn hơn", "Không xác định được"],
          answer: 0,
          solution: "$F_A = d \\cdot V$: cùng chất lỏng và cùng thể tích chiếm chỗ nên $F_A$ bằng nhau."
        },
        {
          id: "lhsg-3", type: "mcq", topicKey: "cong-co-nang", points: 1.5,
          question: "Một đòn bẩy cân bằng nằm ngang có cánh tay đòn lực nâng $l_1 = 60\\text{ cm}$ và cánh tay đòn trọng vật $l_2 = 20\\text{ cm}$. Nếu muốn nâng vật nặng $600\\text{ N}$, lực tối thiểu cần đặt ở đầu còn lại là:",
          options: ["$200\\text{ N}$", "$1800\\text{ N}$", "$300\\text{ N}$", "$100\\text{ N}$"],
          answer: 0,
          solution: "$F_1 \\cdot l_1 = F_2 \\cdot l_2 \\Rightarrow F_1 = 600 \\cdot \\frac{20}{60} = 200\\text{ N}$."
        },
        {
          id: "lhsg-4", type: "fill", topicKey: "nhiet-hoc", points: 1.5,
          question: "Thả miếng đồng nặng $0.5\\text{ kg}$ ($c_1 = 380\\text{ J/kg.K}$) ở $100^\\circ\\text{C}$ vào $0.5\\text{ kg}$ nước ($c_2 = 4200\\text{ J/kg.K}$) ở $20^\\circ\\text{C}$. Nhiệt độ cân bằng xấp xỉ ____ °C (làm tròn 1 chữ số thập phân, vd 26.6).",
          accepts: ["26.6", "26,6"],
          solution: "$0.5 \\cdot 380 \\cdot (100 - t) = 0.5 \\cdot 4200 \\cdot (t - 20) \\Rightarrow 38000 - 380t = 4200t - 84000 \\Rightarrow t = \\frac{122000}{4580} \\approx 26.6^\\circ\\text{C}$."
        },
        {
          id: "lhsg-5", type: "mcq", topicKey: "dien-hoc", points: 1.5,
          question: "Hai bóng đèn Đ1 và Đ2 mắc NỐI TIẾP với nhau vào nguồn điện. Nếu dây tóc bóng Đ1 bị đứt thì bóng Đ2 sẽ như thế nào?",
          options: ["Tắt theo vì mạch hở, dòng điện không chạy qua được", "Sáng mạnh hơn gấp đôi", "Vẫn sáng bình thường", "Nhấp nháy liên tục"],
          answer: 0,
          solution: "Trong mạch nối tiếp, chỉ cần 1 thiết bị hở mạch thì dòng điện qua toàn mạch bị ngắt."
        },
        {
          id: "lhsg-6", type: "essay", topicKey: "ap-suat", points: 2.5,
          question: "Một chiếc hộp hình khối lập phương cạnh $a = 10\\text{ cm}$ làm bằng vật liệu nhẹ có khối lượng $600\\text{ g}$ được thả vào nước ($d_n = 10\\,000\\text{ N/m}^3$). Tính chiều cao phần hộp chìm trong nước khi cân bằng.",
          rubric: [
            "Đổi $600\\text{ g} = 0.6\\text{ kg} \\Rightarrow P = 6\\text{ N}$; diện tích đáy $S = 0.1^2 = 0.01\\text{ m}^2$ (1 điểm).",
            "Khi nổi cân bằng: $F_A = P \\Rightarrow d_n \\cdot S \\cdot h_{\\text{chìm}} = 6$ (1 điểm).",
            "Tính $h_{\\text{chìm}} = \\frac{6}{10000 \\cdot 0.01} = 0.06\\text{ m} = 6\\text{ cm}$ (0.5 điểm)."
          ],
          solution: "$P = 6\\text{ N} = F_A = d_n \\cdot S \\cdot h \\Rightarrow h = \\frac{6}{10000 \\cdot 0.01} = 0.06\\text{ m} = 6\\text{ cm}$."
        }
      ]
    }
  ]
};

window.LY8_DATA.advanced = {
  exercises: [
    { id: "ladv-1", topicKey: "co-hoc", level: "Vận dụng cao", type: "Trắc nghiệm", question: "Một người đi nửa thời gian đầu với vận tốc $30\\text{ km/h}$ và nửa thời gian sau với $50\\text{ km/h}$. Vận tốc trung bình trên cả hành trình là:", options: ["$40\\text{ km/h}$", "$37.5\\text{ km/h}$", "$42\\text{ km/h}$", "$35\\text{ km/h}$"], answer: 0, hints: ["Khi hai khoảng thời gian bằng nhau: $v_{\\text{tb}} = \\frac{v_1 + v_2}{2}$."], solution: "$v_{\\text{tb}} = \\frac{30 + 50}{2} = 40\\text{ km/h}$." },
    { id: "ladv-2", topicKey: "ap-suat", level: "Vận dụng cao", type: "Trắc nghiệm", question: "Một tàu ngầm đang lặn dưới biển ở độ sâu tăng từ $50\\text{ m}$ lên $150\\text{ m}$. Áp suất nước lên vỏ tàu và lực đẩy Ác-si-mét tác dụng lên tàu thay đổi như thế nào?", options: ["Áp suất tăng gấp 3 lần; lực đẩy Ác-si-mét hầu như không đổi", "Cả áp suất và lực đẩy Ác-si-mét đều tăng gấp 3", "Áp suất giảm đi 3 lần", "Lực đẩy Ác-si-mét bằng 0"], answer: 0, hints: ["$p = d \\cdot h$ phụ thuộc độ sâu $h$; còn $F_A = d \\cdot V_{\\text{tàu}}$ không phụ thuộc độ sâu khi đã ngập hoàn toàn."], solution: "Áp suất chất lỏng tăng tỉ lệ độ sâu, còn lực đẩy Ác-si-mét chỉ phụ thuộc thể tích tàu." },
    { id: "ladv-3", topicKey: "cong-co-nang", level: "Vận dụng cao", type: "Tính toán vật lý", question: "Dùng mặt phẳng nghiêng dài $4\\text{ m}$ để kéo đều vật nặng $400\\text{ N}$ lên cao $1\\text{ m}$. Bỏ qua ma sát, lực kéo tối thiểu theo phương mặt phẳng nghiêng bằng ____ N.", accepts: ["100", "100n"], hints: ["Bảo toàn công: $F \\cdot l = P \\cdot h$."], solution: "$F = \\frac{400 \\cdot 1}{4} = 100\\text{ N}$." },
    { id: "ladv-4", topicKey: "nhiet-hoc", level: "Vận dụng cao", type: "Trắc nghiệm", question: "Vì sao ấm đun nước bằng kim loại thường được làm sáng bóng ở mặt ngoài nhưng phích giữ nhiệt (bình thủy) lại tráng bạc mặt trong?", options: ["Bề mặt sáng bóng phản xạ tốt bức xạ nhiệt, hạn chế mất nhiệt qua bức xạ ra ngoài", "Để ấm và phích nhẹ hơn", "Để tăng dẫn nhiệt", "Để nước sôi ở $50^\\circ\\text{C}$"], answer: 0, hints: ["Bề mặt nhẵn sáng bóng hấp thụ và bức xạ nhiệt kém."], solution: "Bề mặt tráng bạc sáng bóng phản xạ lại các tia nhiệt vào trong, giảm thất thoát nhiệt lượng." },
    { id: "ladv-5", topicKey: "dien-hoc", level: "Vận dụng cao", type: "Trắc nghiệm", question: "Khi cọ xát thanh nhựa sẫm màu vào vải khô, thanh nhựa hút được các vụn giấy nhẹ vì sao?", options: ["Thanh nhựa bị nhiễm điện khi cọ xát nên hút vật nhẹ", "Thanh nhựa trở thành nam châm từ tính", "Do lực đẩy Ác-si-mét", "Do nhiệt độ phòng tăng"], answer: 0, hints: ["Hiện tượng nhiễm điện do cọ xát."], solution: "Vật nhiễm điện có khả năng hút các vật nhỏ nhẹ." },
    { id: "ladv-6", topicKey: "ap-suat", level: "Vận dụng cao", type: "Tự luận", isOpenEnded: true, question: "Giải thích vì sao khi đóng đinh vào tường gỗ, người ta làm mũi đinh thật nhọn, còn xe tăng nặng hàng chục tấn lại phải lắp bản xích rộng thay cho bánh lốp hẹp.", hints: ["Liên hệ công thức áp suất $p = \\frac{F}{S}$ theo hai mục đích ngược nhau: cần tăng áp suất vs cần giảm áp suất."], solution: "Bài mẫu: Theo công thức $p = F/S$, với cùng lực tác dụng $F$, diện tích tiếp xúc $S$ càng nhỏ thì áp suất $p$ càng lớn (làm mũi đinh nhọn để $S$ nhỏ, dễ tạo áp suất cực lớn xuyên qua gỗ); ngược lại xe tăng quá nặng cần bản xích có $S$ thật lớn để giảm áp suất xuống mặt đất, giúp xe không bị lún lầy." }
  ]
};
