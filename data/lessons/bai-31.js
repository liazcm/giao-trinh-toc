/* ==========================================================================
   Phần 8 – Chương 8 – Bài 31
   Phân tầng mức độ hư tổn sợi tóc & nhận diện vấn đề chuyên sâu
   ========================================================================== */

window.registerLesson({
  id: 'bai-31',
  readTime: '15 phút đọc',
  level: 'Nâng cao',
  summary: 'Xây dựng chuẩn phân tầng 5 cấp độ hư tổn sợi tóc (từ Cấp 1 nguyên bản đến Cấp 5 nhũn cháy), nhận diện chính xác 4 vấn đề tóc chuyên sâu hay bị che giấu tại salon Việt Nam và xác lập ranh giới an toàn trước khi can thiệp hóa chất.',
  keywords: [
    'phân tầng hư tổn',
    '5 cấp độ hư tổn',
    'damage scale',
    'tóc tẩy nhiều lần',
    'chồng hóa chất',
    'cháy nhiệt',
    'bubble hair',
    'tích tụ silicone',
    'build-up',
    'ranh giới an toàn'
  ],
  terms: [
    {
      term: '5-Level Damage Scale (Thang phân tầng 5 cấp độ hư tổn tóc)',
      meaning: 'Hệ thống phân loại sức khỏe sợi tóc từ Cấp 1 (nguyên bản khỏe) đến Cấp 5 (nhũn đứt/cháy nhiệt nặng) dựa trên tình trạng biểu bì Cuticle và lõi Cortex.'
    },
    {
      term: 'Chemical Stacking (Tóc chồng nhiều lớp hóa chất)',
      meaning: 'Tình trạng một mái tóc đã trải qua nhiều dịch vụ liên tiếp (uốn, duỗi, nhuộm sáng, tẩy) khiến chân – thân – ngọn mang cùng lúc 2–3 cấp độ hư tổn khác nhau.'
    },
    {
      term: 'Build-up (Tích tụ cặn khoáng, silicone nặng hoặc muối kim loại)',
      meaning: 'Lớp màng bám dày bên ngoài biểu bì do nguồn nước cứng, dầu gội nhiều silicone rẻ tiền hoặc thuốc phủ bạc chứa kim loại; dễ gây nóng bất thường và cản thấm dưỡng/thuốc.'
    },
    {
      term: 'Intervention Boundary (Ranh giới can thiệp an toàn)',
      meaning: 'Ngưỡng kỹ thuật xác định rõ cấp độ nào được làm hóa chất tiêu chuẩn (Cấp 1–2), cấp độ nào phải hạ nồng độ & test tép (Cấp 3–4), và cấp độ nào CẤM hóa chất kiềm (Cấp 5).'
    }
  ],
  objectives: [
    'Phân loại chính xác 5 cấp độ hư tổn sợi tóc (Cấp 1 → Cấp 5) cho từng khúc chân – thân – ngọn bằng thao tác quan sát và kiểm tra độ đàn hồi ướt.',
    'Nhận diện kịp thời 4 vấn đề tóc chuyên sâu thường gặp tại salon Việt Nam: tóc tẩy nhiều lần, tóc chồng hóa chất, tóc cháy nhiệt và tóc tích tụ cặn kim loại/silicone (Build-up).',
    'Xác định dứt khoát Ranh giới can thiệp an toàn (Đèn Xanh – Đèn Vàng – Đèn Đỏ) để không bao giờ đẩy mái tóc Cấp 4–5 sang tình trạng đứt nát.',
    'Biết thực hiện bước Test tép (Strand test) và gội Detox loại bỏ Build-up trước khi chốt phác đồ hóa chất hoặc phục hồi.'
  ],
  coreConcepts: [
    {
      heading: '1. Thang phân tầng 5 cấp độ hư tổn sợi tóc chuẩn salon',
      paragraphs: [
        'Ở Bài 3 bạn đã biết cách đo độ xốp và độ đàn hồi cơ bản. Khi làm thực tế với các ca phức tạp hơn, người thợ cần một thước đo chung gồm 5 cấp độ hư tổn (Level 1–5 Damage Scale) để mọi thợ chính và thợ phụ trong salon nhìn một mái tóc là thống nhất ngay phác đồ xử lý:'
      ],
      table: {
        headers: ['Cấp độ hư tổn', 'Tình trạng Biểu bì & Lõi Cortex', 'Dấu hiệu sờ & kéo ướt', 'Ranh giới can thiệp'],
        rows: [
          ['Cấp 1 (Khỏe — Virgin)', 'Biểu bì khép kín 8–10 lớp, lõi Cortex đặc.', 'Bóng mượt, kéo ướt giãn 40–50% bật gọn.', 'Đèn Xanh: Làm đủ dịch vụ theo chuẩn hãng.'],
          ['Cấp 2 (Hư tổn nhẹ)', 'Biểu bì hơi mở nhẹ do nhuộm/uốn 1 lần.', 'Hơi khô đầu ngọn, đàn hồi ~35–40%.', 'Đèn Xanh: Dùng thuốc trung bình + dưỡng ngọn.'],
          ['Cấp 3 (Trung bình)', 'Biểu bì bong rải rác, độ xốp trung–cao.', 'Nhám rít nhẹ, dễ rối khi ướt, giãn ~25–30%.', 'Đèn Vàng: Hạ nồng độ thuốc + bù đạm Keratin đệm.'],
          ['Cấp 4 (Hư tổn nặng)', 'Tẩy 1–2 lần hoặc chồng nhiều hóa chất; lõi rỗng.', 'Hút nước cực nhanh, màu mau trôi, giãn yếu.', 'Cảnh báo cao: Phục hồi trước; chỉ dùng pH axit/Oxy 3% sau test tép.'],
          ['Cấp 5 (Cực nặng)', 'Mất phần lớn biểu bì, lõi Cortex nát/cháy nhiệt.', 'Ướt giãn nhão như bún hoặc đứt phựt, khô giòn.', 'Đèn Đỏ tuyệt đối: Cấm hóa chất kiềm & nhiệt cao; cắt tỉa + phục hồi sâu.']
        ]
      }
    },
    {
      heading: '2. Nhận diện 4 vấn đề tóc chuyên sâu hay bị "đánh lừa" nhất tại salon Việt Nam',
      paragraphs: [
        'Rất nhiều ca sự cố xảy ra vì thợ nhìn bên ngoài thấy tóc đen mượt nhưng bên trong lại ẩn chứa 1 trong 4 vấn đề sau:'
      ],
      bullets: [
        'Tóc tẩy nhiều lần (đặc biệt tóc từng tẩy rồi nhuộm đen phủ lại!): Lớp Melanin và cầu Disulfide bên trong đã bị rút rỗng. Nhìn ngoài có vẻ đen bóng nhưng chỉ cần chạm nước ấm hoặc thuốc uốn là nhão ngay lập tức.',
        'Tóc chồng hóa chất (Chemical Stacking): Khách uốn ở tiệm A, 2 tháng sau tự nhuộm tại nhà, 3 tháng sau đi ép thẳng ở tiệm B → cùng 1 sợi tóc nhưng đoạn gần gốc là Cấp 1, giữa thân là Cấp 3 và 10 cm ngọn là Cấp 5.',
        'Tóc cháy nhiệt (Thermal Damage / Bubble hair): Do khách dùng máy kẹp/uốn giả 200°C hằng ngày ở nhà không xịt chống nhiệt hoặc từng bị kẹp là lúc còn ẩm. Sợi tóc có nốt trắng li ti, sờ lợn cợn khô giòn và gãy ngang — không có sản phẩm nào hàn lành 100% được đoạn đã cháy, bắt buộc kết hợp cắt bỏ dần.',
        'Tóc tích tụ khoáng chất / Silicone / Muối kim loại (Build-up): Do dùng dầu gội siêu mượt chứa silicone nặng, gội nước giếng nhiễm phèn/vôi hoặc dùng dầu gội phủ bạc gốc kim loại. Tóc nặng bết, lâu khô, trơ thuốc và đặc biệt có thể SINH NHIỆT BỐC KHÓI cực nguy hiểm khi gặp Oxy/bột tẩy!'
      ],
      note: 'Nguyên tắc vàng kiểm tra Build-up & tóc ẩn hư tổn: Luôn gội làm sạch nhẹ bằng dầu gội Detox (không dầu xả) và làm Strand Test (thử 1 tép giấu sau gáy) khi nghi ngờ khách từng dùng thuốc phủ bạc lạ hoặc từng tẩy rồi nhuộm đen!'
    }
  ],
  preparation: {
    intro: 'Chẩn đoán tóc hư tổn chuyên sâu yêu cầu kiểm tra ở cả trạng thái KHÔ và ƯỚT sau khi rửa sạch lớp dầu bóng bề mặt:',
    items: [
      {
        name: 'Dầu gội làm sạch sâu (Clarifying / Detox Shampoo) pH ~6.5–7.0',
        detail: 'Loại bỏ lớp silicone bóng giả để nhìn và sờ thấy đúng cấp độ hư tổn thật của sợi tóc.'
      },
      {
        name: 'Ánh sáng trắng soi rõ bề mặt chẻ ngọn & Phiếu vẽ sơ đồ 3 khúc (Chân – Thân – Ngọn)',
        detail: 'Ghi rõ Cấp độ 1–5 riêng cho từng khúc trên đầu khách.'
      },
      {
        name: 'Khăn giấy trắng & kéo nhỏ cắt mẫu test (nếu cần test phản ứng kim loại)',
        detail: 'Thử phản ứng 1 tép nhỏ 10 phút giúp phát hiện ngay tóc chứa muối kim loại tỏa nhiệt.'
      }
    ]
  },
  steps: [
    {
      title: 'Bước 1: Khai thác lịch sử hóa chất 18 tháng gần nhất & thói quen dùng nhiệt tại nhà',
      detail: 'Hỏi cụ thể 4 điểm: lần tẩy gần nhất, có từng nhuộm đen/gội phủ bạc thảo dược không, tần suất kẹp máy tạo kiểu tại nhà và nguồn nước/dầu gội đang dùng.',
      checkpoint: 'Phát hiện sớm các ca tẩy ẩn, nhuộm đen phủ lại hoặc dùng máy kẹp nhiệt cao mỗi ngày.'
    },
    {
      title: 'Bước 2: Đánh giá trực tiếp sau khi rửa sạch lớp dầu bóng giả (Detox test)',
      detail: 'Gội nhẹ 1 lọn tóc (hoặc toàn đầu) bằng dầu gội làm sạch không dùng dầu xả. Vuốt kiểm tra độ nhám rít (xốp), quan sát độ phồng rối khi ướt và độ lâu khô của sợi tóc (tóc Cấp 4–5 hút nước như miếng bọt biển nên cực lâu khô).',
      checkpoint: 'Không bị đánh lừa bởi cảm giác trơn mượt giả tạo của dầu dưỡng silicone.'
    },
    {
      title: 'Bước 3: Kéo thử đàn hồi từng khúc & gắn nhãn chính xác Cấp 1 đến Cấp 5',
      detail: 'Kéo thử sợi tóc ẩm riêng cho từng khúc chân – thân – ngọn. Ghi rõ ví dụ: "Chân 8 cm = Cấp 1; Thân 15 cm = Cấp 3; Ngọn 10 cm = Cấp 5".',
      checkpoint: 'Xác định được chính xác vị trí ranh giới chuyển cấp hư tổn trên sợi tóc.'
    },
    {
      title: 'Bước 4: Chốt ranh giới can thiệp an toàn & trao đổi minh bạch với khách',
      detail: 'Dựa trên bảng 5 cấp độ: nếu khách có đoạn Cấp 5 ở ngọn mà muốn uốn/tẩy, tư vấn thẳng thắn phương án cắt bỏ 3–5 cm ngọn chết hoặc thực hiện lộ trình phục hồi trước 2–4 tuần thay vì đánh liều làm luôn.',
      checkpoint: 'Bảo vệ an toàn tuyệt đối cho sợi tóc khách và có sự đồng thuận rõ ràng trước khi vào dịch vụ.'
    }
  ],
  diagrams: [
    {
      src: 'assets/diagrams/bai-31-phan-tang-hu-ton-toc.svg',
      title: 'Hình 31.1: Thang phân tầng 5 cấp độ hư tổn sợi tóc (Cấp 1–5) & 4 vấn đề tóc chuyên sâu',
      caption: 'Hàng trên minh họa cấu trúc biểu bì – lõi tóc và ranh giới Đèn Xanh/Vàng/Đỏ cho 5 cấp độ hư tổn; khung dưới tổng hợp 4 vấn đề hay bị che giấu bởi dầu bóng bề mặt.',
      alt: 'Sơ đồ 5 cột phân tầng hư tổn từ Cấp 1 Khỏe đến Cấp 5 Cực nặng kèm hình mặt cắt sợi tóc, dấu hiệu nhận biết và ranh giới an toàn can thiệp.'
    }
  ],
  commonMistakes: [
    {
      mistake: 'Đánh giá cấp độ hư tổn lúc tóc còn khô và đang phủ đầy dầu dưỡng bóng khách tự bôi ở nhà',
      cause: 'Lớp silicone tạo độ mượt giả khiến tóc Cấp 4–5 nhìn cứ tưởng chỉ ở Cấp 2.',
      fix: 'Luôn kiểm tra lại cảm giác sợi tóc ở trạng thái ướt sạch (sau gội không dầu xả) trước khi chốt thuốc hóa chất.'
    },
    {
      mistake: 'Cố gắng "phục hồi" đoạn tóc Cấp 5 đã cháy giòn như nhựa cháy mà không dám khuyên khách cắt tỉa bớt',
      cause: 'Ngại khách tiếc độ dài nên hứa hẹn phục hồi lại như mới — kết quả làm xong vài ngày lại xơ gãy khiến khách thất vọng.',
      fix: 'Nói thật khoa học: tóc là tế bào sừng không tự tái sinh như da; đoạn cháy Cấp 5 chỉ có thể làm mềm tạm hoặc cắt bỏ dần 2–3 cm mỗi tháng kết hợp phục hồi giữ phần thân Cấp 3–4.'
    },
    {
      mistake: 'Bỏ qua dấu hiệu tóc tích tụ muối kim loại (Build-up) từ dầu gội phủ bạc trôi nổi rồi bôi bột tẩy lên',
      cause: 'Không hỏi kỹ và không test 1 tép trước → hỗn hợp tẩy gặp kim loại sinh nhiệt bỏng rát và làm đứt rụng tóc ngay tại chỗ.',
      fix: 'Khi khách từng dùng dầu gội đen/phủ bạc không rõ hãng, bắt buộc cắt/tách 1 tép nhỏ test phản ứng với Oxy + tẩy trong 10 phút trước khi làm toàn đầu.'
    }
  ]
});
