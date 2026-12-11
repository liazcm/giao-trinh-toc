/* ==========================================================================
   Phần 3 – Chương 3 – Bài 13
   Kỹ thuật tỉa làm mềm ngọn cơ bản (Point cutting, dùng kéo tỉa đúng tỷ lệ)
   ========================================================================== */

window.registerLesson({
  id: 'bai-13',
  readTime: '15 phút đọc',
  level: 'Cơ bản',
  summary: 'Nắm chuẩn hai kỹ thuật hoàn thiện phom tóc quan trọng nhất sau khi cắt hình khối: Tỉa mũi kéo (Point cutting) góc 30°–45° và dùng kéo tỉa răng cưa (Thinning shears) đúng tỷ lệ 15–30% theo bản đồ 3 vùng an toàn, tránh tuyệt đối lỗi tỉa sát chân làm xù tóc.',
  keywords: [
    'tỉa làm mềm ngọn',
    'point cutting',
    'tỉa mũi kéo',
    'kéo tỉa răng cưa',
    'thinning',
    'texturizing',
    'tỷ lệ kéo tỉa',
    'vùng cấm tỉa',
    'lớp áo bề mặt',
    'giảm dày tóc'
  ],
  terms: [
    {
      term: 'Texturizing / Thinning (Kỹ thuật tỉa tạo kết cấu & giảm dày)',
      meaning: 'Các thao tác hoàn thiện sau khi cắt xong hình khối nhằm làm mềm đường viền sắc cứng, giảm bớt độ nặng cục bộ và giúp các tầng tóc hòa quyện tự nhiên.'
    },
    {
      term: 'Point Cutting (Kỹ thuật tỉa mũi kéo)',
      meaning: 'Dùng 1/3 đầu mũi kéo cắt thẳng đặt góc nhọn 30°–45° nhấp nhẹ vào 1–2 cm cuối ngọn tóc để tạo hiệu ứng mềm mại mà không làm thay đổi chiều dài tổng thể.'
    },
    {
      term: 'Thinning Shears (Kéo tỉa răng cưa)',
      meaning: 'Loại kéo gồm 1 lưỡi thẳng và 1 lưỡi răng cưa (thường lấy đi 15–30% lượng tóc sau mỗi nhát bấm), dùng để giảm khối dày bên trong hoặc làm mềm ngọn nhanh chóng.'
    },
    {
      term: 'Veil / Top Surface Layer (Lớp áo phủ bề mặt)',
      meaning: 'Lớp tóc mỏng ngoài cùng dày khoảng 1–1.5 cm dọc theo đường ngôi đỉnh đầu; bắt buộc giữ nguyên vẹn không tỉa sâu để giữ bề mặt mái tóc bóng mượt, không lởm chởm sợi con.'
    },
    {
      term: 'Dry Texturizing (Tỉa tinh chỉnh trên tóc khô)',
      meaning: 'Thực hiện các bước tỉa hoàn thiện sau khi đã sấy khô 80–100% để quan sát chính xác độ phồng, độ nặng thật sự của chất tóc và tránh tỉa quá tay.'
    }
  ],
  objectives: [
    'Hiểu đúng vai trò của kỹ thuật tỉa (chiếm 20% hoàn thiện phom, không dùng để che giấu lỗi cắt lệch hình khối) và biết khi nào KHÔNG NÊN tỉa (tóc quá mảnh, thưa hoặc xơ cháy ngọn).',
    'Thực hiện thành thục kỹ thuật tỉa mũi kéo (Point cutting) đúng góc 30°–45°, độ sâu 1–2 cm an toàn không làm hụt đường khung và không cắt vào ngón tay mình.',
    'Chọn đúng tỷ lệ kéo tỉa răng cưa (15–20% cho người mới; 25–30% giảm dày tóc khỏe) và tuân thủ nghiêm ngặt bản đồ 3 vùng trên tép tóc (Vùng cấm 0–5 cm sát chân – Vùng thân – Vùng ngọn).',
    'Biết nguyên tắc bảo vệ lớp áo phủ bề mặt (Veil) và kiểm soát số nhát tỉa đều nhau giữa hai bên trái – phải.'
  ],
  coreConcepts: [
    {
      heading: '1. Tư duy đúng về tỉa tóc: Cắt hình khối chiếm 80%, tỉa chỉ là 20% tinh chỉnh',
      paragraphs: [
        'Một sai lầm rất hay gặp ở thợ mới là cắt hình khối bị ngấn bậc hoặc nặng cục bộ rồi mang kéo tỉa răng cưa ra "bấm thật nhiều cho đỡ lộ lỗi". Hậu quả là 2 tuần sau khách về nhà gội đầu xong mái tóc xù tung lên, mất hết phom và xơ rối toàn bộ bề mặt.',
        'Tỉa tóc đúng chuẩn chỉ thực hiện sau khi bạn đã hoàn tất sạch sẽ hình khối (One-length, Graduation hay Layer) và sấy khô 80–100%. Khi tóc khô, bạn nhìn thấy chính xác khu vực nào đang nặng khối (thường là vùng sau tai và Xương chẩm) để giảm nhẹ đúng chỗ cần giảm.'
      ],
      note: 'Nguyên tắc vàng: Tóc sợi mảnh, mật độ thưa hoặc ngọn đang tẩy xơ yếu → Hạn chế tối đa kéo tỉa răng cưa (chỉ dùng Point cutting thật nhẹ nếu cần), vì tỉa càng nhiều tóc càng bết xẹp và chẻ ngọn nhanh hơn.'
    },
    {
      heading: '2. So sánh Point Cutting (Tỉa mũi kéo) và Thinning Shears (Kéo tỉa răng cưa)',
      paragraphs: [
        'Mỗi kỹ thuật tỉa có một công dụng riêng biệt; người mới cần biết chọn đúng công cụ thay vì dùng kéo răng cưa cho mọi thứ:'
      ],
      table: {
        headers: ['Tiêu chí', 'Tỉa mũi kéo (Point Cutting)', 'Kéo tỉa răng cưa (Thinning Shears)'],
        rows: [
          ['Dụng cụ sử dụng', 'Kéo cắt thẳng (chỉ dùng 1/3 đầu mũi kéo).', 'Kéo 1 lưỡi thẳng – 1 lưỡi răng cưa (tỷ lệ 15–20% hoặc 25–30%).'],
          ['Vị trí & Góc đặt', 'Đặt góc nhọn 30°–45° ngay tại 1–2 cm cuối ngọn tóc.', 'Đặt hơi chéo trên 1/3 ngọn hoặc 1/3 thân giữa (cách chân tối thiểu 5 cm).'],
          ['Tác dụng chính', 'Làm mềm đường viền cắt ngang sắc cứng, giúp ngọn ôm bay và nối mái mềm mại.', 'Giảm bớt khối lượng dày nặng bên trong (tóc dày/thô), xóa mềm các đường chuyển tầng.'],
          ['Độ an toàn cho người mới', 'Rất cao nếu giữ góc nhọn và nhấp nông 1–2 cm.', 'Cần đếm số nhát bấm đều hai bên và tránh bấm lặp 2 lần tại 1 vị trí.']
        ]
      }
    },
    {
      heading: '3. Bản đồ 3 vùng trên tép tóc & Quy tắc bảo vệ "Lớp áo bề mặt" (Veil)',
      paragraphs: [
        'Trước khi đưa kéo tỉa răng cưa vào bất kỳ tép tóc nào, hãy luôn nhớ 3 giới hạn an toàn bắt buộc:'
      ],
      bullets: [
        'VÙNG CẤM (0–5 cm sát chân tóc): Tuyệt đối không đưa kéo tỉa răng cưa vào sát da đầu (trừ các kỹ thuật nâng cao đặc biệt trên tóc nam ngắn). Tóc bị cắt ngắn lởm chởm sát chân sẽ đẩy dựng lên khi mọc dài ra, làm phồng xù bề mặt cực kỳ khó chịu.',
        'LỚP ÁO PHỦ BỀ MẶT (Veil — lớp tóc mỏng 1–1.5 cm sát đường ngôi trên cùng): Kẹp gọn lớp này lên trên trước khi tỉa giảm dày thân giữa. Chỉ tỉa ở các lớp tóc bên trong để khi thả lớp áo ngoài phủ xuống, mái tóc vẫn bóng mượt liền mạch không lộ sợi ngắn chĩa ra ngoài.',
        'KHÔNG BẤM LẶP TẠI 1 ĐIỂM: Trên một tép tóc dày, nếu cần giảm trọng lượng thân giữa, chỉ nhấp 1 lần rồi trượt kéo ra phía ngọn 2–3 cm mới nhấp lần thứ 2; luôn chải rũ hết tóc thừa rơi ra trước khi quyết định có cần bấm thêm hay không.'
      ]
    }
  ],
  preparation: {
    intro: 'Chuẩn bị đúng dụng cụ và trạng thái tóc khô/ráo trước khi thực hiện bước tỉa hoàn thiện:',
    items: [
      {
        name: 'Tóc đã hoàn tất cắt hình khối và sấy khô 80–100%',
        detail: 'Quan sát được độ phồng, độ nặng thực tế của từng vùng (đặc biệt sau tai, chẩm và hai bên mái).'
      },
      {
        name: '1 kéo cắt thẳng sắc (cho Point cutting) & 1 kéo tỉa răng cưa tỷ lệ 15–20% (hoặc 25%)',
        detail: 'Kiểm tra răng kéo tỉa trơn mượt, không bị mắc kéo giật sợi tóc khi rút kéo ra.'
      },
      {
        name: 'Lược cắt răng thưa & 4 kẹp mỏ vịt',
        detail: 'Dùng kẹp vén gọn lớp áo bề mặt (Veil) dày 1–1.5 cm sát đường ngôi trước khi tỉa giảm dày bên trong.'
      }
    ]
  },
  steps: [
    {
      title: 'Bước 1: Chẩn đoán độ nặng thực tế trên tóc khô và kẹp bảo vệ lớp áo ngoài (Veil)',
      detail: 'Dùng tay lùa nhẹ qua hai bên mang tai, vùng Xương chẩm và ngọn tóc để cảm nhận chính xác chỗ nào đang dày cứng. Dùng đuôi lược tách lớp áo phủ bề mặt mỏng 1–1.5 cm dọc đường ngôi trên cùng và kẹp gọn lên trên để bảo vệ bề mặt bóng mượt.',
      checkpoint: 'Xác định rõ vùng nào cần giảm dày và vùng nào tuyệt đối giữ nguyên (tóc mảnh/thưa ở hai bên mai).'
    },
    {
      title: 'Bước 2: Thực hành Tỉa mũi kéo (Point Cutting) làm mềm đường viền ngọn',
      detail: 'Chia tép tóc mỏng 1 cm, kẹp giữ căng đều giữa ngón trỏ và ngón giữa sao cho phần ngọn nhô qua ngón tay khoảng 2–3 cm (giữ khoảng cách an toàn cho da ngón tay). Cầm kéo cắt thẳng, đặt 1/3 đầu mũi kéo nghiêng góc nhọn 30°–45° song song với hướng sợi tóc, nhấp nhẹ nhịp nhàng sâu 1–2 cm dọc ngang bề mặt ngọn.',
      checkpoint: 'Đường viền ngọn chuyển từ nét thẳng cứng sang nét mềm tự nhiên nhưng tổng chiều dài không bị hụt ngắn.'
    },
    {
      title: 'Bước 3: Giảm dày có kiểm soát bằng kéo tỉa răng cưa (chỉ áp dụng cho tóc trung bình/dày)',
      detail: 'Nâng tép tóc bên trong (dưới lớp áo Veil) theo đúng góc độ của hình khối đã cắt. Đặt lưỡi kéo tỉa răng cưa hơi chéo ở đoạn giữa thân (cách da đầu tối thiểu 5–7 cm), bấm nhẹ 1 nhát → mở hẳn kéo rút thẳng ra → trượt xuống gần ngọn thêm 2–3 cm bấm nhẹ 1 nhát thứ 2 (tối đa 2 nhát/tép). Khi rút kéo luôn mở rộng lưỡi kéo để không làm xước biểu bì tóc.',
      checkpoint: 'Đếm số nhát bấm bằng nhau tuyệt đối giữa hai bên trái – phải; dùng lược chải rũ hết tóc thừa ra ngay sau mỗi tép để kiểm tra thực tế.'
    },
    {
      title: 'Bước 4: Thả lớp áo bề mặt, lắc rũ kiểm tra phom và cân bằng hai bên',
      detail: 'Tháo kẹp lớp áo ngoài (Veil) phủ mượt xuống toàn đầu. Dùng tay lùa nhẹ và lắc đầu canh/mái tóc để kiểm tra độ chuyển động, so độ dày – mỏng hai bên mang tai và sau gáy bằng cảm giác kẹp giữa hai bàn tay.',
      checkpoint: 'Mái tóc nhẹ bay đều hai bên, bề mặt bóng phẳng không lởm chởm sợi ngắn dựng lên và đường viền ôm mềm tự nhiên.'
    }
  ],
  diagrams: [
    {
      src: 'assets/diagrams/bai-13-ky-thuat-tia-toc.svg',
      title: 'Hình 13.1: Góc đặt mũi kéo Point Cutting (30°–45°) & Bản đồ 3 vùng an toàn khi dùng kéo tỉa răng cưa',
      caption: 'Khối A so sánh góc đặt mũi kéo đúng (nhọn 30°–45°, nhấp nông 1–2 cm) với lỗi cắt ngang/đâm sâu; Khối B phân rõ 3 vùng trên tép tóc (Đỏ: cấm sát chân 0–5 cm, Vàng: giảm dày thân giữa, Xanh: làm mềm ngọn) và hướng dẫn chọn tỷ lệ kéo.',
      alt: 'Sơ đồ gồm 2 phần: hình minh họa góc đặt mũi kéo Point Cutting 30 đến 45 độ ở ngọn tóc, và thanh sơ đồ 3 vùng trên tép tóc (vùng cấm sát chân, vùng thân giữa, vùng ngọn) cùng bảng chọn tỷ lệ kéo tỉa 15-30%.'
    }
  ],
  commonMistakes: [
    {
      mistake: 'Tỉa kéo răng cưa quá sát chân tóc (0–5 cm) hoặc tỉa thẳng vào lớp áo bề mặt đỉnh đầu',
      cause: 'Khách có tóc dày nên người mới bấm kéo răng cưa sát gốc từ trên xuống để giảm dày thật nhanh.',
      fix: 'Luôn kẹp bảo vệ lớp áo ngoài (Veil) dày 1–1.5 cm và đặt quy tắc bất di bất dịch: kéo tỉa răng cưa luôn cách da đầu tối thiểu 5 cm trở ra.'
    },
    {
      mistake: 'Bấm kéo tỉa răng cưa lặp đi lặp lại 3–4 lần tại đúng một vị trí trên tép tóc',
      cause: 'Chưa chải rũ tóc thừa rơi ra nên tưởng tóc vẫn còn dày, tiếp tục bấm thêm tại chỗ cũ làm tạo thành một vệt lõm đứt ngang giữa thân tóc.',
      fix: 'Mỗi vị trí chỉ bấm tối đa 1 nhát rồi trượt kéo cách xa 2–3 cm, và sau mỗi tép phải dùng lược chải rũ sạch tóc đã cắt rơi xuống rồi mới đánh giá lại.'
    },
    {
      mistake: 'Vừa nhấp đóng kéo tỉa vừa kéo tuột kéo xuống ngọn (rút kéo khi chưa mở hẳn lưỡi)',
      cause: 'Thao tác vội vàng làm các răng cưa kẹp và cạo xước dọc lớp biểu bì (Cuticle) của những sợi tóc không bị cắt.',
      fix: 'Rèn thói quen dứt khoát: Bấm 1 nhát → MỞ HẲN hai lưỡi kéo → rút ngang ra khỏi tép tóc nhẹ nhàng, tuyệt đối không kéo tuột răng cưa dọc thân tóc.'
    },
    {
      mistake: 'Cắt trúng da ngón tay trỏ hoặc ngón giữa của chính mình khi tập Point Cutting',
      cause: 'Đâm mũi kéo quá sâu chạm vào kẽ ngón tay kẹp tóc hoặc để phần ngọn nhô ra quá ngắn (< 1.5 cm).',
      fix: 'Luôn chừa phần ngọn nhô lên khỏi ngón tay ít nhất 2–3 cm, giữ góc mũi kéo 30°–45° chỉ đi vào 1–2 cm đầu ngọn và hướng đầu mũi kéo hơi chếch qua phần khoảng trống thay vì đâm thẳng xuống đốt ngón tay.'
    }
  ]
});
