/* ==========================================================================
   Phần 6 – Chương 6 – Bài 23
   Thiết kế cắt nâng cao theo dáng mặt, chất tóc & xử lý xoáy tóc khó
   ========================================================================== */

window.registerLesson({
  id: 'bai-23',
  readTime: '15 phút đọc',
  level: 'Nâng cao',
  summary: 'Kết nối 3 hình khối cắt cơ bản (One-length, Graduation, Layer) với tư duy thiết kế theo 4 dáng mặt phổ biến tại Việt Nam (Tròn, Vuông, Dài, Trái xoan), điều chỉnh theo chất tóc và xử lý triệt để 3 vùng xoáy tóc khó (xoáy mái, xoáy đỉnh, xoáy gáy).',
  keywords: [
    'thiết kế cắt nâng cao',
    'dáng mặt',
    'mặt tròn',
    'mặt vuông',
    'mặt dài',
    'mặt trái xoan',
    'xử lý xoáy tóc',
    'cowlick',
    'whorl',
    'bò liếm',
    'xoáy gáy',
    'cân bằng thị giác'
  ],
  terms: [
    {
      term: 'Visual Balance (Nguyên lý cân bằng thị giác theo dáng mặt)',
      meaning: 'Kỹ thuật sử dụng độ phồng (Volume) để bù vào phần khuyết hẹp và dùng độ ôm/phẳng để che gọn phần rộng góc cạnh, đưa tổng thể gương mặt gần về dáng Trái xoan hài hòa.'
    },
    {
      term: 'Cowlick (Xoáy mái / Bò liếm đường viền trán)',
      meaning: 'Vùng tóc mọc chĩa dựng lên hoặc xoáy mạnh ngược chiều ở đường chân trán, rất dễ làm tách đôi mái thưa hoặc dựng bung nếu cắt quá ngắn.'
    },
    {
      term: 'Whorl / Double Crown (Xoáy đỉnh sau / Hai xoáy đỉnh)',
      meaning: 'Tâm xoáy mọc xoay tròn trên vùng đỉnh sau (Crown); nếu cắt quá ngắn hoặc tỉa sát chân sẽ lộ mảng da đầu và dựng bung mất phom.'
    },
    {
      term: 'Dry Finishing / Dry Cutting (Kỹ thuật cắt chỉnh trên tóc khô)',
      meaning: 'Cắt tinh chỉnh phom, vùng xoáy và khung mặt sau khi sấy khô hoàn toàn để nhìn thấy đúng hướng mọc thật, độ bung thật và tỷ lệ thật với gương mặt.'
    }
  ],
  objectives: [
    'Phân tích nhanh chính xác 4 dáng mặt phổ biến (Tròn, Vuông, Dài, Trái xoan) và xác định đúng vị trí cần TĂNG PHỒNG và vị trí cần CHE ÔM.',
    'Biết điều chỉnh hình khối cắt và độ cao tầng theo 3 chất tóc thực tế (tóc mảnh xẹp, tóc to thô bung phồng, tóc xoăn tự nhiên).',
    'Nhận diện và xử lý đúng kỹ thuật 3 vùng xoáy tóc khó hay gặp nhất (Xoáy mái bò liếm, Xoáy đỉnh Crown và Xoáy gáy mọc ngược).',
    'Chuyển từ tư duy "cắt giống y hệt ảnh mạng" sang tư duy "tùy biến phom ảnh mẫu sao cho hợp nhất với mặt và chất tóc thật của khách".'
  ],
  coreConcepts: [
    {
      heading: '1. Tư duy thiết kế theo 4 dáng mặt: Đưa tỷ lệ thị giác về dáng Trái xoan cân đối',
      paragraphs: [
        'Khách hàng Việt Nam thường mang một bức ảnh người mẫu Hàn Quốc/Trung Quốc tới salon và yêu cầu "cắt y hệt hình này". Người thợ giỏi không sao chép mù quáng mà biết giữ lại tinh thần kiểu tóc đó và điều chỉnh độ dài mái, điểm phồng, độ ôm để tôn nét đẹp riêng của từng dáng mặt:'
      ],
      table: {
        headers: ['Dáng mặt', 'Đặc điểm nhận diện', 'Thiết kế NÊN làm', 'Thiết kế NÊN tránh'],
        rows: [
          ['Mặt Tròn', 'Chiều dài và chiều ngang má gần bằng nhau, má bầu, cằm ngắn.', 'Tạo phồng đỉnh đầu, rẽ ngôi lệch 6/4 hoặc mái bay dài qua cằm, Layer ôm gọn 2 bên má.', 'Mái bằng dày cắt ngang trán, Bob bằng cắt ngắn đúng ngang bầu má làm mặt to hơn.'],
          ['Mặt Vuông / Góc cạnh', 'Trán rộng và hai góc xương hàm bạnh rõ nét.', 'Mái bay chữ S, Layer đuổi mềm hoặc sóng lơi che khéo 2 góc xương hàm, chia ngôi lệch.', 'Cắt One-length sắc cứng ngang đúng xương hàm hoặc rẽ ngôi giữa ép thẳng sát mặt.'],
          ['Mặt Dài / Trán cao', 'Chiều dọc dài rõ so với chiều ngang gò má, trán thường cao.', 'Mái thưa che bớt 1/3 chiều cao trán, tạo độ phồng ngang ở hai bên tai (Bob cụp, sóng ngang vai).', 'Tóc quá dài thẳng đuột không mái hoặc đánh phồng đỉnh đầu quá cao làm mặt dài thêm.'],
          ['Mặt Trái xoan', 'Tỷ lệ 3 phần (trán – mũi – cằm) cân đối, cằm thon nhẹ.', 'Phù hợp hầu hết mọi kiểu tóc từ Bob ngắn, Graduation đến Layer dài, mái thưa hay mái bay.', 'Chỉ cần lưu ý độ dày chất tóc và phong cách cá nhân, thời gian tự sấy của khách.']
        ]
      }
    },
    {
      heading: '2. Điều chỉnh kỹ thuật cắt theo chất tóc & Xử lý 3 vùng xoáy khó',
      paragraphs: [
        'Cùng một kiểu tóc đẹp trên ảnh nhưng làm trên chất tóc khác nhau phải đổi chiến lược cắt ngay từ bước đầu:'
      ],
      bullets: [
        'Tóc mảnh, mật độ thưa (dễ xẹp): Ưu tiên One-length hoặc Graduation thấp để giữ tối đa độ dày; hạn chế nâng Layer cao quá nhiều và hạn chế dùng kéo tỉa răng cưa.',
        'Tóc to thô, xoăn tự nhiên (dễ bung phồng): Tránh cắt quá ngắn ngang tai (dễ thành hình tam giác bung hai bên); dùng tầng Long Layer vừa phải kết hợp tỉa giảm khối có kiểm soát ở lớp bên trong (giữ lớp áo ngoài Veil nguyên vẹn đè êm).',
        'Xử lý Xoáy mái bò liếm (Cowlick): Tuyệt đối không cố cắt mái thưa quá ngắn; hãy tư vấn mái bay hoặc mái lệch đi thuận chiều xoáy (hoặc ép hạ nhẹ chân xoáy bằng thuốc uốn dịu nhẹ).',
        'Xử lý Xoáy đỉnh (Crown) & Xoáy gáy mọc ngược: Luôn kiểm tra hướng xoáy khi tóc KHÔ trước khi gội! Ở vùng xoáy đỉnh luôn chừa dài hơn 1.5–2 cm và không tỉa sát gốc; ở chân gáy mọc ngược thì hoặc cắt thật ngắn gọn (taper/pixie), hoặc chừa dài hẳn qua chân gáy 2 cm rồi chỉnh khô theo chiều mọc tự nhiên.'
      ],
      note: 'Nguyên tắc vàng khi gặp xoáy tóc khó: "Thuận theo chiều xoáy hoặc dùng trọng lượng độ dài để đè êm — đừng bao giờ đánh nhau trực diện với xoáy bằng cách cắt thật ngắn ngang lưng chừng!"'
    }
  ],
  preparation: {
    intro: 'Bước chẩn đoán thiết kế luôn diễn ra khi tóc khách còn KHÔ hoàn toàn trước khi đưa ra bồn gội:',
    items: [
      {
        name: 'Gương soi lớn đủ sáng nhìn rõ cả chính diện lẫn góc nghiêng 45° và 90°',
        detail: 'Nhìn góc nghiêng giúp đánh giá độ bẹt của sau đầu (Xương chẩm) và độ nhô của trán, mũi, cằm.'
      },
      {
        name: 'Lược đuôi nhọn vén kiểm tra 3 vùng xoáy (Trán – Đỉnh – Gáy) khi tóc khô',
        detail: 'Khi tóc đã gội ướt, trọng lượng nước làm xẹp xoáy khiến bạn bỏ sót xoáy bò liếm và xoáy gáy ngược.'
      },
      {
        name: 'Bộ kéo cắt sắc (cho cắt ướt + tinh chỉnh khô) & ảnh tham khảo phân tích cùng khách',
        detail: 'Chỉ trực tiếp trên gương cho khách thấy vị trí mái, điểm rơi độ dài và vùng tạo phồng trước khi cắt.'
      }
    ]
  },
  steps: [
    {
      title: 'Bước 1: Đánh giá tổng hợp "3 yếu tố vàng" trên tóc khô (Dáng mặt – Chất tóc – Vùng xoáy)',
      detail: 'Vén gọn tóc khách ra sau để quan sát chính xác đường nét dáng mặt (Tròn/Vuông/Dài/Trái xoan). Dùng tay sờ chất tóc (mảnh/to, thẳng/xoăn xù) và vạch soi cả 3 vùng xoáy (viền trán, đỉnh Crown, chân gáy).',
      checkpoint: 'Ghi nhận đầy đủ 3 yếu tố trước khi đưa khách đi gội đầu.'
    },
    {
      title: 'Bước 2: Thiết kế bản đồ hình khối & điểm điều chỉnh theo gương mặt',
      detail: 'Quyết định rõ 4 thông số: (1) Chiều dài tổng thể rơi ở đâu (tránh điểm phình rộng nhất của mặt tròn/vuông); (2) Chọn hình khối chủ đạo (One-length / Graduation / Layer); (3) Kiểu mái và vị trí đường ngôi (ngôi giữa hay ngôi lệch 6/4); (4) Mức độ tạo phồng ở đỉnh hoặc Xương chẩm.',
      checkpoint: 'Khách gật đầu đồng ý phương án điều chỉnh phù hợp riêng với gương mặt mình.'
    },
    {
      title: 'Bước 3: Thực hiện cắt khung chính & chừa an toàn tại các vùng xoáy khó',
      detail: 'Cắt sạch hình khối theo Bài 10–12; riêng tại vùng xoáy Crown chừa dài hơn 1.5–2 cm, vùng xoáy gáy/mái giảm lực căng về 0 để không bị hụt nảy khi khô.',
      checkpoint: 'Hình khối chính cân đối, chưa bị cắt phạm vào bất kỳ vùng xoáy nào.'
    },
    {
      title: 'Bước 4: Sấy khô theo thói quen hằng ngày của khách và tinh chỉnh khô (Dry Finishing)',
      detail: 'Sấy khô 100% hoàn toàn bằng tay (không cố kéo ép giả bằng lược tròn) để nhìn đúng độ bung thật của xoáy và khung mặt. Dùng mũi kéo Point cutting điều chỉnh lại độ ôm của mái bay, góc nối xương hàm và độ êm của vùng xoáy gáy.',
      checkpoint: 'Kiểu tóc tôn rõ ưu điểm gương mặt, che gọn khuyết điểm và giữ phom đẹp ngay cả khi khách tự gội sấy bằng tay ở nhà.'
    }
  ],
  diagrams: [
    {
      src: 'assets/diagrams/bai-23-thiet-ke-dang-mat-xu-ly-xoay.svg',
      title: 'Hình 23.1: Bản đồ thiết kế cân bằng thị giác 4 dáng mặt & Kỹ thuật xử lý 3 vùng xoáy khó',
      caption: 'Hàng A chỉ rõ vùng cần tạo phồng, vùng cần ôm che và điều cần tránh cho 4 dáng mặt; Hàng B tóm tắt cách xử lý thực tế cho Xoáy mái bò liếm, Xoáy đỉnh và Xoáy gáy mọc ngược.',
      alt: 'Sơ đồ gồm 4 khung minh họa dáng mặt Tròn, Vuông, Dài, Trái xoan kèm mũi tên tạo phồng/che gọn và 3 khung hướng dẫn xử lý xoáy mái, xoáy đỉnh Crown và xoáy gáy.'
    }
  ],
  commonMistakes: [
    {
      mistake: 'Đưa khách đi gội đầu ngay lập tức mà chưa soi xoáy mái và dáng mặt khi tóc khô',
      cause: 'Thói quen làm theo dây chuyền máy móc, bỏ qua bước chẩn đoán khô 2 phút ở ghế.',
      fix: 'Tạo quy tắc bắt buộc: MỌI ca cắt thiết kế đều phải đứng trước gương kiểm tra dáng mặt, đường ngôi tự nhiên và 3 vùng xoáy khi tóc còn khô trước khi gội.'
    },
    {
      mistake: 'Cắt y hệt ảnh mẫu trên mạng cho khách mặt tròn hoặc tóc mỏng thưa mà không tùy biến',
      cause: 'Ngại giải thích hoặc chưa đủ tự tin tư vấn điều chỉnh độ dài mái và độ dày tầng.',
      fix: 'Giải thích chân thành và tích cực: "Mẫu này cắt tầng rất đẹp, với khuôn mặt chị em điều chỉnh mái bay dài hơn xuống cằm 2 cm và giữ đuôi dày hơn một chút sẽ giúp mặt thon gọn và tóc bồng bềnh hơn nhiều".'
    },
    {
      mistake: 'Dùng kéo tỉa răng cưa bấm vào vùng xoáy đỉnh để mong tóc "xẹp xuống"',
      cause: 'Hiểu ngược nguyên lý trọng lượng — càng tỉa mỏng sát xoáy, các sợi ngắn mọc ra càng mất trọng lượng và chĩa dựng đứng mạnh hơn.',
      fix: 'Không bao giờ tỉa sát vùng xoáy Crown; giữ đủ độ dài và độ dày tự nhiên để trọng lực kéo sợi tóc nằm xuôi theo phom đầu.'
    },
    {
      mistake: 'Tạo kiểu quá cầu kỳ bằng máy uốn giả sau khi cắt để che giấu lỗi xoáy bung',
      cause: 'Muốn khách hài lòng ngay tại salon mà quên rằng về nhà khách không biết tự kẹp máy.',
      fix: 'Kiểm tra và tinh chỉnh hoàn thiện trên nền tóc sấy khô bằng tay 100% trước — đảm bảo không cần máy giả phom tóc vẫn đã ôm đẹp, tự nhiên.'
    }
  ]
});
