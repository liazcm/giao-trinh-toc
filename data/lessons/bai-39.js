/* ============================================================================
 * BÀI 39: THANG ĐIỂM ĐÁNH GIÁ, TIÊU CHÍ ĐẠT CHUẨN & LỘ TRÌNH THĂNG CẤP
 * Tuân thủ chuẩn AGENTS.md — 6 mục nội dung chính + mục Ghi chú cá nhân tự động
 * ========================================================================== */

window.registerLesson({
  id: 'bai-39',
  readTime: '17 phút đọc',
  level: 'Nâng cao',
  summary:
    'Hệ thống thang chấm 100 điểm minh bạch theo 4 nhóm tiêu chí (Kỹ thuật, An toàn – 5S, Quy trình – Tốc độ, Tác phong – Thái độ), 4 lỗi điểm liệt bắt buộc tránh và lộ trình xét thăng cấp rõ ràng từ Học viên lên Thợ phụ – Thợ chính.',
  keywords: [
    'thang điểm đánh giá',
    'rubric',
    'tiêu chí đạt chuẩn',
    'lỗi điểm liệt',
    'auto-fail',
    'lộ trình thăng cấp',
    'xét bậc thợ',
    'học viên lên thợ chính'
  ],
  terms: [
    {
      term: 'Rubric (Bảng tiêu chí chấm điểm định lượng)',
      meaning: 'Bảng quy đổi rõ ràng từng hạng mục thành điểm số cụ thể (tổng 100 điểm) để giám khảo chấm công bằng theo chuẩn mực, không chấm theo cảm tính hay thiên vị.'
    },
    {
      term: 'Auto-Fail / Critical Error (Lỗi điểm liệt an toàn & đạo đức)',
      meaning: 'Lỗi nghiêm trọng đe dọa trực tiếp đến an toàn da đầu/mái tóc khách hàng hoặc đạo đức làm nghề; hễ mắc phải là tự động "Chưa đạt" ngay lập tức bất kể tổng điểm các phần khác cao đến đâu.'
    },
    {
      term: 'Competency Ladder (Lộ trình thăng cấp theo năng lực)',
      meaning: 'Hệ thống phân bậc nghề nghiệp (Học viên → Thợ phụ cứng → Thợ chính nền tảng → Thợ chính thiết kế/Quản lý) dựa trên điểm thi thực tế và độ ổn định trên khách thật chứ không dựa vào thâm niên ngồi chờ.'
    },
    {
      term: 'Calibration / Feedback Loop (Vòng phản hồi hiệu chỉnh tay nghề)',
      meaning: 'Buổi đối chiếu bảng điểm giữa giám khảo và người thi ngay sau kỳ kiểm tra để chốt rõ 2–3 lỗi cần sửa trong 14–30 ngày tiếp theo trước khi tái đánh giá.'
    }
  ],
  objectives: [
    'Hiểu rõ bảng tiêu chí chấm điểm 100 điểm (Rubric) gồm 4 trụ cột: Kỹ thuật (40đ), An toàn – 5S (25đ), Quy trình – Tốc độ (20đ) và Tác phong – Thái độ (15đ).',
    'Nhận diện chính xác 4 lỗi điểm liệt (Auto-Fail) và 3 phân ngưỡng kết quả (≥ 85 Giỏi/Thăng bậc, 70–84 Đạt cơ bản, < 70 Chưa đạt).',
    'Nắm được lộ trình thăng cấp 4 bậc minh bạch từ Học viên mới lên Thợ phụ cứng, Thợ chính nền tảng và Thợ chính thiết kế/Quản lý gắn liền với điểm kiểm tra thực tế.',
    'Biết cách sử dụng bảng điểm sau mỗi kỳ thi để tự lập kế hoạch rèn luyện 14–30 ngày và tổ chức chấm tay nghề công bằng khi đảm nhận vai trò thợ chính/chủ salon.'
  ],
  coreConcepts: [
    {
      heading: '1. Thang điểm đánh giá 100 điểm theo 4 trụ cột (Rubric chuẩn salon)',
      paragraphs: [
        'Một sai lầm phổ biến ở nhiều tiệm tóc nhỏ là đánh giá học viên kiểu cảm tính ("thấy cũng ổn", "nhìn chưa ưng mắt") khiến người học không biết mình yếu ở đâu để sửa, còn người dạy thì khó quyết định khi nào nên giao khách thật. Bảng tiêu chí chấm điểm định lượng (Rubric — quy đổi rõ từng nhóm năng lực thành thang 100 điểm) giúp cả người học lẫn chủ salon nhìn chung một thước đo minh bạch.',
        'Trọng số được thiết kế sát thực tế salon Việt Nam: kỹ thuật đẹp là cốt lõi (40%), nhưng An toàn – Vệ sinh (25%), Quy trình – Tốc độ (20%) và Thái độ – Giao tiếp (15%) chiếm tới 60% tổng điểm vì một người thợ cắt đẹp nhưng làm bỏng khách, quá chậm hoặc thái độ kém vẫn không thể đứng ghế độc lập.'
      ],
      table: {
        headers: ['Trụ cột đánh giá', 'Điểm tối đa', 'Tiêu chí chấm điểm cụ thể tại ghế'],
        rows: [
          ['1. Kỹ thuật & Kết quả đầu ra', '40 điểm', 'Đúng góc nâng/hình khối, đối xứng trái – phải ≤ 3 mm (cắt); đúng mềm hóa, sóng đều/thẳng mượt (uốn – duỗi); lên đúng tông, đều màu không rực chân (nhuộm); tóc mềm tơi không bết (phục hồi).'],
          ['2. An toàn – Vệ sinh 5S & Bảo vệ tóc/da', '25 điểm', 'Đọc đúng chất tóc & bệnh lý da đầu; choàng bảo vệ kín cổ/áo; chừa chân thuốc chuẩn 1,5 cm; dùng găng tay & nhiệt độ an toàn; dọn trạm sạch chuẩn 5S sau khi xong.'],
          ['3. Quy trình – Kỷ luật & Tốc độ', '20 điểm', 'Đi đúng thứ tự từng bước, không bỏ tắt; giữ tư thế đứng chuẩn công thái học (Ergonomics); hoàn thành đúng khung thời gian chuẩn tham khảo (Benchmark Time).'],
          ['4. Tác phong – Giao tiếp & Thái độ', '15 điểm', 'Trang phục – móng tay – mùi cơ thể sạch gọn; đón tiếp lễ phép, chủ động hỏi cảm giác khách; tư vấn & báo giá trung thực; tiếp thu góp ý cầu thị, không đổ lỗi.']
        ]
      }
    },
    {
      heading: '2. Phân ngưỡng Đạt / Chưa đạt & 4 lỗi Điểm liệt (Auto-Fail)',
      paragraphs: [
        'Không phải cứ cộng tổng được 70 điểm là mặc nhiên được lên làm khách thật. Hệ thống đánh giá chuyên nghiệp luôn đi kèm cơ chế Lỗi điểm liệt (Auto-Fail — chỉ cần vi phạm 1 trong 4 ranh giới đỏ dưới đây là tự động tính "Chưa đạt" ngay lập tức để bảo vệ khách hàng và uy tín salon).'
      ],
      table: {
        headers: ['Mức điểm / Trạng thái', 'Xếp loại', 'Quyết định & Hành động tiếp theo'],
        rows: [
          ['85 – 100 điểm (và 0 lỗi điểm liệt)', 'ĐẠT GIỎI — Đủ chuẩn thăng bậc', 'Chính thức vượt trạm, đủ điều kiện xét nâng bậc lương/chức danh hoặc mở quyền đứng làm độc lập trên khách thật ở hạng mục đã thi.'],
          ['70 – 84 điểm (và 0 lỗi điểm liệt)', 'ĐẠT CƠ BẢN — Cần tinh chỉnh', 'Hiểu việc nhưng còn chậm giờ hoặc lỗi hoàn thiện nhỏ. Được thực hành dưới sự giám sát của thợ chính và thi lại sau 14 ngày để lấy mốc ≥ 85đ.'],
          ['Dưới 70 điểm', 'CHƯA ĐẠT — Bắt buộc rèn lại', 'Chưa cấp phép chạm khách thật ở hạng mục này. Khoanh đúng 2 trụ cột điểm thấp nhất để luyện tập 1–1 trên đầu ma-nơ-canh/mẫu trong 14–30 ngày rồi thi lại.'],
          ['Mắc ≥ 1 Lỗi điểm liệt (Auto-Fail)', 'KHÔNG ĐẠT TRỰC TIẾP', 'Dừng đánh giá ở hạng mục đó, bắt buộc học lại bài nguyên tắc an toàn/đạo đức liên quan trước khi được đăng ký đợt thi kế tiếp.']
        ]
      },
      bullets: [
        'Điểm liệt 1 (An toàn cấu trúc tóc): Cố tình chạy thuốc uốn/duỗi kiềm mạnh hoặc bột tẩy trên tóc hư tổn Cấp 4–5 gây mềm nhũn, đứt gãy nặng mà không dừng lại hoặc không test sợi tóc.',
        'Điểm liệt 2 (An toàn cơ thể & da đầu): Làm hóa chất trên da đầu có vết thương hở/nấm lở; để thuốc số 1 hoặc bột tẩy dính da đầu gây rát bỏng mà không xả mát sơ cứu ngay; thao tác kéo bất cẩn gây xước da khách.',
        'Điểm liệt 3 (Trung thực nghề nghiệp): Báo giá mập mờ rồi thu thêm phí không thỏa thuận; cố tình giấu lỗi khi làm hỏng/sập màu hoặc đổ lỗi cho chất tóc/khách hàng.',
        'Điểm liệt 4 (Kỷ luật & Thái độ): Thiếu tôn trọng khách hàng/đồng nghiệp, tranh cãi to tiếng trên sàn salon hoặc tự ý bỏ dở bài thi giữa chừng.'
      ],
      note: 'Một người thợ đạt 86 điểm ở kỹ thuật nhưng bỏ quên an toàn da đầu nguy hiểm hơn rất nhiều so với người mới đạt 75 điểm nhưng cực kỳ cẩn thận và trung thực.'
    },
    {
      heading: '3. Lộ trình thăng cấp 4 bậc theo năng lực (Competency Ladder)',
      paragraphs: [
        'Lộ trình thăng cấp theo năng lực (Competency Ladder — thăng bậc dựa trên điểm thi thật và kết quả thực tế chứ không tính theo số tháng ngồi chờ) giúp học viên mới nhìn thấy rõ đích đến của từng giai đoạn và biết chính xác mình cần vượt qua bài thi nào để tăng thu nhập.'
      ],
      table: {
        headers: ['Cấp bậc nghề', 'Thời gian gợi ý', 'Điều kiện thi đạt để lên bậc', 'Phạm vi công việc & Quyền hạn tại salon'],
        rows: [
          ['Bậc 1: Học viên mới (Apprentice)', 'Tháng 1 – 3', 'Hoàn thành Phần 1–2 giáo trình; học tốt chia khu, vệ sinh 5S và quan sát quy trình.', 'Chưa làm độc lập trên khách; thực hành chủ yếu trên đầu ma-nơ-canh và phụ chuẩn bị khăn, pha đồ dưới giám sát.'],
          ['Bậc 2: Thợ phụ cứng (Senior Assistant)', 'Tháng 4 – 9', 'Lý thuyết Phần 1–5 ≥ 80đ; Thực hành Trạm 1–2 ≥ 85đ và thao tác phụ trợ Trạm 4–6 ≥ 80đ (0 điểm liệt).', 'Độc lập đón tiếp, choàng bảo vệ, gội – massage – xả hóa chất, sấy khô cơ bản, hỗ trợ vào thuốc và hấp phục hồi chuẩn.'],
          ['Bậc 3: Thợ chính nền tảng (Junior Stylist)', 'Tháng 10 – 18', 'Lý thuyết tổng hợp Bài 37 ≥ 85đ; vượt qua CẢ 6 trạm thi Bài 38 đạt ≥ 85đ/trạm (0 điểm liệt).', 'Đứng ghế độc lập toàn bộ dịch vụ cắt cơ bản, uốn – duỗi – nhuộm một màu/phủ bạc, hấp phục hồi và tư vấn khách hàng.'],
          ['Bậc 4: Thợ chính thiết kế / Quản lý đào tạo', 'Từ năm 2 trở đi', 'Làm chủ Phần 6–9 (xử lý sự cố, phục hồi chuyên sâu, tư duy chủ); tỷ lệ khách quay lại ≥ 65%; kèm được học viên mới.', 'Thiết kế kiểu nâng cao theo dáng mặt, xử lý ca màu/hư tổn phức tạp, chấm thi nội bộ và vận hành quy trình đội ngũ.']
        ]
      }
    }
  ],
  preparation: {
    intro: 'Dù bạn đang là học viên tự chấm mình hay là thợ chính/chủ salon tổ chức kỳ xét bậc định kỳ, hãy chuẩn bị sẵn bộ công cụ đánh giá công bằng trước buổi chấm.',
    items: [
      {
        name: 'Phiếu chấm Rubric in sẵn (1 phiếu / 1 trạm thi)',
        detail: 'Ghi sẵn 4 cột điểm (40 – 25 – 20 – 15), ô tick 4 lỗi điểm liệt và ô ghi nhận xét cụ thể (điểm mạnh + 2 điểm cần sửa).'
      },
      {
        name: 'Sổ nhật ký tiến bộ cá nhân (hoặc mục Ghi chú trên web)',
        detail: 'Lưu lại ngày thi, điểm từng lần thi của Lý thuyết (Bài 37) và từng trạm Thực hành (Bài 38) để thấy rõ đường cong tiến bộ qua từng tháng.'
      },
      {
        name: 'Thước đo & Gương cầm tay kiểm tra đối xứng',
        detail: 'Dùng để đo thực tế sai số đường cắt trái – phải, khoảng cách chừa chân thuốc và soi viền gáy/mang tai bằng con số cụ thể thay vì ước lượng bằng mắt.'
      },
      {
        name: 'Lịch chấm định kỳ cố định (mỗi 30 hoặc 60 ngày)',
        detail: 'Thông báo trước ít nhất 14 ngày để người học có mục tiêu ôn luyện rõ ràng, giảm tâm lý bị động hoặc sợ thi.'
      }
    ]
  },
  steps: [
    {
      title: 'Bước 1: Chấm riêng từng trụ cột ngay trong và sau khi hoàn thành trạm thi',
      detail: 'Ghi điểm thực tế ngay lúc quan sát (không đợi cuối ngày mới nhớ lại chấm): kiểm tra An toàn – Quy trình trong lúc thí sinh thao tác, sau đó chấm Kỹ thuật trên sản phẩm đã sấy khô tự nhiên và chấm Tác phong – 5S ở 3 phút cuối.',
      checkpoint: 'Có đủ 4 con số điểm thành phần cộng lại chính xác trên thang 100 điểm.'
    },
    {
      title: 'Bước 2: Soát cổng 4 lỗi Điểm liệt trước khi công bố xếp loại',
      detail: 'Đối chiếu toàn bộ quá trình thi với 4 lỗi điểm liệt. Nếu có vi phạm, khoanh đỏ rõ ràng tình huống cụ thể đã xảy ra và giải thích hậu quả nếu đó là khách hàng trả tiền thật.',
      checkpoint: 'Xác nhận rõ ràng trạng thái: 0 lỗi điểm liệt (xét theo tổng điểm) hay Có lỗi điểm liệt (Chưa đạt trực tiếp).'
    },
    {
      title: 'Bước 3: Tổ chức buổi phản hồi 1–1 trong 10 phút (Feedback Loop)',
      detail: 'Áp dụng công thức phản hồi tôn trọng: nêu trước 2 điểm thí sinh đã làm tốt → chỉ rõ 2–3 lỗi cần sửa kèm cách làm đúng (thị phạm trực tiếp nếu cần) → hỏi lại thí sinh xem đã hiểu nguyên nhân gốc chưa.',
      checkpoint: 'Thí sinh tự nhắc lại được chính xác 2 điểm yếu của mình mà không cảm thấy bị chê bai cá nhân.'
    },
    {
      title: 'Bước 4: Lập kế hoạch luyện tập 14–30 ngày cho các hạng mục dưới 85 điểm',
      detail: 'Với mọi trạm dưới 85 điểm, chuyển thành bài tập cụ thể theo ngày (ví dụ: chia 6 khu bấm giờ 5 lần/ngày trong 7 ngày; luyện vào thuốc giả lập bằng dầu xả cách chân 1,5 cm trên đầu canh 10 lần trước ngày thi lại).',
      checkpoint: 'Có ngày hẹn thi lại cụ thể và chỉ tiêu đo lường rõ ràng (thời gian, độ sai số mm, điểm mục tiêu).'
    },
    {
      title: 'Bước 5: Xác nhận thăng bậc & cập nhật quyền hạn dịch vụ minh bạch',
      detail: 'Khi người học đạt đủ điều kiện cả Lý thuyết lẫn 6 trạm Thực hành ở mốc ≥ 85 điểm (0 điểm liệt), chính thức ghi nhận thăng bậc, cập nhật bảng phân công quyền làm dịch vụ và lộ trình phát triển lên bậc tiếp theo.',
      checkpoint: 'Kết quả thăng cấp công khai, công bằng, tạo động lực học nghề bền vững cho cả đội ngũ salon.'
    }
  ],
  diagrams: [
    {
      src: 'assets/diagrams/bai-39-thang-diem-thang-cap.svg',
      title: 'Hình 39.1: Thang chấm điểm 100 điểm (4 trụ cột), cổng Điểm liệt & Lộ trình thăng cấp 4 bậc',
      caption: 'Phần trên thể hiện tỷ trọng 4 trụ cột của thang 100 điểm (40 – 25 – 20 – 15) cùng bảng ngưỡng Đạt/Chưa đạt và 4 lỗi Điểm liệt. Phần dưới là nấc thang 4 bậc từ Học viên lên Thợ chính thiết kế gắn với mốc điểm thi cụ thể.',
      alt: 'Sơ đồ thang điểm Rubric 100 điểm gồm 4 nhóm tiêu chí Kỹ thuật 40đ, An toàn 5S 25đ, Quy trình Tốc độ 20đ, Tác phong 15đ, khung 4 lỗi điểm liệt và lộ trình thăng cấp 4 bậc nghề tóc.'
    }
  ],
  commonMistakes: [
    {
      mistake: 'Chấm điểm cảm tính theo kiểu "thấy quý thì cho qua, không thích thì đánh trượt"',
      cause: 'Không dùng phiếu Rubric 4 trụ cột mà chỉ nhìn lướt tổng thể mái tóc cuối buổi.',
      fix: 'Luôn chấm bằng phiếu 4 trụ cột có thước đo (mm, giây, gam, cấp độ hư tổn) và công khai bảng tiêu chí cho học viên biết trước ngày thi ít nhất 2 tuần.'
    },
    {
      mistake: 'Học viên chỉ chăm luyện cho đủ 70 điểm "qua môn" chứ không hướng tới chuẩn 85+ điểm',
      cause: 'Nghĩ rằng qua ngưỡng cơ bản là đã xong việc, nhưng khi ra làm khách thật áp lực đông khách sẽ làm phong độ tụt xuống 10–15%.',
      fix: 'Lấy mốc ≥ 85 điểm trong phòng thi làm chuẩn tối thiểu để khi gặp khách thật, tâm lý và tay nghề vẫn giữ vững trên mức an toàn tuyệt đối.'
    },
    {
      mistake: 'Nương tay bỏ qua Lỗi điểm liệt an toàn vì thấy thí sinh cắt đẹp hoặc chịu khó',
      cause: 'Nể nang tình cảm nội bộ, ngại làm thí sinh buồn khi đánh trượt vì 1 lỗi dính thuốc hay quên test tóc.',
      fix: 'Kiên quyết giữ nguyên tắc "0 điểm liệt": đánh trượt trong phòng thi chỉ mất 14 ngày học lại, còn để lọt lỗi đó ra khách thật có thể mất uy tín cả salon và làm hỏng tóc khách.'
    },
    {
      mistake: 'Thi xong cất điểm đi, không theo dõi lại tiến bộ của các lỗi từng bị trừ điểm',
      cause: 'Coi kỳ thi như một thủ tục chấm hết thay vì công cụ rèn nghề liên tục.',
      fix: 'Dùng chính phần "Ghi chú cá nhân" ngay bên dưới Bài 37, 38 và 39 trên giáo trình này để lưu nhật ký điểm từng đợt thi và theo dõi lộ trình lên bậc của chính mình.'
    }
  ]
});
