/* ============================================================================
 * BÀI 37: BỘ ĐỀ KIỂM TRA LÝ THUYẾT & CHẨN ĐOÁN TÌNH HUỐNG THỰC TẾ
 * Tuân thủ chuẩn AGENTS.md — 6 mục nội dung chính + mục Ghi chú cá nhân tự động
 * ========================================================================== */

window.registerLesson({
  id: 'bai-37',
  readTime: '22 phút đọc',
  level: 'Thực hành',
  summary:
    'Hệ thống bộ đề kiểm tra lý thuyết chuẩn salon gồm 3 tầng năng lực (trắc nghiệm, câu hỏi ngắn, chẩn đoán tình huống thực tế) kèm đáp án và giải thích chi tiết giúp học viên tự đánh giá lỗ hổng trước khi thi tay nghề.',
  keywords: [
    'đề kiểm tra lý thuyết',
    'trắc nghiệm nghề tóc',
    'chẩn đoán tình huống',
    'đáp án',
    'tự kiểm tra',
    'kiểm tra định kỳ',
    'case study salon',
    'multiple choice'
  ],
  terms: [
    {
      term: 'Diagnostic Assessment (Đánh giá chẩn đoán năng lực)',
      meaning: 'Bài kiểm tra nhằm phát hiện chính xác học viên đang hổng mảng kiến thức nào (giải phẫu tóc, cắt, uốn – duỗi, nhuộm hay phục hồi) để ôn tập đúng trọng tâm trước khi làm trên khách thật.'
    },
    {
      term: 'Case Study (Tình huống chẩn đoán thực chiến)',
      meaning: 'Bài tập mô phỏng một ca khách hàng có thật tại salon (ví dụ: tóc 3 khúc màu, tóc tẩy yếu xin uốn, da đầu bị nấm) đòi hỏi người thợ phân tích nguyên nhân và chọn phác đồ an toàn.'
    },
    {
      term: 'Closed-book Test (Kiểm tra đóng sách)',
      meaning: 'Hình thức làm bài không mở giáo trình hay hỏi người bên cạnh trong khung giờ quy định, giúp phản ánh trung thực năng lực ghi nhớ và phản xạ tư duy của học viên.'
    },
    {
      term: 'Knowledge Gap (Lỗ hổng kiến thức)',
      meaning: 'Mảng kiến thức nền tảng mà người học hiểu sai hoặc mơ hồ — đây là nguyên nhân trực tiếp gây ra lỗi kỹ thuật và sự cố hóa chất trên ghế làm tóc.'
    }
  ],
  objectives: [
    'Nắm rõ cấu trúc một bài kiểm tra lý thuyết chuẩn salon 100 điểm chia theo 3 tầng: Nền tảng (40đ), Vận hành kỹ thuật (35đ) và Chẩn đoán tình huống thực tế (25đ).',
    'Tự hoàn thành trọn vẹn bộ đề mẫu gồm 12 câu trắc nghiệm, 5 câu hỏi ngắn và 4 tình huống thực chiến trong giới hạn 45 phút không mở sách.',
    'Biết cách đối chiếu đáp án, đọc giải thích nguyên lý để phát hiện chính xác lỗ hổng kiến thức (Knowledge Gap) của bản thân theo từng Phần của giáo trình.',
    'Hình thành thói quen kiểm tra định kỳ theo chu kỳ 30 ngày để giữ kiến thức nền vững chắc trước khi bước lên ghế phục vụ khách thật.'
  ],
  coreConcepts: [
    {
      heading: '1. Cấu trúc chuẩn của bộ đề kiểm tra lý thuyết 100 điểm',
      paragraphs: [
        'Tại salon Việt Nam, nhiều học viên học thực hành rất chăm nhưng khi gặp ca tóc lạ lại lúng túng hoặc pha thuốc sai vì hổng lý thuyết nền. Đánh giá chẩn đoán năng lực (Diagnostic Assessment — bài kiểm tra nhằm tìm ra mảng kiến thức còn yếu trước khi làm trên khách thật) không phải để "đánh đố lấy điểm cao", mà để ngăn ngừa sự cố trước khi chạm tay vào tóc khách.',
        'Một đề kiểm tra lý thuyết đạt chuẩn luôn phân tầng từ dễ đến khó trên thang 100 điểm, phủ đủ cả 9 phần kiến thức từ giải phẫu sợi tóc, thao tác cơ bản, hình khối cắt, hóa chất uốn – duỗi – nhuộm, phục hồi cho tới đạo đức nghề.'
      ],
      table: {
        headers: ['Phần đề thi', 'Số lượng & Dạng câu hỏi', 'Trọng số', 'Phạm vi kiểm tra trọng tâm'],
        rows: [
          ['Tầng 1 — Kiến thức nền tảng', '12 câu Trắc nghiệm (chọn 1 đáp án đúng nhất)', '40 điểm (3,3đ/câu; làm tròn 40đ)', 'Giải phẫu tóc, chất tóc, bệnh lý da đầu, vệ sinh 5S, góc nâng cắt, nồng độ Oxy, cân bằng Đạm – Ẩm'],
          ['Tầng 2 — Nguyên lý vận hành', '5 câu Trả lời ngắn (viết 2–4 dòng chốt ý)', '35 điểm (7đ/câu)', 'Cơ chế cắt – nối liên kết, tránh rực chân tóc, ranh giới từ chối hóa chất, xử lý sự cố cơ bản'],
          ['Tầng 3 — Chẩn đoán thực chiến', '4 Tình huống salon (Case Study)', '25 điểm (6–7đ/ca)', 'Đọc chất tóc phức tạp, xử lý tóc 3 khúc màu, tóc tẩy yếu xin uốn, xử lý lỗi cắt và bệnh lý da đầu']
        ]
      },
      note: 'Ngưỡng đạt lý thuyết tối thiểu để đủ điều kiện thi thực hành trên mẫu thật là ≥ 80/100 điểm, và không được trả lời sai bất kỳ câu nào liên quan đến an toàn da đầu hoặc ranh giới dừng hóa chất.'
    },
    {
      heading: '2. Phần A — Bộ 12 câu hỏi trắc nghiệm tổng hợp (40 điểm)',
      paragraphs: [
        'Hãy lấy giấy nháp, ghi số từ Câu 1 đến Câu 12 và chọn 1 đáp án đúng nhất cho mỗi câu trước khi kéo xuống xem bảng đáp án bên dưới.'
      ],
      bullets: [
        'Câu 1 (Phần 1): Liên kết nào quyết định hình dạng thẳng hay xoăn bền vững của sợi tóc và chỉ thay đổi khi dùng hóa chất uốn/duỗi? — A. Liên kết Hydro | B. Liên kết Muối | C. Liên kết Disulfide (cầu nối lưu huỳnh) | D. Lớp dầu tự nhiên.',
        'Câu 2 (Phần 1): Khi kiểm tra độ xốp bằng cách thả sợi tóc sạch vào cốc nước, sợi tóc chìm nhanh xuống đáy ngay lập tức báo hiệu điều gì? — A. Tóc khỏe, biểu bì khép kín | B. Tóc có độ xốp cao, biểu bì hở và hư tổn nặng | C. Tóc đang bị phủ nhiều dầu gội | D. Tóc sợi to nguyên bản.',
        'Câu 3 (Phần 2): Nhiệt độ nước gội đầu an toàn và dễ chịu nhất cho đa số khách hàng tại salon nằm trong khoảng nào? — A. 25–30°C | B. 37–40°C | C. 45–48°C | D. Càng nóng càng sạch dầu.',
        'Câu 4 (Phần 2): Khi sấy khô hoàn thiện để biểu bì khép mượt và không bị xù bông, đầu mỏ vịt máy sấy nên hướng như thế nào? — A. Chĩa vuông góc 90° thẳng vào da đầu | B. Thổi ngược từ ngọn lên chân tóc | C. Chếch khoảng 45° xuôi từ chân xuống ngọn tóc | D. Áp sát miệng máy vào thân tóc để nhanh khô.',
        'Câu 5 (Phần 3): Cắt đường ngang bằng (One-length / Bob bằng) sử dụng góc nâng (Elevation) tiêu chuẩn nào? — A. 0° (rơi tự nhiên theo trọng lực) | B. 45° | C. 90° vuông góc da đầu | D. 180° kéo thẳng lên đỉnh.',
        'Câu 6 (Phần 3): Khi cắt khung Bob ôm gáy (Graduation), lỗi nào trực tiếp gây ra hiện tượng "hụt góc mang tai" sau khi sấy khô? — A. Kéo tép tóc vùng vành tai quá căng, ép sát lên vành tai rồi cắt | B. Chia tép quá mỏng 0,5 cm | C. Cắt bằng lược răng thưa | D. Xịt nước làm ẩm đều trước khi cắt.',
        'Câu 7 (Phần 4): Khoảng cách chừa chân tóc an toàn bắt buộc khi vào thuốc mềm hóa (số 1) uốn nóng hoặc duỗi là bao nhiêu? — A. Sát 0,1 cm để thẳng tận gốc | B. 1,0–1,5 cm (có thể tới 2 cm ở vùng tóc mảnh yếu) | C. 5 cm | D. Không cần chừa nếu thuốc dịu nhẹ.',
        'Câu 8 (Phần 4): Vai trò hóa học chính của thuốc dập định hình (thuốc số 2 — Neutralizer) trong uốn/duỗi là gì? — A. Mở biểu bì và cắt đứt liên kết Disulfide | B. Làm mềm sợi tóc nhanh hơn | C. Oxy hóa để nối lại các liên kết Disulfide theo khuôn hình mới | D. Thay thế dầu xả dưỡng bóng.',
        'Câu 9 (Phần 5): Trên vòng tròn màu sắc, nền tóc sau khi nâng sáng bị ánh vàng sáng (Level 8–9) cần dùng ánh màu nào để triệt sắc vàng? — A. Xanh lá (Green) | B. Xanh dương (Blue) | C. Tím (Violet) | D. Đỏ (Red).',
        'Câu 10 (Phần 5): Trong nhuộm một màu đồng nhất trên tóc đen tự nhiên (Level 3) muốn lên nâu sáng Level 6, vì sao không được vào thuốc sát chân tóc ngay từ đầu? — A. Vì chân tóc cứng hơn thân tóc | B. Vì nhiệt từ da đầu (khoảng 36–37°C) làm thuốc ở chân tóc phản ứng nhanh hơn, dễ gây rực chân (Hot Roots) | C. Vì chân tóc không ăn màu | D. Để tiết kiệm thuốc nhuộm.',
        'Câu 11 (Phần 8): Khách sau khi hấp phục hồi thấy tóc khô cứng, đanh lại và dễ gãy "tách" khi bẻ nhẹ lúc khô là dấu hiệu của lỗi nào? — A. Thiếu đạm (Protein Deficiency) | B. Thừa đạm (Protein Overload) do nạp quá nhiều Keratin mà thiếu ẩm | C. Tóc hoàn toàn khỏe mạnh | D. Nhiệt độ nước xả quá mát.',
        'Câu 12 (Phần 9): Khi khách yêu cầu tẩy lên bạch kim trong 1 buổi nhưng sợi tóc đã ở mức hư tổn Cấp 4 (mủn khi ướt), quyết định đúng đạo đức nghề là gì? — A. Vẫn làm theo ý khách nhưng bắt khách ký miễn trừ | B. Dùng Oxy 12% rút ngắn thời gian | C. Giải thích trung thực bằng test sợi tóc, từ chối tẩy thẳng và đề xuất lộ trình phục hồi + màu trầm an toàn | D. Đổ lỗi cho salon cũ để nhận làm giá cao hơn.'
      ]
    },
    {
      heading: '3. Bảng đáp án & giải thích Phần A (Trắc nghiệm)',
      paragraphs: [
        'Chỉ xem bảng này sau khi bạn đã tự khoanh đủ 12 câu. Nếu câu nào sai, hãy mở lại đúng Phần tương ứng để đọc lại nguyên lý.'
      ],
      table: {
        headers: ['Câu', 'Đáp án đúng', 'Giải thích cốt lõi (Tại sao đúng?)'],
        rows: [
          ['1', 'C', 'Liên kết Hydro và Muối chỉ tạm thời (gặp nước/pH là thay đổi); chỉ liên kết Disulfide giữ hình dáng bền vững và bị tác động bởi thuốc uốn/duỗi.'],
          ['2', 'B', 'Biểu bì mở toang và lõi tóc rỗng khiến nước tràn vào tức thì làm sợi tóc chìm nhanh (độ xốp cao).'],
          ['3', 'B', '37–40°C vừa đủ hòa tan bã nhờn, thư giãn mà không làm bỏng rát da đầu hay kích mở biểu bì quá mức.'],
          ['4', 'C', 'Hướng gió chếch 45° xuôi từ chân xuống ngọn ép vảy biểu bì nằm phẳng, tăng độ bóng và giảm xù rối.'],
          ['5', 'A', 'One-length cắt ở góc nâng 0° rơi tự nhiên để toàn bộ ngọn tóc dồn về một đường biên dày nặng.'],
          ['6', 'A', 'Vành tai đẩy sợi tóc gồ lên; nếu kéo căng cắt sát tai, khi thả ra tóc bật lên cao tạo hốc hụt ngay mang tai.'],
          ['7', 'B', 'Thuốc số 1 có pH kiềm mạnh (8,5–10,5); chạm da đầu gây bỏng rát, gãy rụng chân tóc ngay tại đường gấp.'],
          ['8', 'C', 'Thuốc số 2 chứa chất oxy hóa nhẹ (thường là Hydrogen Peroxide loãng hoặc Sodium Bromate) tái lập cầu Disulfide cố định sóng/độ thẳng.'],
          ['9', 'C', 'Trên vòng tròn màu, Tím đối diện trực tiếp với Vàng nên trung hòa ánh vàng thành sắc trung tính.'],
          ['10', 'B', 'Vùng 1,5–2 cm sát da đầu nhận nhiệt cơ thể trực tiếp nên nâng sáng nhanh hơn thân tóc, phải vào thân – ngọn trước rồi mới chấm chân sau.'],
          ['11', 'B', 'Đạm tạo khung cứng; thừa đạm mà thiếu ẩm làm sợi tóc mất độ mềm dẻo, trở nên giòn và gãy khô.'],
          ['12', 'C', 'Tóc Cấp 4 không còn đủ liên kết chịu bột tẩy; bảo vệ sự an toàn của mái tóc luôn đứng trên doanh thu ngắn hạn.']
        ]
      }
    },
    {
      heading: '4. Phần B — 5 câu hỏi trả lời ngắn về nguyên lý cốt lõi (35 điểm)',
      paragraphs: [
        'Viết câu trả lời ngắn gọn từ 2–4 dòng cho từng câu hỏi, sau đó đối chiếu với "Đáp án mẫu chốt ý" ngay bên dưới để tự chấm (mỗi câu đạt đủ ý chính được 7 điểm).'
      ],
      table: {
        headers: ['Câu hỏi ngắn', 'Đáp án mẫu chốt ý bắt buộc phải có (7 điểm/câu)'],
        rows: [
          ['Câu 13: Nêu 3 dấu hiệu nhận biết bằng tay và mắt chứng tỏ tóc đã đạt độ mềm hóa chuẩn khi uốn nóng.', '(1) Quấn thử 1 sợi mảnh quanh đầu ngón tay thấy sợi bám ôm không bật bung lại; (2) Kéo nhẹ 1 sợi ẩm thấy giãn khoảng 1,3–1,5 lần và còn độ đàn hồi nhẹ (không đứt bựt, không chảy nhũn); (3) Xếp chữ S trên lược hoặc tay thấy nếp gợn rõ, không xù trắng vỏ.'],
          ['Câu 14: Phân biệt khả năng nâng sáng và công dụng chính của 4 mức Oxy trợ nhuộm 3%, 6%, 9%, 12%.', 'Oxy 3% (10 Vol): không nâng hoặc nâng 0,5–1 tông, dùng hạ tông/phủ bóng/nhuộm màu tối. Oxy 6% (20 Vol): nâng 1–2 tông, chuẩn phủ bạc và nhuộm ngang tông. Oxy 9% (30 Vol): nâng 2–3 tông cho màu sáng. Oxy 12% (40 Vol): nâng 3–4 tông, kiềm mạnh, hạn chế tối đa chạm da đầu hoặc dùng cho tóc yếu.'],
          ['Câu 15: Giải thích tại sao khi cắt tỉa (Thinning / Point Cutting) không được bấm kéo tỉa sát chân tóc quá 3–5 cm ở lớp bề mặt ngoài cùng.', 'Tỉa sát chân ở lớp phủ bề mặt tạo ra hàng loạt sợi tóc ngắn cứng đâm ngược lên như "lông nhím", làm mái tóc xù bông không thể vuốt mượt và mất lớp bảo vệ che khuyết điểm bên trong.'],
          ['Câu 16: Nêu rõ sự khác biệt giữa "Nạp dưỡng bề mặt bằng Silicone" và "Phục hồi lõi 3 tầng (Nối cầu + Đạm/Ẩm + Khóa biểu bì)".', 'Silicone chỉ tráng màng bóng tạm thời bên ngoài, trôi sạch sau 2–3 lần gội và có thể gây bí nặng tóc nếu tích tụ. Phục hồi 3 tầng đưa phân tử nhỏ (Bond Builder, Amino Acid, chất hút ẩm) thấm vào tầng lõi Cortex gia cố cấu trúc trước rồi mới khép biểu bì bằng màng dưỡng pH axit nhẹ.'],
          ['Câu 17: Nếu đang xả thuốc nhuộm mà khách kêu nóng rát và nổi mẩn đỏ quanh viền trán, thợ phải làm gì ngay trong 60 giây đầu?', 'Dừng thao tác ngay lập tức → xả sạch toàn bộ thuốc bằng nước mát (không dùng nước nóng vì làm giãn mạch rát hơn) → gội nhẹ bằng dầu gội dịu nhẹ pH trung tính (tuyệt đối không gãi móng tay) → chườm khăn mát sạch, đánh giá tình trạng da và tư vấn bác sĩ da liễu nếu sưng lan rộng.']
        ]
      }
    },
    {
      heading: '5. Phần C — 4 tình huống chẩn đoán salon thực chiến (Case Study — 25 điểm)',
      paragraphs: [
        'Đây là phần phân loại rõ nhất giữa học viên "học vẹt" và người có tư duy làm nghề thực thụ. Hãy đọc kỹ từng tình huống, tự viết hướng xử lý của bạn rồi so sánh với phác đồ chuẩn.'
      ],
      table: {
        headers: ['Tình huống thực tế (Case Study)', 'Phác đồ xử lý chuẩn đạt điểm tối đa'],
        rows: [
          ['Ca 1 (6đ) — Tóc 3 khúc màu xin nhuộm Nâu lạnh Level 6: Chân tóc mới mọc 3 cm đen Level 3; thân tóc 15 cm nâu đồng Level 6; ngọn tóc 10 cm từng tẩy vàng sáng Level 8,5 khô xốp.', '(1) Không chải 1 bát thuốc từ gốc tới ngọn vì ngọn sẽ sập xanh/tối còn chân rực cam. (2) Chia 3 công thức riêng: Thân tóc dùng màu mục tiêu + Oxy 6% + chút mix xanh dương triệt cam; Chân tóc vào sau cùng với công thức nâng sáng hơn 1 nấc hoặc dùng Oxy 6% khi thân đã lên 70%; Ngọn tẩy Level 8,5 phải bù sắc nền ấm (Pre-pigmentation — bù sắc nền) hoặc hạ Oxy xuống 3% + pha màu tự nhiên giữ nền để không bị sập màu và nhanh trôi.'],
          ['Ca 2 (7đ) — Tóc tẩy Level 9 hư tổn Cấp 4 xin uốn sóng lơi: Khách mới tẩy nhuộm khói 2 tháng trước, test nước thấy sợi tóc chìm nhanh, kéo ẩm giãn dài như dây chun không co lại.', '(1) Xếp loại ngay vào Cấp 4 — Vùng ĐỎ (cấm vào thuốc uốn kiềm thường và cấm chạy nhiệt cao). (2) Cho khách tận mắt xem test kéo sợi ẩm để hiểu rõ nguy cơ cháy nhũn. (3) Từ chối uốn thẳng ngay hôm nay; đề xuất phác đồ cắt bỏ phần ngọn mủn + chạy 2–3 buổi phục hồi Nối cầu (Bond Builder) & Đạm – Ẩm, hoặc tạo kiểu tạm bằng máy uốn giả khi đi tiệc cho đến khi lõi tóc hồi về Cấp 3 mới đánh giá lại.'],
          ['Ca 3 (6đ) — Bob bằng bị hụt góc bên phải: Sau khi sấy khô hoàn thiện, thợ phát hiện góc hàm bên phải bị hụt ngắn hơn bên trái khoảng 1,2 cm.', '(1) Giữ bình tĩnh, không vội bấm nham nhở bên phải thêm. (2) Xác định nguyên nhân (lệch góc đầu khách hoặc căng tay bên phải mạnh hơn). (3) Chỉnh lại tư thế đầu khách thẳng trục, lấy bên ngắn hơn (bên phải) làm chuẩn mới để cân lại đường biên bên trái ở góc nâng 0° không căng tay; sau đó kiểm tra đối xứng qua gương từ phía trước và phía sau. Nếu hụt quá sâu không thể cắt ngắn thêm theo ý khách, trao đổi trung thực để chuyển sang phom Bob vát nhẹ (A-line) ôm mặt tự nhiên.'],
          ['Ca 4 (6đ) — Khách nấm da đầu mảng vảy trắng xin nhuộm phủ bạc: Khi vạch kiểm tra da đầu, thấy nhiều mảng đỏ rớm nước và vảy trắng dày vùng gáy và đỉnh đầu.', '(1) Tuyệt đối KHÔNG thực hiện dịch vụ nhuộm hay bất kỳ hóa chất nào vì da đầu có tổn thương hở dễ gây nhiễm trùng nặng và sốc kích ứng. (2) Trao đổi riêng nhẹ nhàng, lịch sự (không nói to trước mặt khách khác gây ngại) về tình trạng da đầu hiện tại. (3) Khuyên khách đi khám chuyên khoa da liễu điều trị khỏi hoàn toàn, đồng thời khử khuẩn toàn bộ lược/kẹp đã chạm vào tóc khách theo chuẩn vệ sinh salon.']
        ]
      }
    }
  ],
  preparation: {
    intro: 'Để bài tự kiểm tra phản ánh đúng năng lực thật (không bị ảo giác "đọc thấy quen là tưởng mình biết"), học viên cần chuẩn bị đúng môi trường thi nghiêm túc.',
    items: [
      {
        name: 'Giấy làm bài & bút viết hai màu',
        detail: 'Dùng bút xanh/đen để làm bài đóng sách và bút đỏ để tự chấm điểm, ghi chú lại chính xác lý do sai.'
      },
      {
        name: 'Đồng hồ bấm giờ cố định 45 phút',
        detail: 'Phân bổ gợi ý: 12 phút cho Phần A (Trắc nghiệm), 15 phút cho Phần B (Câu hỏi ngắn), 15 phút cho Phần C (4 Tình huống), 3 phút rà soát lại.'
      },
      {
        name: 'Môi trường kiểm tra đóng sách (Closed-book Test)',
        detail: 'Tắt thông báo điện thoại, không mở các bài học trước (Bài 1–36) trong lúc đang làm bài để đo đúng phản xạ thực tế.'
      },
      {
        name: 'Phiếu theo dõi lỗ hổng kiến thức',
        detail: 'Kẻ sẵn bảng 3 cột: Câu làm sai → Thuộc Phần/Bài nào trong giáo trình → Ngày ôn lại & làm lại.'
      }
    ]
  },
  steps: [
    {
      title: 'Bước 1: Thiết lập khung giờ 45 phút đóng sách',
      detail: 'Ngồi vào bàn yên tĩnh, bấm đồng hồ đếm ngược 45 phút. Chỉ nhìn vào phần đề bài (Phần A, B, C), tuyệt đối không liếc xuống bảng đáp án trước khi viết xong câu cuối cùng.',
      checkpoint: 'Hoàn thành toàn bộ 21 mục câu hỏi (12 trắc nghiệm + 5 câu ngắn + 4 tình huống) trên giấy nháp trước khi hết 45 phút.'
    },
    {
      title: 'Bước 2: Tự chấm điểm nghiêm khắc theo thang 100 điểm',
      detail: 'Dùng bút đỏ đối chiếu từng câu với bảng đáp án. Với Phần B và Phần C, chỉ tự cộng đủ điểm khi câu viết của bạn chứa đúng ý kỹ thuật cốt lõi (thông số, khoảng cách, nguyên nhân, ranh giới an toàn); nếu viết chung chung kiểu "làm cẩn thận", chỉ chấm tối đa 50% số điểm câu đó.',
      checkpoint: 'Tính ra tổng điểm chính xác trên thang 100 và tách riêng số điểm từng tầng (Tầng 1 / 40đ, Tầng 2 / 35đ, Tầng 3 / 25đ).'
    },
    {
      title: 'Bước 3: Đánh dấu câu sai an toàn (Điểm liệt lý thuyết)',
      detail: 'Kiểm tra đặc biệt các câu liên quan đến ranh giới an toàn: Câu 2, 7, 12, 17, Ca 2 và Ca 4. Bất kỳ câu nào trong nhóm này làm sai đều là cảnh báo đỏ, dù tổng điểm chung có đạt 80/100 vẫn bắt buộc phải ôn lại ngay.',
      checkpoint: 'Xác nhận đạt 100% đúng ở toàn bộ nhóm câu hỏi về an toàn da đầu, chừa chân thuốc và ranh giới từ chối hóa chất.'
    },
    {
      title: 'Bước 4: Khoanh vùng lỗ hổng theo từng Phần giáo trình',
      detail: 'Ghi toàn bộ câu sai vào phiếu theo dõi: sai Câu 1–2 ôn lại Phần 1; sai Câu 3–4 ôn Phần 2; sai Câu 5–6 hoặc Ca 3 ôn Phần 3 & Bài 28; sai Câu 7–8 hoặc Câu 13 ôn Phần 4 & Bài 29; sai Câu 9–10 hoặc Ca 1 ôn Phần 5 & Bài 30; sai Câu 11 hoặc Ca 2 ôn Phần 8.',
      checkpoint: 'Có danh sách cụ thể 1–3 bài cần đọc lại kèm ghi chú cá nhân ở cuối mỗi bài đó trên web.'
    },
    {
      title: 'Bước 5: Làm lại bài kiểm tra sau 7 ngày để xác nhận tiến bộ',
      detail: 'Sau khi ôn kỹ các bài bị hổng và đối chiếu thực tế tại salon trong 1 tuần, tự làm lại toàn bộ đề (hoặc nhờ thợ chính đổi thông số tình huống tương tự, ví dụ đổi tóc 3 khúc màu sang nền đỏ cũ) để chắc chắn mình hiểu bản chất chứ không học thuộc lòng.',
      checkpoint: 'Tổng điểm lần 2 đạt ≥ 85/100, giải thích trôi chảy bằng lời cho người khác nghe lý do chọn từng phác đồ.'
    }
  ],
  diagrams: [
    {
      src: 'assets/diagrams/bai-37-cau-truc-de-ly-thuyet.svg',
      title: 'Hình 37.1: Cấu trúc bộ đề kiểm tra lý thuyết 100 điểm & quy trình tự chẩn đoán lỗ hổng kiến thức',
      caption: 'Đọc từ trên xuống: bộ đề chia 3 tầng trọng số (40đ – 35đ – 25đ) phủ từ Phần 1 đến Phần 9, đi qua cổng lọc ngưỡng đạt ≥ 80đ + 0 lỗi an toàn để xác định bước ôn tập hoặc đủ chuẩn bước sang thi thực hành.',
      alt: 'Sơ đồ cấu trúc đề thi lý thuyết nghề tóc 100 điểm gồm 3 tầng năng lực, cổng kiểm tra ngưỡng 80 điểm cùng quy trình 5 bước tự chẩn đoán lỗ hổng kiến thức.'
    }
  ],
  commonMistakes: [
    {
      mistake: 'Đọc lướt câu hỏi rồi xem luôn bảng đáp án mà không tự viết ra giấy',
      cause: 'Não bộ dễ rơi vào "ảo giác quen mặt" (nhìn đáp án thấy hợp lý liền tưởng mình đã biết), nhưng khi đứng trước khách thật không thể tự gọi kiến thức ra được.',
      fix: 'Bắt buộc làm đóng sách 45 phút trên giấy và viết rõ từng ý cho phần câu hỏi ngắn + tình huống trước khi đối chiếu đáp án.'
    },
    {
      mistake: 'Học thuộc lòng đáp án chữ A/B/C mà không hiểu nguyên lý phía sau',
      cause: 'Ôn thi đối phó để vượt qua bài kiểm tra tại tiệm thay vì dùng lý thuyết để giải quyết tóc thật.',
      fix: 'Với mỗi câu đúng lẫn câu sai, tự hỏi thêm một câu "Tại sao 3 đáp án còn lại sai?" và thử đổi tình huống (ví dụ đổi nền vàng sang nền cam) xem mình có tự tìm ra đáp án mới không.'
    },
    {
      mistake: 'Tự chấm điểm quá lỏng tay cho 4 tình huống thực chiến (Case Study)',
      cause: 'Viết chung chung kiểu "tư vấn khéo cho khách, pha thuốc nhẹ tay" mà thiếu thông số kỹ thuật, thiếu thứ tự vào thuốc và thiếu ranh giới an toàn.',
      fix: 'Soát đúng các từ khóa kỹ thuật bắt buộc (như chừa chân 1,5 cm, Oxy 3% bù sắc, từ chối tẩy Cấp 4, xả nước mát khi kích ứng); thiếu ý nào trừ thẳng điểm ý đó.'
    },
    {
      mistake: 'Đạt điểm cao lý thuyết nhưng không đem áp dụng vào quan sát hằng ngày tại salon',
      cause: 'Tách rời việc đọc giáo trình khỏi việc đứng quan sát thợ chính chẩn đoán chất tóc và pha thuốc.',
      fix: 'Mỗi ngày tại tiệm, tự nhẩm chẩn đoán 2–3 ca khách thật (chất tóc, cấp độ hư tổn, công thức dự kiến) rồi đối chiếu với cách thợ chính làm để biến lý thuyết thành phản xạ tự nhiên.'
    }
  ]
});
