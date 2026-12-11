/* ==========================================================================
   Phần 8 – Chương 8 – Bài 33
   Quy trình hấp phục hồi chuyên sâu tại salon & phác đồ kết hợp dịch vụ
   ========================================================================== */

window.registerLesson({
  id: 'bai-33',
  readTime: '15 phút đọc',
  level: 'Nâng cao',
  summary: 'Triển khai trọn vẹn quy trình hấp phục hồi chuyên sâu 6 bước chuẩn salon (từ Detox làm sạch, nạp tầng lõi, vuốt ép dưỡng, kích hoạt siêu âm lạnh/hơi sương < 45°C đến khóa pH 4.5), kết hợp phác đồ phục hồi song song khi uốn – duỗi – nhuộm – tẩy và lên lộ trình theo buổi hiệu quả.',
  keywords: [
    'hấp phục hồi chuyên sâu',
    'quy trình 6 bước',
    'gội detox',
    'kẹp siêu âm lạnh',
    'ultrasonic',
    'máy phun sương ozon',
    'phác đồ kết hợp dịch vụ',
    'lộ trình phục hồi theo buổi'
  ],
  terms: [
    {
      term: 'Clarifying / Detox Wash (Gội làm sạch sâu trước phục hồi)',
      meaning: 'Bước gội mở đầu bằng dầu gội làm sạch dịu giúp rửa trôi dầu nhờn, cặn khoáng và lớp silicone cũ bám trên biểu bì để dưỡng chất thẩm thấu sâu vào lớp Cortex.'
    },
    {
      term: 'Press & Glide Massage (Kỹ thuật nhấn vuốt ép dưỡng)',
      meaning: 'Thao tác kẹp tép tóc giữa 2 ngón tay hoặc 2 lòng bàn tay nhấn nhẹ và vuốt xuôi liên tục từ thân xuống ngọn giúp đẩy phân tử dưỡng chất len đều vào khe biểu bì mà không làm rối tóc.'
    },
    {
      term: 'Ultrasonic / Infrared Cold Iron (Máy kẹp siêu âm lạnh hồng ngoại)',
      meaning: 'Thiết bị phục hồi không tỏa nhiệt đốt nóng (bản kẹp mát tay), dùng sóng siêu âm rung tần số cao chia nhỏ hạt dưỡng chất và tia hồng ngoại giúp thẩm thấu sâu vào lõi tóc yếu.'
    },
    {
      term: 'Service-Integrated Protocol (Phác đồ phục hồi kết hợp dịch vụ hóa chất)',
      meaning: 'Cách lồng ghép đúng sản phẩm phục hồi vào từng thời điểm (trước – trong – sau hóa chất) để vừa bảo vệ tóc tối đa, vừa không làm cản trở tác dụng lên màu hay ăn sóng.'
    }
  ],
  objectives: [
    'Thực hiện nhuần nhuyễn quy trình hấp phục hồi chuyên sâu 6 bước chuẩn salon trong 35–45 phút với thao tác êm tay, không rối tóc và không bết da đầu.',
    'Kiểm soát chuẩn nhiệt độ và thiết bị kích hoạt (ưu tiên máy kẹp siêu âm lạnh hoặc máy phun sương ẩm 40°C–45°C; tuyệt đối không hấp nhiệt nóng > 60°C cho tóc tẩy yếu).',
    'Áp dụng chính xác phác đồ kết hợp phục hồi khi Uốn/Duỗi và khi Nhuộm/Tẩy mà không gây lỗi trơ màu hay nặng sóng.',
    'Xây dựng được lộ trình phục hồi theo buổi (1 buổi, 3 buổi, 4–6 buổi) minh bạch, thực tế theo đúng Cấp độ hư tổn 2–5 của khách hàng.'
  ],
  coreConcepts: [
    {
      heading: '1. Tại sao cùng 1 bộ thuốc phục hồi nhưng làm đúng quy trình 6 bước bền hơn gấp 3 lần?',
      paragraphs: [
        'Rất nhiều salon làm dịch vụ "hấp phục hồi" rất qua loa: gội vội → trét một nắm kem hấp lên cả búi tóc → đội mũ kích nhiệt nóng rực 65°C trong 15 phút → xả nước là xong. Kết quả là dưỡng chất chỉ bám loang lổ ngoài bề mặt, chỗ ngọn cần nhất thì không thấm, còn nhiệt quá nóng lại làm bay hơi ẩm khiến tóc tẩy khô hơn sau vài ngày.',
        'Quy trình chuẩn 6 bước giải quyết triệt để từng mắt xích: (1) Gội Detox rửa sạch màng silicone cũ; (2) Thấm ráo còn ~30% ẩm (nếu tóc sũng nước sẽ làm loãng trôi hết dưỡng!); (3) Chia tép mỏng 1.5 cm bôi đủ tầng lõi và thực hiện nhấn vuốt ép dưỡng (Press & Glide) xuôi chiều Cuticle; (4) Kích hoạt thẩm thấu bằng sóng siêu âm lạnh hoặc hơi sương ẩm dịu 40–45°C; (5) Bù Lipid + khóa biểu bì pH 4.5–5.0; (6) Xả mát và sấy xuôi khóa bóng.'
      ],
      note: 'Nguyên tắc nhiệt độ khi hấp phục hồi: Với tóc khỏe Cấp 1–2 có thể dùng hơi ẩm 45°C–50°C; riêng tóc tẩy/hư tổn nặng Cấp 4–5 BẮT BUỘC chỉ dùng hơi sương dịu <= 40°C hoặc máy kẹp siêu âm lạnh (không dùng máy hấp khô nhiệt cao!).'
    },
    {
      heading: '2. Phác đồ kết hợp phục hồi trong dịch vụ hóa chất (Không cản thuốc, tối đa bảo vệ)',
      paragraphs: [
        'Khách hàng tại salon Việt Nam rất thường làm combo "Uốn + Phục hồi" hoặc "Tẩy nhuộm + Phục hồi". Người thợ phải nắm đúng thời điểm chèn phục hồi để bảo vệ tóc mà không làm giảm hiệu quả uốn/nhuộm:'
      ],
      table: {
        headers: ['Dịch vụ kết hợp', 'Trước hóa chất', 'Trong quá trình làm', 'Sau hoàn thiện hóa chất'],
        rows: [
          [
            'Uốn nóng / Duỗi',
            'Xịt dưỡng đệm Keratin/nước nhẹ lên khúc ngọn Cấp 3–4 (không bôi dầu đặc).',
            'Sau khi xả thuốc số 1: Khử kiềm pH 4.5 + Keratin lỏng chịu nhiệt trước khi lên trục/kẹp.',
            'Sau khi xả thuốc số 2: Đắp Tầng 3 cấp ẩm Lipid + khóa pH 4.5 trong 5 phút.'
          ],
          [
            'Tẩy tóc / Nâng nền',
            'KHÔNG gội sạch, bôi dầu bảo vệ da đầu (Scalp protector).',
            'Pha trực tiếp 5% Bond Builder vào bát bột tẩy + Oxy 6% bảo vệ cầu S–S.',
            'Xả sạch, ngâm Bond Builder + Amino Acid 10 phút rồi mới nhuộm phủ màu.'
          ],
          [
            'Nhuộm màu / Phủ bạc',
            'Chỉ xịt cân bằng độ xốp dạng nước trên ngọn tẩy (CẤM bôi kem hấp đặc làm trơ màu!).',
            'Giữ Oxy phù hợp (3% cho phủ màu, 6% cho phủ bạc/chân).',
            'Nhũ hóa sạch → Gội giữ màu dịu → Khóa vảy biểu bì pH 4.5 giữ màu bền gấp đôi.'
          ]
        ]
      }
    }
  ],
  preparation: {
    intro: 'Chuẩn bị đủ dụng cụ sạch tại bồn gội và ghế hấp giúp quy trình 6 bước diễn ra liền mạch, thư giãn cho khách:',
    items: [
      {
        name: 'Bộ phục hồi 3 tầng đúng phác đồ Đạm – Ẩm đã chẩn đoán (Bài 32) & Dầu gội Detox',
        detail: 'Pha sẵn định lượng chuẩn vào bát nhựa sạch, có lược răng thưa dàn dưỡng không kéo giật.'
      },
      {
        name: 'Máy kẹp siêu âm lạnh (Ultrasonic/Infrared) hoặc máy hấp phun sương ozon chỉnh được 40°C–45°C',
        detail: 'Kiểm tra bình nước sạch của máy phun sương và lau sạch bản máy kẹp siêu âm trước khi dùng.'
      },
      {
        name: 'Khăn bông sạch khô, mũ trùm giữ ẩm & nước xả mát dịu (~35°C)',
        detail: 'Thấm ráo đúng độ ẩm ~30% sau bước gội Detox để dưỡng chất bám đặc tối đa.'
      }
    ]
  },
  steps: [
    {
      title: 'Bước 1: Gội Detox làm sạch sâu & thấm khăn ráo còn ~30% ẩm',
      detail: 'Gội sạch da đầu và thân tóc bằng dầu gội Detox (không dùng dầu xả) để bóc sạch cặn silicone/bã nhờn. Dùng khăn bông bóp thấm nhẹ nhàng dọc thân tóc cho ráo hết nước thừa (còn ẩm mềm ~30%).',
      checkpoint: 'Sợi tóc sạch rít nhẹ (biểu bì đã sẵn sàng đón dưỡng) và không còn nhỏ giọt nước.'
    },
    {
      title: 'Bước 2: Chia tép 1.5 cm, nạp dưỡng Tầng 1–2 (Nối cầu + Đạm) & nhấn vuốt ép dưỡng',
      detail: 'Chia 4 khu gọn gàng, bắt từng tép ngang dày ~1.5 cm, chải đều Tầng 1 (Bond Builder) và Tầng 2 (Keratin thủy phân/Amino Acid — điều chỉnh liều theo cân bằng Đạm–Ẩm Bài 32) cách da đầu 2–3 cm, tập trung kỹ vào phần thân và ngọn hư tổn. Dùng 2 ngón tay hoặc 2 lòng bàn tay kẹp nhấn vuốt xuôi dọc mỗi tép 5–7 lần (Press & Glide) để đẩy dưỡng thấm sâu.',
      checkpoint: 'Sợi tóc chuyển từ cảm giác nhám xốp sang mềm đanh, ngậm dưỡng đều không khô rít.'
    },
    {
      title: 'Bước 3: Kích hoạt thẩm thấu an toàn (Siêu âm lạnh hoặc Hơi sương ấm 40°C–45°C)',
      detail: 'Dùng máy kẹp siêu âm lạnh đi chậm đều tay 2–3 lượt trên từng tép mỏng 1 cm (nhiệt độ bản kẹp mát hoàn toàn), HOẶC trùm mũ hấp phun sương ẩm dịu 40°C–45°C trong 10–15 phút. Luôn kiểm tra hỏi cảm giác khách dễ chịu.',
      checkpoint: 'Dưỡng chất thẩm thấu sâu vào lõi Cortex mà không gây khô bốc hơi hay sốc nhiệt tóc tẩy.'
    },
    {
      title: 'Bước 4: Đắp Tầng 3 cấp ẩm Lipid & Khóa biểu bì pH 4.5–5.0',
      detail: 'Để tóc nguội dịu 2 phút (nếu hấp phun sương), sau đó thoa đều Tầng 3 (kem cấp ẩm giàu Lipid/Ceramide có độ pH 4.5–5.0) từ giữa thân đến ngọn, massage vuốt xuôi nhẹ nhàng 5 phút tại bồn gội.',
      checkpoint: 'Lớp vảy biểu bì khép phẳng, cảm giác tóc mềm dẻo đàn hồi rõ rệt.'
    },
    {
      title: 'Bước 5: Xả nước mát, sấy xuôi nghiệm thu & tư vấn lộ trình theo buổi cho khách',
      detail: 'Xả sạch nhẹ bằng nước mát dịu (~35°C) — đặc biệt xả sạch vùng gần chân tóc để không bị bết xẹp. Thấm khăn, sấy khô xuôi góc 45° gió ấm nhẹ rồi khóa gió lạnh. Cho khách trực tiếp sờ kiểm tra độ tơi mềm và lên lịch hẹn lộ trình theo buổi (Cấp 2–3: 1 buổi/tháng; Cấp 4: 3 buổi cách 10–14 ngày; Cấp 5: 4–6 buổi kèm tỉa ngọn).',
      checkpoint: 'Tóc bóng mượt tự nhiên, nhẹ tơi không bết dầu, kéo ẩm dai chắc hẳn so với trước khi làm.'
    }
  ],
  diagrams: [
    {
      src: 'assets/diagrams/bai-33-quy-trinh-hap-phuc-hoi.svg',
      title: 'Hình 33.1: Quy trình hấp phục hồi chuyên sâu 6 bước tại salon & Phác đồ kết hợp dịch vụ',
      caption: 'Hàng A thể hiện chi tiết 6 bước thao tác chuẩn kèm thời gian và ngưỡng nhiệt an toàn < 45°C; Hàng B hướng dẫn cách lồng ghép phục hồi vào Uốn/Duỗi, Tẩy/Nhuộm và lộ trình theo buổi.',
      alt: 'Sơ đồ gồm lưu đồ 6 bước hấp phục hồi chuyên sâu ở trên và 3 thẻ phác đồ kết hợp Uốn/Duỗi, Nhuộm/Tẩy và Lộ trình buổi theo cấp độ hư tổn ở dưới.'
    }
  ],
  commonMistakes: [
    {
      mistake: 'Bôi kem hấp phục hồi đặc lên tóc trước khi nhuộm màu với ý định "bảo vệ tóc"',
      cause: 'Không biết lớp kem dầu/lipid dày sẽ bịt kín vảy biểu bì làm hạt màu nhuộm (nhất là phủ bạc) không bám vào được.',
      fix: 'Trước nhuộm chỉ dùng xịt cân bằng độ xốp dạng nước siêu nhẹ ở vùng ngọn tẩy; phục hồi dạng kem Lipid luôn thực hiện SAU khi xả sạch màu nhuộm.'
    },
    {
      mistake: 'Bôi kem phục hồi chạm sát vào da đầu và xả không đủ sạch làm tóc khách bết xẹp ngay hôm sau',
      cause: 'Tiện tay vuốt kem lên cả vùng đỉnh đầu sát gốc giống như gội đầu.',
      fix: 'Luôn chải dưỡng cách da đầu 2–3 cm (tập trung thân và ngọn hư tổn) và xả sạch kỹ vùng chân tóc bằng nước mát.'
    },
    {
      mistake: 'Hấp phục hồi tóc tẩy nát bằng máy kích nhiệt khô 65°C–70°C khiến tóc khô giòn thêm',
      cause: 'Nghĩ rằng càng nóng thì dưỡng chất càng thấm nhanh.',
      fix: 'Tóc tẩy/yếu Cấp 4–5 chỉ dùng kẹp siêu âm lạnh hoặc hơi sương ẩm mát–ấm dịu <= 40°C–45°C để giữ trọn độ ẩm trong lõi tóc.'
    },
    {
      mistake: 'Cam kết với khách tóc Cấp 5 rằng "hấp 1 buổi duy nhất là khỏi 100% như tóc nguyên bản"',
      cause: 'Hứa hẹn quá đà để bán gói — khiến khách thất vọng sau 2 tuần khi ngọn cháy lộ lại.',
      fix: 'Tư vấn trung thực lộ trình 3–6 buổi xen kẽ đạm – ẩm kết hợp tỉa dần ngọn cháy mỗi tháng và thói quen chăm sóc tại nhà.'
    }
  ]
});
