/* ==========================================================================
   Phần 7 – Chương 7 – Bài 28
   Sự cố & cách xử lý trong kỹ thuật Cắt
   ========================================================================== */

window.registerLesson({
  id: 'bai-28',
  readTime: '15 phút đọc',
  level: 'Nâng cao',
  summary: 'Hệ thống hóa cây quyết định 3 cấp đánh giá lỗi cắt (chỉnh nhẹ, hòa nối tầng, hay chuyển phom an toàn) và phác đồ xử lý thực chiến cho 4 sự cố kinh điển: lệch hai bên, hụt góc/mất khối, tỉa quá tay xơ ngọn và cắt phạm xoáy tóc khó.',
  keywords: [
    'sự cố cắt tóc',
    'lệch hai bên',
    'hụt góc tai',
    'mất khối',
    'tỉa quá tay',
    'xơ ngọn đuôi chuột',
    'chuyển phom',
    'style pivot',
    'xoáy tóc khó',
    'sửa lỗi cắt'
  ],
  terms: [
    {
      term: 'Style Pivot (Chuyển phom thiết kế khi lỗi nặng)',
      meaning: 'Giải pháp chuyên nghiệp chuyển sang một kiểu phom đẹp khác hài hòa hơn (ví dụ từ Bob bằng bị hụt tai sang Bob chúi chữ V hoặc Layer ôm mặt) thay vì cắt ngắn tụt cả đầu để cố cứu phom cũ.'
    },
    {
      term: 'Single-Side Reference Rule (Nguyên tắc lấy 1 bên chuẩn cố định khi cân lệch)',
      meaning: 'Quy tắc chỉ lấy duy nhất BÊN NGẮN HƠN làm chuẩn cố định để gọt bên dài về bằng, tuyệt đối không sửa qua lại hai bên gây hiệu ứng "cắt càng sửa càng cụt".'
    },
    {
      term: 'Weight Reconstruction (Tái tạo lại đường đáy dày)',
      meaning: 'Kỹ thuật cắt bằng sạch 1.5–2 cm phần đuôi bị tỉa quá mỏng xơ (đuôi chuột) để khôi phục lại đường khung viền dày đẹp, sau đó tuyệt đối không dùng thêm kéo tỉa.'
    },
    {
      term: 'Blending / Connecting (Hòa nối xóa ngấn tầng)',
      meaning: 'Thao tác dùng kỹ thuật kiểm tra chéo (Cross-check) kết hợp tỉa mũi kéo (Point cutting) để xóa mềm góc gãy giữa hai khu vực bị cắt lệch góc nâng.'
    }
  ],
  objectives: [
    'Giữ bình tĩnh và biết đánh giá đúng 3 mức độ lỗi cắt (Mức 1 < 1 cm, Mức 2 1–2 cm, Mức 3 hụt sâu mất khối) trên nền tóc khô trước khi nhấp nhát kéo sửa đầu tiên.',
    'Áp dụng thành thạo phác đồ khắc phục 4 sự cố cắt phổ biến nhất tại salon: lệch hai bên, hụt góc tai/mất khối, tỉa quá tay mỏng xác ngọn và cắt phạm vùng xoáy khó.',
    'Biết khi nào nên giữ phom cũ để hòa nối và khi nào cần trao đổi trung thực với khách để Chuyển phom (Style Pivot) an toàn.',
    'Tránh được phản xạ sai lầm nguy hiểm nhất của thợ mới là "càng hoảng càng bấm kéo sửa qua lại liên tục".'
  ],
  coreConcepts: [
    {
      heading: '1. Nguyên tắc vàng 10 giây khi lỡ tay cắt lỗi: Dừng kéo – Sấy khô – Đánh giá thật',
      paragraphs: [
        'Mọi người thợ từ mới vào nghề đến lâu năm đều từng có lúc lỡ tay cắt lệch, hụt góc hay tỉa hơi quá tay. Điều làm hỏng một cái đầu không phải là nhát cắt sai đầu tiên, mà là 10 nhát cắt hoảng loạn sau đó khi cố giấu lỗi! Khi tóc còn ướt, vết lỗi thường trông nặng hơn hoặc nhẹ hơn thực tế vì tóc ướt bị dính bết.',
        'Ngay khi nhận ra sự cố, hãy hít thở sâu, đặt kéo xuống 10 giây, sấy khô tự nhiên vùng tóc đó để nhìn rõ mức độ thật sự rồi phân loại theo 3 cấp độ: Mức 1 (sai lệch < 1 cm → chỉnh gọn giữ nguyên phom), Mức 2 (hụt 1–2 cm hoặc lộ ngấn → hòa nối xóa góc gãy), Mức 3 (mất hẳn khối nền hoặc đuôi bị tỉa nát → Chuyển phom đẹp hơn sau khi thống nhất minh bạch với khách).'
      ],
      note: 'Nguyên tắc sống còn khi sửa lệch hai bên: LUÔN khóa chặt bên ngắn hơn làm chuẩn cố định, chỉ chỉnh duy nhất bên dài từng 2–3 mm. Cấm tuyệt đối chuyện cắt bên phải ngắn hơn một chút → quay sang cắt bên trái ngắn hơn nữa → cuối cùng tóc ngắn lên tận tai!'
    },
    {
      heading: '2. Phân tích gốc rễ & Giải pháp thực chiến cho 4 sự cố cắt tại salon Việt Nam',
      paragraphs: [
        'Mỗi sự cố cắt đều có một giải pháp hình học chuẩn xác để cứu phom đẹp nhất có thể:'
      ],
      table: {
        headers: ['Sự cố cắt gặp phải', 'Nguyên nhân gốc rễ', 'Giải pháp chỉnh sửa an toàn / Chuyển phom'],
        rows: [
          [
            'Lệch hai bên trái – phải',
            'Khách vắt chéo chân làm nghiêng vai; thợ đứng lệch bên kéo lệch hướng vô thức.',
            'Nhắc khách đặt 2 chân song song, sấy khô rũ tự nhiên, dùng bên ngắn làm mốc duy nhất cắt gọt bên dài về cân bằng (< 2 mm).'
          ],
          [
            'Hụt lỗ trên tai / Mất khối Graduation',
            'Kéo căng qua vành tai (One-length); nâng góc quá cao (> 60°) vùng chẩm.',
            'Hụt nhẹ tai: chuyển đường viền thành Bob chữ V nhẹ hoặc Layer ôm mặt (Face framing); Mất khối chẩm: hòa nối lên tầng trung (Layer ngắn mềm).'
          ],
          [
            'Tỉa quá tay làm xơ ngọn / Mỏng đuôi chuột',
            'Bấm kéo răng cưa quá nhiều lần 1 chỗ, tỉa vào tóc mảnh hoặc tỉa phạm lớp áo Veil.',
            'Cất ngay kéo tỉa! Cắt ngang sạch 1.5–2 cm phần đuôi mỏng xác để tạo lại đường đáy dày, dưỡng mềm và sấy cụp ôm.'
          ],
          [
            'Cắt phạm vùng xoáy (Mái / Đỉnh / Gáy)',
            'Cắt ngắn ngang lưng chừng chiều bung của xoáy mà chưa kiểm tra khô.',
            'Xoáy mái bung: chuyển sang rẽ ngôi lệch theo chiều xoáy hoặc ép hạ nhẹ chân; Xoáy gáy dựng: chuyển gáy gọn cao (taper) hoặc ép ôm gáy.'
          ]
        ]
      }
    }
  ],
  preparation: {
    intro: 'Khi xử lý sự cố cắt, không gian bình tĩnh và công cụ kiểm tra chính xác giúp bạn không cắt thêm lỗi mới:',
    items: [
      {
        name: 'Máy sấy khô tự nhiên & Gương đối diện + Gương soi sau gáy',
        detail: 'Sấy khô 100% theo hướng rơi tự nhiên (không kéo lược tròn) giúp nhìn thấy sự thật 100% về vết lệch hay vùng hụt.'
      },
      {
        name: 'Chỉ dùng Kéo cắt thẳng sắc (cất kéo tỉa răng cưa sang một bên)',
        detail: 'Kéo tỉa răng cưa hiếm khi sửa được lỗi hình khối và rất dễ làm mái tóc bị hụt thêm.'
      },
      {
        name: 'Sự hỗ trợ của Thợ chính / Quản lý (nếu là lỗi Mức 3 ngoài tầm xử lý của bạn)',
        detail: 'Báo nhỏ kín đáo cho thợ chính hỗ trợ sớm khi tóc còn đủ độ dài sẽ dễ cứu hơn rất nhiều so với tự sửa đến lúc hết tóc!'
      }
    ]
  },
  steps: [
    {
      title: 'Bước 1: Dừng kéo 10 giây, chỉnh lại tư thế khách và sấy khô kiểm tra thật',
      detail: 'Mời khách ngồi thẳng lưng, hai chân đặt song song trên giá. Sấy khô vùng tóc bị lỗi bằng tay không kéo căng để thấy chính xác vị trí và kích thước vùng lệch/hụt.',
      checkpoint: 'Đánh giá được chính xác sự cố thuộc Mức 1 (nhẹ), Mức 2 (trung bình) hay Mức 3 (nặng cần chuyển phom).'
    },
    {
      title: 'Bước 2: Áp dụng kỹ thuật sửa tương ứng (Mức 1–2) hoặc Trao đổi chuyển phom (Mức 3)',
      detail: 'Nếu Mức 1–2: Khóa bên chuẩn, dùng kỹ thuật Cross-check dọc/ngang cắt bỏ góc thừa từng 2–3 mm và làm mềm bằng Point cutting. Nếu Mức 3 (cần chuyển sang Bob chúi, Layer ôm mặt hay gáy gọn cao): trao đổi thẳng thắn, tích cực với khách trước khi cắt tiếp để được sự đồng thuận.',
      checkpoint: 'Khách đồng ý phương án chỉnh sửa; tuyệt đối không tự ý cắt ngắn hơn 2 cm so với thỏa thuận ban đầu mà chưa hỏi khách.'
    },
    {
      title: 'Bước 3: Kiểm tra đối xứng toàn diện từ 3 góc nhìn (Chính diện – Nghiêng – Sau gáy)',
      detail: 'Chải mượt so 2 tép đối xứng trước cằm, soi gương sau gáy kiểm tra đường viền và độ tròn của Xương chẩm, lắc nhẹ đầu kiểm tra độ chuyển động tự nhiên khi khách đi lại.',
      checkpoint: 'Không còn vết lõm hụt, ngấn bậc hay sợi dài thừa nhô ra khi tóc rơi tự nhiên.'
    },
    {
      title: 'Bước 4: Ghi chép bài học rút kinh nghiệm ngay cuối ca',
      detail: 'Ghi vào sổ tay hoặc ô Ghi chú cá nhân nguyên nhân chính xác dẫn đến lỗi hôm nay (ví dụ: quên thả lực căng qua tai phải) để tuyệt đối không lặp lại ở khách tiếp theo.',
      checkpoint: 'Biến mỗi sự cố thành một bước nâng cấp tay nghề thật sự.'
    }
  ],
  diagrams: [
    {
      src: 'assets/diagrams/bai-28-cay-quyet-dinh-su-co-cat.svg',
      title: 'Hình 28.1: Cây quyết định 3 cấp xử lý sự cố cắt & Phác đồ sửa 4 lỗi cắt kinh điển',
      caption: 'Hàng A phân định rạch ròi ngưỡng giữ phom cũ (Mức 1–2) và ngưỡng phải chuyển phom (Mức 3); Hàng B tóm tắt nguyên nhân và cách sửa an toàn cho 4 lỗi cắt gặp nhiều nhất.',
      alt: 'Sơ đồ gồm 3 mức độ lỗi cắt (nhẹ dưới 1cm, trung bình 1-2cm, nặng cần chuyển phom) ở trên và bảng 4 ô xử lý lệch hai bên, hụt góc tai, tỉa quá tay và cắt phạm xoáy khó ở dưới.'
    }
  ],
  commonMistakes: [
    {
      mistake: 'Càng thấy lệch càng bấm kéo vội vàng sửa qua sửa lại hai bên trái – phải',
      cause: 'Tâm lý hoảng sợ bị khách phát hiện dẫn đến mất điểm chuẩn cố định.',
      fix: 'Dừng lại 10 giây, đặt lược đo đối xứng trước cằm, khóa cứng 1 bên ngắn làm mốc duy nhất và chỉ gọt bên dài.'
    },
    {
      mistake: 'Dùng kéo tỉa răng cưa bấm liên tục vào vết bậc cắt lỗi để mong "mờ đi"',
      cause: 'Tưởng kéo tỉa làm tan được ngấn tầng cắt sai góc độ.',
      fix: 'Ngấn tầng chỉ xóa được bằng cắt nối hình học (Cross-check + Point cutting); kéo tỉa chỉ làm chỗ đó mỏng xơ và càng lộ bậc rõ hơn.'
    },
    {
      mistake: 'Tự ý cắt ngắn phăng đi 5–7 cm để "che lỗi" mà không hề báo trước với khách',
      cause: 'Sợ bị khách phàn nàn lúc phát hiện lỗi, nhưng việc tự ý làm ngắn tóc ngoài thỏa thuận khiến khách mất niềm tin gấp 10 lần.',
      fix: 'Minh bạch và lịch sự đề xuất phương án chuyển phom đẹp nhất ngay khi cần cắt ngắn hơn dự tính.'
    },
    {
      mistake: 'Dùng máy kẹp uốn giả ép thật kỹ che giấu vùng hụt hoặc vùng xoáy bung trước khi cho khách về',
      cause: 'Đối phó tạm thời tại salon; ngay hôm sau khách gội đầu xong sẽ lộ toàn bộ lỗi và không bao giờ quay lại.',
      fix: 'Sửa dứt điểm phom trên nền tóc sấy tay tự nhiên 100% trước khi tạo kiểu hoàn thiện.'
    }
  ]
});
