/* ==========================================================================
   Phần 1 – Chương 1 – Bài 3
   Nhận diện chất tóc (sợi to/mảnh, độ xốp, độ đàn hồi) & các bệnh lý da đầu cần lưu ý
   ========================================================================== */

window.registerLesson({
  id: 'bai-03',
  readTime: '15 phút đọc',
  level: 'Nền tảng',
  summary: 'Học cách kiểm tra trực tiếp bằng mắt và tay 4 chỉ số chất tóc (đường kính sợi, mật độ, độ xốp, độ đàn hồi) và nhận diện các tình trạng da đầu cần lưu ý hoặc từ chối làm hóa chất để đảm bảo an toàn tuyệt đối tại salon.',
  keywords: [
    'nhận diện chất tóc',
    'chẩn đoán tóc',
    'sợi to',
    'sợi mảnh',
    'texture',
    'mật độ tóc',
    'density',
    'độ xốp',
    'porosity',
    'độ đàn hồi',
    'elasticity',
    'bệnh lý da đầu',
    'gàu',
    'viêm da tiết bã',
    'vảy nến',
    'nấm da đầu',
    'viêm nang lông'
  ],
  terms: [
    {
      term: 'Texture (Đường kính / Độ to – mảnh của sợi tóc)',
      meaning: 'Kích thước ngang của từng sợi tóc riêng lẻ, chia thành 3 nhóm: sợi mảnh (Fine), trung bình (Medium) và to thô (Coarse).'
    },
    {
      term: 'Density (Mật độ tóc)',
      meaning: 'Số lượng sợi tóc mọc trên mỗi centimet vuông (cm²) da đầu, chia thành thưa, trung bình và dày — hoàn toàn khác với độ to/mảnh của sợi tóc.'
    },
    {
      term: 'Porosity (Độ xốp của tóc)',
      meaning: 'Mức độ đóng kín hay mở rộng của lớp biểu bì (Cuticle), quyết định tốc độ hút nước và hấp thụ thuốc uốn/duỗi/nhuộm nhanh hay chậm.'
    },
    {
      term: 'Elasticity (Độ đàn hồi của tóc)',
      meaning: 'Khả năng kéo giãn và co hồi về chiều dài ban đầu của lớp vỏ tóc (Cortex) khi tóc ẩm; là chỉ số chính đánh giá lõi tóc còn khỏe hay đã suy yếu.'
    },
    {
      term: 'Pityriasis (Gàu da đầu)',
      meaning: 'Tình trạng bong tróc tế bào sừng trên bề mặt da đầu (gàu khô dạng vảy trắng nhỏ hoặc gàu bết dính dầu); không lây nhưng dễ gây xước da nếu gãi mạnh.'
    },
    {
      term: 'Seborrheic Dermatitis (Viêm da tiết bã)',
      meaning: 'Tình trạng da đầu đỏ, nhiều bã nhờn kèm mảng vảy vàng/trắng dính chặt; rất dễ bị bỏng rát nếu hóa chất chạm vào.'
    },
    {
      term: 'Tinea Capitis / Ringworm (Nấm da đầu)',
      meaning: 'Bệnh lý nhiễm nấm có khả năng lây lan qua lược, khăn, kẹp; thường tạo mảng tròn rụng tóc, da đóng vảy xám/trắng. Bắt buộc từ chối hóa chất và khử trùng dụng cụ.'
    },
    {
      term: 'Folliculitis (Viêm nang lông da đầu)',
      meaning: 'Các nốt mụn đỏ hoặc mụn mủ quanh chân tóc, hay gặp ở vùng gáy và đỉnh đầu; tuyệt đối không để thuốc uốn/nhuộm/tẩy chạm vào.'
    }
  ],
  objectives: [
    'Phân biệt chính xác 4 chỉ số chất tóc: Đường kính sợi (Texture), Mật độ (Density), Độ xốp (Porosity) và Độ đàn hồi (Elasticity) bằng thao tác sờ – kéo thực tế.',
    'Biết cách kiểm tra chất tóc theo từng khúc (chân – thân – ngọn) thay vì đánh giá chung cả đầu, tránh lỗi cháy ngọn hoặc chưa đủ mềm hóa ở thân.',
    'Nhận diện được 3 nhóm tình trạng da đầu (An toàn – Lưu ý bảo vệ – Cấm làm hóa chất) khi vạch kiểm tra 4 vùng đầu trước dịch vụ.',
    'Biết cách ứng xử kín đáo, lịch sự khi gặp khách có bệnh lý da đầu và thực hiện đúng quy trình cách ly, khử trùng dụng cụ.'
  ],
  coreConcepts: [
    {
      heading: '1. Phân biệt Đường kính sợi (Texture) và Mật độ tóc (Density)',
      paragraphs: [
        'Người mới rất hay gộp chung "tóc dày" và "tóc sợi to" làm một. Đây là lỗi chẩn đoán dễ dẫn tới cắt sai phom và pha sai thuốc. Một khách hàng hoàn toàn có thể có sợi tóc rất mảnh (ngấm thuốc cực nhanh, dễ nhũn) nhưng mật độ mọc lại rất dày (cần chia nhiều lớp mỏng khi cắt và chải thuốc).'
      ],
      table: {
        headers: ['Chỉ số', 'Mức độ', 'Cách nhận biết bằng tay & mắt', 'Ảnh hưởng tới cắt & hóa chất'],
        rows: [
          [
            'Đường kính sợi (Texture)',
            'Sợi mảnh (Fine)',
            'Se 1 sợi giữa ngón cái và ngón trỏ thấy rất mềm, khó cảm nhận độ cộm.',
            'Hấp thụ thuốc rất nhanh, dễ quá mềm hóa; cắt tầng quá cao hoặc tỉa nhiều dễ bị mỏng xẹp.'
          ],
          [
            'Đường kính sợi (Texture)',
            'Trung bình (Medium)',
            'Cảm nhận rõ sợi tóc tròn đều, mềm vừa phải (phổ biến nhất).',
            'Ăn thuốc theo thời gian chuẩn của hãng, lên phom cắt và sóng uốn ổn định nhất.'
          ],
          [
            'Đường kính sợi (Texture)',
            'To thô / Cứng (Coarse)',
            'Sợi to, cứng, se giữa 2 ngón tay thấy rõ như sợi chỉ mảnh; thường khó vào nếp.',
            'Biểu bì dày, thuốc khó thấm hơn; cắt ngắn dễ bị bung phồng nếu góc nâng hoặc tỉa không kiểm soát.'
          ],
          [
            'Mật độ tóc (Density)',
            'Thưa / Trung bình / Dày',
            'Vạch đường ngôi dài 5 cm nhìn lượng da đầu lộ ra: lộ nhiều là thưa, khó thấy da đầu là dày.',
            'Quyết định lượng thuốc cần pha và độ dày mỗi tép chia khi cắt hoặc chải thuốc.'
          ]
        ]
      }
    },
    {
      heading: '2. Độ xốp (Porosity) và Độ đàn hồi (Elasticity): Hai "kim chỉ nam" trước khi làm hóa chất',
      paragraphs: [
        'Nếu đường kính sợi cho bạn biết hình dáng bên ngoài, thì Độ xốp (Porosity) cho biết tình trạng lớp biểu bì (Cuticle) và Độ đàn hồi (Elasticity) cho biết sức khỏe thật sự của lớp lõi vỏ tóc (Cortex).',
        'Một mái tóc dài ở salon Việt Nam thường có ít nhất 2–3 mức chất tóc khác nhau trên cùng một sợi: phần chân tóc mới mọc (0–5 cm) nguyên bản có độ xốp thấp và đàn hồi tốt; phần thân tóc từng nhuộm có độ xốp trung bình; phần ngọn tóc từng uốn/tẩy có độ xốp cao và đàn hồi yếu. Nếu bôi cùng 1 bát thuốc mạnh từ gốc đến ngọn với cùng thời gian ủ, phần ngọn chắc chắn sẽ cháy hoặc nhũn trước khi phần chân kịp ăn thuốc.'
      ],
      bullets: [
        'Độ xốp thấp (Low Porosity): Vảy Cuticle khép chặt, xịt nước thấy giọt nước đọng lâu trên bề mặt. Thuốc ngấm chậm → cần chọn nồng độ phù hợp cho tóc khỏe và chia tép gọn đều.',
        'Độ xốp trung bình (Normal Porosity): Vảy Cuticle mở nhẹ tự nhiên, thấm ẩm và giữ màu/sóng đều đẹp → làm theo quy trình chuẩn.',
        'Độ xốp cao (High Porosity): Vảy Cuticle dựng xù hoặc bong nhiều do tẩy, uốn/duỗi lặp lại, dùng nhiệt cao. Tóc hút nước và thuốc cực nhanh nhưng cũng tụt màu cực nhanh → phải hạ nồng độ thuốc, bôi dưỡng đệm (protein/nước) bảo vệ ngọn trước khi vào thuốc.',
        'Độ đàn hồi (Elasticity) — thử trên sợi tóc ẩm: Tóc khỏe kéo nhẹ giãn được 30–50% rồi co bật lại nguyên trạng; tóc yếu kéo nhẹ đã giãn nhão như dây thun cũ không co về hoặc đứt phựt → CẢNH BÁO ĐỎ, tuyệt đối không uốn mạnh hoặc tẩy thêm.'
      ],
      note: 'Nguyên tắc vàng: Độ xốp quyết định TỐC ĐỘ ngấm thuốc; Độ đàn hồi quyết định sợi tóc có CHỊU NỔI hóa chất hay không.'
    },
    {
      heading: '3. Các tình trạng & bệnh lý da đầu cần lưu ý tại salon Việt Nam',
      paragraphs: [
        'Khí hậu nóng ẩm tại Việt Nam khiến các vấn đề về da đầu như gàu bết, viêm da tiết bã hay mụn vùng gáy xuất hiện khá thường xuyên. Người làm tóc không phải bác sĩ da liễu nên tuyệt đối không chẩn đoán bệnh hay bán thuốc trị bệnh; nhiệm vụ của bạn là nhận diện đúng 3 nhóm rủi ro để bảo vệ an toàn cho khách và cả salon:'
      ],
      bullets: [
        'Nhóm Đèn Xanh (An toàn): Da đầu đều màu, không sưng đỏ, không vết xước hay mụn mủ → Thực hiện các dịch vụ bình thường.',
        'Nhóm Đèn Vàng (Thận trọng & bảo vệ cách chân): Gàu khô/gàu bết nhẹ (Pityriasis), da đầu nhạy cảm dễ rát, hoặc có vài vết xước nhỏ do khách tự gãi ở nhà → Báo thợ chính, gội nhẹ nhàng bằng phần thịt ngón tay (không gãi trước khi nhuộm), bôi kem bảo vệ viền da và vào thuốc cách chân 1–1.5 cm.',
        'Nhóm Đèn Đỏ (Bắt buộc dừng hóa chất): Nấm da đầu (Tinea capitis — mảng tròn rụng tóc, vảy trắng xám có nguy cơ lây lan), viêm nang lông có mủ (Folliculitis), vết thương hở đang rỉ dịch, vảy nến hoặc viêm da tiết bã đang bùng phát đỏ rát, chấy rận → Tuyệt đối không bôi hóa chất, trao đổi kín đáo khuyên khách đi khám bác sĩ da liễu, và khử trùng ngay toàn bộ dụng cụ nếu đã lỡ chạm vào.'
      ]
    }
  ],
  preparation: {
    intro: 'Khâu chẩn đoán chất tóc và kiểm tra da đầu chỉ mất 2–3 phút nhưng giúp tránh tới 90% sự cố hóa chất về sau. Cần chuẩn bị đủ ánh sáng và dụng cụ sạch:',
    items: [
      {
        name: 'Ánh sáng trắng rõ tại ghế tư vấn',
        detail: 'Giúp quan sát chính xác màu nền tóc, tình trạng chẻ ngọn, mảng đỏ hoặc vảy bất thường trên da đầu (ánh sáng vàng mờ rất dễ bỏ sót dấu hiệu viêm đỏ).'
      },
      {
        name: 'Lược đuôi nhọn sạch đã khử trùng',
        detail: 'Dùng đầu đuôi lược vạch nhẹ các đường ngôi để soi da đầu thay vì dùng móng tay vạch trực tiếp.'
      },
      {
        name: 'Bình xịt nước sạch & khăn giấy trắng',
        detail: 'Xịt làm ẩm 1 lọn nhỏ để thử độ xốp (tốc độ thấm nước) và thử độ đàn hồi khi tóc ẩm.'
      },
      {
        name: 'Phiếu / sổ ghi chú lịch sử tóc của khách',
        detail: 'Ghi nhanh 3 câu hỏi bắt buộc trước mọi ca hóa chất: "Trong 6–12 tháng qua anh/chị đã từng uốn, duỗi, nhuộm đen hay tẩy tóc chưa?" (đặc biệt lưu ý nhuộm đen/phủ bạc thảo dược ẩn bên dưới).'
      }
    ]
  },
  steps: [
    {
      title: 'Bước 1: Hỏi lịch sử hóa chất 12 tháng gần nhất của khách',
      detail: 'Trước khi chạm tay vào tóc, hỏi nhẹ nhàng và cụ thể về các lần uốn, duỗi, nhuộm đen, tẩy hoặc dùng dầu gội phủ bạc trong 1 năm qua. Nhiều mái tóc nhìn bên ngoài đen mượt nhưng bên dưới đã từng tẩy hoặc nhuộm đen phủ lên.',
      checkpoint: 'Xác định rõ trên tóc đang có bao nhiêu khúc hóa chất khác nhau (ví dụ: 6 cm chân tóc mới, phần thân từng nhuộm, 10 cm ngọn từng uốn).'
    },
    {
      title: 'Bước 2: Soi 4 vùng da đầu bằng đuôi lược sạch',
      detail: 'Dùng đuôi lược vạch nhẹ lần lượt 4 điểm: (1) Viền trán & thái dương, (2) Đỉnh đầu & đường ngôi giữa, (3) Vùng sau hai mang tai, (4) Vùng gáy thấp. Quan sát màu da, lượng dầu, gàu, nốt mụn mủ hoặc mảng tróc bất thường.',
      checkpoint: 'Phân loại dứt khoát da đầu thuộc Đèn Xanh, Đèn Vàng hay Đèn Đỏ trước khi gội hoặc pha thuốc.'
    },
    {
      title: 'Bước 3: Đánh giá Đường kính sợi (Texture) và Mật độ (Density) khi tóc khô',
      detail: 'Lấy 2–3 sợi tóc vùng đỉnh và vùng gáy se nhẹ giữa ngón cái – ngón trỏ để cảm nhận độ mảnh/trung bình/to thô. Đồng thời nhìn độ lộ da đầu dọc đường ngôi để đánh giá mật độ thưa/trung bình/dày.',
      checkpoint: 'Gọi tên tách bạch được cả 2 thông số (ví dụ: "Sợi mảnh – mật độ dày" hoặc "Sợi to thô – mật độ trung bình").'
    },
    {
      title: 'Bước 4: Kiểm tra Độ xốp (Porosity) bằng cách vuốt ngược và xịt ẩm',
      detail: 'Lấy 1 tép tóc nhỏ (~10 sợi), kẹp nhẹ giữa 2 ngón tay vuốt từ ngọn ngược lên chân tóc để cảm nhận độ trơn hay nhám rít; đồng thời xịt nhẹ 1 làn nước mỏng lên phần thân và ngọn xem tóc thấm hút ngay hay còn đọng giọt.',
      checkpoint: 'Phân biệt được rõ khúc nào xốp thấp (trơn, đọng giọt), xốp trung bình hay xốp cao (nhám rít, hút nước ngay lập tức).'
    },
    {
      title: 'Bước 5: Kiểm tra Độ đàn hồi (Elasticity) trên sợi tóc ẩm',
      detail: 'Trên 1 sợi tóc đã làm ẩm (chọn riêng 1 sợi ở phần thân và 1 sợi ở phần ngọn), cầm chắc 2 đầu cách nhau khoảng 4–5 cm rồi kéo giãn từ từ, nhẹ nhàng rồi thả bớt lực.',
      checkpoint: 'Thấy sợi giãn 30–50% rồi co về mượt là khỏe; nếu sợi giãn nhão không hồi lại hoặc đứt ngay thì dừng báo thợ chính lập tức để đổi phương án an toàn.'
    }
  ],
  diagrams: [
    {
      src: 'assets/diagrams/bai-03-thang-do-chat-toc.svg',
      title: 'Hình 3.1: Thang đo kỹ thuật Độ xốp (Porosity) và Độ đàn hồi (Elasticity)',
      caption: 'Cột trái minh họa mức độ đóng/mở của lớp biểu bì Cuticle ở 3 mức độ xốp; cột phải minh họa kết quả kéo thử sợi tóc ẩm để quyết định có được dùng thuốc mạnh hay phải hạ nồng độ.',
      alt: 'Sơ đồ 2 cột so sánh Độ xốp thấp/trung bình/cao qua hình vẽ vảy biểu bì và Độ đàn hồi tốt/trung bình/yếu qua thước kéo giãn sợi tóc ẩm.'
    },
    {
      src: 'assets/diagrams/bai-03-benh-ly-da-dau.svg',
      title: 'Hình 3.2: Bản đồ 4 vùng soi da đầu và 3 mức quyết định an toàn hóa chất',
      caption: 'Hình bên trái chỉ rõ 4 vị trí bắt buộc vạch soi trước khi làm dịch vụ; 3 cột Đèn Xanh – Đèn Vàng – Đèn Đỏ bên phải hướng dẫn hành động chính xác tại salon.',
      alt: 'Sơ đồ đầu nhìn từ trên xuống đánh số 4 vùng kiểm tra da đầu (viền trán, đỉnh ngôi, sau tai, gáy) cùng 3 cột Đèn Xanh an toàn, Đèn Vàng lưu ý cách chân, và Đèn Đỏ dừng hóa chất khử trùng.'
    }
  ],
  commonMistakes: [
    {
      mistake: 'Chỉ nhìn lướt bên ngoài mà không sờ và kéo thử phần ngọn tóc khi ẩm',
      cause: 'Khách vừa bôi dầu dưỡng bóng (silicone) ở nhà khiến mái tóc nhìn rất mượt và bóng, che giấu lớp lõi Cortex bên trong đã suy yếu.',
      fix: 'Luôn kiểm tra độ đàn hồi sau khi làm sạch nhẹ bằng nước/dầu gội làm sạch; không đánh giá chất tóc chỉ qua mắt nhìn khi tóc còn phủ dầu bóng.'
    },
    {
      mistake: 'Nhầm lẫn giữa "tóc dày" (mật độ cao) và "tóc sợi to khỏe" (đường kính lớn)',
      cause: 'Thấy cả búi tóc khách to nên chọn thuốc uốn/duỗi nồng độ mạnh nhất, dù từng sợi tóc thực chất mảnh và yếu.',
      fix: 'Bắt buộc se riêng 1–2 sợi giữa ngón cái và ngón trỏ để xác định đường kính sợi tách biệt hoàn toàn với độ dày tổng thể của mái tóc.'
    },
    {
      mistake: 'Nói to hoặc tỏ thái độ ái ngại khi phát hiện khách có gàu nhiều, mụn mủ hoặc nấm da đầu',
      cause: 'Phản xạ bất ngờ, thiếu kỹ năng giao tiếp tinh tế trong không gian đông người tại salon.',
      fix: 'Giữ nét mặt bình tĩnh, hạ giọng nói nhỏ riêng với khách hoặc mời thợ chính trao đổi kín đáo: "Vùng da đầu phía sau đang hơi nhạy cảm và có nốt viêm nhỏ, hôm nay bên em ưu tiên không vào hóa chất để bảo vệ da cho anh/chị nhé".'
    },
    {
      mistake: 'Cào gãi mạnh tay lúc gội đầu cho khách sắp nhuộm hoặc tẩy tóc',
      cause: 'Tưởng rằng gội thật kỹ, gãi thật đã cho sạch gàu thì khách sẽ thích.',
      fix: 'Trước khi nhuộm hoặc tẩy, chỉ gội nhẹ nhàng bằng phần thịt đầu ngón tay (hoặc không gội nếu tóc khách không quá bẩn bết) để giữ lại lớp màng dầu tự nhiên bảo vệ da đầu, tránh gây xước làm khách xót rát khi vào thuốc.'
    }
  ]
});
