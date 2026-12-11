/* ==========================================================================
   Phần 9 – Chương 9 – Bài 36
   Tư duy chủ — Quản trị vận hành, giá trị dịch vụ & xây dựng hệ thống salon
   ========================================================================== */

window.registerLesson({
  id: 'bai-36',
  readTime: '15 phút đọc',
  level: 'Nâng cao',
  summary: 'Chuẩn bị nền tảng Tư duy Chủ salon thực tế trước khi mở tiệm hoặc quản lý đội ngũ: thoát khỏi bẫy "Thợ làm chủ", xây dựng 4 trụ cột hệ thống vận hành (Quy trình SOP, Quản trị tài chính – định giá theo giá trị, Đào tạo nhân sự kế cận và Thương hiệu đồng nhất).',
  keywords: [
    'tư duy chủ',
    'mở salon tóc',
    'quản trị vận hành',
    'hệ thống salon',
    'quy trình SOP',
    'định giá dịch vụ',
    'chi phí cố định',
    'chi phí biến đổi',
    'quản trị nhân sự',
    'thương hiệu salon'
  ],
  terms: [
    {
      term: 'SOP — Standard Operating Procedure (Quy trình vận hành tiêu chuẩn)',
      meaning: 'Bộ tài liệu quy định rõ từng bước chuẩn từ đón khách, tư vấn, pha thuốc, bảo hành đến vệ sinh mở/đóng ca giúp mọi nhân sự làm đồng đều một chất lượng.'
    },
    {
      term: 'Fixed Costs vs. Variable Costs (Chi phí cố định & Chi phí biến đổi)',
      meaning: 'Chi phí cố định phát sinh hằng tháng bất kể có khách hay không (tiền nhà, lương cứng, điện nước, khấu hao); Chi phí biến đổi tăng theo lượt khách (hóa chất, hoa hồng thợ, khăn giấy).'
    },
    {
      term: 'Value-based Pricing (Định giá theo giá trị mang lại)',
      meaning: 'Cách xây dựng bảng giá dựa trên tổng chi phí thật + tay nghề + trải nghiệm dịch vụ + bảo hành thay vì chạy đua giảm giá rẻ hơn tiệm đối thủ dẫn tới lỗ hoặc phải cắt giảm chất lượng thuốc.'
    },
    {
      term: 'CRM — Customer Relationship Management (Quản trị dữ liệu khách hàng)',
      meaning: 'Hệ thống lưu trữ thông tin, lịch sử dịch vụ, công thức làm tóc và lịch hẹn định kỳ của toàn bộ khách hàng thuộc salon để chăm sóc chủ động và tăng tỷ lệ quay lại.'
    }
  ],
  objectives: [
    'Nhận diện rõ sự khác biệt căn bản giữa mô hình "Thợ tự mở tiệm" (phụ thuộc hoàn toàn vào sức của 1 người chủ) và mô hình "Chủ xây hệ thống" (vận hành ổn định và nhân rộng được).',
    'Nắm vững 4 trụ cột quản trị cốt lõi của một salon chuyên nghiệp tại Việt Nam: Quy trình chuẩn (SOP), Tài chính & định giá thật, Nhân sự & đào tạo kế cận, và Thương hiệu trải nghiệm.',
    'Biết cách bóc tách cơ cấu chi phí cố định – chi phí biến đổi – định mức hóa chất để tránh "bẫy cạnh tranh giá rẻ" khiến salon đông khách nhưng cuối tháng không có lợi nhuận.',
    'Xác định đúng thời điểm chín muồi và các năng lực quản trị cần rèn trước khi quyết định đầu tư mở salon riêng.'
  ],
  coreConcepts: [
    {
      heading: '1. Cú sốc lớn nhất khi thợ giỏi ra mở tiệm: "Giỏi làm tóc KHÔNG tự động đồng nghĩa với giỏi làm chủ"',
      paragraphs: [
        'Rất nhiều thợ chính cắt rất đẹp, rất đông khách khi đi làm thuê, nhưng sau khi vay vốn mở salon riêng được 6–12 tháng lại rơi vào kiệt sức hoặc phải sang tiệm. Nguyên nhân phổ biến là họ vẫn giữ nguyên 100% Tư duy Thợ khi ngồi trên ghế Chủ: tự tay làm hết khách từ sáng tới khuya, không biết tính chi phí khấu hao/định mức thuốc, không có quy trình đào tạo nên nhân viên làm ẩu mất khách, và thấy đối thủ giảm giá 50% cũng vội vàng giảm giá theo.',
        'Khi làm chủ, công việc chính của bạn không còn chỉ là "cắt đẹp hơn tất cả nhân viên", mà là xây dựng một HỆ THỐNG sao cho đội ngũ có thể mang lại chất lượng dịch vụ đồng đều, khách hàng an tâm quay lại và dòng tiền vận hành khỏe mạnh.'
      ],
      note: 'Nguyên tắc tài chính sống còn: Không bao giờ mở salon khi chưa có quỹ dự phòng vận hành tối thiểu 4–6 tháng chi phí cố định (tiền thuê nhà + lương cứng + điện nước) — vì giai đoạn đầu xây tệp khách luôn cần thời gian tích lũy!'
    },
    {
      heading: '2. Bốn trụ cột xây dựng hệ thống Salon vận hành bền vững tại Việt Nam',
      paragraphs: [
        'Một salon dù nhỏ (3–4 ghế) hay lớn (15–20 ghế) đều đứng vững trên đúng 4 trụ cột quản trị sau:'
      ],
      table: {
        headers: ['Trụ cột quản trị', 'Nội dung cụ thể cần xây dựng', 'Sai lầm phổ biến cần tránh'],
        rows: [
          [
            '1. Quy trình chuẩn (SOP)',
            'Viết rõ chuẩn 5S đầu/cuối ca, kịch bản đón tiếp – tư vấn 5 bước, chuẩn cân thuốc, chính sách bảo hành 7–14 ngày và lịch đặt hẹn (Booking).',
            'Vận hành bằng trí nhớ và "nhắc miệng tùy hứng" → mỗi nhân viên làm một kiểu, vắng chủ là lộn xộn.'
          ],
          [
            '2. Tài chính & Định giá',
            'Tính đủ chi phí cố định + chi phí thuốc thực tế (mục tiêu giá vốn hóa chất thường 10–15% doanh thu) + hoa hồng + quỹ tái đầu tư rồi mới lập bảng giá theo giá trị.',
            'Trộn lẫn tiền túi cá nhân với doanh thu tiệm; chạy đua khuyến mãi giá rẻ bất chấp dẫn tới dùng thuốc kém chất lượng.'
          ],
          [
            '3. Nhân sự & Đào tạo kế cận',
            'Lộ trình lên bậc rõ ràng (Thợ phụ mới → Cứng → Thợ chính), buổi đào tạo nội bộ 1 lần/tuần đồng bộ kỹ thuật (dùng chính giáo trình này!), thưởng minh bạch theo doanh thu & tỷ lệ khách quay lại.',
            'Giấu nghề vì sợ thợ giỏi nghỉ ra mở tiệm; trả lương mập mờ không rõ tiêu chí thăng tiến.'
          ],
          [
            '4. Giá trị & Thương hiệu (CRM)',
            'Xác định rõ phân khúc khách phục vụ, lưu dữ liệu CRM, chăm sóc hậu mãi tự động, chụp ảnh kết quả thật – minh bạch giá ngay trên fanpage/tại quầy.',
            'Đổ tiền chạy quảng cáo ảnh mạng ảo trong khi trải nghiệm tại tiệm bẩn, chờ lâu và tư vấn ép mua gói.'
          ]
        ]
      }
    }
  ],
  preparation: {
    intro: 'Ngay cả khi bạn đang là học viên hoặc thợ chính chưa có ý định mở tiệm ngay, chuẩn bị sẵn 3 thói quen quản trị sau sẽ giúp bạn bứt phá rất nhanh:',
    items: [
      {
        name: 'Tập tính định mức tiêu hao hóa chất trên từng đầu tóc thực tế',
        detail: 'Biết rõ 1 ca uốn sóng lơi dài hoặc 1 ca nhuộm Level 6 tốn chính xác bao nhiêu gam thuốc và bao nhiêu tiền vốn hóa chất.'
      },
      {
        name: 'Bộ tài liệu đào tạo nội bộ chuẩn (như trọn bộ 39 bài giáo trình này)',
        detail: 'Là nền tảng có sẵn để sau này bạn đào tạo thợ phụ và đồng bộ tay nghề cho cả đội ngũ một cách bài bản.'
      },
      {
        name: 'Bảng kế hoạch tài chính tối giản (Doanh thu – Chi phí cố định – Chi phí biến đổi – Lợi nhuận ròng)',
        detail: 'Làm quen với các con số cơ bản trước khi bỏ vốn đầu tư mặt bằng và thiết bị.'
      }
    ]
  },
  steps: [
    {
      title: 'Bước 1: Chuẩn hóa quy trình vận hành (SOP) từ những việc nhỏ nhất ngay từ ngày đầu',
      detail: 'Ban hành checklist mở ca/đóng ca 5S, bảng giá niêm yết công khai, quy trình tư vấn 5 bước, chuẩn bảo hành minh bạch và quy tắc cân thuốc ghi sổ kho mỗi ca. Quy trình viết ngắn gọn 1 trang giấy để mọi nhân sự đều đọc hiểu và làm đúng.',
      checkpoint: 'Khi bạn vắng mặt 1 ngày, salon vẫn đón khách, làm dịch vụ, vệ sinh và thu chi trật tự đúng chuẩn.'
    },
    {
      title: 'Bước 2: Thiết lập kỷ luật tài chính minh bạch và kiểm soát định mức kho thuốc',
      detail: 'Tách riêng hoàn toàn tài khoản thu chi của salon khỏi ví cá nhân. Ghi chép doanh thu – chi phí hằng ngày, kiểm kho hóa chất hằng tuần để chống thất thoát/hết hạn và định giá dịch vụ dựa trên giá trị thật (đảm bảo có biên lợi nhuận lành mạnh để chi trả xứng đáng cho nhân sự và dùng sản phẩm tốt).',
      checkpoint: 'Cuối mỗi tháng nắm rõ trong 5 phút: Tổng thu, tổng chi cố định, % chi phí hóa chất và lợi nhuận ròng thực tế.'
    },
    {
      title: 'Bước 3: Xây lịch đào tạo nội bộ hằng tuần và cơ chế giữ người bằng sự phát triển',
      detail: 'Duy trì 1 buổi sinh hoạt chuyên môn cố định mỗi tuần (60–90 phút): ôn lại 1 bài nền tảng, rút kinh nghiệm các ca sự cố trong tuần và cho thợ phụ thi lên bậc theo mốc Check-point minh bạch. Gắn thưởng của thợ chính với cả doanh thu lẫn tỷ lệ khách quay lại để cả đội ngũ cùng hướng về chất lượng.',
      checkpoint: 'Nhân sự thấy rõ tương lai phát triển nghề nghiệp tại salon, chủ động hỗ trợ nhau và giảm mạnh tỷ lệ nghỉ việc.'
    },
    {
      title: 'Bước 4: Vận hành hệ thống chăm sóc khách hàng (CRM) và xây uy tín từ trải nghiệm thật',
      detail: 'Lưu đủ hồ sơ công thức mọi khách hàng của salon, duy trì tin nhắn hỏi thăm sau 5–7 ngày, xử lý mọi phản hồi chưa hài lòng theo quy trình L.A.S.T và truyền thông bằng hình ảnh mái tóc thật, kiến thức chăm sóc tóc hữu ích cho khách.',
      checkpoint: 'Doanh thu ổn định chủ yếu từ khách hàng quay lại và khách được bạn bè giới thiệu, không bị lệ thuộc vào khuyến mãi giảm giá sâu.'
    }
  ],
  diagrams: [
    {
      src: 'assets/diagrams/bai-36-tu-duy-chu-he-thong-salon.svg',
      title: 'Hình 36.1: Chuyển dịch từ "Thợ làm chủ" sang "Chủ xây hệ thống" & 4 trụ cột quản trị salon bền vững',
      caption: 'Hàng trên chỉ rõ sự khác biệt giữa tiệm phụ thuộc 1 cá nhân và tiệm có hệ thống chuẩn; 4 cột phía dưới tóm tắt trọn vẹn 4 trụ cột quản trị (SOP, Tài chính, Nhân sự, Thương hiệu).',
      alt: 'Sơ đồ gồm khung so sánh Bẫy Thợ làm chủ với Mô hình Chủ xây hệ thống ở trên và 4 trụ cột Quy trình SOP, Tài chính Định giá, Nhân sự Đào tạo, Giá trị Thương hiệu ở dưới.'
    }
  ],
  commonMistakes: [
    {
      mistake: 'Dồn hết 100% tiền tiết kiệm vào trang trí nội thất thật hoành tráng nhưng cạn sạch vốn lưu động sau 2 tháng',
      cause: 'Chưa lập bảng dự toán tài chính và bỏ qua quỹ dự phòng 4–6 tháng chi phí cố định.',
      fix: 'Phân bổ vốn thông minh: thiết kế không gian sạch sẽ, ánh sáng chuẩn, ghế bồn bền đẹp vừa tầm vốn và LUÔN giữ lại quỹ dự phòng vận hành tối thiểu 4–6 tháng.'
    },
    {
      mistake: 'Sợ dạy hết nghề cho nhân viên vì lo họ giỏi rồi sẽ nghỉ ra mở tiệm cạnh tranh',
      cause: 'Tư duy giữ nghề cũ kỹ khiến nhân viên mãi làm yếu, chất lượng salon kém và chính những người giỏi nhất lại càng muốn rời đi sớm.',
      fix: 'Đào tạo bài bản để đội ngũ giỏi đồng đều, xây văn hóa tôn trọng và cơ chế chia sẻ thu nhập công bằng (thậm chí cơ hội đồng hành cổ phần/quản lý chi nhánh về sau).'
    },
    {
      mistake: 'Cuốn vào vòng xoáy "giảm giá sốc 199k uốn nhuộm trọn gói" để kéo khách lạ',
      cause: 'Không tự tin vào giá trị chuyên môn và dịch vụ của salon mình.',
      fix: 'Giá quá rẻ buộc phải cắt giảm chất lượng thuốc hoặc làm vội ẩu → mất hết khách chất lượng và không có lợi nhuận. Hãy tập trung nâng chất lượng tư vấn, sản phẩm chuẩn và hậu mãi để khách sẵn sàng trả đúng giá trị.'
    },
    {
      mistake: 'Tự mình làm tất cả mọi việc mà không bao giờ ghi chép quy trình hay bàn giao dần cho quản lý/thợ cứng',
      cause: 'Tâm lý "tự mình làm mới yên tâm" khiến chủ tiệm kiệt sức, không còn thời gian nhìn chiến lược, chăm sóc khách lớn và đào tạo đội ngũ.',
      fix: 'Chuẩn hóa từng khâu thành SOP rõ ràng, giao việc kèm điểm kiểm soát (Check-point) để từng bước xây dựng đội ngũ tự vận hành vững vàng.'
    }
  ]
});
