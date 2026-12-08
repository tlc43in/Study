(function () {
  const VAN_SIM_LIST = [
    {
      id: "vsim-mindmap",
      title: "1. Sơ đồ tư duy Văn bản",
      icon: "🗺️",
      summary: "Bấm vào các nhánh để khám phá nhanh Tác giả, Nhân vật, Sự kiện, Nghệ thuật và Thông điệp của tác phẩm.",
      steps: [
        "Bước 1: Chọn tác phẩm muốn ôn tập ở danh sách phía trên.",
        "Bước 2: Bấm lần lượt vào 5 nhánh (Tác giả, Nhân vật, Sự kiện, Nghệ thuật, Chủ đề) để xem chi tiết.",
        "Bước 3: Tự nhẩm lại toàn bộ sơ đồ trước khi trả lời câu hỏi bên dưới."
      ],
      safetyTip: "Khi tóm tắt tác phẩm trên sơ đồ tư duy, dùng từ khóa ngắn gọn, trích dẫn chính xác tên tác giả và không xuyên tạc nội dung nhân văn của văn bản.",
      question: {
        prompt: "Nhánh nào trong sơ đồ tư duy giúp ta trả lời câu hỏi 'Tác phẩm muốn gửi gắm bài học gì đến người đọc?'",
        options: ["Chủ đề & Thông điệp", "Hoàn cảnh sáng tác", "Biện pháp nghệ thuật", "Độ dài văn bản"],
        answer: 0,
        explain: "Chủ đề & Thông điệp khái quát tư tưởng cốt lõi và bài học nhân văn mà tác giả gửi gắm."
      }
    },
    {
      id: "vsim-timeline",
      title: "2. Dòng thời gian Truyện",
      icon: "⏳",
      summary: "Sắp xếp các sự kiện chính của truyện theo đúng trình tự thời gian để nắm vững cốt truyện.",
      steps: [
        "Bước 1: Chọn truyện (<em>Lá cờ thêu sáu chữ vàng</em> hoặc <em>Mắt sói</em>).",
        "Bước 2: Dùng nút ⬆️ / ⬇️ để sắp xếp các thẻ sự kiện từ mở đầu đến kết thúc.",
        "Bước 3: Nhấn 'Kiểm tra trình tự' để đối chiếu với cốt truyện gốc."
      ],
      safetyTip: "Kể lại cốt truyện cần trung thành với diễn biến gốc, không thêm chi tiết bạo lực hay phản cảm ngoài tác phẩm.",
      question: {
        prompt: "Trong đoạn trích <em>Lá cờ thêu sáu chữ vàng</em>, sự kiện nào diễn ra ngay trước khi Trần Quốc Toản tự tập hợp gia binh dựng cờ khởi nghĩa?",
        options: [
          "Hoài Văn Hầu bị ngăn ngoài bờ sông ở bến Bình Than, uất ức bóp nát quả cam vua ban",
          "Trần Quốc Toản được phong làm Tổng chỉ huy thủy quân ngay tại hội nghị",
          "Quân Nguyên – Mông tự rút lui khỏi bờ cõi",
          "Trần Quốc Toản bỏ về quê làm ruộng"
        ],
        answer: 0,
        explain: "Nỗi uất ức vì còn nhỏ tuổi chưa được dự bàn việc nước và lòng căm thù giặc đã thôi thúc Trần Quốc Toản bóp nát quả cam rồi đứng lên chiêu binh mãi mã."
      }
    },
    {
      id: "vsim-character",
      title: "3. Phân tích Nhân vật tương tác",
      icon: "🎭",
      summary: "Chọn nhân vật văn học để khám phá đặc điểm tính cách, dẫn chứng tiêu biểu và nghệ thuật xây dựng nhân vật.",
      steps: [
        "Bước 1: Chọn nhân vật (Trần Quốc Toản, Sói Lam, Cụ Bơ-men, Người bà trong Bếp lửa).",
        "Bước 2: Chuyển qua lại các thẻ Đặc điểm – Dẫn chứng – Nghệ thuật – Đánh giá.",
        "Bước 3: Ghi nhớ ít nhất 1 dẫn chứng nguyên văn để dùng khi viết đoạn văn."
      ],
      safetyTip: "Khi nhận xét các thế lực đối lập trong tác phẩm (như thợ săn hay giặc ngoại xâm), dùng ngôn ngữ phân tích văn học khách quan, không dùng từ ngữ thô tục.",
      question: {
        prompt: "Khi phân tích nhân vật văn học, yếu tố nào giúp nhận xét của em có sức thuyết phục nhất?",
        options: [
          "Kết hợp nêu đặc điểm tính cách kèm dẫn chứng chi tiết, lời thoại trong văn bản",
          "Chỉ kể lại tên nhân vật nhiều lần",
          "Chỉ viết cảm xúc chung chung không có dẫn chứng",
          "Đoán tính cách nhân vật không cần đọc truyện"
        ],
        answer: 0,
        explain: "Mọi nhận xét về nhân vật đều cần có dẫn chứng cụ thể (hành động, lời nói, tâm trạng) từ tác phẩm."
      }
    },
    {
      id: "vsim-compare",
      title: "4. So sánh Hai văn bản / Hai nhân vật",
      icon: "⚖️",
      summary: "Đặt hai tác phẩm hoặc hai nhân vật lên bảng tiêu chí để thấy rõ điểm giống và nét độc đáo riêng.",
      steps: [
        "Bước 1: Chọn cặp so sánh (Hịch tướng sĩ vs Tinh thần yêu nước của nhân dân ta; Thu điếu vs Qua Đèo Ngang).",
        "Bước 2: Bấm vào từng tiêu chí (Thể loại, Tư tưởng, Nghệ thuật) để xem đối chiếu.",
        "Bước 3: Rút ra điểm chung và điểm riêng nổi bật."
      ],
      safetyTip: "So sánh văn học nhằm tôn vinh nét đẹp riêng của mỗi tác phẩm, tránh chê bai phiến diện.",
      question: {
        prompt: "Điểm chung lớn nhất giữa <em>Hịch tướng sĩ</em> (Trần Quốc Tuấn) và <em>Tinh thần yêu nước của nhân dân ta</em> (Hồ Chí Minh) là gì?",
        options: [
          "Đều là văn nghị luận mẫu mực, lập luận chặt chẽ nhằm khơi dậy và cổ vũ lòng yêu nước chống ngoại xâm",
          "Đều viết bằng thể thơ thất ngôn bát cú Đường luật",
          "Đều kể chuyện cổ tích dân gian",
          "Đều là văn bản thông tin khoa học"
        ],
        answer: 0,
        explain: "Cả hai tác phẩm đều kết hợp lý lẽ đanh thép với dẫn chứng lịch sử thuyết phục để khơi dậy tinh thần yêu nước của toàn dân tộc."
      }
    },
    {
      id: "vsim-writing",
      title: "5. Phòng Luyện viết Tương tác",
      icon: "✍️",
      summary: "Chọn đề bài, sắp xếp dàn ý bằng thẻ kéo/chuyển vị trí, viết đoạn văn và nhận gợi ý kiểm tra tự động.",
      steps: [
        "Bước 1: Chọn đề bài (Biểu cảm, Tự sự, Nghị luận hoặc Thuyết minh).",
        "Bước 2: Sắp xếp các thẻ ý theo thứ tự Mở – Thân – Kết.",
        "Bước 3: Viết đoạn văn vào khung soạn thảo và nhấn 'Phân tích đoạn văn' để nhận gợi ý."
      ],
      safetyTip: "Luôn sử dụng ngôn từ trong sáng, chân thành, tích cực; tôn trọng chuẩn mực chính tả tiếng Việt và không sao chép nguyên văn bài mẫu.",
      question: {
        prompt: "Để đoạn văn nghị luận hoặc biểu cảm mạch lạc, câu đầu tiên của đoạn diễn dịch nên làm nhiệm vụ gì?",
        options: [
          "Nêu khái quát ý chính (câu chủ đề) của cả đoạn",
          "Kể một chuyện không liên quan để câu giờ",
          "Chỉ ghi một dấu chấm hỏi",
          "Lặp lại đề bài nguyên văn không biến đổi"
        ],
        answer: 0,
        explain: "Câu chủ đề ở đầu đoạn diễn dịch định hướng toàn bộ các câu triển khai phía sau."
      }
    },
    {
      id: "vsim-dialogue",
      title: "6. Mô phỏng Hội thoại – Nói & Nghe",
      icon: "🗣️",
      summary: "Thực hành xử lý tình huống giao tiếp học đường và đời sống với thái độ lắng nghe, phản biện văn minh.",
      steps: [
        "Bước 1: Đọc tình huống giao tiếp đang hiển thị.",
        "Bước 2: Chọn lời thoại/cách ứng xử bạn cho là phù hợp nhất.",
        "Bước 3: Xem phản hồi về tác động tâm lý và gợi ý cách nói khéo léo hơn."
      ],
      safetyTip: "Trong giao tiếp thực tế và trực tuyến, luôn giữ thái độ bình tĩnh, tôn trọng, tránh lời nói gây tổn thương hoặc công kích cá nhân.",
      question: {
        prompt: "Khi cần từ chối một lời đề nghị của bạn thân mà không làm bạn buồn, em nên áp dụng biện pháp nào?",
        options: [
          "Nói giảm nói tránh, giải thích lý do chân thành và gợi ý phương án thay thế",
          "Nói thẳng thừng bằng giọng cáu gắt",
          "Im lặng bỏ đi không giải thích",
          "Đồng ý cho xong rồi không làm"
        ],
        answer: 0,
        explain: "Nói giảm nói tránh kết hợp lý do chân thành giúp giữ gìn tình bạn và thể hiện sự tôn trọng."
      }
    },
    {
      id: "vsim-theater",
      title: "7. Sân khấu hóa Tác phẩm",
      icon: "🎬",
      summary: "Nhập vai nhân vật trong phân cảnh kịch tính (<em>Lá cờ thêu sáu chữ vàng</em>, <em>Quang Trung đại phá quân Thanh</em>) để hiểu rõ xung đột truyện.",
      steps: [
        "Bước 1: Theo dõi phân cảnh bến Bình Than trong tác phẩm lịch sử.",
        "Bước 2: Bấm lần lượt từng lời thoại theo diễn biến tâm lý nhân vật.",
        "Bước 3: Quan sát thanh 'Mức độ cao trào' và lời bình nghệ thuật sau mỗi lượt thoại."
      ],
      safetyTip: "Khi diễn kịch hay sân khấu hóa trên lớp, tập trung thể hiện khí phách, nội tâm và thông điệp yêu nước.",
      question: {
        prompt: "Hành động bóp nát quả cam của Trần Quốc Toản ở bến Bình Than thể hiện điều gì?",
        options: [
          "Lòng căm thù giặc sâu sắc và nỗi uất ức hào hùng khi chưa được dự bàn việc nước",
          "Sự ghen tị với các tướng lĩnh khác",
          "Sự sợ hãi khi thấy thuyền giặc",
          "Ý định bỏ về không tham gia đánh giặc"
        ],
        answer: 0,
        explain: "Chi tiết thể hiện khát vọng cứu nước cháy bỏng và khí phách anh hùng của người thiếu niên Hoài Văn Hầu."
      }
    },
    {
      id: "vsim-wordgame",
      title: "8. Trò chơi Ngôn ngữ Tiếng Việt",
      icon: "🎮",
      summary: "Thử thách 45 giây nhận diện biện pháp tu từ, từ tượng hình/tượng thanh, kiểu câu và sửa lỗi ngữ pháp!",
      steps: [
        "Bước 1: Nhấn 'Bắt đầu chơi' để khởi động đồng hồ 45 giây.",
        "Bước 2: Chọn đáp án đúng thật nhanh để tích lũy chuỗi Combo.",
        "Bước 3: Xem lại câu hỏi vận dụng bên dưới sau khi kết thúc lượt chơi."
      ],
      safetyTip: "Giữ gìn sự trong sáng của tiếng Việt: dùng từ đúng nghĩa, đúng ngữ cảnh và hạn chế pha trộn ngôn ngữ thiếu chuẩn mực khi viết văn.",
      question: {
        prompt: "Từ nào sau đây là từ tượng thanh mô phỏng tiếng nước chảy?",
        options: ["róc rách", "lênh khênh", "khúc khuỷu", "mũm mĩm"],
        answer: 0,
        explain: "'róc rách' mô phỏng âm thanh của dòng suối nhỏ chảy qua khe đá."
      }
    }
  ];

  function renderSimulation(container, simId, mode) {
    const sim = VAN_SIM_LIST.find((s) => s.id === simId) || VAN_SIM_LIST[0];
    const isGuided = mode !== "free";

    container.innerHTML = `
      <div class="card">
        <div class="flex-between mb-1">
          <div>
            <h2 style="margin:0">${sim.icon} ${sim.title}</h2>
            <p class="text-muted" style="margin:0.25rem 0 0">${sim.summary}</p>
          </div>
          <div class="flex gap-sm">
            <button id="vsim-mode-guided" class="btn btn-sm ${isGuided ? "btn-van" : ""}">🧭 Có hướng dẫn</button>
            <button id="vsim-mode-free" class="btn btn-sm ${!isGuided ? "btn-van" : ""}">🧪 Thử nghiệm tự do</button>
            <button id="vsim-reset-btn" class="btn btn-sm btn-warning">🔄 Đặt lại</button>
          </div>
        </div>

        ${isGuided ? `
          <div class="callout mb-1">
            <strong>Hướng dẫn từng bước:</strong>
            <ul style="margin:0.35rem 0 0;padding-left:1.2rem">
              ${sim.steps.map((st) => `<li>${st}</li>`).join("")}
            </ul>
          </div>
        ` : `<div class="callout callout-success mb-1"><strong>Chế độ thử nghiệm tự do:</strong> Bạn có thể tự do khám phá, thử các phương án và sáng tạo nội dung!</div>`}

        <div class="callout callout-warning mb-2" style="font-size:0.88rem">
          🛡️ <strong>Gợi ý an toàn nội dung &amp; ngôn từ:</strong> ${sim.safetyTip}
        </div>

        <div id="vsim-stage"></div>

        <div class="card mt-2" style="background:var(--surface-2)">
          <h4 style="margin:0 0 0.45rem">🔎 Câu hỏi quan sát &amp; suy luận</h4>
          <p style="margin:0 0 0.6rem">${sim.question.prompt}</p>
          <div class="option-list" id="vsim-q-options">
            ${sim.question.options.map((opt, idx) => `
              <button class="option-btn" data-idx="${idx}"><span>${String.fromCharCode(65 + idx)}.</span> <span>${opt}</span></button>
            `).join("")}
          </div>
          <div id="vsim-q-feedback"></div>
        </div>
      </div>
    `;

    container.querySelector("#vsim-mode-guided").onclick = () => renderSimulation(container, sim.id, "guided");
    container.querySelector("#vsim-mode-free").onclick = () => renderSimulation(container, sim.id, "free");

    const optBtns = container.querySelectorAll("#vsim-q-options .option-btn");
    const fb = container.querySelector("#vsim-q-feedback");
    optBtns.forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.idx);
        optBtns.forEach((b) => b.classList.remove("correct", "wrong"));
        if (idx === sim.question.answer) {
          btn.classList.add("correct");
          fb.innerHTML = `<div class="callout callout-success">✅ Chính xác! ${sim.question.explain}</div>`;
        } else {
          btn.classList.add("wrong");
          fb.innerHTML = `<div class="callout callout-danger">❌ Chưa đúng. Gợi ý: ${sim.question.explain}</div>`;
        }
      };
    });

    const stage = container.querySelector("#vsim-stage");
    const resetBtn = container.querySelector("#vsim-reset-btn");

    if (sim.id === "vsim-mindmap") mountMindmap(stage, resetBtn);
    else if (sim.id === "vsim-timeline") mountTimeline(stage, resetBtn);
    else if (sim.id === "vsim-character") mountCharacter(stage, resetBtn);
    else if (sim.id === "vsim-compare") mountCompare(stage, resetBtn);
    else if (sim.id === "vsim-writing") mountWritingRoom(stage, resetBtn);
    else if (sim.id === "vsim-dialogue") mountDialogue(stage, resetBtn);
    else if (sim.id === "vsim-theater") mountTheater(stage, resetBtn);
    else if (sim.id === "vsim-wordgame") mountWordGame(stage, resetBtn);
  }

  // 1. Mindmap
  function mountMindmap(stage, resetBtn) {
    const works = {
      "la-co-theu": {
        name: "Lá cờ thêu sáu chữ vàng (Nguyễn Huy Tưởng)",
        branches: {
          "Tác giả & Hoàn cảnh": "Nguyễn Huy Tưởng (1912–1960), viết năm 1960 cho thiếu nhi về người anh hùng trẻ tuổi thời Trần kháng chiến chống Nguyên – Mông.",
          "Nhân vật": "Trần Quốc Toản (Hoài Văn Hầu: yêu nước, tự trọng, dũng cảm); Vua Trần Nhân Tông (khoan dung, trân trọng tấm lòng trẻ).",
          "Sự kiện chính": "Quốc Toản tìm đến bến Bình Than → Bị ngăn ngoài hội nghị, uất ức bóp nát quả cam → Dựng cờ 'Phá cường địch, báo hoàng ân'.",
          "Nghệ thuật": "Truyện lịch sử giàu kịch tính, miêu tả tâm lý hào hùng qua chi tiết biểu tượng quả cam và lá cờ.",
          "Chủ đề & Thông điệp": "Ca ngợi lòng yêu nước nồng nàn và ý chí lập công cứu nước không phân biệt tuổi tác của thiếu niên Việt Nam."
        }
      },
      "chiec-la": {
        name: "Chiếc lá cuối cùng (O. Hen-ri)",
        branches: {
          "Tác giả & Hoàn cảnh": "O. Hen-ri (1862–1910), bậc thầy truyện ngắn Mỹ nổi tiếng với những cái kết bất ngờ giàu tình người.",
          "Nhân vật": "Giôn-xi (họa sĩ trẻ tuyệt vọng vì bệnh tật); Xiu (tận tụy chăm sóc bạn); Cụ Bơ-men (bề ngoài cộc cằn nhưng giàu lòng hi sinh).",
          "Sự kiện chính": "Giôn-xi đếm từng chiếc lá thường xuân → Đêm mưa tuyết → Chiếc lá cuối cùng vẫn bám trụ giúp Giôn-xi hồi sinh → Sự thật về kiệt tác của cụ Bơ-men.",
          "Nghệ thuật": "Kết cấu đảo ngược tình huống bất ngờ, chi tiết chiếc lá thường xuân mang ý nghĩa biểu tượng kép.",
          "Chủ đề & Thông điệp": "Ca ngợi tình yêu thương cao cả giữa những người nghệ sĩ nghèo và sức mạnh cứu rỗi của nghệ thuật chân chính."
        }
      },
      "bep-lua": {
        name: "Bếp lửa (Bằng Việt)",
        branches: {
          "Tác giả & Hoàn cảnh": "Bằng Việt (sinh 1941), sáng tác năm 1963 khi đang du học tại Liên Xô, nỗi nhớ quê hương và người bà da diết.",
          "Nhân vật": "Người bà (tần tảo, kiên cường, giàu tình thương); Người cháu (trưởng thành nơi phương xa nhưng luôn hướng về cội nguồn).",
          "Sự kiện chính": "Hình ảnh bếp lửa khơi nguồn → Kí ức 8 năm sống bên bà thời kháng chiến → Suy ngẫm về cuộc đời bà và lời tri ân.",
          "Nghệ thuật": "Kết hợp biểu cảm với tự sự, hồi tưởng; điệp ngữ 'nhóm', hình ảnh biểu tượng bếp lửa ấm áp.",
          "Chủ đề & Thông điệp": "Tình bà cháu thiêng liêng hòa quyện cùng tình yêu gia đình, quê hương đất nước sâu nặng."
        }
      }
    };

    let curWork = "la-co-theu", curBranch = "Tác giả & Hoàn cảnh";
    function render() {
      const w = works[curWork];
      stage.innerHTML = `
        <div class="form-row mb-1">
          ${Object.entries(works).map(([k, v]) => `
            <button class="btn btn-sm ${curWork === k ? "btn-van" : ""}" data-wk="${k}">${v.name}</button>
          `).join("")}
        </div>
        <div class="card" style="background:var(--surface-2);text-align:center">
          <div style="display:inline-block;padding:0.65rem 1.25rem;border-radius:12px;background:#0f766e;color:#fff;font-weight:800;margin-bottom:0.6rem">
            📖 ${w.name}
          </div>
          <div class="mindmap-branches" style="justify-content:center">
            ${Object.keys(w.branches).map((br) => `
              <button class="mindmap-node ${curBranch === br ? "active" : ""}" data-br="${br}">${br}</button>
            `).join("")}
          </div>
          <div class="callout callout-success" style="text-align:left">
            <strong>📌 ${curBranch}:</strong><br/>${w.branches[curBranch]}
          </div>
        </div>
      `;
      stage.querySelectorAll("[data-wk]").forEach((b) => {
        b.onclick = () => { curWork = b.dataset.wk; curBranch = Object.keys(works[curWork].branches)[0]; render(); };
      });
      stage.querySelectorAll("[data-br]").forEach((b) => {
        b.onclick = () => { curBranch = b.dataset.br; render(); };
      });
    }
    resetBtn.onclick = () => { curWork = "la-co-theu"; curBranch = "Tác giả & Hoàn cảnh"; render(); };
    render();
  }

  // 2. Story Timeline
  function mountTimeline(stage, resetBtn) {
    const stories = {
      lacotheu: {
        name: "Lá cờ thêu sáu chữ vàng (Nguyễn Huy Tưởng)",
        correct: [
          "1. Nghe tin quân Nguyên – Mông sắp sang xâm lược, Hoài Văn Hầu Trần Quốc Toản nôn nóng tìm đến bến Bình Than.",
          "2. Vì còn nhỏ tuổi không được xuống thuyền dự họp bàn việc nước, Quốc Toản đứng trên bờ uất ức.",
          "3. Được vua Trần ban cho quả cam quý, lòng hờn tủi và căm thù giặc khiến chàng vô tình bóp nát quả cam.",
          "4. Quốc Toản trở về tập hợp gia binh, tự thêu lá cờ sáu chữ vàng 'Phá cường địch, báo hoàng ân' ra trận."
        ]
      },
      matsoi: {
        name: "Mắt sói (Đa-ni-en Pen-nắc)",
        correct: [
          "1. Cậu bé Phi Châu đứng lặng trước chuồng sói trong vườn thú, kiên nhẫn giao tiếp với sói Lam bằng ánh mắt.",
          "2. Nhìn sâu vào mắt sói, kí ức Bắc Cực hiện ra: sói Lam chiến đấu cứu em gái Ánh Vàng khỏi lưới thợ săn.",
          "3. Sói Lam bị thương hỏng một mắt, mất tự do và bị đưa về giam cầm trong vườn thú.",
          "4. Sói Lam nhìn lại vào mắt cậu bé, lắng nghe câu chuyện tuổi thơ châu Phi đầy biến cố để tìm thấy sự đồng cảm."
        ]
      }
    };

    let curKey = "lacotheu";
    let items = [];

    function shuffleOrder() {
      const arr = stories[curKey].correct.slice();
      // Deterministic non-sorted shuffle
      items = [arr[2], arr[0], arr[3], arr[1]];
    }

    function render() {
      stage.innerHTML = `
        <div class="form-row mb-1">
          ${Object.entries(stories).map(([k, v]) => `
            <button class="btn btn-sm ${curKey === k ? "btn-van" : ""}" data-st="${k}">${v.name}</button>
          `).join("")}
        </div>
        <div class="grid" style="gap:0.5rem">
          ${items.map((txt, idx) => `
            <div class="card flex-between" style="padding:0.7rem 0.9rem;background:var(--surface-2)">
              <span>${txt}</span>
              <div class="form-row">
                <button class="btn btn-sm tl-up" data-i="${idx}" ${idx === 0 ? "disabled" : ""}>⬆️</button>
                <button class="btn btn-sm tl-dn" data-i="${idx}" ${idx === items.length - 1 ? "disabled" : ""}>⬇️</button>
              </div>
            </div>
          `).join("")}
        </div>
        <div class="form-row mt-1">
          <button id="tl-check" class="btn btn-van btn-sm">✅ Kiểm tra trình tự</button>
          <button id="tl-solve" class="btn btn-sm">📖 Xem thứ tự đúng</button>
        </div>
        <div id="tl-fb" class="mt-1"></div>
      `;

      stage.querySelectorAll("[data-st]").forEach((b) => {
        b.onclick = () => { curKey = b.dataset.st; shuffleOrder(); render(); };
      });
      stage.querySelectorAll(".tl-up").forEach((b) => {
        b.onclick = () => {
          const i = Number(b.dataset.i);
          [items[i - 1], items[i]] = [items[i], items[i - 1]];
          render();
        };
      });
      stage.querySelectorAll(".tl-dn").forEach((b) => {
        b.onclick = () => {
          const i = Number(b.dataset.i);
          [items[i + 1], items[i]] = [items[i], items[i + 1]];
          render();
        };
      });
      stage.querySelector("#tl-check").onclick = () => {
        const ok = items.every((t, i) => t === stories[curKey].correct[i]);
        stage.querySelector("#tl-fb").innerHTML = ok
          ? `<div class="callout callout-success">🎉 Tuyệt vời! Bạn đã sắp xếp đúng trình tự cốt truyện.</div>`
          : `<div class="callout callout-danger">❌ Thứ tự chưa khớp hoàn toàn. Hãy chú ý số thứ tự diễn biến tâm lý từ mở đầu đến cao trào nhé!</div>`;
      };
      stage.querySelector("#tl-solve").onclick = () => {
        items = stories[curKey].correct.slice();
        render();
      };
    }

    shuffleOrder();
    resetBtn.onclick = () => { shuffleOrder(); render(); };
    render();
  }

  // 3. Character Analyzer
  function mountCharacter(stage, resetBtn) {
    const chars = [
      {
        id: "quoctoan", name: "Trần Quốc Toản (Lá cờ thêu sáu chữ vàng)",
        traits: "Yêu nước nồng nàn, giàu lòng tự trọng, dũng cảm và có chí lớn từ thuở thiếu niên.",
        evidence: "Bị ngăn ở bến Bình Than nhưng vẫn cương quyết xin đánh; uất ức bóp nát quả cam vua ban rồi dựng cờ 'Phá cường địch, báo hoàng ân'.",
        art: "Khắc họa tâm lý nhân vật qua cử chỉ kịch tính và chi tiết biểu tượng giàu khí phách.",
        comment: "Hình tượng tiêu biểu cho tinh thần tuổi trẻ sẵn sàng gánh vác vận mệnh đất nước."
      },
      {
        id: "soilam", name: "Sói Lam (Mắt sói)",
        traits: "Dũng cảm, trọng tình nghĩa gia đình, kiêu hãnh và khao khát tự do.",
        evidence: "Lao vào cứu em gái Ánh Vàng khỏi lưới thợ săn dù bị thương hỏng một mắt; giữ thái độ điềm tĩnh trong vườn thú.",
        art: "Cấu trúc truyện lồng truyện độc đáo, miêu tả thế giới nội tâm loài vật qua ánh nhìn.",
        comment: "Gợi lòng trắc ẩn với số phận thiên nhiên và giá trị của sự thấu cảm vượt qua giống loài."
      },
      {
        id: "bomen", name: "Cụ Bơ-men (Chiếc lá cuối cùng)",
        traits: "Bề ngoài cục cằn nhưng trái tim nhân hậu, giàu đức hi sinh thầm lặng vì bạn bè.",
        evidence: "Âm thầm đội mưa tuyết suốt đêm vẽ chiếc lá thường xuân lên tường để giữ lại niềm tin sống cho Giôn-xi.",
        art: "Tạo dựng cái kết bất ngờ, đảo ngược tình thế làm tỏa sáng vẻ đẹp nhân cách người họa sĩ già.",
        comment: "Khẳng định giá trị cao quý của tình thương và nghệ thuật chân chính vì con người."
      },
      {
        id: "nguoiba", name: "Người bà (Bếp lửa)",
        traits: "Tần tảo, nhẫn nại, kiên cường vượt qua chiến tranh gian khổ và hết lòng thương yêu cháu.",
        evidence: "Nhóm lửa mỗi sớm sương rơi, dạy cháu làm, chăm cháu học suốt tám năm trời; 'Dẫu có đốt nhà... vững lòng bà dặn cháu đinh ninh'.",
        art: "Điệp ngữ 'nhóm' kết hợp ẩn dụ nâng hình ảnh bếp lửa thành biểu tượng của tình bà và quê hương.",
        comment: "Tượng trưng cho đức hi sinh thầm lặng và chỗ dựa tinh thần bền vững của mỗi con người."
      }
    ];
    let selId = "quoctoan";

    function render() {
      const c = chars.find((x) => x.id === selId);
      stage.innerHTML = `
        <div class="form-row mb-1">
          ${chars.map((x) => `<button class="btn btn-sm ${x.id === selId ? "btn-van" : ""}" data-ch="${x.id}">${x.name}</button>`).join("")}
        </div>
        <div class="grid grid-2">
          <div class="card" style="background:var(--surface-2)"><strong>🌟 Đặc điểm tính cách</strong><p style="margin:0.35rem 0 0">${c.traits}</p></div>
          <div class="card" style="background:var(--surface-2)"><strong>📖 Dẫn chứng tiêu biểu</strong><p style="margin:0.35rem 0 0">${c.evidence}</p></div>
          <div class="card" style="background:var(--surface-2)"><strong>🎨 Nghệ thuật khắc họa</strong><p style="margin:0.35rem 0 0">${c.art}</p></div>
          <div class="card" style="background:var(--surface-2)"><strong>💬 Nhận xét &amp; Ý nghĩa</strong><p style="margin:0.35rem 0 0">${c.comment}</p></div>
        </div>
      `;
      stage.querySelectorAll("[data-ch]").forEach((b) => {
        b.onclick = () => { selId = b.dataset.ch; render(); };
      });
    }
    resetBtn.onclick = () => { selId = "quoctoan"; render(); };
    render();
  }

  // 4. Compare 2 Texts / Characters
  function mountCompare(stage, resetBtn) {
    const pairs = [
      {
        id: "nghiluan", label: "Hịch tướng sĩ vs Tinh thần yêu nước của nhân dân ta",
        aName: "Hịch tướng sĩ (Trần Quốc Tuấn)", bName: "Tinh thần yêu nước của nhân dân ta (Hồ Chí Minh)",
        rows: [
          ["Hoàn cảnh", "Trước cuộc kháng chiến chống quân Nguyên – Mông lần thứ hai", "Trong cuộc kháng chiến chống thực dân Pháp (1951)"],
          ["Đối tượng & Mục đích", "Khích lệ tướng sĩ học binh thư, quyết tâm đánh giặc cứu nước", "Kêu gọi toàn dân phát huy truyền thống yêu nước vào kháng chiến"],
          ["Điểm chung", "Văn nghị luận mẫu mực, lập luận chặt chẽ, dẫn chứng lịch sử hùng hồn", "Văn nghị luận mẫu mực, lập luận chặt chẽ, dẫn chứng lịch sử hùng hồn"]
        ]
      },
      {
        id: "thoduong", label: "Thu điếu vs Qua Đèo Ngang",
        aName: "Thu điếu (Nguyễn Khuyến)", bName: "Qua Đèo Ngang (Bà Huyện Thanh Quan)",
        rows: [
          ["Bức tranh thiên nhiên", "Ao thu đồng bằng Bắc Bộ thanh sơ, tĩnh lặng, vần 'eo' tinh tế", "Cảnh Đèo Ngang lúc xế tà hoang sơ, heo hút, cỏ cây chen đá"],
          ["Tâm trạng trữ tình", "Tình yêu thiên nhiên gắn với nỗi ưu tư trầm lắng trước thời cuộc", "Nỗi nhớ nước thương nhà hoài cổ và niềm cô đơn 'ta với ta'"],
          ["Điểm chung", "Thể thơ thất ngôn bát cú Đường luật điêu luyện, bút pháp tả cảnh ngụ tình", "Thể thơ thất ngôn bát cú Đường luật điêu luyện, bút pháp tả cảnh ngụ tình"]
        ]
      }
    ];
    let pairId = "nghiluan";

    function render() {
      const p = pairs.find((x) => x.id === pairId);
      stage.innerHTML = `
        <div class="form-row mb-1">
          ${pairs.map((x) => `<button class="btn btn-sm ${x.id === pairId ? "btn-van" : ""}" data-pr="${x.id}">${x.label}</button>`).join("")}
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Tiêu chí</th><th>${p.aName}</th><th>${p.bName}</th></tr></thead>
            <tbody>
              ${p.rows.map((r) => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      `;
      stage.querySelectorAll("[data-pr]").forEach((b) => {
        b.onclick = () => { pairId = b.dataset.pr; render(); };
      });
    }
    resetBtn.onclick = () => { pairId = "nghiluan"; render(); };
    render();
  }

  // 5. Interactive Writing Room
  function mountWritingRoom(stage, resetBtn) {
    const prompts = [
      {
        id: "w-nl", title: "Nghị luận: Bảo vệ môi trường học đường",
        cards: [
          "Mở bài: Nêu vấn đề giữ gìn trường lớp xanh – sạch – đẹp.",
          "Thân bài 1: Thực trạng xả rác, dùng đồ nhựa một lần.",
          "Thân bài 2: Giải pháp phân loại rác, trồng cây, dùng bình nước cá nhân.",
          "Kết bài: Khẳng định trách nhiệm và kêu gọi hành động."
        ],
        keywords: ["môi trường", "rác", "học sinh", "hành động", "trách nhiệm"]
      },
      {
        id: "w-bc", title: "Biểu cảm: Tình bà cháu qua hình ảnh 'Bếp lửa' (Bằng Việt)",
        cards: [
          "Mở bài: Giới thiệu bài thơ 'Bếp lửa' (Bằng Việt) và hình ảnh bếp lửa ấm áp.",
          "Thân bài 1: Kí ức tuổi thơ gian khổ nhưng đầy ắp tình thương bên bà.",
          "Thân bài 2: Ý nghĩa biểu tượng của bếp lửa – ngọn lửa niềm tin và quê hương.",
          "Kết bài: Khẳng định lòng biết ơn và trân trọng cội nguồn."
        ],
        keywords: ["bếp lửa", "bà", "cháu", "bằng việt", "yêu thương"]
      }
    ];
    let curP = prompts[0];
    let outline = [curP.cards[1], curP.cards[0], curP.cards[3], curP.cards[2]];
    let draft = "";

    function render() {
      stage.innerHTML = `
        <div class="form-row mb-1">
          ${prompts.map((p) => `<button class="btn btn-sm ${p.id === curP.id ? "btn-van" : ""}" data-wp="${p.id}">${p.title}</button>`).join("")}
        </div>
        <div class="grid grid-2">
          <div class="card" style="background:var(--surface-2)">
            <h4 style="margin:0 0 0.5rem">1. Sắp xếp thẻ dàn ý (Mở → Thân → Kết)</h4>
            ${outline.map((c, i) => `
              <div class="card flex-between mb-1" style="padding:0.55rem 0.75rem">
                <span style="font-size:0.88rem">${c}</span>
                <div class="form-row">
                  <button class="btn btn-sm wr-up" data-i="${i}" ${i === 0 ? "disabled" : ""}>⬆️</button>
                  <button class="btn btn-sm wr-dn" data-i="${i}" ${i === outline.length - 1 ? "disabled" : ""}>⬇️</button>
                </div>
              </div>
            `).join("")}
            <button id="wr-check-ol" class="btn btn-sm btn-van">Kiểm tra dàn ý</button>
            <div id="wr-ol-fb" class="mt-1"></div>
          </div>

          <div class="card" style="background:var(--surface-2)">
            <h4 style="margin:0 0 0.5rem">2. Viết đoạn văn (5–8 câu)</h4>
            <textarea id="wr-text" placeholder="Viết đoạn văn của em tại đây...">${window.Math8Utils.escapeHtml(draft)}</textarea>
            <div class="form-row mt-1">
              <button id="wr-analyze" class="btn btn-sm btn-primary">🔍 Phân tích &amp; Gợi ý sửa bài</button>
            </div>
            <div id="wr-fb" class="mt-1"></div>
          </div>
        </div>
      `;

      stage.querySelectorAll("[data-wp]").forEach((b) => {
        b.onclick = () => {
          curP = prompts.find((x) => x.id === b.dataset.wp);
          outline = [curP.cards[1], curP.cards[0], curP.cards[3], curP.cards[2]];
          render();
        };
      });
      stage.querySelectorAll(".wr-up").forEach((b) => {
        b.onclick = () => {
          const i = Number(b.dataset.i);
          draft = stage.querySelector("#wr-text").value;
          [outline[i - 1], outline[i]] = [outline[i], outline[i - 1]];
          render();
        };
      });
      stage.querySelectorAll(".wr-dn").forEach((b) => {
        b.onclick = () => {
          const i = Number(b.dataset.i);
          draft = stage.querySelector("#wr-text").value;
          [outline[i + 1], outline[i]] = [outline[i], outline[i + 1]];
          render();
        };
      });
      stage.querySelector("#wr-check-ol").onclick = () => {
        const ok = outline.every((c, i) => c === curP.cards[i]);
        stage.querySelector("#wr-ol-fb").innerHTML = ok
          ? `<div class="callout callout-success">✅ Dàn ý chuẩn Mở – Thân – Kết!</div>`
          : `<div class="callout callout-warning">💡 Gợi ý: Mở bài luôn đứng đầu, Kết bài đứng cuối.</div>`;
      };
      stage.querySelector("#wr-analyze").onclick = () => {
        draft = stage.querySelector("#wr-text").value.trim();
        const words = draft ? draft.split(/\s+/).length : 0;
        const sentences = draft ? draft.split(/[.!?]+/).filter((s) => s.trim()).length : 0;
        const lower = draft.toLowerCase();
        const hitKw = curP.keywords.filter((k) => lower.includes(k));
        const hasLink = /(tuy nhiên|ngoài ra|bên cạnh đó|vì vậy|do đó|qua đó|không chỉ|mà còn)/i.test(lower);

        stage.querySelector("#wr-fb").innerHTML = `
          <div class="callout">
            <strong>📊 Nhận xét tự động:</strong><br/>
            • Độ dài: <strong>${words} từ</strong>, khoảng <strong>${sentences} câu</strong> ${sentences >= 4 ? "✅ (Đạt độ dài đoạn văn)" : "⚠️ (Nên viết thêm khoảng 5–8 câu để đủ ý)"}.<br/>
            • Từ khóa trọng tâm: Đã dùng ${hitKw.length}/${curP.keywords.length} (${hitKw.join(", ") || "chưa có"}).<br/>
            • Liên kết câu: ${hasLink ? "✅ Có sử dụng từ ngữ liên kết mạch lạc." : "💡 Gợi ý: Thử thêm từ nối như <em>'Qua đó', 'Không chỉ vậy', 'Vì vậy'</em> để đoạn văn mượt hơn."}
          </div>
        `;
      };
    }

    resetBtn.onclick = () => { draft = ""; outline = [curP.cards[1], curP.cards[0], curP.cards[3], curP.cards[2]]; render(); };
    render();
  }

  // 6. Dialogue / Speaking & Listening Simulation
  function mountDialogue(stage, resetBtn) {
    const scenarios = [
      {
        title: "Tình huống 1: Bạn cùng nhóm quên làm phần slide thuyết trình",
        context: "Sáng mai nhóm phải thuyết trình môn Ngữ văn, nhưng bạn A nhắn tin báo chưa làm kịp phần của mình.",
        choices: [
          { text: "'Không sao đâu, bạn gửi ý chính cho mình trong tối nay nhé, hai đứa mình cùng hoàn thiện cho kịp sáng mai!'", score: "Xuất sắc", msg: "Lời nói bình tĩnh, hợp tác và giữ tinh thần đồng đội." },
          { text: "'Sao bạn vô trách nhiệm thế, mình báo cô giáo loại tên bạn ra!'", score: "Chưa khéo", msg: "Dễ gây căng thẳng, làm tan rã tinh thần làm việc nhóm." }
        ]
      },
      {
        title: "Tình huống 2: Phản biện ý kiến bạn trong giờ Đọc hiểu",
        context: "Bạn B cho rằng cụ Bơ-men vẽ chiếc lá cuối cùng chỉ vì muốn chứng tỏ tài năng hội họa. Em muốn nêu góc nhìn khác.",
        choices: [
          { text: "'Mình hiểu suy nghĩ của bạn, nhưng theo chi tiết cụ lặng lẽ vẽ trong đêm mưa tuyết giữa lúc Giôn-xi tuyệt vọng, mình thấy động lực lớn nhất của cụ là tình thương và sự hi sinh thầm lặng.'", score: "Xuất sắc", msg: "Phản biện tôn trọng, có dẫn chứng văn bản thuyết phục." },
          { text: "'Bạn đọc truyện kiểu gì mà nói sai bét vậy?'", score: "Chưa khéo", msg: "Thiếu tôn trọng người nói và không đưa ra dẫn chứng." }
        ]
      }
    ];
    let idx = 0, feedback = "";

    function render() {
      const sc = scenarios[idx];
      stage.innerHTML = `
        <div class="form-row mb-1">
          ${scenarios.map((s, i) => `<button class="btn btn-sm ${i === idx ? "btn-van" : ""}" data-sc="${i}">Tình huống ${i + 1}</button>`).join("")}
        </div>
        <div class="card" style="background:var(--surface-2)">
          <h4 style="margin:0 0 0.4rem">${sc.title}</h4>
          <p>${sc.context}</p>
          <div class="option-list">
            ${sc.choices.map((ch, i) => `<button class="option-btn dlg-ch" data-i="${i}">${ch.text}</button>`).join("")}
          </div>
          ${feedback}
        </div>
      `;
      stage.querySelectorAll("[data-sc]").forEach((b) => {
        b.onclick = () => { idx = Number(b.dataset.sc); feedback = ""; render(); };
      });
      stage.querySelectorAll(".dlg-ch").forEach((b) => {
        b.onclick = () => {
          const ch = sc.choices[Number(b.dataset.i)];
          feedback = `<div class="callout ${ch.score === "Xuất sắc" ? "callout-success" : "callout-danger"}"><strong>${ch.score}:</strong> ${ch.msg}</div>`;
          render();
        };
      });
    }
    resetBtn.onclick = () => { idx = 0; feedback = ""; render(); };
    render();
  }

  // 7. Theater / Dramatization
  function mountTheater(stage, resetBtn) {
    const scenes = [
      { actor: "Quân lính giữ bờ", line: "Phận trẻ nhỏ không được phép tự tiện xuống thuyền rồng bàn việc quân cơ! Xin mời Hoài Văn Hầu lui ra.", tension: 45, note: "Nỗi ngăn cách đầu tiên khiến Trần Quốc Toản cảm thấy tủi hổ vì còn nhỏ tuổi." },
      { actor: "Trần Quốc Toản", line: "Giặc Nguyên đang lăm le bờ cõi, ta tuy ít tuổi nhưng cũng quyết một lòng đánh giặc cứu nước!", tension: 70, note: "Ý chí hào hùng bùng cháy bên trong người anh hùng thiếu niên." },
      { actor: "Sứ giả truyền lệnh", line: "Vua ban cho Hoài Văn Hầu quả cam quý để khen ngợi tấm lòng trung nghĩa, nhưng việc nước đã có các bậc lão thành lo liệu.", tension: 90, note: "Được vua thương nhưng vẫn bị xem là trẻ con — cảm xúc dồn nén lên đỉnh điểm." },
      { actor: "Trần Quốc Toản", line: "(Hai bàn tay siết chặt làm quả cam nát bấy) Vua ban cam quý mà coi ta như trẻ nhỏ ư? Ta sẽ tự lập đội quân, thêu sáu chữ vàng đánh giặc!", tension: 100, note: "Cao trào khí phách! Từ nỗi uất ức biến thành hành động quả cảm ra trận." }
    ];
    let step = 0;

    function render() {
      const cur = scenes[step];
      stage.innerHTML = `
        <div class="card" style="background:var(--surface-2)">
          <div class="flex-between mb-1">
            <strong>🎬 Phân cảnh: Bến Bình Than (Lá cờ thêu sáu chữ vàng)</strong>
            <span class="badge badge-danger">Mức độ cao trào: ${cur.tension}%</span>
          </div>
          <div class="progress-track mb-1"><div class="progress-fill" style="width:${cur.tension}%;background:#dc2626"></div></div>
          <div class="quote-box">
            <strong>🎭 ${cur.actor}:</strong> "${cur.line}"
          </div>
          <p class="text-muted" style="font-size:0.9rem">💡 <em>Phân tích diễn biến:</em> ${cur.note}</p>
          <div class="form-row">
            <button id="th-prev" class="btn btn-sm" ${step === 0 ? "disabled" : ""}>← Lời thoại trước</button>
            <button id="th-next" class="btn btn-sm btn-van" ${step >= scenes.length - 1 ? "disabled" : ""}>Lời thoại tiếp theo →</button>
          </div>
        </div>
      `;
      stage.querySelector("#th-prev").onclick = () => { if (step > 0) { step--; render(); } };
      stage.querySelector("#th-next").onclick = () => { if (step < scenes.length - 1) { step++; render(); } };
    }
    resetBtn.onclick = () => { step = 0; render(); };
    render();
  }

  // 8. Language Game
  function mountWordGame(stage, resetBtn) {
    const bank = [
      { q: "'Móm mém' thuộc loại từ nào?", opts: ["Từ tượng hình", "Từ tượng thanh", "Thán từ"], ans: 0 },
      { q: "'Lộp độp' thuộc loại từ nào?", opts: ["Từ tượng thanh", "Từ tượng hình", "Trợ từ"], ans: 0 },
      { q: "'Nó ăn những 3 bát cơm' – 'những' là:", opts: ["Trợ từ", "Tình thái từ", "Thán từ"], ans: 0 },
      { q: "'Bác đã đi rồi sao!' dùng phép tu từ:", opts: ["Nói giảm nói tránh", "Nói quá", "Chơi chữ"], ans: 0 },
      { q: "'Trời mưa nên đường trơn' là câu gì?", opts: ["Câu ghép", "Câu đơn", "Câu đặc biệt"], ans: 0 },
      { q: "Dấu ngoặc kép dùng để:", opts: ["Đánh dấu lời dẫn trực tiếp", "Chú thích năm sinh", "Kết thúc câu hỏi"], ans: 0 }
    ];
    let score = 0, combo = 0, timeLeft = 45, timerId = null, running = false;

    function renderIdle() {
      clearInterval(timerId);
      running = false;
      stage.innerHTML = `
        <div class="card" style="text-align:center">
          <h3>🎮 Thử thách Ngôn ngữ Tiếng Việt 8 (45 giây)</h3>
          <p class="text-muted">Nhận diện nhanh từ tượng hình/tượng thanh, biện pháp tu từ, câu ghép và dấu câu!</p>
          <button id="vg-start" class="btn btn-van btn-lg">🚀 Bắt đầu chơi</button>
        </div>
      `;
      stage.querySelector("#vg-start").onclick = start;
    }

    function start() {
      score = 0; combo = 0; timeLeft = 45; running = true;
      nextQ();
      clearInterval(timerId);
      timerId = setInterval(() => {
        timeLeft--;
        const tEl = stage.querySelector("#vg-time");
        if (tEl) tEl.textContent = timeLeft;
        if (timeLeft <= 0) {
          clearInterval(timerId);
          running = false;
          stage.innerHTML = `
            <div class="card" style="text-align:center">
              <h3>🏁 Hết giờ!</h3>
              <p style="font-size:1.4rem;font-weight:800;color:#0f766e">Tổng điểm: ${score}</p>
              <button id="vg-again" class="btn btn-van">🔄 Chơi lại</button>
            </div>
          `;
          stage.querySelector("#vg-again").onclick = start;
        }
      }, 1000);
    }

    function nextQ() {
      if (!running) return;
      const item = bank[Math.floor(Math.random() * bank.length)];
      stage.innerHTML = `
        <div class="card">
          <div class="flex-between mb-1">
            <span class="badge badge-van">⏱️ Còn: <strong id="vg-time">${timeLeft}</strong>s</span>
            <span class="badge badge-warning">🔥 Combo: ${combo}</span>
            <span class="badge badge-success">⭐ Điểm: ${score}</span>
          </div>
          <h3 style="margin:0.5rem 0">${item.q}</h3>
          <div class="option-list">
            ${item.opts.map((o, i) => `<button class="option-btn vg-opt" data-i="${i}">${o}</button>`).join("")}
          </div>
        </div>
      `;
      stage.querySelectorAll(".vg-opt").forEach((btn) => {
        btn.onclick = () => {
          if (Number(btn.dataset.i) === item.ans) {
            combo++;
            score += 10 + combo * 2;
          } else {
            combo = 0;
          }
          nextQ();
        };
      });
    }

    resetBtn.onclick = renderIdle;
    renderIdle();
  }

  window.Van8Sims = {
    list: VAN_SIM_LIST,
    renderSimulation
  };
})();
