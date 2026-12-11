/* ==========================================================================
   Phần 4 – Chương 4 – Bài 16
   Kỹ thuật kiểm tra độ giãn nở (mềm hóa) & quy trình xả thuốc, khử kiềm
   ========================================================================== */

window.registerLesson({
  id: 'bai-16',
  readTime: '15 phút đọc',
  level: 'Cơ bản',
  summary: 'Làm chủ kỹ năng quan trọng nhất trong uốn nóng và duỗi: nhận biết chính xác 3 mức độ mềm hóa (Chưa đạt – Đạt chuẩn – Quá tay) qua 3 phép thử trực tiếp trên tóc, và thực hiện chuẩn quy trình xả sạch – khử kiềm cân bằng pH về 4.5–5.5.',
  keywords: [
    'kiểm tra mềm hóa',
    'độ giãn nở',
    'softening',
    'over-processed',
    'under-processed',
    'xả thuốc số 1',
    'khử kiềm',
    'cân bằng pH',
    'quấn đũa thử tóc',
    'kéo thử đàn hồi'
  ],
  terms: [
    {
      term: 'Softening Check (Kiểm tra độ mềm hóa / Độ giãn nở)',
      meaning: 'Thao tác gạt sạch thuốc trên một nhúm nhỏ (3–5 sợi tóc) tại nhiều vùng để thử độ giãn đàn hồi và độ giữ vòng xoắn, xác định chính xác thời điểm cầu Disulfide đã mở đạt chuẩn.'
    },
    {
      term: 'Under-processed (Chưa đạt mềm hóa)',
      meaning: 'Trạng thái cầu nối Disulfide mới mở quá ít (< 50%), sợi tóc còn cứng và bật thẳng lại khi thử → nếu xả ngay sẽ không lên sóng uốn hoặc duỗi không thẳng.'
    },
    {
      term: 'Over-processed (Quá mềm hóa / Cháy nhũn)',
      meaning: 'Trạng thái cầu nối Disulfide bị phá vỡ quá mức (> 85–90%), sợi tóc giãn nhão như dây thun cũ không co lại hoặc đứt ngay → nguy cơ cháy xù, nát ngọn rất cao.'
    },
    {
      term: 'Alkali Neutralization / De-alkalizing (Khử kiềm cân bằng pH)',
      meaning: 'Bước dùng dung dịch axit nhẹ chuyên dụng (pH 4.0–5.0) sau khi xả thuốc số 1 để trung hòa sạch lượng kiềm dư còn kẹt trong lõi tóc, chặn đứng phản ứng mềm hóa tiếp diễn.'
    }
  ],
  objectives: [
    'Hiểu rõ lý do phải kiểm tra độ mềm hóa trực tiếp trên sợi tóc (không canh giờ cứng nhắc) và biết kiểm tra đủ 3 vị trí (gáy, mang tai, phần ngọn yếu).',
    'Thực hiện thành thạo 3 phép thử mềm hóa chuẩn salon: Kéo giãn đàn hồi (1.5–1.8 lần), Quấn đuôi lược/đũa 2–3 vòng và Quan sát độ mềm – độ bóng của sợi tóc.',
    'Phân biệt dứt khoát ngưỡng đạt chuẩn khác nhau cho Tóc khỏe (75–80%) so với Tóc yếu hư tổn (chỉ 60–70% là phải xả ngay).',
    'Thực hiện đúng quy trình 3 bước xả sạch thuốc số 1 → khử kiềm cân bằng pH → bù dưỡng bảo vệ nhiệt trước khi lên trục hoặc kẹp là.'
  ],
  coreConcepts: [
    {
      heading: '1. Bản chất của kiểm tra mềm hóa: Tìm đúng "điểm vàng" 70–80%',
      paragraphs: [
        'Không có công thức thời gian cố định nào đúng cho mọi khách hàng (ví dụ "cứ ủ 20 phút là xả") vì tốc độ mở liên kết phụ thuộc đồng thời vào 4 yếu tố: chất tóc to/mảnh, độ xốp, sức mạnh thuốc và cả nhiệt độ phòng điều hòa tại salon.',
        'Điểm vàng của mềm hóa là khi thuốc số 1 đã cắt được khoảng 70–80% cầu nối Disulfide (với tóc yếu chỉ cần 60–70%): đủ mềm để khi quấn trục hoặc kẹp là tóc ăn phom cực đẹp, nhưng vẫn còn giữ lại 20–30% khung liên kết bền để sợi tóc không bị đứt nát khi gặp nhiệt.'
      ],
      table: {
        headers: ['Chất tóc & Dịch vụ', 'Ngưỡng mềm hóa lý tưởng', 'Dấu hiệu kéo giãn chuẩn (3–5 sợi sạch thuốc)', 'Tần suất kiểm tra'],
        rows: [
          ['Tóc khỏe nguyên bản (Duỗi thẳng / Uốn căng)', '75% – 85%', 'Giãn 1.6 – 1.8 lần, buông tay co tạo gợn lò xo rõ nét.', 'Thử lần đầu sau 15p, sau đó mỗi 5 phút.'],
          ['Tóc trung bình / Đã nhuộm (Uốn sóng lơi / Cụp)', '70% – 75%', 'Giãn ~1.5 lần, quấn đuôi lược 2 vòng giữ nếp mềm không bung.', 'Thử lần đầu sau 10p, sau đó mỗi 3–5 phút.'],
          ['Tóc yếu / Từng tẩy nhẹ (Phục hồi uốn nhẹ)', '60% – 65%', 'Sợi mềm dịu tay, giãn nhẹ 1.3–1.4 lần có độ hồi nhẹ là XẢ NGAY.', 'Theo dõi sát, thử mỗi 2–3 phút ngay sau khi vào xong.']
        ]
      },
      note: 'Nguyên tắc vàng: Luôn gạt sạch thuốc trên nhúm tóc thử bằng 2 ngón tay hoặc khăn giấy khô trước khi kéo — nếu để nguyên thuốc trơn sẽ dễ trượt tay hoặc đánh giá sai độ giãn!'
    },
    {
      heading: '2. Tại sao xả nước sạch thôi là CHƯA ĐỦ mà bắt buộc phải Khử kiềm?',
      paragraphs: [
        'Nước máy bình thường có độ pH trung tính (~7.0), trong khi thuốc số 1 có tính kiềm cao (pH 8.5–9.5) đã thấm sâu vào lớp vỏ Cortex. Nếu bạn chỉ xả bằng nước lã, các phân tử kiềm dư vẫn còn kẹt lại bên trong lõi tóc: ngay khi bạn đưa trục nóng Setting (100°C) hoặc máy là (180°C) vào, nhiệt độ cao sẽ kích hoạt lượng kiềm dư đó tiếp tục phá hủy tóc gây khô xơ, giòn cháy và bốc mùi hôi thuốc kéo dài nhiều tuần.',
        'Bước Khử kiềm (dùng dung dịch axit nhẹ pH 4.0–5.0 chuyên dụng) trung hòa sạch kiềm dư, đưa tóc về gần pH tự nhiên 4.5–5.5, giúp sợi tóc dai chắc hẳn lên khi lên nhiệt và tạo độ bóng mượt rõ rệt sau hoàn thiện.'
      ]
    }
  ],
  preparation: {
    intro: 'Chuẩn bị sẵn các vật dụng kiểm tra và dung dịch khử kiềm ngay tại bồn gội để khi tóc vừa chạm điểm vàng là xử lý ngay trong 1 phút:',
    items: [
      {
        name: 'Khăn giấy khô & 1 cây lược đuôi nhọn (làm trục thử quấn)',
        detail: 'Dùng gạt sạch thuốc trên nhúm thử và quấn kiểm tra độ ôm vòng của sợi tóc.'
      },
      {
        name: 'Bình xịt nước mát (dùng hãm tốc độ nếu một vùng nào đó đạt sớm hơn vùng khác)',
        detail: 'Xịt nước pha loãng ngay tại vùng đạt sớm trong khi chờ vùng tóc khỏe đạt kịp.'
      },
      {
        name: 'Dung dịch khử kiềm chuyên dụng (pH 4.0–5.0) & sản phẩm bù Keratin/Collagen lỏng',
        detail: 'Pha sẵn ở bồn gội theo tỷ lệ nhà sản xuất (thường pha với nước ấm nhẹ trong bồn ngâm hoặc bình xịt).'
      }
    ]
  },
  steps: [
    {
      title: 'Bước 1: Lấy mẫu thử tại 3 vị trí đại diện và gạt sạch thuốc',
      detail: 'Tách 1 nhúm nhỏ khoảng 3–5 sợi tóc ở vùng gáy (vào thuốc đầu tiên), 1 nhúm bên mang tai và 1 nhúm ở khúc ngọn yếu. Dùng khăn giấy khô kẹp vuốt sạch lớp thuốc bám trên nhúm thử.',
      checkpoint: 'Sợi tóc thử sạch thuốc không còn trơn trượt tay.'
    },
    {
      title: 'Bước 2: Thực hiện đồng thời 2 phép thử: Kéo giãn đàn hồi & Quấn đuôi lược',
      detail: 'Phép thử 1 (Kéo giãn): Cầm hai đầu đoạn tóc khoảng 4–5 cm, kéo giãn từ từ nhẹ nhàng xem đạt 1.5–1.8 lần rồi nới nhẹ tay xem sợi tóc có co tạo gợn sóng đàn hồi hay không. Phép thử 2 (Quấn đuôi lược): Quấn nhúm tóc 2–3 vòng quanh thân đuôi lược rồi thả tay — nếu vòng tóc ôm mềm giữ nguyên nếp (không bung thẳng ra ngay) là đã đạt chuẩn.',
      checkpoint: 'Xác nhận rõ cả 3 vị trí đã đạt điểm vàng 70–80% (tóc yếu chỉ 60–65%). Nếu thấy vùng nào mới giãn nhão bất thường, dừng ủ đưa đi xả NGAY.'
    },
    {
      title: 'Bước 3: Xả sạch thuốc số 1 bằng nước ấm 37–38°C nhẹ tay',
      detail: 'Đưa khách ra bồn gội ngay lập tức. Gạt bớt kem thuốc dư rồi xả nước ấm 37–38°C liên tục trong 3–5 phút. Chỉ dùng bàn tay vuốt xuôi nhẹ theo dòng nước, vén xả kỹ vùng hõm gáy và sau hai mang tai — tuyệt đối KHÔNG vò xát hoặc kéo giật vì tóc lúc này đang rất mềm yếu.',
      checkpoint: 'Dòng nước xả trong sạch hoàn toàn và vuốt dọc chân – thân tóc không còn cảm giác nhờn rít thuốc kiềm.'
    },
    {
      title: 'Bước 4: Thực hiện Khử kiềm cân bằng pH (3–5 phút) và bù dưỡng chịu nhiệt',
      detail: 'Pha dung dịch khử kiềm (pH 4.0–5.0) tưới đều hoặc ngâm nhẹ phần tóc vừa mềm hóa trong bồn nước ấm 3–5 phút kết hợp vuốt massage xuôi chiều biểu bì. Xả lướt lại nước mát nhẹ, sau đó thoa một lớp mỏng dưỡng Keratin/Collagen chịu nhiệt vào phần thân – ngọn rồi thấm ráo bằng khăn bông mềm.',
      checkpoint: 'Sờ vào sợi tóc cảm nhận độ dai chắc trở lại rõ rệt (không còn mềm nhũn), mùi thuốc giảm hẳn và tóc tơi mượt sẵn sàng lên trục hoặc kẹp là.'
    }
  ],
  diagrams: [
    {
      src: 'assets/diagrams/bai-16-kiem-tra-mem-hoa-khu-kiem.svg',
      title: 'Hình 16.1: Thang 3 mức độ mềm hóa (Chưa đạt – Đạt chuẩn – Quá tay) & Quy trình 3 bước xả thuốc, khử kiềm',
      caption: 'Hàng A giúp nhận biết ngay bằng mắt và tay 3 ngưỡng mềm hóa kèm hành động xử lý; Hàng B hệ thống hóa 3 bước xả sạch, trung hòa pH kiềm dư và bù dưỡng trước khi lên nhiệt.',
      alt: 'Sơ đồ gồm 3 thẻ so sánh mềm hóa chưa đạt, đạt chuẩn 70-80% và quá mềm hóa, cùng quy trình ngang 3 bước xả nước ấm 37-38 độ C, ngâm khử kiềm pH 4-5 và bù dưỡng chịu nhiệt.'
    }
  ],
  commonMistakes: [
    {
      mistake: 'Chỉ thử mềm hóa ở phần ngọn (hoặc chỉ ở 1 chỗ gần tay) rồi quyết định xả cả đầu',
      cause: 'Ngọn tóc yếu mềm hóa nhanh hơn phần thân khỏe rất nhiều; xả theo phần ngọn làm thân vẫn cứng, còn chờ theo phần thân khỏe làm ngọn cháy nhũn.',
      fix: 'Kiểm tra đủ 3 vị trí (gáy, mang tai, ngọn); nếu vùng ngọn đạt trước thì xịt nước mát pha loãng/bôi dưỡng hãm ngay tại phần ngọn trong khi chờ khúc khỏe đạt kịp.'
    },
    {
      mistake: 'Dùng lược răng khít chải mạnh hoặc vò tóc như gội đầu thông thường lúc xả thuốc số 1',
      cause: 'Quên mất trạng thái sợi tóc vừa mở 70–80% liên kết Disulfide cực kỳ dễ giãn đứt khi bị kéo cơ học.',
      fix: 'Chỉ dùng bàn tay mở các ngón vuốt xuôi nhẹ nhàng theo dòng nước xả; nếu cần gỡ rối chỉ dùng lược răng thật thưa sau khi đã bôi lớp dưỡng khử kiềm.'
    },
    {
      mistake: 'Bỏ qua bước khử kiềm hoặc dùng dầu xả nhiều silicone bôi đặc trước khi lên trục uốn nóng',
      cause: 'Nhầm lẫn dầu xả bóng (nhiều silicone trơn) với sản phẩm khử kiềm chuyên dụng — silicone quá dày bọc kín tóc làm cản nhiệt và khiến sóng uốn kém bền.',
      fix: 'Dùng đúng sản phẩm khử kiềm (pH axit nhẹ) và dưỡng Keratin/Amino Acid thẩm thấu lõi, xả lướt sạch bề mặt rồi mới lên trục.'
    },
    {
      mistake: 'Hoảng loạn khi lỡ thấy phần ngọn hơi quá mềm hóa (nhão) rồi vẫn cố chạy nhiệt cao',
      cause: 'Sợ làm hỏng mất đơn khách nên cố tình quấn trục hoặc kẹp nhiệt cao để ép ra hình.',
      fix: 'Báo ngay thợ chính xử lý cấp cứu: xả nước mát + ngâm khử kiềm sâu + bù Keratin tinh khiết cho sợi tóc săn chắc lại, sau đó hạ nhiệt độ trục/máy là xuống mức thấp nhất (hoặc cắt bỏ 1–2 cm ngọn hỏng nếu được khách đồng ý).'
    }
  ]
});
