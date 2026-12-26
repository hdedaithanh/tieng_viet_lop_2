/**
 * Tiếng Việt Lớp 2 - Ngân hàng câu hỏi chuẩn SGK (GDPT 2018)
 * Bao gồm Học kỳ 1, Học kỳ 2, 3 mức độ (Dễ, Bình thường, Khó) và Đề thi thử (4 đáp án A, B, C, D).
 */

window.TiengVietLop2Data = (function () {
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function renderThemeCardSVG(emoji, title, subtitle, bg, border, textColor) {
    return `
      <svg viewBox="0 0 320 88" width="300" height="82" role="img" aria-label="${title}">
        <rect x="6" y="8" width="308" height="72" rx="14" fill="${bg}" stroke="${border}" stroke-width="2"/>
        <text x="38" y="54" text-anchor="middle" font-size="32">${emoji}</text>
        <text x="72" y="38" font-size="14" font-weight="800" fill="${textColor}">${title}</text>
        <text x="72" y="60" font-size="13" font-weight="600" fill="#475569">${subtitle}</text>
      </svg>
    `;
  }

  function buildShuffledQuestion(raw) {
    const correctStr = raw.options[raw.correctIndex];
    const shuffled = shuffle(raw.options);
    return {
      ...raw,
      options: shuffled,
      correctIndex: shuffled.indexOf(correctStr),
    };
  }

  // ===== 1. HK1 - CHÍNH TẢ & PHÂN BIỆT ÂM, VẦN =====
  const TOPIC1_BANK = {
    easy: [
      {
        prompt: "Từ nào dưới đây viết đúng chính tả?",
        options: ["gia đình", "da đình", "ra đình", "giã đình"],
        correctIndex: 0,
        explanation: "Viết đúng là \"gia đình\" (âm đầu gi).",
      },
      {
        prompt: "Từ nào viết đúng chính tả khi nói về vật dùng để che nắng, che mưa?",
        options: ["cái ô", "cái ồ", "kái ô", "cái ố"],
        correctIndex: 0,
        explanation: "\"cái ô\" viết đúng chính tả; âm \"c\" đứng trước \"a\".",
      },
      {
        prompt: "Điền âm đầu thích hợp vào chỗ chấm: \"...on sông\"",
        options: ["c (con sông)", "k (kon sông)", "q (qon sông)", "g (gon sông)"],
        correctIndex: 0,
        explanation: "Âm \"c\" đứng trước o, ô, ơ, a, u, ư. Vậy viết là \"con sông\".",
      },
      {
        prompt: "Điền âm đầu thích hợp: \"...éo co\"",
        options: ["k (kéo co)", "c (céo co)", "q (qéo co)", "g (géo co)"],
        correctIndex: 0,
        explanation: "Âm \"k\" đứng trước e, ê, i. Vì sau chỗ chấm là \"e\" nên viết \"kéo co\".",
      },
      {
        prompt: "Từ nào dưới đây viết đúng chính tả?",
        options: ["ngôi nhà", "nghôi nhà", "ngôy nhà", "ngôi nhã"],
        correctIndex: 0,
        explanation: "\"ng\" đứng trước o, ô, ơ, a, u, ư nên viết là \"ngôi nhà\".",
      },
      {
        prompt: "Điền \"ng\" hay \"ngh\" vào chỗ chấm: \"...ề nghiệp\"",
        options: ["ngh (nghề nghiệp)", "ng (ngề nghiệp)", "nh (nhề nghiệp)", "g (gề nghiệp)"],
        correctIndex: 0,
        explanation: "\"ngh\" đứng trước e, ê, i. Vậy viết là \"nghề nghiệp\".",
      },
      {
        prompt: "Từ nào dưới đây viết đúng chính tả?",
        options: ["con gà", "kon gà", "con ghà", "côn gà"],
        correctIndex: 0,
        explanation: "\"g\" đứng trước a, o, ô, ơ, u, ư nên viết đúng là \"con gà\".",
      },
      {
        prompt: "Điền \"g\" hay \"gh\" vào chỗ chấm: \"bàn ...ế\"",
        options: ["gh (bàn ghế)", "g (bàn gế)", "ng (bàn ngế)", "kh (bàn khế)"],
        correctIndex: 0,
        explanation: "\"gh\" đứng trước e, ê, i. Vậy viết là \"bàn ghế\".",
      },
      {
        prompt: "Từ nào viết đúng chính tả?",
        options: ["xinh đẹp", "sinh đẹp", "xinh đệp", "xinh dẹp"],
        correctIndex: 0,
        explanation: "Tính từ chỉ vẻ đẹp viết là \"xinh đẹp\" (âm đầu x).",
      },
      {
        prompt: "Từ nào viết đúng chính tả?",
        options: ["trường học", "chường học", "trường hộc", "chiường học"],
        correctIndex: 0,
        explanation: "Viết đúng là \"trường học\" (âm đầu tr).",
      },
    ],
    normal: [
      {
        prompt: "Từ nào dưới đây viết đúng chính tả?",
        options: ["chia sẻ", "tria sẻ", "chia xẻ", "chỉa sẻ"],
        correctIndex: 0,
        explanation: "Viết đúng chính tả là \"chia sẻ\" (ch và s).",
      },
      {
        prompt: "Chọn từ viết đúng chính tả:",
        options: ["sạch sẽ", "xạch xẽ", "sạch xẽ", "xạch sẽ"],
        correctIndex: 0,
        explanation: "Cả hai tiếng đều bắt đầu bằng âm \"s\": \"sạch sẽ\".",
      },
      {
        prompt: "Điền \"l\" hay \"n\" vào chỗ chấm: \"...ong lanh\"",
        options: ["l (long lanh)", "n (nong nanh)", "n (nong lanh)", "l (long nanh)"],
        correctIndex: 0,
        explanation: "Từ láy miêu tả ánh sáng đẹp là \"long lanh\" (cả hai tiếng đều dùng l).",
      },
      {
        prompt: "Từ nào viết đúng chính tả?",
        options: ["rộn ràng", "dộn dàng", "giộn giàng", "rộn dàng"],
        correctIndex: 0,
        explanation: "Từ láy chỉ không khí vui tươi, nhộn nhịp là \"rộn ràng\".",
      },
      {
        prompt: "Điền vần thích hợp vào chỗ chấm: \"con đ...\" (chỉ lối đi)",
        options: ["ường (con đường)", "ườn (con đườn)", "ơng (con đơng)", "ưng (con đưng)"],
        correctIndex: 0,
        explanation: "Tiếng \"đường\" có vần \"ương\": \"con đường\".",
      },
      {
        prompt: "Từ nào dưới đây viết SAI chính tả?",
        options: ["nấu cơm", "nối tiếp", "lắng nghe", "lồi cơm điện"],
        correctIndex: 3,
        explanation: "\"lồi cơm điện\" viết sai, viết đúng phải là \"nồi cơm điện\".",
      },
      {
        prompt: "Điền dấu hỏi hay dấu ngã: \"nghỉ ngơi\" hay \"nghĩ ngơi\"?",
        options: ["nghỉ ngơi", "nghĩ ngơi", "ngỉ ngơi", "nghỉ ngỡi"],
        correctIndex: 0,
        explanation: "Tạm dừng làm việc để lấy lại sức viết là \"nghỉ ngơi\" (dấu hỏi).",
      },
      {
        prompt: "Từ nào dưới đây viết đúng chính tả?",
        options: ["trung thực", "chung thực", "trung thật", "chưng thực"],
        correctIndex: 0,
        explanation: "Viết đúng là \"trung thực\" (âm đầu tr).",
      },
      {
        prompt: "Điền \"an\" hay \"ang\" vào chỗ chấm: \"bài gi...ng\"",
        options: ["ang (bài giảng)", "an (bài giản)", "anh (bài giảnh)", "am (bài giảm)"],
        correctIndex: 0,
        explanation: "Viết đúng là \"bài giảng\" (vần ang).",
      },
      {
        prompt: "Từ nào viết đúng chính tả?",
        options: ["dịu dàng", "rịu ràng", "giịu giàng", "dịu ràng"],
        correctIndex: 0,
        explanation: "Viết đúng là \"dịu dàng\" (cả hai tiếng đều dùng âm đầu d).",
      },
    ],
    hard: [
      {
        prompt: "Câu nào dưới đây viết ĐÚNG chính tả hoàn toàn?",
        options: [
          "Buổi sáng, chim chích chòe hót líu lo trên cành cây.",
          "Buổi xáng, chim chích chòe hót líu lo trên cành cây.",
          "Buổi sáng, chim trích chòe hót níu lo trên cành cây.",
          "Buổi sáng, chim chích chòe hót líu no trên cành cây.",
        ],
        correctIndex: 0,
        explanation: "Các tiếng \"sáng\", \"chim chích chòe\", \"líu lo\" đều viết đúng chính tả.",
      },
      {
        prompt: "Trong câu: \"Mùa thu, bầu trời xanh thẳm và gió thổi mát rượi.\" có mấy tiếng bắt đầu bằng âm \"x\" hoặc \"s\"?",
        options: ["1 tiếng (xanh)", "2 tiếng", "3 tiếng", "0 tiếng"],
        correctIndex: 0,
        explanation: "Chỉ có 1 tiếng là \"xanh\" (bắt đầu bằng x).",
      },
      {
        prompt: "Từ nào dưới đây viết SAI chính tả?",
        options: ["giản dị", "rành mạch", "chân thành", "xung xướng"],
        correctIndex: 3,
        explanation: "\"xung xướng\" viết sai, viết đúng phải là \"sung sướng\" (âm s).",
      },
      {
        prompt: "Điền chữ thích hợp theo đúng quy tắc chính tả: \"...i ...ép\"",
        options: ["ghi chép", "gi chép", "ghy chép", "gì chép"],
        correctIndex: 0,
        explanation: "Trước nguyên âm \"i\", âm /g/ viết thành \"gh\": \"ghi chép\".",
      },
      {
        prompt: "Chọn cặp từ viết đúng chính tả:",
        options: [
          "chăm chỉ - trân trọng",
          "trăm chỉ - chân trọng",
          "chăm chĩ - trân trọng",
          "chăm chỉ - chân chọng",
        ],
        correctIndex: 0,
        explanation: "\"chăm chỉ\" (ch) và \"trân trọng\" (tr) đều viết đúng chính tả.",
      },
      {
        prompt: "Tìm từ viết SAI chính tả trong các từ sau:",
        options: ["suy nghĩ", "kỷ niệm", "ngoan ngoãn", "lỗ lực"],
        correctIndex: 3,
        explanation: "\"lỗ lực\" viết sai, đúng phải là \"nỗ lực\" (âm đầu n).",
      },
      {
        prompt: "Điền tiếng đúng vào chỗ trống: \"Mặt trời ... trên đỉnh núi.\"",
        options: ["mọc", "mọt", "mộc", "mọc lặn"],
        correctIndex: 0,
        explanation: "Mặt trời lên vào buổi sáng gọi là \"mọc\" (vần oc).",
      },
      {
        prompt: "Từ nào dưới đây viết đúng chính tả?",
        options: ["bằng lăng", "bằng năng", "bằn lăng", "bằng năn"],
        correctIndex: 0,
        explanation: "Tên loài hoa màu tím nở vào mùa hè là \"bằng lăng\".",
      },
      {
        prompt: "Chọn câu viết đúng chính tả:",
        options: [
          "Bé lắng nghe cô giáo giảng bài.",
          "Bé nắng nghe cô giáo giãng bài.",
          "Bé lắng nghe cô giáo rảng bài.",
          "Bé lắng nghe cô giáo giản bài.",
        ],
        correctIndex: 0,
        explanation: "\"lắng nghe\" và \"giảng bài\" đều viết đúng chính tả.",
      },
      {
        prompt: "Tiếng nào sau đây có thể ghép với \"tươi\" để tạo thành từ viết đúng?",
        options: ["cười (tươi cười)", "cừơi", "xáng (tươi xáng)", "giỏi (tươi giỏi)"],
        correctIndex: 0,
        explanation: "\"tươi cười\" là từ ghép viết đúng chính tả.",
      },
    ],
  };

  // ===== 2. HK1 - TỪ LOẠI (SỰ VẬT, HOẠT ĐỘNG, ĐẶC ĐIỂM) =====
  const TOPIC2_BANK = {
    easy: [
      {
        prompt: "Từ nào dưới đây là từ chỉ sự vật?",
        svg: renderThemeCardSVG("🎒", "Từ chỉ sự vật", "Người, đồ vật, con vật, cây cối", "#EFF6FF", "#93C5FD", "#1D4ED8"),
        options: ["quyển sách", "chạy bộ", "xinh đẹp", "vui vẻ"],
        correctIndex: 0,
        explanation: "\"quyển sách\" là đồ vật nên là từ chỉ sự vật.",
      },
      {
        prompt: "Từ nào dưới đây là từ chỉ hoạt động?",
        svg: renderThemeCardSVG("🏃", "Từ chỉ hoạt động", "Việc làm của người hoặc con vật", "#ECFDF5", "#6EE7B7", "#047857"),
        options: ["đọc sách", "cái bàn", "màu đỏ", "cao lớn"],
        correctIndex: 0,
        explanation: "\"đọc sách\" là hoạt động của người.",
      },
      {
        prompt: "Từ nào dưới đây là từ chỉ đặc điểm?",
        svg: renderThemeCardSVG("🌈", "Từ chỉ đặc điểm", "Màu sắc, hình dáng, tính chất", "#FFFBEB", "#FCD34D", "#B45309"),
        options: ["xanh biếc", "con mèo", "viết bài", "cây phượng"],
        correctIndex: 0,
        explanation: "\"xanh biếc\" chỉ màu sắc nên là từ chỉ đặc điểm.",
      },
      {
        prompt: "Từ nào là từ chỉ con vật?",
        options: ["chú mèo", "bông hoa", "cái thước", "cô giáo"],
        correctIndex: 0,
        explanation: "\"chú mèo\" là từ chỉ con vật.",
      },
      {
        prompt: "Từ nào dưới đây KHÔNG phải là từ chỉ đồ dùng học tập?",
        options: ["quả cam", "bút chì", "tẩy", "thước kẻ"],
        correctIndex: 0,
        explanation: "\"quả cam\" là loại quả, không phải đồ dùng học tập.",
      },
      {
        prompt: "Từ \"nhảy dây\" thuộc nhóm từ nào?",
        options: ["Từ chỉ hoạt động", "Từ chỉ sự vật", "Từ chỉ đặc điểm", "Từ chỉ màu sắc"],
        correctIndex: 0,
        explanation: "\"nhảy dây\" là hoạt động vui chơi của các bạn nhỏ.",
      },
      {
        prompt: "Từ nào chỉ màu sắc?",
        options: ["vàng ươm", "chạy nhảy", "quyển vở", "bác sĩ"],
        correctIndex: 0,
        explanation: "\"vàng ươm\" là từ chỉ màu sắc (đặc điểm).",
      },
      {
        prompt: "Từ nào là từ chỉ người?",
        options: ["cô giáo", "cái bảng", "học bài", "chăm chỉ"],
        correctIndex: 0,
        explanation: "\"cô giáo\" là từ chỉ người.",
      },
      {
        prompt: "Từ \"tròn xoe\" là từ chỉ gì?",
        options: ["Từ chỉ đặc điểm (hình dáng)", "Từ chỉ hoạt động", "Từ chỉ đồ vật", "Từ chỉ người"],
        correctIndex: 0,
        explanation: "\"tròn xoe\" miêu tả hình dáng nên là từ chỉ đặc điểm.",
      },
      {
        prompt: "Từ nào là từ chỉ cây cối?",
        options: ["cây bàng", "con chim", "cái cặp", "bay lượn"],
        correctIndex: 0,
        explanation: "\"cây bàng\" là từ chỉ cây cối (sự vật).",
      },
    ],
    normal: [
      {
        prompt: "Trong câu: \"Bạn Lan đang tưới cây ngoài vườn.\", từ nào là từ chỉ hoạt động?",
        options: ["tưới", "bạn Lan", "cây", "vườn"],
        correctIndex: 0,
        explanation: "\"tưới\" là từ chỉ hoạt động của bạn Lan.",
      },
      {
        prompt: "Trong câu: \"Chú gà trống có bộ lông sặc sỡ.\", từ nào chỉ đặc điểm?",
        options: ["sặc sỡ", "chú gà trống", "có", "bộ lông"],
        correctIndex: 0,
        explanation: "\"sặc sỡ\" miêu tả màu sắc đẹp của bộ lông, là từ chỉ đặc điểm.",
      },
      {
        prompt: "Nhóm từ nào sau đây chỉ toàn các TỪ CHỈ HOẠT ĐỘNG?",
        options: [
          "chạy, nhảy, hát, múa",
          "bàn, ghế, sách, vở",
          "đỏ, xanh, tím, vàng",
          "hoa, lá, cành, quả",
        ],
        correctIndex: 0,
        explanation: "Cả 4 từ \"chạy, nhảy, hát, múa\" đều chỉ hoạt động.",
      },
      {
        prompt: "Tìm từ không cùng nhóm với các từ còn lại: \"bút mực, thước kẻ, cục tẩy, chăm chỉ\"",
        options: ["chăm chỉ", "bút mực", "thước kẻ", "cục tẩy"],
        correctIndex: 0,
        explanation: "\"chăm chỉ\" là từ chỉ đặc điểm (tính nết); 3 từ kia là từ chỉ đồ vật.",
      },
      {
        prompt: "Tìm từ chỉ sự vật trong câu: \"Những chú chim hót líu lo trên cành.\"",
        options: ["chim, cành", "hót", "líu lo", "những"],
        correctIndex: 0,
        explanation: "\"chim\" (con vật) và \"cành\" (bộ phận cây) là từ chỉ sự vật.",
      },
      {
        prompt: "Nhóm từ nào gồm toàn các TỪ CHỈ ĐẶC ĐIỂM?",
        options: [
          "hiền lành, chăm chỉ, ngoan ngoãn",
          "đi học, đọc bài, viết chữ",
          "thầy giáo, học sinh, bác sĩ",
          "con trâu, con bò, con lợn",
        ],
        correctIndex: 0,
        explanation: "\"hiền lành, chăm chỉ, ngoan ngoãn\" đều chỉ tính cách, đặc điểm.",
      },
      {
        prompt: "Trong câu: \"Mùa thu, bầu trời trong xanh.\", từ \"trong xanh\" là từ chỉ gì?",
        options: ["Từ chỉ đặc điểm", "Từ chỉ hoạt động", "Từ chỉ sự vật", "Từ chỉ thời gian"],
        correctIndex: 0,
        explanation: "\"trong xanh\" miêu tả màu sắc, vẻ đẹp của bầu trời (từ chỉ đặc điểm).",
      },
      {
        prompt: "Từ nào dưới đây chỉ hoạt động của con vật?",
        options: ["bay lượn", "lông mượt", "cái cánh", "mỏ nhọn"],
        correctIndex: 0,
        explanation: "\"bay lượn\" là hoạt động của loài chim.",
      },
      {
        prompt: "Tìm từ khác nhóm trong dãy từ sau: \"ông bà, bố mẹ, anh chị, kính yêu\"",
        options: ["kính yêu", "ông bà", "bố mẹ", "anh chị"],
        correctIndex: 0,
        explanation: "\"kính yêu\" là từ chỉ tình cảm/hoạt động; các từ còn lại chỉ người thân.",
      },
      {
        prompt: "Trong câu: \"Bà em hái những quả bưởi chín vàng.\", có mấy từ chỉ hoạt động?",
        options: ["1 từ (hái)", "2 từ", "3 từ", "0 từ"],
        correctIndex: 0,
        explanation: "Trong câu có 1 từ chỉ hoạt động là \"hái\".",
      },
    ],
    hard: [
      {
        prompt: "Trong câu: \"Những chú ong chăm chỉ bay đi tìm mật ngọt.\", đâu là các từ chỉ đặc điểm?",
        options: ["chăm chỉ, ngọt", "chú ong, mật", "bay, tìm", "những, đi"],
        correctIndex: 0,
        explanation: "\"chăm chỉ\" (tính nết) và \"ngọt\" (hương vị) là từ chỉ đặc điểm.",
      },
      {
        prompt: "Câu nào dưới đây có chứa CẢ từ chỉ hoạt động VÀ từ chỉ đặc điểm?",
        options: [
          "Bé Minh viết chữ rất nắn nót.",
          "Đây là quyển sách Tiếng Việt.",
          "Bố em là bác sĩ.",
          "Trên bàn có hộp bút màu.",
        ],
        correctIndex: 0,
        explanation: "Câu \"Bé Minh viết chữ rất nắn nót.\" có \"viết\" (hoạt động) và \"nắn nót\" (đặc điểm).",
      },
      {
        prompt: "Từ \"nắng\" trong cụm từ nào sau đây được dùng như TỪ CHỈ ĐẶC ĐIỂM (thời tiết)?",
        options: [
          "Trời nắng chang chang.",
          "Ánh nắng chiếu qua cửa sổ.",
          "Giọt nắng rơi trên sân.",
          "Màu nắng vàng tươi.",
        ],
        correctIndex: 0,
        explanation: "Trong \"Trời nắng chang chang.\", \"nắng\" chỉ trạng thái thời tiết (đặc điểm của trời).",
      },
      {
        prompt: "Xếp đúng theo thứ tự: (1) Sự vật - (2) Hoạt động - (3) Đặc điểm:",
        options: [
          "bông hoa - nở rộ - thơm ngát",
          "nở rộ - bông hoa - thơm ngát",
          "thơm ngát - nở rộ - bông hoa",
          "bông hoa - thơm ngát - nở rộ",
        ],
        correctIndex: 0,
        explanation: "\"bông hoa\" (sự vật) - \"nở rộ\" (hoạt động) - \"thơm ngát\" (đặc điểm).",
      },
      {
        prompt: "Trong đoạn: \"Gió thổi nhè nhẹ. Lá cây rung rinh.\", có mấy từ chỉ hoạt động?",
        options: ["2 từ (thổi, rung rinh)", "1 từ", "3 từ", "4 từ"],
        correctIndex: 0,
        explanation: "Có 2 từ chỉ hoạt động là \"thổi\" và \"rung rinh\".",
      },
      {
        prompt: "Từ nào vừa có thể là từ chỉ sự vật, vừa gợi hình ảnh trong câu: \"Đôi mắt bé sáng như ...\"?",
        options: ["ngôi sao", "chạy nhanh", "xinh xắn", "học bài"],
        correctIndex: 0,
        explanation: "\"ngôi sao\" là từ chỉ sự vật dùng để so sánh.",
      },
      {
        prompt: "Tìm từ KHÔNG chỉ hoạt động trong các từ sau:",
        options: ["lung linh", "nhảy múa", "vẽ tranh", "quét nhà"],
        correctIndex: 0,
        explanation: "\"lung linh\" là từ chỉ đặc điểm (ánh sáng), không phải hoạt động.",
      },
      {
        prompt: "Trong câu: \"Cơn mưa rào ào ào trút xuống mái nhà.\", từ \"ào ào\" là từ chỉ gì?",
        options: ["Từ chỉ đặc điểm (âm thanh/trạng thái)", "Từ chỉ sự vật", "Từ chỉ người", "Từ chỉ nơi chốn"],
        correctIndex: 0,
        explanation: "\"ào ào\" miêu tả tiếng mưa rơi rất to và nhanh (từ chỉ đặc điểm).",
      },
      {
        prompt: "Chọn nhóm gồm 3 từ chỉ sự vật đều có ở sân trường:",
        options: [
          "cột cờ, ghế đá, cây phượng",
          "nô đùa, chạy nhảy, trống trường",
          "rộng rãi, sạch sẽ, mát mẻ",
          "tiếng trống, vui chơi, bảng đen",
        ],
        correctIndex: 0,
        explanation: "\"cột cờ, ghế đá, cây phượng\" đều là sự vật ở sân trường.",
      },
      {
        prompt: "Từ nào trong câu \"Cô giáo khen bé học giỏi.\" là từ chỉ hoạt động?",
        options: ["khen, học", "cô giáo", "bé", "giỏi"],
        correctIndex: 0,
        explanation: "\"khen\" và \"học\" đều là từ chỉ hoạt động.",
      },
    ],
  };

  // ===== 3. HK1 - MẪU CÂU & DẤU CÂU =====
  const TOPIC3_BANK = {
    easy: [
      {
        prompt: "Câu \"Mẹ em là bác sĩ.\" thuộc mẫu câu nào?",
        svg: renderThemeCardSVG("💬", "Ba mẫu câu cơ bản", "Ai là gì? • Ai làm gì? • Ai thế nào?", "#F0FDF4", "#86EFAC", "#166534"),
        options: ["Ai là gì?", "Ai làm gì?", "Ai thế nào?", "Câu hỏi"],
        correctIndex: 0,
        explanation: "Câu có chữ \"là\" giới thiệu nghề nghiệp của mẹ nên thuộc mẫu \"Ai là gì?\".",
      },
      {
        prompt: "Câu \"Bé Lan đang vẽ tranh.\" thuộc mẫu câu nào?",
        options: ["Ai làm gì?", "Ai là gì?", "Ai thế nào?", "Câu cảm"],
        correctIndex: 0,
        explanation: "Câu nêu hoạt động \"vẽ tranh\" của bé Lan nên thuộc mẫu \"Ai làm gì?\".",
      },
      {
        prompt: "Câu \"Quả bưởi này rất ngọt.\" thuộc mẫu câu nào?",
        options: ["Ai thế nào?", "Ai là gì?", "Ai làm gì?", "Câu hỏi"],
        correctIndex: 0,
        explanation: "Câu nêu đặc điểm \"rất ngọt\" của quả bưởi nên thuộc mẫu \"Ai thế nào?\".",
      },
      {
        prompt: "Cuối câu hỏi: \"Hôm nay bạn có đi học không\" cần điền dấu gì?",
        options: ["Dấu chấm hỏi (?)", "Dấu chấm (.)", "Dấu phẩy (,)", "Dấu chấm than (!)"],
        correctIndex: 0,
        explanation: "Cuối câu hỏi phải dùng dấu chấm hỏi (?).",
      },
      {
        prompt: "Cuối câu kể: \"Trời hôm nay thật mát mẻ\" cần điền dấu gì?",
        options: ["Dấu chấm (.)", "Dấu chấm hỏi (?)", "Dấu phẩy (,)", "Dấu hai chấm (:)"],
        correctIndex: 0,
        explanation: "Cuối câu kể thông thường dùng dấu chấm (.).",
      },
      {
        prompt: "Câu nào dưới đây là câu theo mẫu \"Ai là gì?\"?",
        options: [
          "Em là học sinh lớp 2.",
          "Em đang đọc truyện.",
          "Em rất chăm chỉ.",
          "Bạn đi đâu đấy?",
        ],
        correctIndex: 0,
        explanation: "\"Em là học sinh lớp 2.\" dùng để giới thiệu theo mẫu \"Ai là gì?\".",
      },
      {
        prompt: "Câu nào dưới đây là câu theo mẫu \"Ai làm gì?\"?",
        options: [
          "Đàn gà đang mổ thóc.",
          "Chú mèo rất ngoan.",
          "Hoa hồng là chúa các loài hoa.",
          "Bầu trời thật cao.",
        ],
        correctIndex: 0,
        explanation: "\"Đàn gà đang mổ thóc.\" nêu hoạt động mổ thóc nên là mẫu \"Ai làm gì?\".",
      },
      {
        prompt: "Câu nào dưới đây là câu theo mẫu \"Ai thế nào?\"?",
        options: [
          "Cây phượng nở hoa đỏ rực.",
          "Thầy giáo đang giảng bài.",
          "Hoa mai là biểu tượng của mùa xuân.",
          "Bố em đi làm.",
        ],
        correctIndex: 0,
        explanation: "\"đỏ rực\" nêu đặc điểm của hoa phượng nên thuộc mẫu \"Ai thế nào?\".",
      },
      {
        prompt: "Dấu phẩy trong câu \"Trên bàn có sách, vở và bút.\" dùng để làm gì?",
        options: [
          "Ngăn cách các từ cùng chỉ đồ vật",
          "Kết thúc câu hỏi",
          "Kết thúc câu kể",
          "Báo hiệu lời nói",
        ],
        correctIndex: 0,
        explanation: "Dấu phẩy dùng để ngăn cách các đồ vật được liệt kê: sách, vở.",
      },
      {
        prompt: "Câu nào là câu hỏi?",
        options: [
          "Quyển vở này của ai?",
          "Quyển vở này rất đẹp.",
          "Bé mở vở ra viết bài.",
          "Đây là quyển vở mới.",
        ],
        correctIndex: 0,
        explanation: "Câu có từ hỏi \"của ai\" và dấu chấm hỏi (?) là câu hỏi.",
      },
    ],
    normal: [
      {
        prompt: "Câu nào dưới đây đặt ĐÚNG dấu phẩy?",
        options: [
          "Trên sân trường, học sinh đang vui chơi.",
          "Trên sân trường học sinh, đang vui chơi.",
          "Trên, sân trường học sinh đang vui chơi.",
          "Trên sân trường học sinh đang, vui chơi.",
        ],
        correctIndex: 0,
        explanation: "Dấu phẩy đặt sau bộ phận chỉ nơi chốn \"Trên sân trường,\".",
      },
      {
        prompt: "Bộ phận nào trả lời cho câu hỏi \"Làm gì?\" trong câu: \"Cô giáo đang giảng bài.\"?",
        options: ["đang giảng bài", "Cô giáo", "bài", "Cô"],
        correctIndex: 0,
        explanation: "Hoạt động của cô giáo là \"đang giảng bài\".",
      },
      {
        prompt: "Bộ phận nào trả lời cho câu hỏi \"Là gì?\" trong câu: \"Hà Nội là thủ đô của nước ta.\"?",
        options: ["là thủ đô của nước ta", "Hà Nội", "nước ta", "thủ đô"],
        correctIndex: 0,
        explanation: "Bộ phận bắt đầu bằng chữ \"là\" trả lời cho câu hỏi \"Là gì?\".",
      },
      {
        prompt: "Điền dấu câu thích hợp vào hai chỗ chấm: \"Ôi, bông hoa này đẹp quá...\"",
        options: ["Dấu chấm than (!)", "Dấu chấm hỏi (?)", "Dấu phẩy (,)", "Dấu hai chấm (:)"],
        correctIndex: 0,
        explanation: "Câu bộc lộ cảm xúc khen ngợi (có từ \"Ôi\", \"quá\") dùng dấu chấm than (!).",
      },
      {
        prompt: "Để câu \"Mùa xuân cây cối đâm chồi nảy lộc.\" đúng ngữ pháp, ta đặt dấu phẩy sau tiếng nào?",
        options: ["Sau tiếng \"xuân\"", "Sau tiếng \"cây\"", "Sau tiếng \"chồi\"", "Sau tiếng \"nảy\""],
        correctIndex: 0,
        explanation: "Tách bộ phận chỉ thời gian ở đầu câu: \"Mùa xuân, cây cối đâm chồi nảy lộc.\".",
      },
      {
        prompt: "Trong câu: \"Chú mèo mướp nằm sưởi nắng trên sân.\", bộ phận nào trả lời cho câu hỏi \"Ai?\" (hoặc \"Con gì?\")?",
        options: ["Chú mèo mướp", "nằm sưởi nắng", "trên sân", "sưởi nắng"],
        correctIndex: 0,
        explanation: "\"Chú mèo mướp\" là sự vật thực hiện hoạt động trong câu.",
      },
      {
        prompt: "Câu \"Bầu trời mùa thu trong xanh và cao vời vợi.\" trả lời cho mẫu câu nào?",
        options: ["Ai thế nào?", "Ai là gì?", "Ai làm gì?", "Ở đâu?"],
        correctIndex: 0,
        explanation: "Câu miêu tả đặc điểm \"trong xanh và cao vời vợi\" nên thuộc mẫu \"Ai thế nào?\".",
      },
      {
        prompt: "Cặp câu nào cùng thuộc mẫu \"Ai làm gì?\"?",
        options: [
          "Bé quét nhà. / Mẹ nấu cơm.",
          "Bé là học sinh. / Mẹ nấu cơm.",
          "Bé rất ngoan. / Mẹ là cô giáo.",
          "Hoa hồng rất thơm. / Bầu trời xanh.",
        ],
        correctIndex: 0,
        explanation: "Cả hai câu đều nêu hoạt động (quét nhà, nấu cơm).",
      },
      {
        prompt: "Khi viết tên riêng của bạn học sinh, ta cần viết như thế nào?",
        options: [
          "Viết hoa chữ cái đầu mỗi tiếng",
          "Chỉ viết hoa tiếng đầu tiên",
          "Viết thường tất cả",
          "Viết hoa toàn bộ các chữ cái",
        ],
        correctIndex: 0,
        explanation: "Tên riêng của người phải viết hoa chữ cái đầu mỗi tiếng (ví dụ: Nguyễn Minh Anh).",
      },
      {
        prompt: "Câu nào dưới đây dùng sai dấu câu?",
        options: [
          "Bạn tên là gì.",
          "Chào buổi sáng!",
          "Em thích học môn Toán.",
          "Hôm nay trời có mưa không?",
        ],
        correctIndex: 0,
        explanation: "\"Bạn tên là gì\" là câu hỏi nên cuối câu phải dùng dấu chấm hỏi (?), không phải dấu chấm (.).",
      },
    ],
    hard: [
      {
        prompt: "Trong câu: \"Sáng sớm, ông em tập thể dục ngoài công viên.\", dấu phẩy dùng để làm gì?",
        options: [
          "Ngăn cách bộ phận chỉ thời gian với phần chính của câu",
          "Ngăn cách các từ chỉ hoạt động",
          "Ngăn cách các sự vật giống nhau",
          "Thể hiện câu cảm",
        ],
        correctIndex: 0,
        explanation: "\"Sáng sớm\" là bộ phận chỉ thời gian ở đầu câu.",
      },
      {
        prompt: "Câu nào dưới đây là câu \"Ai là gì?\" chứ KHÔNG phải \"Ai làm gì?\"?",
        options: [
          "Sách vở là người bạn thân thiết của học sinh.",
          "Học sinh đang đọc sách ở thư viện.",
          "Mẹ mua cho em quyển sách mới.",
          "Quyển sách này rất hay.",
        ],
        correctIndex: 0,
        explanation: "Câu có chữ \"là\" nêu nhận định/giới thiệu: \"Sách vở là người bạn thân thiết...\".",
      },
      {
        prompt: "Đặt câu hỏi cho bộ phận in đậm trong câu: \"Những chú chim hót líu lo **trên cành cây**.\"",
        options: [
          "Những chú chim hót líu lo ở đâu?",
          "Những chú chim làm gì trên cành cây?",
          "Con gì hót líu lo trên cành cây?",
          "Những chú chim hót thế nào?",
        ],
        correctIndex: 0,
        explanation: "\"trên cành cây\" chỉ địa điểm nên dùng từ hỏi \"ở đâu?\".",
      },
      {
        prompt: "Đặt câu hỏi cho bộ phận in đậm trong câu: \"**Mùa thu**, lá bàng chuyển sang màu đỏ.\"",
        options: [
          "Khi nào lá bàng chuyển sang màu đỏ?",
          "Lá bàng chuyển sang màu gì?",
          "Ở đâu lá bàng chuyển sang màu đỏ?",
          "Vì sao lá bàng chuyển màu đỏ?",
        ],
        correctIndex: 0,
        explanation: "\"Mùa thu\" chỉ thời gian nên dùng từ hỏi \"Khi nào?\".",
      },
      {
        prompt: "Câu nào dưới đây đặt ĐÚNG cả dấu phẩy và dấu cuối câu?",
        options: [
          "Vào giờ ra chơi, chúng em nhảy dây, đá cầu và đọc sách.",
          "Vào giờ ra chơi chúng em, nhảy dây đá cầu và đọc sách?",
          "Vào giờ, ra chơi chúng em nhảy dây, đá cầu và đọc sách.",
          "Vào giờ ra chơi, chúng em nhảy dây đá cầu, và đọc sách!",
        ],
        correctIndex: 0,
        explanation: "Có dấu phẩy sau bộ phận thời gian \"Vào giờ ra chơi,\" và giữa các hoạt động \"nhảy dây, đá cầu\".",
      },
      {
        prompt: "Từ \"là\" trong câu nào dưới đây nối hai bộ phận của mẫu câu \"Ai là gì?\"?",
        options: [
          "Tre là biểu tượng của làng quê Việt Nam.",
          "Mẹ là quần áo cho em đi học.",
          "Bé thích là người đi đầu hàng.",
          "Bà đang là chiếc áo sơ mi.",
        ],
        correctIndex: 0,
        explanation: "Trong câu B và D, \"là\" là động từ (là/ủi quần áo). Chỉ câu A là mẫu \"Ai là gì?\".",
      },
      {
        prompt: "Chọn câu hỏi phù hợp nhất khi muốn mượn bút của bạn cùng bàn:",
        options: [
          "Bạn cho mình mượn chiếc bút chì một lát nhé?",
          "Đưa bút chì đây!",
          "Bút chì của bạn màu gì?",
          "Bạn có mấy chiếc bút chì?",
        ],
        correctIndex: 0,
        explanation: "Câu hỏi thể hiện sự lịch sự khi muốn mượn đồ dùng của bạn.",
      },
      {
        prompt: "Câu \"Chao ôi, chú chuồn chuồn ớt mới đẹp làm sao!\" dùng để làm gì?",
        options: [
          "Bộc lộ cảm xúc khen ngợi vẻ đẹp",
          "Hỏi về chú chuồn chuồn",
          "Nhờ bạn bắt chuồn chuồn",
          "Kể lại việc chuồn chuồn bay",
        ],
        correctIndex: 0,
        explanation: "Có từ cảm thán \"Chao ôi\", \"làm sao\" và dấu (!) để khen ngợi.",
      },
      {
        prompt: "Bộ phận \"với chiếc áo vàng rực\" trong câu \"Hoa cúc nở rộ với chiếc áo vàng rực.\" trả lời cho câu hỏi nào?",
        options: ["Thế nào?", "Là gì?", "Ở đâu?", "Khi nào?"],
        correctIndex: 0,
        explanation: "Cụm từ miêu tả đặc điểm của hoa cúc nên trả lời cho câu hỏi \"Thế nào?\".",
      },
      {
        prompt: "Sắp xếp các từ sau thành câu đúng: \"học / chăm chỉ / Lan / rất / bài\"",
        options: [
          "Lan học bài rất chăm chỉ.",
          "Rất chăm chỉ Lan học bài.",
          "Học bài Lan rất chăm chỉ.",
          "Lan rất bài học chăm chỉ.",
        ],
        correctIndex: 0,
        explanation: "Câu sắp xếp đúng ngữ pháp là \"Lan học bài rất chăm chỉ.\".",
      },
    ],
  };

  // ===== 4. HK1 - MỞ RỘNG VỐN TỪ, TỪ TRÁI NGHĨA & BẢNG CHỮ CÁI =====
  const TOPIC4_BANK = {
    easy: [
      {
        prompt: "Từ nào trái nghĩa với từ \"cao\"?",
        options: ["thấp", "dài", "to", "rộng"],
        correctIndex: 0,
        explanation: "Cặp từ trái nghĩa là \"cao - thấp\".",
      },
      {
        prompt: "Từ nào trái nghĩa với từ \"nhanh\"?",
        options: ["chậm", "vui", "khỏe", "sớm"],
        correctIndex: 0,
        explanation: "Cặp từ trái nghĩa là \"nhanh - chậm\".",
      },
      {
        prompt: "Từ nào trái nghĩa với từ \"chăm chỉ\"?",
        options: ["lười biếng", "ngoan ngoãn", "thật thà", "vui vẻ"],
        correctIndex: 0,
        explanation: "Trái nghĩa với \"chăm chỉ\" là \"lười biếng\".",
      },
      {
        prompt: "Từ nào cùng nghĩa với từ \"siêng năng\"?",
        options: ["chăm chỉ", "lười biếng", "nhanh nhẹn", "thông minh"],
        correctIndex: 0,
        explanation: "\"siêng năng\" và \"chăm chỉ\" là hai từ có nghĩa giống nhau.",
      },
      {
        prompt: "Trong bảng chữ cái tiếng Việt, chữ cái nào đứng ngay sau chữ \"b\"?",
        options: ["c", "d", "a", "đ"],
        correctIndex: 0,
        explanation: "Thứ tự bảng chữ cái: a, ă, â, b, c, d, đ...",
      },
      {
        prompt: "Từ nào trái nghĩa với từ \"nóng\"?",
        options: ["lạnh", "ấm", "khô", "sáng"],
        correctIndex: 0,
        explanation: "Cặp từ trái nghĩa là \"nóng - lạnh\".",
      },
      {
        prompt: "Tên các bạn nào sau đây được xếp đúng thứ tự bảng chữ cái?",
        options: ["An, Bình, Chi", "Chi, Bình, An", "Bình, An, Chi", "An, Chi, Bình"],
        correctIndex: 0,
        explanation: "Thứ tự chữ cái đầu: A -> B -> C nên đúng là \"An, Bình, Chi\".",
      },
      {
        prompt: "Từ nào chỉ đồ dùng trong gia đình?",
        options: ["nồi cơm", "bảng đen", "phấn trắng", "trống trường"],
        correctIndex: 0,
        explanation: "\"nồi cơm\" là đồ dùng quen thuộc trong gia đình.",
      },
      {
        prompt: "Từ nào trái nghĩa với từ \"sạch sẽ\"?",
        options: ["bẩn thỉu", "gọn gàng", "thơm tho", "mới tinh"],
        correctIndex: 0,
        explanation: "Trái nghĩa với \"sạch sẽ\" là \"bẩn thỉu\".",
      },
      {
        prompt: "Một năm có mấy mùa?",
        options: ["4 mùa", "2 mùa", "3 mùa", "5 mùa"],
        correctIndex: 0,
        explanation: "Một năm có 4 mùa: Xuân, Hạ (Hè), Thu, Đông.",
      },
    ],
    normal: [
      {
        prompt: "Cặp từ nào dưới đây là cặp từ TRÁI NGHĨA?",
        options: ["sáng - tối", "vui - mừng", "cao - lớn", "đỏ - thắm"],
        correctIndex: 0,
        explanation: "\"sáng\" và \"tối\" có nghĩa trái ngược nhau.",
      },
      {
        prompt: "Từ nào có nghĩa giống với từ \"dũng cảm\"?",
        options: ["gan dạ", "nhút nhát", "hiền hậu", "khiêm tốn"],
        correctIndex: 0,
        explanation: "\"dũng cảm\" và \"gan dạ\" cùng chỉ sự không sợ hãi trước khó khăn.",
      },
      {
        prompt: "Trong từ điển (theo bảng chữ cái), tên bạn nào đứng đầu tiên?",
        options: ["Ánh", "Dũng", "Hà", "Lan"],
        correctIndex: 0,
        explanation: "Chữ A/Á đứng đầu bảng chữ cái, trước D, H, L.",
      },
      {
        prompt: "Câu tục ngữ nào khuyên chúng ta biết yêu thương anh chị em trong nhà?",
        options: [
          "Anh em như thể tay chân.",
          "Có công mài sắt, có ngày nên kim.",
          "Đi một ngày đàng, học một sàng khôn.",
          "Tốt gỗ hơn tốt nước sơn.",
        ],
        correctIndex: 0,
        explanation: "\"Anh em như thể tay chân\" khuyên anh chị em phải gắn bó, yêu thương nhau.",
      },
      {
        prompt: "Mùa nào trong năm thường có hoa phượng nở đỏ rực và tiếng ve kêu?",
        options: ["Mùa hạ (mùa hè)", "Mùa xuân", "Mùa thu", "Mùa đông"],
        correctIndex: 0,
        explanation: "Hoa phượng và tiếng ve là dấu hiệu đặc trưng của mùa hè.",
      },
      {
        prompt: "Từ nào dùng để nói về tình cảm bạn bè gắn bó?",
        options: ["thân thiết", "xa lạ", "cô đơn", "lạnh lẽo"],
        correctIndex: 0,
        explanation: "\"thân thiết\" chỉ tình cảm gắn bó, gần gũi giữa bạn bè.",
      },
      {
        prompt: "Tìm từ trái nghĩa với \"thật thà\":",
        options: ["dối trá", "hiền lành", "chăm ngoan", "dũng cảm"],
        correctIndex: 0,
        explanation: "Trái nghĩa với \"thật thà\" là \"dối trá\".",
      },
      {
        prompt: "Xếp tên 4 bạn: \"Trang, Mai, Hoa, Lan\" theo đúng thứ tự bảng chữ cái:",
        options: [
          "Hoa, Lan, Mai, Trang",
          "Hoa, Mai, Lan, Trang",
          "Lan, Hoa, Mai, Trang",
          "Mai, Lan, Hoa, Trang",
        ],
        correctIndex: 0,
        explanation: "Theo thứ tự chữ cái đầu: H (Hoa) -> L (Lan) -> M (Mai) -> T (Trang).",
      },
      {
        prompt: "Từ nào thuộc chủ điểm \"Mái nhà chung\" (gia đình)?",
        options: ["hiếu thảo", "kỷ luật", "tập thể dục", "phát biểu"],
        correctIndex: 0,
        explanation: "\"hiếu thảo\" nói về lòng kính yêu, chăm sóc ông bà, cha mẹ.",
      },
      {
        prompt: "Từ nào trái nghĩa với \"đoàn kết\"?",
        options: ["chia rẽ", "yêu thương", "giúp đỡ", "gắn bó"],
        correctIndex: 0,
        explanation: "Trái nghĩa với \"đoàn kết\" là \"chia rẽ\".",
      },
    ],
    hard: [
      {
        prompt: "Trong câu: \"Đêm tối trời lạnh, nhưng căn bếp nhỏ vẫn ấm áp lạ thường.\", có cặp từ trái nghĩa nào?",
        options: ["lạnh - ấm áp", "đêm - tối", "nhỏ - ấm", "căn bếp - lạ thường"],
        correctIndex: 0,
        explanation: "\"lạnh\" và \"ấm áp\" là hai từ trái nghĩa nhau trong câu.",
      },
      {
        prompt: "Thành ngữ \"Có công mài sắt, có ngày nên kim\" khuyên chúng ta đức tính gì?",
        options: ["Kiên trì, nhẫn nại", "Thật thà, dũng cảm", "Khiêm tốn, lễ phép", "Đoàn kết, nhân ái"],
        correctIndex: 0,
        explanation: "Câu thành ngữ khuyên phải kiên trì, chịu khó thì mới thành công.",
      },
      {
        prompt: "Xếp các từ sau theo đúng thứ tự xuất hiện trong từ điển: \"chăm, chơi, chia, cho\"",
        options: [
          "chăm, chia, cho, chơi",
          "chăm, cho, chia, chơi",
          "chia, chăm, cho, chơi",
          "chơi, cho, chia, chăm",
        ],
        correctIndex: 0,
        explanation: "Cùng bắt đầu bằng \"ch\", xét chữ cái tiếp theo: ă (chăm) -> i (chia) -> o (cho) -> ô/ơ (chơi).",
      },
      {
        prompt: "Tìm cặp từ KHÔNG phải là cặp từ trái nghĩa:",
        options: ["hiền lành - tốt bụng", "rộng rãi - chật hẹp", "khỏe mạnh - ốm yếu", "sớm - muộn"],
        correctIndex: 0,
        explanation: "\"hiền lành\" và \"tốt bụng\" là hai từ gần nghĩa nhau, không phải trái nghĩa.",
      },
      {
        prompt: "Câu \"Chớ thấy sóng cả mà ngã tay chèo\" nhắc nhở điều gì?",
        options: [
          "Không được nản lòng khi gặp khó khăn",
          "Không nên đi thuyền khi trời có sóng",
          "Phải biết bơi trước khi chèo thuyền",
          "Nên nghỉ ngơi khi gặp việc nặng",
        ],
        correctIndex: 0,
        explanation: "Câu tục ngữ khuyên ta giữ vững quyết tâm, không bỏ cuộc trước thử thách.",
      },
      {
        prompt: "Từ nào có thể thay thế cho từ \"bảo vệ\" trong câu: \"Chúng ta cần giữ gìn môi trường xanh, sạch, đẹp.\"?",
        options: ["giữ gìn", "phá hoại", "vứt bỏ", "làm bẩn"],
        correctIndex: 0,
        explanation: "\"giữ gìn\" gần nghĩa với \"bảo vệ\".",
      },
      {
        prompt: "Trong các từ sau, từ nào chỉ phẩm chất tốt đẹp của người học sinh?",
        options: ["trung thực, khiêm tốn", "kiêu ngạo, lười biếng", "nóng nảy, vội vàng", "rụt rè, nhút nhát"],
        correctIndex: 0,
        explanation: "\"trung thực, khiêm tốn\" là những đức tính quý báu.",
      },
      {
        prompt: "Tìm từ trái nghĩa với từ \"bắt đầu\":",
        options: ["kết thúc", "khởi đầu", "tiếp tục", "mở màn"],
        correctIndex: 0,
        explanation: "Trái nghĩa với \"bắt đầu\" là \"kết thúc\".",
      },
      {
        prompt: "Câu tục ngữ \"Học thầy không tày học bạn\" nhấn mạnh vai trò của việc gì?",
        options: [
          "Học hỏi từ bạn bè xung quanh",
          "Chỉ cần học ở bạn, không cần nghe thầy cô",
          "Không cần đi học ở trường",
          "Chỉ chơi với bạn học giỏi",
        ],
        correctIndex: 0,
        explanation: "Bên cạnh việc học thầy cô, học hỏi từ bạn bè cũng vô cùng quý giá.",
      },
      {
        prompt: "Từ nào KHÔNG cùng nghĩa với các từ còn lại: \"bao la, mênh mông, bát ngát, nhỏ bé\"?",
        options: ["nhỏ bé", "bao la", "mênh mông", "bát ngát"],
        correctIndex: 0,
        explanation: "\"bao la, mênh mông, bát ngát\" đều chỉ sự rộng lớn; \"nhỏ bé\" trái nghĩa với chúng.",
      },
    ],
  };

  // ===== 5. HK1 - ĐỌC HIỂU ĐOẠN VĂN & BÀI THƠ =====
  const TOPIC5_BANK = {
    easy: [
      {
        passageTitle: "Đoạn thơ: Ngày hôm qua đâu rồi?",
        passage: "Em hỏi bố: Ngày hôm qua đâu rồi?\nBố chỉ vào tờ lịch cũ và bảo:\nNgày hôm qua ở lại trong hạt lúa mẹ trồng, trong vở hồng của con.",
        prompt: "Theo lời bố, ngày hôm qua ở lại trong những đâu?",
        options: [
          "Trong hạt lúa mẹ trồng và trong vở hồng của con",
          "Trong chiếc đồng hồ treo tường",
          "Trong cặp sách mới của bạn",
          "Trong giấc ngủ ban đêm",
        ],
        correctIndex: 0,
        explanation: "Đoạn thơ nêu rõ: ngày hôm qua ở lại trong hạt lúa mẹ trồng, trong vở hồng của con.",
      },
      {
        passageTitle: "Đoạn văn: Cô giáo lớp em",
        passage: "Sáng nào em đến lớp cũng thấy cô giáo đã đến từ sớm. Cô mỉm cười đón chúng em vào lớp và ân cần hỏi thăm từng bạn.",
        prompt: "Cô giáo đón các bạn học sinh vào lớp với thái độ như thế nào?",
        options: [
          "Mỉm cười và ân cần hỏi thăm từng bạn",
          "Nghiêm nghị không nói gì",
          "Vội vàng đi vào phòng giáo viên",
          "Chỉ đứng nhìn từ xa",
        ],
        correctIndex: 0,
        explanation: "Trong bài có câu: \"Cô mỉm cười đón chúng em vào lớp và ân cần hỏi thăm từng bạn.\".",
      },
      {
        passageTitle: "Đoạn văn: Chú gà trống",
        passage: "Sáng sớm, khi ông mặt trời vừa ló rạng, chú gà trống đã vươn cổ cất tiếng gáy vang: \"Ò ó o...\". Tiếng gáy của chú đánh thức cả xóm làng dậy.",
        prompt: "Chú gà trống gáy vào lúc nào?",
        options: ["Sáng sớm", "Buổi trưa", "Buổi chiều", "Nửa đêm"],
        correctIndex: 0,
        explanation: "Câu đầu đoạn văn nói rõ: \"Sáng sớm, khi ông mặt trời vừa ló rạng...\".",
      },
      {
        passageTitle: "Đoạn văn: Cây bàng sân trường",
        passage: "Giữa sân trường em có một cây bàng già. Mùa hè, tán bàng xòe rộng như chiếc ô xanh khổng lồ che mát cho chúng em vui chơi.",
        prompt: "Vào mùa hè, tán cây bàng được ví như vật gì?",
        options: ["Chiếc ô xanh khổng lồ", "Chiếc quạt nan", "Ngọn tháp cao", "Bức tường xanh"],
        correctIndex: 0,
        explanation: "Tán bàng xòe rộng như chiếc ô xanh khổng lồ.",
      },
      {
        passageTitle: "Đoạn văn: Giờ ra chơi",
        passage: "Tiếng trống tùng tùng vang lên báo hiệu giờ ra chơi. Sân trường bỗng trở nên rộn rã tiếng cười nói. Nhóm bạn gái nhảy dây, nhóm bạn trai đá cầu rất vui.",
        prompt: "Trong giờ ra chơi, nhóm bạn gái chơi trò gì?",
        options: ["Nhảy dây", "Đá cầu", "Đá bóng", "Chơi cờ"],
        correctIndex: 0,
        explanation: "Đoạn văn nêu rõ: \"Nhóm bạn gái nhảy dây, nhóm bạn trai đá cầu rất vui.\".",
      },
      {
        passageTitle: "Đoạn văn: Cún con",
        passage: "Nhà em nuôi một chú cún con lông vàng mượt. Mỗi khi em đi học về, cún lại chạy ùa ra cổng, vẫy đuôi rối rít mừng em.",
        prompt: "Chú cún con làm gì mỗi khi bạn nhỏ đi học về?",
        options: [
          "Chạy ra cổng vẫy đuôi rối rít mừng bạn",
          "Nằm ngủ yên trong nhà",
          "Trốn ra sau vườn",
          "Sủa vang ầm ĩ",
        ],
        correctIndex: 0,
        explanation: "Cún chạy ùa ra cổng, vẫy đuôi rối rít mừng em.",
      },
    ],
    normal: [
      {
        passageTitle: "Đoạn văn: Đôi bạn nhỏ",
        passage: "Tùng và Hải là đôi bạn thân. Hôm ấy trời đổ mưa to, Hải quên mang áo mưa. Tùng liền lấy chiếc áo mưa của mình choàng chung cho cả hai bạn cùng đi về.",
        prompt: "Câu chuyện trên ca ngợi điều gì ở bạn Tùng?",
        options: [
          "Biết quan tâm, chia sẻ với bạn khi gặp khó khăn",
          "Đi học rất đúng giờ",
          "Học giỏi môn Toán nhất lớp",
          "Có chiếc áo mưa rất đẹp",
        ],
        correctIndex: 0,
        explanation: "Tùng sẵn sàng choàng chung áo mưa với Hải thể hiện tình bạn biết chia sẻ, giúp đỡ nhau.",
      },
      {
        passageTitle: "Đoạn thơ: Bàn tay dịu dàng",
        passage: "Bà của An mới mất nên An rất buồn. Cô giáo biết chuyện đã đến bên An, nhẹ nhàng xoa đầu và nắm lấy bàn tay em thật lâu để an ủi.",
        prompt: "Vì sao cô giáo nắm lấy bàn tay An thật lâu?",
        options: [
          "Vì muốn an ủi, chia sẻ nỗi buồn với An",
          "Vì An làm bài tập chưa đúng",
          "Vì cô muốn kiểm tra tay An có sạch không",
          "Vì An sắp chuyển trường",
        ],
        correctIndex: 0,
        explanation: "Cô giáo xoa đầu và nắm tay để an ủi khi biết bà của An mới mất.",
      },
      {
        passageTitle: "Đoạn văn: Mùa thu ở quê",
        passage: "Mùa thu về, bầu trời cao và xanh ngắt. Gió heo may thổi nhè nhẹ làm những chiếc lá bàng ngả sang màu đỏ thắm. Cánh đồng lúa chín vàng ươm, thơm ngát.",
        prompt: "Vào mùa thu, màu sắc của lá bàng và cánh đồng lúa như thế nào?",
        options: [
          "Lá bàng màu đỏ thắm, lúa chín vàng ươm",
          "Lá bàng xanh non, lúa màu trắng",
          "Lá bàng vàng úa, lúa màu xanh",
          "Cả hai đều có màu tím biếc",
        ],
        correctIndex: 0,
        explanation: "Đoạn văn miêu tả: lá bàng ngả sang màu đỏ thắm, cánh đồng lúa chín vàng ươm.",
      },
      {
        passageTitle: "Đoạn văn: Quyển sách cũ",
        passage: "Lan tìm thấy một quyển truyện cũ bị rách bìa ở góc tủ. Lan lấy băng keo dán lại cẩn thận rồi bọc bìa mới thật đẹp để tặng cho em trai đọc.",
        prompt: "Việc làm của Lan cho thấy bạn là người như thế nào?",
        options: [
          "Cẩn thận, biết giữ gìn sách vở và yêu thương em",
          "Không thích đọc truyện cũ",
          "Thích mua nhiều sách mới",
          "Rất hay quên đồ đạc",
        ],
        correctIndex: 0,
        explanation: "Lan dán lại quyển truyện bị rách và bọc bìa mới tặng em cho thấy sự cẩn thận và yêu thương em.",
      },
      {
        passageTitle: "Đoạn văn: Chiếc đồng hồ báo thức",
        passage: "Mỗi sáng đúng 6 giờ, chiếc đồng hồ trên bàn học lại reo vang \"Reng... reng...\". Nhờ có người bạn nhỏ chăm chỉ ấy mà Minh không bao giờ bị muộn học.",
        prompt: "Chiếc đồng hồ giúp Minh điều gì?",
        options: [
          "Thức dậy đúng giờ để không bị muộn học",
          "Làm bài tập về nhà nhanh hơn",
          "Nhớ đường đi đến trường",
          "Ngủ trưa ngon giấc hơn",
        ],
        correctIndex: 0,
        explanation: "Đồng hồ reo lúc 6 giờ sáng giúp Minh dậy đúng giờ, không bị muộn học.",
      },
      {
        passageTitle: "Đoạn văn: Kiến con đi học",
        passage: "Đường đến trường xa xôi nhưng Kiến con chẳng ngại nắng mưa. Ngày nào Kiến cũng dậy sớm, mang theo chiếc cặp nhỏ bằng hạt đậu, chăm chỉ đến lớp nghe cô giảng bài.",
        prompt: "Chi tiết nào cho thấy Kiến con rất chăm học?",
        options: [
          "Dậy sớm, không ngại nắng mưa xa xôi để đến lớp",
          "Mang chiếc cặp màu đỏ rất đẹp",
          "Chạy nhảy suốt dọc đường đi",
          "Thích chơi đùa cùng các bạn",
        ],
        correctIndex: 0,
        explanation: "Chẳng ngại nắng mưa xa xôi, ngày nào cũng dậy sớm đến lớp cho thấy Kiến con rất chăm học.",
      },
    ],
    hard: [
      {
        passageTitle: "Đoạn văn: Quả ngọt cuối mùa",
        passage: "Ông ngoại trồng một cây cam trước sân. Dù trời nắng gắt hay gió bão, ông vẫn cần mẫn tưới nước, bắt sâu cho cây. Đến cuối năm, cây cam trĩu quả vàng mọng, ngọt lịm.",
        prompt: "Ý nghĩa sâu xa của câu chuyện trên là gì?",
        options: [
          "Có chăm chỉ lao động, kiên trì chăm sóc thì mới thu được thành quả tốt đẹp",
          "Cây cam chỉ ra quả vào mùa đông",
          "Trồng cây trước sân sẽ làm nhà mát hơn",
          "Trái cam rất tốt cho sức khỏe",
        ],
        correctIndex: 0,
        explanation: "Câu chuyện cho thấy thành quả ngọt ngào có được nhờ sự cần mẫn, kiên trì chăm sóc.",
      },
      {
        passageTitle: "Đoạn văn: Giọt nước và biển cả",
        passage: "Một giọt nước nhỏ bé hỏi sông: \"Tôi nhỏ xíu thế này thì làm được gì?\" Sông mỉm cười đáp: \"Khi hàng triệu giọt nước cùng hòa vào nhau, chúng ta sẽ tạo thành biển lớn mênh mông.\"",
        prompt: "Lời khuyên của sông nhắc nhở chúng ta điều gì?",
        options: [
          "Sức mạnh của sự đoàn kết, hợp sức sẽ làm nên việc lớn",
          "Giọt nước nhỏ không có tác dụng gì",
          "Biển lớn rất sâu và rộng",
          "Nước sông chảy ra biển mỗi ngày",
        ],
        correctIndex: 0,
        explanation: "Nhiều giọt nước nhỏ hợp lại thành biển lớn là bài học về tinh thần đoàn kết.",
      },
      {
        passageTitle: "Đoạn thơ: Làm anh",
        passage: "Làm anh khó đấy / Phải đâu chuyện đùa / Với em gái bé / Phải người lớn cơ.",
        prompt: "Khổ thơ muốn nhắn nhủ người anh điều gì?",
        options: [
          "Làm anh phải biết nhường nhịn, chăm sóc và làm gương cho em",
          "Làm anh phải có đồ chơi thật lớn",
          "Làm anh không được chơi đùa với em",
          "Em gái không cần nghe lời anh",
        ],
        correctIndex: 0,
        explanation: "\"Phải người lớn cơ\" nhắc người anh cần chững chạc, yêu thương và nhường nhịn em.",
      },
      {
        passageTitle: "Đoạn văn: Chiếc bút mực bị rơi",
        passage: "Thấy bạn Nam làm rơi chiếc bút mực xuống sàn lớp, Hà nhanh nhẹn nhặt lên, lau sạch bụi rồi đưa lại cho bạn bằng hai tay. Nam mỉm cười cảm ơn Hà rối rít.",
        prompt: "Hành động \"đưa lại cho bạn bằng hai tay\" của Hà thể hiện điều gì?",
        options: [
          "Sự lịch sự, tôn trọng bạn bè",
          "Chiếc bút mực rất nặng",
          "Hà muốn mượn bút của Nam",
          "Sợ chiếc bút bị rơi lần nữa",
        ],
        correctIndex: 0,
        explanation: "Đưa đồ bằng hai tay là cử chỉ đẹp thể hiện sự lịch sự và tôn trọng người khác.",
      },
      {
        passageTitle: "Đoạn văn: Chim sơn ca",
        passage: "Trong chiếc lồng son chật hẹp, chim sơn ca không còn cất tiếng hót vang như ngày nào. Khi được cô bé mở cửa lồng thả về bầu trời rộng lớn, nó vỗ cánh bay cao và hót lên khúc ca vui sướng.",
        prompt: "Vì sao chim sơn ca chỉ hót vui sướng khi được thả ra khỏi lồng?",
        options: [
          "Vì nó yêu tự do và bầu trời rộng lớn",
          "Vì trong lồng không có thức ăn",
          "Vì cô bé không cho nó uống nước",
          "Vì nó sợ chiếc lồng màu vàng",
        ],
        correctIndex: 0,
        explanation: "Chim sơn ca thuộc về thiên nhiên, tự do nên khi trở lại bầu trời nó mới thực sự hạnh phúc.",
      },
      {
        passageTitle: "Đoạn văn: Lời xin lỗi",
        passage: "Vô tình làm đổ lọ hoa trên bàn cô giáo, Hùng đứng im lặng hồi lâu. Sau đó, Hùng lấy hết can đảm bước đến khoanh tay nói: \"Em xin lỗi cô vì đã làm đổ lọ hoa ạ!\" Cô giáo mỉm cười khen Hùng dũng cảm.",
        prompt: "Vì sao cô giáo lại khen Hùng dũng cảm?",
        options: [
          "Vì Hùng dám dũng cảm nhận lỗi và nói lời xin lỗi khi làm sai",
          "Vì Hùng đã mua lọ hoa mới rất đẹp",
          "Vì Hùng chạy rất nhanh",
          "Vì Hùng biết cắm hoa giỏi",
        ],
        correctIndex: 0,
        explanation: "Dám nhận lỗi khi mình làm sai là biểu hiện của sự trung thực và dũng cảm.",
      },
    ],
  };

  // ===== 6. HK2 - CHÍNH TẢ NÂNG CAO & MỞ RỘNG VỐN TỪ =====
  const TOPIC6_BANK = {
    easy: [
      {
        prompt: "Thủ đô của nước Việt Nam ta là thành phố nào?",
        svg: renderThemeCardSVG("🇻🇳", "Em yêu Tổ quốc", "Quê hương, đất nước Việt Nam", "#FEF2F2", "#FCA5A5", "#991B1B"),
        options: ["Hà Nội", "Hải Phòng", "Đà Nẵng", "Cần Thơ"],
        correctIndex: 0,
        explanation: "Hà Nội là thủ đô của nước Việt Nam.",
      },
      {
        prompt: "Từ nào dưới đây chỉ nghề nghiệp?",
        options: ["kỹ sư", "máy bay", "dòng sông", "cánh đồng"],
        correctIndex: 0,
        explanation: "\"kỹ sư\" là từ chỉ nghề nghiệp.",
      },
      {
        prompt: "Từ nào viết đúng chính tả?",
        options: ["quê hương", "quê lương", "kê hương", "quê hưong"],
        correctIndex: 0,
        explanation: "Viết đúng chính tả là \"quê hương\".",
      },
      {
        prompt: "Từ nào dưới đây chỉ cảnh đẹp thiên nhiên?",
        options: ["dòng sông", "bàn học", "cái cặp", "quyển sách"],
        correctIndex: 0,
        explanation: "\"dòng sông\" là cảnh vật thiên nhiên.",
      },
      {
        prompt: "Loài hoa nào thường nở vào dịp Tết cổ truyền ở miền Bắc?",
        options: ["Hoa đào", "Hoa phượng", "Hoa bằng lăng", "Hoa sữa"],
        correctIndex: 0,
        explanation: "Hoa đào nở rực rỡ vào mùa xuân, dịp Tết ở miền Bắc.",
      },
      {
        prompt: "Từ nào viết đúng chính tả?",
        options: ["tươi tắn", "tươi thắng", "chươi tắn", "tươi tắng"],
        correctIndex: 0,
        explanation: "Viết đúng là \"tươi tắn\" (vần ăn).",
      },
    ],
    normal: [
      {
        prompt: "Từ nào viết đúng chính tả khi nói về dòng nước chảy từ trên núi cao xuống?",
        options: ["thác nước", "thát nước", "khác nước", "thác nướt"],
        correctIndex: 0,
        explanation: "Viết đúng là \"thác nước\" (vần ac).",
      },
      {
        prompt: "Điền vào chỗ chấm: \"Công cha như núi Thái Sơn / Nghĩa mẹ như nước trong ... chảy ra.\"",
        options: ["nguồn", "suối", "sông", "biển"],
        correctIndex: 0,
        explanation: "Câu ca dao đúng là: \"Nghĩa mẹ như nước trong nguồn chảy ra.\".",
      },
      {
        prompt: "Từ nào cùng nghĩa với từ \"Tổ quốc\"?",
        options: ["Đất nước", "Thành phố", "Làng xóm", "Gia đình"],
        correctIndex: 0,
        explanation: "\"Tổ quốc\" và \"Đất nước\" là hai từ cùng nghĩa.",
      },
      {
        prompt: "Nhóm từ nào chỉ toàn các nghề nghiệp có ích cho xã hội?",
        options: [
          "bác sĩ, giáo viên, công nhân, nông dân",
          "thước kẻ, bút chì, cục tẩy, cặp sách",
          "núi cao, biển rộng, rừng xanh, suối mát",
          "nhanh nhẹn, chăm chỉ, hiền lành, thật thà",
        ],
        correctIndex: 0,
        explanation: "Bác sĩ, giáo viên, công nhân, nông dân đều là nghề nghiệp.",
      },
      {
        prompt: "Từ nào viết SAI chính tả?",
        options: ["bảo vệ", "xây dựng", "giữ gìn", "chồng cây"],
        correctIndex: 3,
        explanation: "\"chồng cây\" viết sai, viết đúng phải là \"trồng cây\" (âm tr).",
      },
      {
        prompt: "Ngày Quốc khánh của nước Việt Nam là ngày nào?",
        options: ["Ngày 2 tháng 9", "Ngày 1 tháng 6", "Ngày 20 tháng 11", "Ngày 8 tháng 3"],
        correctIndex: 0,
        explanation: "Ngày 2 tháng 9 là ngày Quốc khánh nước Việt Nam.",
      },
    ],
    hard: [
      {
        prompt: "Câu tục ngữ \"Uống nước nhớ nguồn\" khuyên chúng ta điều gì?",
        options: [
          "Biết ơn những người đã tạo ra thành quả cho mình hưởng",
          "Phải uống nước sạch đun sôi",
          "Phải giữ gìn nguồn nước sông suối",
          "Không nên đi chơi xa nguồn nước",
        ],
        correctIndex: 0,
        explanation: "\"Uống nước nhớ nguồn\" dạy đạo lý biết ơn ông bà, cha mẹ, thầy cô và các thế hệ đi trước.",
      },
      {
        prompt: "Tìm từ viết ĐÚNG chính tả trong các từ sau:",
        options: ["chỉnh chu", "chỉn chu", "trỉn chu", "chỉn tru"],
        correctIndex: 1,
        explanation: "Từ đúng chính tả là \"chỉn chu\" (vần in, không phải inh).",
      },
      {
        prompt: "Trong câu: \"Những cánh đồng lúa chín vàng trải dài tít tắp đến tận chân trời.\", từ \"tít tắp\" gợi tả điều gì?",
        options: [
          "Khoảng cách rất xa, rộng lớn mênh mông",
          "Màu vàng rất tươi sáng",
          "Hương thơm ngào ngạt của lúa",
          "Tiếng gió thổi rất mạnh",
        ],
        correctIndex: 0,
        explanation: "\"tít tắp\" diễn tả độ xa, rộng đến tận chân trời.",
      },
      {
        prompt: "Chọn cặp từ viết đúng chính tả:",
        options: [
          "xào xạc - sừng sững",
          "sào sạc - xừng xững",
          "xào sạc - sừng sững",
          "sào xạc - sừng xững",
        ],
        correctIndex: 0,
        explanation: "Tiếng lá rơi là \"xào xạc\" (x); dáng đứng to lớn là \"sừng sững\" (s).",
      },
      {
        prompt: "Từ nào dưới đây có thể điền vào chỗ trống: \"Trẻ em như ... trên cành\" (Hồ Chí Minh)?",
        options: ["búp", "hoa", "quả", "chim"],
        correctIndex: 0,
        explanation: "Câu thơ nổi tiếng của Bác Hồ: \"Trẻ em như búp trên cành / Biết ăn ngủ, biết học hành là ngoan.\".",
      },
      {
        prompt: "Tìm từ trái nghĩa với \"hòa bình\":",
        options: ["chiến tranh", "yên bình", "hạnh phúc", "tươi đẹp"],
        correctIndex: 0,
        explanation: "Trái nghĩa với \"hòa bình\" là \"chiến tranh\".",
      },
    ],
  };

  // ===== 7. HK2 - DẤU CÂU, NƠI CHỐN/THỜI GIAN & SO SÁNH =====
  const TOPIC7_BANK = {
    easy: [
      {
        prompt: "Câu \"Mặt trời tròn như quả bóng lửa.\" so sánh mặt trời với vật gì?",
        svg: renderThemeCardSVG("☀️", "Biện pháp so sánh", "Tìm hai sự vật giống nhau qua từ \"như\"", "#FFFBEB", "#FCD34D", "#B45309"),
        options: ["Quả bóng lửa", "Chiếc đĩa bạc", "Ngọn đèn pin", "Bông hoa cúc"],
        correctIndex: 0,
        explanation: "Từ \"như\" nối \"Mặt trời\" với \"quả bóng lửa\".",
      },
      {
        prompt: "Bộ phận \"trên cành cây\" trong câu \"Chú chim đậu trên cành cây.\" trả lời cho câu hỏi nào?",
        options: ["Ở đâu?", "Khi nào?", "Làm gì?", "Là gì?"],
        correctIndex: 0,
        explanation: "\"trên cành cây\" chỉ vị trí nên trả lời cho câu hỏi \"Ở đâu?\".",
      },
      {
        prompt: "Bộ phận \"vào buổi sáng\" trong câu \"Bé tập thể dục vào buổi sáng.\" trả lời cho câu hỏi nào?",
        options: ["Khi nào?", "Ở đâu?", "Thế nào?", "Ai?"],
        correctIndex: 0,
        explanation: "\"vào buổi sáng\" chỉ thời gian nên trả lời cho câu hỏi \"Khi nào?\".",
      },
      {
        prompt: "Từ nào là từ so sánh trong câu: \"Những giọt sương long lanh như hạt ngọc.\"?",
        options: ["như", "long lanh", "giọt sương", "hạt ngọc"],
        correctIndex: 0,
        explanation: "Từ \"như\" là từ dùng để so sánh.",
      },
      {
        prompt: "Câu nào dưới đây có hình ảnh so sánh?",
        options: [
          "Đôi mắt bé tròn xoe như hai hạt nhãn.",
          "Bé đang chơi đồ hàng cùng bạn.",
          "Chiếc cặp của em màu xanh.",
          "Mẹ mua cho em quyển truyện.",
        ],
        correctIndex: 0,
        explanation: "Đôi mắt bé được so sánh với hai hạt nhãn qua từ \"như\".",
      },
      {
        prompt: "Điền dấu câu thích hợp: \"Bạn có thích đi công viên không...\"",
        options: ["Dấu chấm hỏi (?)", "Dấu chấm (.)", "Dấu phẩy (,)", "Dấu chấm than (!)"],
        correctIndex: 0,
        explanation: "Đây là câu hỏi nên cuối câu dùng dấu chấm hỏi (?).",
      },
    ],
    normal: [
      {
        prompt: "Trong câu: \"Em chăm chỉ học tập để bố mẹ vui lòng.\", bộ phận \"để bố mẹ vui lòng\" trả lời cho câu hỏi nào?",
        options: ["Để làm gì?", "Ở đâu?", "Khi nào?", "Thế nào?"],
        correctIndex: 0,
        explanation: "Cụm từ bắt đầu bằng chữ \"để\" nêu mục đích, trả lời cho câu hỏi \"Để làm gì?\".",
      },
      {
        prompt: "Câu nào dưới đây sử dụng biện pháp so sánh?",
        options: [
          "Dòng sông uốn lượn như một dải lụa đào.",
          "Dòng sông chảy ra biển lớn.",
          "Nước sông mùa này rất trong.",
          "Các bạn nhỏ đứng bên bờ sông.",
        ],
        correctIndex: 0,
        explanation: "Dòng sông được so sánh với dải lụa đào qua từ \"như\".",
      },
      {
        prompt: "Đặt dấu phẩy vào chỗ thích hợp trong câu: \"Ngoài đồng các bác nông dân đang gặt lúa.\"",
        options: [
          "Sau từ \"Ngoài đồng\"",
          "Sau từ \"các bác\"",
          "Sau từ \"nông dân\"",
          "Sau từ \"đang\"",
        ],
        correctIndex: 0,
        explanation: "Tách bộ phận chỉ nơi chốn ở đầu câu: \"Ngoài đồng, các bác nông dân đang gặt lúa.\".",
      },
      {
        prompt: "Câu \"Chú chim hót líu lo chào đón bình minh.\" có sử dụng biện pháp gì?",
        options: [
          "Nhân hóa (chim biết chào đón như người)",
          "So sánh",
          "Câu hỏi",
          "Liệt kê",
        ],
        correctIndex: 0,
        explanation: "Dùng hoạt động của con người (\"chào đón\") để nói về chú chim là nhân hóa.",
      },
      {
        prompt: "Chọn từ thích hợp điền vào chỗ trống: \"Trăng rằm tròn vành vạnh ... chiếc đĩa bạc.\"",
        options: ["như", "là", "và", "của"],
        correctIndex: 0,
        explanation: "Từ \"như\" nối hình ảnh so sánh trăng rằm với chiếc đĩa bạc.",
      },
      {
        prompt: "Bộ phận \"vì trời mưa to\" trong câu \"Chúng em nghỉ đá bóng vì trời mưa to.\" trả lời cho câu hỏi nào?",
        options: ["Vì sao?", "Ở đâu?", "Khi nào?", "Làm gì?"],
        correctIndex: 0,
        explanation: "Cụm từ nêu nguyên nhân (bắt đầu bằng \"vì\") trả lời cho câu hỏi \"Vì sao?\".",
      },
    ],
    hard: [
      {
        prompt: "Câu nào dưới đây KHÔNG có hình ảnh so sánh?",
        options: [
          "Em thích ăn quả táo đỏ như mẹ vẫn mua.",
          "Tán bàng xòe rộng như chiếc ô xanh.",
          "Tiếng suối chảy rì rầm như tiếng đàn.",
          "Tóc bà trắng như mây.",
        ],
        correctIndex: 0,
        explanation: "Trong câu A, \"như\" có nghĩa là \"giống với việc mẹ vẫn mua\", không phải so sánh hai sự vật.",
      },
      {
        prompt: "Trong câu: \"Cây dừa sải tay ôm lấy bầu trời xanh.\", từ ngữ nào cho thấy cây dừa được nhân hóa?",
        options: ["sải tay ôm lấy", "cây dừa", "bầu trời", "xanh"],
        correctIndex: 0,
        explanation: "\"sải tay ôm lấy\" là hành động của con người được gán cho cây dừa.",
      },
      {
        prompt: "Tìm câu có CẢ bộ phận trả lời cho câu hỏi \"Khi nào?\" VÀ \"Ở đâu?\":",
        options: [
          "Sáng chủ nhật, em đi dạo cùng bố mẹ ở công viên.",
          "Em đi dạo cùng bố mẹ rất vui vẻ.",
          "Bố mẹ đưa em đi mua sách mới.",
          "Công viên có rất nhiều cây xanh.",
        ],
        correctIndex: 0,
        explanation: "\"Sáng chủ nhật\" trả lời cho \"Khi nào?\"; \"ở công viên\" trả lời cho \"Ở đâu?\".",
      },
      {
        prompt: "Điền dấu câu đúng vào đoạn hội thoại: \"Lan hỏi Minh... Cậu làm xong bài tập chưa...\"",
        options: [
          "dấu hai chấm (:) và dấu chấm hỏi (?)",
          "dấu phẩy (,) và dấu chấm (.)",
          "dấu chấm (.) và dấu chấm than (!)",
          "dấu chấm hỏi (?) và dấu chấm (.)",
        ],
        correctIndex: 0,
        explanation: "Sau lời dẫn \"Lan hỏi Minh:\" dùng dấu hai chấm; cuối câu hỏi dùng dấu chấm hỏi (?).",
      },
      {
        prompt: "Hình ảnh nào dưới đây miêu tả đúng và hay nhất về con đường làng uốn quanh?",
        options: [
          "Con đường làng uốn lượn mềm mại như dải lụa.",
          "Con đường làng thẳng tắp như cái thước.",
          "Con đường làng tròn như quả bóng.",
          "Con đường làng vuông vức như cái bàn.",
        ],
        correctIndex: 0,
        explanation: "Đường uốn quanh được so sánh với dải lụa mềm mại là hợp lý nhất.",
      },
      {
        prompt: "Chuyển câu kể \"Em tưới cây để cây mau lớn.\" thành câu hỏi cho bộ phận \"để cây mau lớn\":",
        options: [
          "Em tưới cây để làm gì?",
          "Em tưới cây ở đâu?",
          "Khi nào em tưới cây?",
          "Ai tưới cây?",
        ],
        correctIndex: 0,
        explanation: "Bộ phận chỉ mục đích \"để cây mau lớn\" được hỏi bằng \"để làm gì?\".",
      },
    ],
  };

  // ===== 8. HK2 - ĐỌC HIỂU ĐOẠN VĂN & BÀI THƠ =====
  const TOPIC8_BANK = {
    easy: [
      {
        passageTitle: "Truyện: Sơn Tinh, Thủy Tinh",
        passage: "Vua Hùng thứ mười tám có một người con gái tên là Mị Nương, người đẹp như hoa, tính nết hiền dịu. Vua cha muốn kén cho con một người chồng thật xứng đáng.",
        prompt: "Người con gái của vua Hùng tên là gì?",
        options: ["Mị Nương", "Mị Châu", "Ngọc Hoa", "Tấm"],
        correctIndex: 0,
        explanation: "Trong bài đọc nêu rõ con gái vua Hùng tên là Mị Nương.",
      },
      {
        passageTitle: "Bài đọc: Chuyện bốn mùa",
        passage: "Một ngày đầu năm, bốn nàng tiên Xuân, Hạ, Thu, Đông gặp nhau. Nàng Xuân nói: \"Nhờ có tôi, cây cối đâm chồi nảy lộc, muôn hoa đua nở.\"",
        prompt: "Nhờ có nàng tiên mùa Xuân, thiên nhiên thay đổi như thế nào?",
        options: [
          "Cây cối đâm chồi nảy lộc, muôn hoa đua nở",
          "Bầu trời có tuyết rơi trắng xóa",
          "Quả chín vàng rực trên cây",
          "Lá vàng rụng đầy sân",
        ],
        correctIndex: 0,
        explanation: "Nàng Xuân làm cho cây cối đâm chồi nảy lộc, muôn hoa đua nở.",
      },
      {
        passageTitle: "Đoạn văn: Cây đa quê hương",
        passage: "Cây đa nghìn năm gắn bó với tuổi thơ chúng em. Dưới gốc đa mát rượi, chiều chiều các cụ già ngồi trò chuyện, còn trẻ em chơi đánh khăng, thả diều.",
        prompt: "Chiều chiều, mọi người thường làm gì dưới gốc đa?",
        options: [
          "Các cụ già trò chuyện, trẻ em vui chơi",
          "Mọi người đi cấy lúa",
          "Học sinh ngồi viết chính tả",
          "Các bác nông dân phơi thóc",
        ],
        correctIndex: 0,
        explanation: "Dưới gốc đa, các cụ già ngồi trò chuyện còn trẻ em chơi đánh khăng, thả diều.",
      },
      {
        passageTitle: "Đoạn văn: Hồ Gươm",
        passage: "Giữa lòng thủ đô Hà Nội có hồ Hoàn Kiếm, còn gọi là hồ Gươm. Nước hồ quanh năm xanh ngắt, soi bóng tháp Rùa cổ kính.",
        prompt: "Hồ Gươm nằm ở đâu?",
        options: ["Giữa lòng thủ đô Hà Nội", "Ở thành phố Đà Nẵng", "Ở tỉnh Cà Mau", "Ở đảo Phú Quốc"],
        correctIndex: 0,
        explanation: "Đoạn văn nêu rõ: \"Giữa lòng thủ đô Hà Nội có hồ Hoàn Kiếm, còn gọi là hồ Gươm.\".",
      },
      {
        passageTitle: "Đoạn văn: Bác Hồ với thiếu nhi",
        passage: "Bác Hồ rất yêu thương các cháu thiếu nhi. Mỗi dịp Tết Trung thu, Bác thường gửi thư khen ngợi và chia quà cho các cháu.",
        prompt: "Mỗi dịp Tết Trung thu, Bác Hồ thường làm gì cho các cháu thiếu nhi?",
        options: [
          "Gửi thư khen ngợi và chia quà",
          "Đưa các cháu đi leo núi",
          "Dạy các cháu đánh cờ",
          "May áo mới cho các cháu",
        ],
        correctIndex: 0,
        explanation: "Bác thường gửi thư khen ngợi và chia quà cho các cháu.",
      },
      {
        passageTitle: "Đoạn văn: Đàn kiến hợp sức",
        passage: "Một miếng bánh rơi trên sân. Một chú kiến nhỏ không thể khiêng nổi, liền chạy về gọi cả đàn đến cùng xúm vào khiêng miếng bánh về tổ.",
        prompt: "Nhờ đâu đàn kiến khiêng được miếng bánh về tổ?",
        options: [
          "Nhờ cả đàn cùng hợp sức lại",
          "Nhờ gió thổi miếng bánh đi",
          "Nhờ chú kiến nhỏ rất khỏe",
          "Nhờ có bạn nhỏ giúp đỡ",
        ],
        correctIndex: 0,
        explanation: "Đàn kiến cùng xúm vào hợp sức nên khiêng được miếng bánh nặng.",
      },
    ],
    normal: [
      {
        passageTitle: "Bài đọc: Chuyện bốn mùa",
        passage: "Bà Đất mỉm cười bảo bốn nàng tiên: \"Xuân làm cho cây lá tươi tốt. Hạ cho trái ngọt, hoa thơm. Thu làm cho trời xanh cao, cho học sinh nhớ ngày tựu trường. Còn Đông có công ấp ủ mầm sống để xuân về cây cối đâm chồi.\"",
        prompt: "Theo lời bà Đất, mùa Đông có công lao gì?",
        options: [
          "Ấp ủ mầm sống để xuân về cây cối đâm chồi",
          "Làm cho trái ngọt, hoa thơm",
          "Làm cho bầu trời xanh cao",
          "Nhắc học sinh nhớ ngày tựu trường",
        ],
        correctIndex: 0,
        explanation: "Bà Đất nói: \"Còn Đông có công ấp ủ mầm sống để xuân về cây cối đâm chồi.\".",
      },
      {
        passageTitle: "Truyện: Sơn Tinh, Thủy Tinh",
        passage: "Thủy Tinh thua trận nhưng vẫn tức giận, năm nào cũng dâng nước đánh Sơn Tinh. Nhưng lần nào Thủy Tinh cũng chịu thua, phải rút quân về.",
        prompt: "Truyện \"Sơn Tinh, Thủy Tinh\" giải thích hiện tượng thiên nhiên nào ở nước ta?",
        options: [
          "Hiện tượng mưa bão, lũ lụt hằng năm và tinh thần chống lũ của nhân dân ta",
          "Hiện tượng nhật thực và nguyệt thực",
          "Sự hình thành bốn mùa Xuân, Hạ, Thu, Đông",
          "Hiện tượng thủy triều lên xuống ban đêm",
        ],
        correctIndex: 0,
        explanation: "Truyện giải thích nạn lũ lụt hằng năm và ca ngợi sức mạnh đắp đê chống lũ của người Việt.",
      },
      {
        passageTitle: "Đoạn văn: Giữ sạch dòng sông",
        passage: "Dòng sông quê em trước kia trong vắt, cá bơi tung tăng. Gần đây, vì một số người xả rác bừa bãi nên nước sông bị đục. Cả xóm em đã cùng nhau dọn sạch rác để trả lại vẻ đẹp cho dòng sông.",
        prompt: "Vì sao nước sông bị đục?",
        options: [
          "Vì có người xả rác bừa bãi xuống sông",
          "Vì trời mưa to kéo dài",
          "Vì đàn cá bơi làm đục nước",
          "Vì thuyền bè đi lại nhiều",
        ],
        correctIndex: 0,
        explanation: "Đoạn văn nêu rõ: \"vì một số người xả rác bừa bãi nên nước sông bị đục.\".",
      },
      {
        passageTitle: "Đoạn văn: Người làm vườn cần cù",
        passage: "Mỗi sớm tinh mơ, bác Tư đã ra vườn xới đất, bắt sâu cho từng luống rau. Nhờ bàn tay chăm sóc của bác, vườn rau lúc nào cũng xanh mơn mởn.",
        prompt: "Từ \"xanh mơn mởn\" miêu tả điều gì?",
        options: [
          "Vẻ xanh tươi, non tơ và đầy sức sống của vườn rau",
          "Màu xanh đậm của lá già",
          "Vườn rau bị héo úa vì nắng",
          "Đất trong vườn rất khô",
        ],
        correctIndex: 0,
        explanation: "\"xanh mơn mởn\" gợi tả màu xanh non tơ, tươi tốt của cây cối.",
      },
      {
        passageTitle: "Đoạn văn: Chiếc cầu bắc qua suối",
        passage: "Dân bản cùng nhau góp gỗ, góp sức dựng một chiếc cầu mới bắc qua con suối dữ. Từ ngày có cầu, các em nhỏ đi học an toàn và dễ dàng hơn hẳn.",
        prompt: "Chiếc cầu mới mang lại lợi ích gì cho các em nhỏ?",
        options: [
          "Đi học an toàn và dễ dàng hơn",
          "Có chỗ ngồi câu cá",
          "Tránh được cái nắng buổi trưa",
          "Chơi trò trốn tìm vui hơn",
        ],
        correctIndex: 0,
        explanation: "Nhờ chiếc cầu mới, các em nhỏ qua suối đi học an toàn và dễ dàng hơn.",
      },
      {
        passageTitle: "Đoạn thơ: Trái đất này là của chúng mình",
        passage: "Trái đất này là của chúng mình / Quả bóng xanh bay giữa trời xanh / Bồ câu ơi, tiếng chim gù thương mến / Hải âu ơi, cánh chim vờn sóng biển.",
        prompt: "Trong đoạn thơ, Trái Đất được ví như hình ảnh nào?",
        options: ["Quả bóng xanh", "Chiếc thuyền buồm", "Bông hoa hồng", "Ngôi sao sáng"],
        correctIndex: 0,
        explanation: "Câu thơ viết: \"Quả bóng xanh bay giữa trời xanh\".",
      },
    ],
    hard: [
      {
        passageTitle: "Bài đọc: Chuyện bốn mùa",
        passage: "Bà Đất nói với bốn nàng tiên: \"Mỗi cháu đều có một vẻ đẹp riêng, đều có ích cho đời. Không có mùa nào kém mùa nào cả!\"",
        prompt: "Thông điệp chính của câu chuyện \"Chuyện bốn mùa\" là gì?",
        options: [
          "Mỗi mùa, mỗi người đều có giá trị và vẻ đẹp riêng đáng trân trọng",
          "Mùa Xuân là mùa đẹp nhất trong năm",
          "Mùa Đông không có hoa quả nên buồn nhất",
          "Chỉ nên thích mùa Thu vì có ngày khai trường",
        ],
        correctIndex: 0,
        explanation: "Mỗi mùa đều có ích và vẻ đẹp riêng, cũng như mỗi người đều có điểm mạnh riêng.",
      },
      {
        passageTitle: "Đoạn văn: Thư viện xanh",
        passage: "Trường em có một \"Thư viện xanh\" đặt ngay dưới tán cây mát rượi. Sách được xếp gọn gàng trong những chiếc giỏ mây xinh xắn. Giờ ra chơi, bạn nào cũng thích ra đây đọc sách rồi cất lại đúng chỗ.",
        prompt: "Điều gì giúp \"Thư viện xanh\" luôn gọn gàng, sạch đẹp?",
        options: [
          "Các bạn học sinh có ý thức đọc xong cất sách lại đúng chỗ",
          "Thư viện chỉ mở cửa vào cuối tuần",
          "Có rất ít sách nên không bị lộn xộn",
          "Không ai ra ngoài sân vào giờ ra chơi",
        ],
        correctIndex: 0,
        explanation: "Ý thức tự giác cất sách đúng chỗ của các bạn giúp thư viện luôn gọn gàng.",
      },
      {
        passageTitle: "Đoạn văn: Hạt giống nhỏ",
        passage: "Hạt giống nằm sâu dưới lòng đất tối om. Nhờ có giọt mưa xuân mát lành và ánh nắng ấm áp gọi dậy, hạt giống vươn mình nảy mầm xanh biếc đón chào thế giới.",
        prompt: "Hai yếu tố nào đã giúp hạt giống nảy mầm?",
        options: [
          "Nước mưa xuân và ánh nắng ấm áp",
          "Gió bấc và sương muối",
          "Bóng tối và tiếng sấm",
          "Lá rụng và cành khô",
        ],
        correctIndex: 0,
        explanation: "Giọt mưa xuân mát lành và ánh nắng ấm áp đã giúp hạt giống nảy mầm.",
      },
      {
        passageTitle: "Đoạn văn: Chú bộ đội nơi đảo xa",
        passage: "Nơi hải đảo xa xôi, quanh năm nắng gió, các chú bộ đội vẫn ngày đêm chắc tay súng canh giữ biển trời Tổ quốc để đất liền được bình yên.",
        prompt: "Qua đoạn văn, em cảm nhận được điều gì về các chú bộ đội?",
        options: [
          "Các chú rất kiên cường, dũng cảm, hy sinh thầm lặng vì bình yên của đất nước",
          "Ngoài đảo có rất nhiều gió mát",
          "Các chú thích đi du lịch ngoài biển",
          "Cuộc sống ngoài đảo rất nhàn rỗi",
        ],
        correctIndex: 0,
        explanation: "Dù nắng gió khó khăn, các chú vẫn ngày đêm canh giữ biển trời vì sự bình yên của nhân dân.",
      },
      {
        passageTitle: "Đoạn văn: Đôi bàn tay",
        passage: "Đôi bàn tay tuy nhỏ bé nhưng làm được biết bao việc có ích: giúp mẹ nhặt rau, quét nhà, nắn nót viết từng dòng chữ đẹp và vẽ nên những bức tranh tươi sáng.",
        prompt: "Đoạn văn khuyên các bạn nhỏ điều gì?",
        options: [
          "Biết dùng đôi tay của mình làm nhiều việc có ích, chăm học và giúp đỡ gia đình",
          "Chỉ nên dùng tay để vẽ tranh",
          "Không cần làm việc nhà vì tay còn nhỏ",
          "Phải rửa tay thật sạch trước khi ăn",
        ],
        correctIndex: 0,
        explanation: "Đoạn văn ca ngợi đôi bàn tay nhỏ biết giúp mẹ làm việc nhà và chăm chỉ học tập.",
      },
      {
        passageTitle: "Đoạn văn: Rừng cây chắn gió",
        passage: "Dọc bờ biển miền Trung, người dân trồng rất nhiều hàng phi lao xanh tốt. Khi bão về, rừng phi lao đứng sừng sững che chắn gió cát, bảo vệ làng xóm bình yên.",
        prompt: "Rừng phi lao có vai trò quan trọng gì đối với người dân vùng biển?",
        options: [
          "Chắn gió, chắn cát và bảo vệ làng xóm khi có bão",
          "Cung cấp quả ngọt cho trẻ em",
          "Làm chỗ đậu cho tàu thuyền",
          "Tạo bóng mát cho người đi câu cá",
        ],
        correctIndex: 0,
        explanation: "Rừng phi lao che chắn gió cát, bảo vệ làng xóm bình yên trước bão.",
      },
    ],
  };

  const recentKeys = new Set();

  function rememberKey(key) {
    recentKeys.add(key);
    if (recentKeys.size > 60) {
      const first = recentKeys.values().next().value;
      recentKeys.delete(first);
    }
  }

  function genDynamicSpelling() {
    const pairs = [
      ["sạch sẽ", "xạch xẽ"],
      ["chia sẻ", "chia xẻ"],
      ["trung thực", "chung thực"],
      ["rộn ràng", "dộn dàng"],
      ["long lanh", "nong nanh"],
      ["dịu dàng", "rịu ràng"],
      ["bằng lăng", "bằng năng"],
      ["nghỉ ngơi", "nghĩ ngơi"],
      ["sung sướng", "xung xướng"],
      ["nỗ lực", "lỗ lực"],
      ["trồng cây", "chồng cây"],
      ["chăm chỉ", "trăm chỉ"],
      ["trân trọng", "chân trọng"],
      ["lắng nghe", "nắng nghe"],
      ["giản dị", "dản dị"],
      ["xinh đẹp", "sinh đẹp"],
    ];
    const picked = shuffle(pairs).slice(0, 4);
    const askCorrect = Math.random() < 0.5;
    if (askCorrect) {
      const right = picked[0][0];
      const wrongs = [picked[1][1], picked[2][1], picked[3][1]];
      return buildShuffledQuestion({
        prompt: `Từ nào dưới đây viết ĐÚNG chính tả? (Chọn 1 từ đúng)`,
        options: [right, ...wrongs],
        correctIndex: 0,
        explanation: `"${right}" viết đúng chính tả; các từ còn lại đều sai âm đầu hoặc dấu thanh.`,
      });
    } else {
      const wrong = picked[0][1];
      const rights = [picked[1][0], picked[2][0], picked[3][0]];
      return buildShuffledQuestion({
        prompt: `Từ nào dưới đây viết SAI chính tả?`,
        options: [wrong, ...rights],
        correctIndex: 0,
        explanation: `"${wrong}" viết sai chính tả (viết đúng phải là "${picked[0][0]}").`,
      });
    }
  }

  function genDynamicWordType() {
    const groups = [
      {
        name: "từ chỉ đồ dùng học tập",
        words: ["bút chì", "thước kẻ", "cục tẩy", "quyển vở", "cặp sách", "hộp bút", "bảng con", "phấn trắng"],
      },
      {
        name: "từ chỉ hoạt động",
        words: ["chạy bộ", "nhảy dây", "đọc sách", "viết bài", "tưới cây", "quét nhà", "múa hát", "vẽ tranh"],
      },
      {
        name: "từ chỉ đặc điểm",
        words: ["xinh đẹp", "chăm chỉ", "ngoan ngoãn", "cao lớn", "xanh biếc", "thơm ngát", "hiền lành", "dũng cảm"],
      },
    ];
    const gIdx = Math.floor(Math.random() * groups.length);
    const oIdx = (gIdx + 1 + Math.floor(Math.random() * 2)) % groups.length;
    const same3 = shuffle(groups[gIdx].words).slice(0, 3);
    const odd1 = pick(groups[oIdx].words);
    return buildShuffledQuestion({
      prompt: `Tìm từ KHÔNG cùng nhóm với các từ còn lại: "${[...same3, odd1].join(", ")}"`,
      options: [odd1, ...same3],
      correctIndex: 0,
      explanation: `"${odd1}" là ${groups[oIdx].name}, còn 3 từ kia đều là ${groups[gIdx].name}.`,
    });
  }

  function genDynamicAlphabet() {
    const names = ["An", "Bình", "Chi", "Dũng", "Giang", "Hà", "Hùng", "Khoa", "Lan", "Mai", "Nam", "Oanh", "Phong", "Quân", "Trang"];
    const picked = shuffle(names).slice(0, 4);
    const sorted = picked.slice().sort((a, b) => a.localeCompare(b, "vi"));
    const correctStr = sorted.join(", ");
    const distractors = new Set();
    while (distractors.size < 3) {
      const s = shuffle(picked).join(", ");
      if (s !== correctStr) distractors.add(s);
    }
    return buildShuffledQuestion({
      prompt: `Xếp tên 4 bạn "${picked.join(", ")}" theo đúng thứ tự bảng chữ cái:`,
      options: [correctStr, ...Array.from(distractors)],
      correctIndex: 0,
      explanation: `Xếp theo chữ cái đầu trong bảng chữ cái tiếng Việt ta được: ${correctStr}.`,
    });
  }

  function pickFromBank(bank, diff, topicId) {
    const all = [
      ...(bank[diff] || []),
      ...(bank.normal || []),
      ...(bank.easy || []),
      ...(bank.hard || []),
    ];
    // Ưu tiên câu động để mỗi lần làm đề mới có thêm câu hoàn toàn mới
    if (topicId === "hk1-chinh-ta" && Math.random() < 0.45) return genDynamicSpelling();
    if (topicId === "hk1-tu-loai" && Math.random() < 0.4) return genDynamicWordType();
    if (topicId === "hk1-von-tu" && Math.random() < 0.4) return genDynamicAlphabet();

    const fresh = all.filter((item) => !recentKeys.has(item.prompt + "|" + (item.passage || "")));
    const pool = fresh.length > 0 ? fresh : bank[diff] || bank.normal;
    const chosen = pick(pool);
    rememberKey(chosen.prompt + "|" + (chosen.passage || ""));
    return buildShuffledQuestion(chosen);
  }

  const TOPICS = [
    {
      id: "hk1-chinh-ta",
      semester: 1,
      icon: "✍️",
      color: "#0F766E",
      title: "Chính tả & Phân biệt âm, vần",
      desc: "Phân biệt c/k, g/gh, ng/ngh, ch/tr, s/x, r/d/gi, l/n và dấu hỏi/ngã.",
      generate: (d) => pickFromBank(TOPIC1_BANK, d, "hk1-chinh-ta"),
    },
    {
      id: "hk1-tu-loai",
      semester: 1,
      icon: "🏷️",
      color: "#2563EB",
      title: "Từ loại: Sự vật, Hoạt động, Đặc điểm",
      desc: "Nhận diện từ chỉ người, vật, hoạt động và đặc điểm trong câu.",
      generate: (d) => pickFromBank(TOPIC2_BANK, d, "hk1-tu-loai"),
    },
    {
      id: "hk1-mau-cau",
      semester: 1,
      icon: "💬",
      color: "#7C3AED",
      title: "Mẫu câu & Dấu câu",
      desc: "Mẫu câu Ai là gì? Ai làm gì? Ai thế nào? và đặt dấu chấm, hỏi, phẩy.",
      generate: (d) => pickFromBank(TOPIC3_BANK, d, "hk1-mau-cau"),
    },
    {
      id: "hk1-von-tu",
      semester: 1,
      icon: "🔤",
      color: "#D97706",
      title: "Vốn từ, Trái nghĩa & Bảng chữ cái",
      desc: "Từ cùng nghĩa, trái nghĩa, thành ngữ và sắp xếp tên theo bảng chữ cái.",
      generate: (d) => pickFromBank(TOPIC4_BANK, d, "hk1-von-tu"),
    },
    {
      id: "hk1-doc-hieu",
      semester: 1,
      icon: "📖",
      color: "#059669",
      title: "Đọc hiểu văn bản (Học kỳ 1)",
      desc: "Đọc đoạn văn, bài thơ ngắn để trả lời chi tiết và ý nghĩa bài học.",
      generate: (d) => pickFromBank(TOPIC5_BANK, d, "hk1-doc-hieu"),
    },
    {
      id: "hk1-on-thi",
      semester: 1,
      icon: "🎯",
      color: "#EA580C",
      title: "Đề ôn thi Học kỳ 1 (Tổng hợp)",
      desc: "Tổng hợp đầy đủ các dạng bài thi HK1: chính tả, từ loại, mẫu câu, từ trái nghĩa và đọc hiểu.",
      generate: (d) => pickFromBank(TOPIC1_BANK, d, "hk1-chinh-ta"),
    },
    {
      id: "hk2-chinh-ta-tu-ngu",
      semester: 2,
      icon: "🇻🇳",
      color: "#DC2626",
      title: "Chính tả & Mở rộng vốn từ (HK2)",
      desc: "Từ ngữ về Tổ quốc, thiên nhiên, nghề nghiệp và tục ngữ quen thuộc.",
      generate: (d) => pickFromBank(TOPIC6_BANK, d, "hk2-chinh-ta-tu-ngu"),
    },
    {
      id: "hk2-cau-tu-tu",
      semester: 2,
      icon: "🌈",
      color: "#0284C7",
      title: "Thời gian, Nơi chốn & So sánh",
      desc: "Câu hỏi Khi nào? Ở đâu? Để làm gì?, biện pháp so sánh và nhân hóa.",
      generate: (d) => pickFromBank(TOPIC7_BANK, d, "hk2-cau-tu-tu"),
    },
    {
      id: "hk2-doc-hieu",
      semester: 2,
      icon: "📚",
      color: "#4F46E5",
      title: "Đọc hiểu văn bản (Học kỳ 2)",
      desc: "Chuyện bốn mùa, Sơn Tinh Thủy Tinh, Bác Hồ, cây đa quê hương...",
      generate: (d) => pickFromBank(TOPIC8_BANK, d, "hk2-doc-hieu"),
    },
  ];

  function getTopicById(id) {
    return TOPICS.find((t) => t.id === id);
  }

  function generatePracticeSet(topicId, count = 10, difficulty = "normal") {
    if (topicId === "hk1-on-thi") {
      return generateExamSet(1, difficulty);
    }
    const topic = getTopicById(topicId);
    if (!topic) return [];
    const bank = {
      "hk1-chinh-ta": TOPIC1_BANK,
      "hk1-tu-loai": TOPIC2_BANK,
      "hk1-mau-cau": TOPIC3_BANK,
      "hk1-von-tu": TOPIC4_BANK,
      "hk1-doc-hieu": TOPIC5_BANK,
      "hk2-chinh-ta-tu-ngu": TOPIC6_BANK,
      "hk2-cau-tu-tu": TOPIC7_BANK,
      "hk2-doc-hieu": TOPIC8_BANK,
    }[topicId];

    // Lấy ưu tiên các câu chưa xuất hiện ở lượt trước, kết hợp câu động mới
    const allPool = [
      ...(bank[difficulty] || []),
      ...(bank.normal || []),
      ...(bank.easy || []),
      ...(bank.hard || []),
    ];
    const unseen = shuffle(allPool.filter((it) => !recentKeys.has(it.prompt + "|" + (it.passage || ""))));
    const seenBefore = shuffle(allPool.filter((it) => recentKeys.has(it.prompt + "|" + (it.passage || ""))));

    const seen = new Set();
    const result = [];

    // Thêm 2-3 câu tạo tự động nếu là chủ đề có bộ sinh động
    if (["hk1-chinh-ta", "hk1-tu-loai", "hk1-von-tu"].includes(topicId)) {
      for (let d = 0; d < 3; d++) {
        const dq =
          topicId === "hk1-chinh-ta"
            ? genDynamicSpelling()
            : topicId === "hk1-tu-loai"
            ? genDynamicWordType()
            : genDynamicAlphabet();
        if (!seen.has(dq.prompt)) {
          seen.add(dq.prompt);
          result.push({ ...dq, topicTitle: topic.title });
        }
      }
    }

    for (const item of [...unseen, ...seenBefore]) {
      const key = item.prompt + "|" + (item.passage || "");
      if (!seen.has(key)) {
        seen.add(key);
        rememberKey(key);
        result.push({
          ...buildShuffledQuestion(item),
          topicTitle: topic.title,
        });
        if (result.length >= count) break;
      }
    }
    return shuffle(result);
  }

  function generateExamSet(semester, difficulty = "normal") {
    const plan =
      semester === 1
        ? [
            "hk1-chinh-ta",
            "hk1-chinh-ta",
            "hk1-tu-loai",
            "hk1-tu-loai",
            "hk1-mau-cau",
            "hk1-mau-cau",
            "hk1-von-tu",
            "hk1-von-tu",
            "hk1-doc-hieu",
            "hk1-doc-hieu",
          ]
        : [
            "hk2-chinh-ta-tu-ngu",
            "hk2-chinh-ta-tu-ngu",
            "hk2-cau-tu-tu",
            "hk2-cau-tu-tu",
            "hk2-doc-hieu",
            "hk2-doc-hieu",
            "hk1-chinh-ta",
            "hk1-tu-loai",
            "hk1-mau-cau",
            "hk1-von-tu",
          ];

    const seen = new Set();
    const questions = [];
    for (const tid of plan) {
      const topic = getTopicById(tid);
      let q = topic.generate(difficulty);
      let tries = 0;
      while (seen.has(q.prompt + "|" + (q.passage || "")) && tries < 20) {
        q = topic.generate(difficulty);
        tries++;
      }
      seen.add(q.prompt + "|" + (q.passage || ""));
      questions.push({
        ...q,
        topicTitle: topic.title,
      });
    }
    return questions;
  }

  return {
    TOPICS,
    getTopicById,
    generatePracticeSet,
    generateExamSet,
  };
})();
