/* ==========================================================================
   Phần 5 – Chương 5 – Bài 20
   Cơ chế của Oxy trợ nhuộm (3%, 6%, 9%, 12%) & cách tính công thức pha màu cơ bản
   ========================================================================== */

window.registerLesson({
  id: 'bai-20',
  readTime: '15 phút đọc',
  level: 'Cơ bản',
  summary: 'Hiểu rõ cơ chế hoạt động của 4 nồng độ Oxy trợ nhuộm (Developer 3%, 6%, 9%, 12%) về khả năng nâng tông và độ bám hạt màu, đồng thời làm chủ công thức 3 bước tính nền, cân tỷ lệ pha màu 1:1 chuẩn xác ngay trên cân tiểu ly.',
  keywords: [
    'oxy trợ nhuộm',
    'developer',
    'oxy 3%',
    'oxy 6%',
    'oxy 9%',
    'oxy 12%',
    '10 vol',
    '20 vol',
    '30 vol',
    '40 vol',
    'công thức pha màu',
    'tỷ lệ pha màu'
  ],
  terms: [
    {
      term: 'Developer / Oxidant (Oxy trợ nhuộm — Hydrogen Peroxide H₂O₂)',
      meaning: 'Dung dịch kích hoạt bắt buộc trộn cùng kem màu nhuộm, thực hiện 2 nhiệm vụ song song: bóc sáng hạt sắc tố Melanin tự nhiên và oxy hóa phát triển hạt màu nhân tạo cố định trong lớp vỏ Cortex.'
    },
    {
      term: 'Volume (Vol — Đơn vị đo nồng độ Oxy quốc tế)',
      meaning: 'Cách gọi tương đương theo chuẩn quốc tế: 10 Vol = Oxy 3%, 20 Vol = Oxy 6%, 30 Vol = Oxy 9%, 40 Vol = Oxy 12%.'
    },
    {
      term: 'Lift vs. Deposit (Nâng sáng vs. Bám đọng hạt màu)',
      meaning: 'Hai cơ chế tỷ lệ nghịch của Oxy: Oxy thấp (3%–6%) thiên về bám hạt màu đậm bền; Oxy cao (9%–12%) thiên về nâng sáng nền mạnh nhưng lượng hạt màu bám lại ít hơn.'
    },
    {
      term: 'Mixing Ratio (Tỷ lệ pha trộn màu : Oxy)',
      meaning: 'Tỷ lệ cân nặng giữa kem màu nhuộm và Oxy trợ nhuộm theo chỉ dẫn hãng (phổ biến nhất cho màu thường là 1:1, màu nâng sáng High-lift là 1:1.5 hoặc 1:2).'
    },
    {
      term: 'Clear / 0/00 (Màu nâng tông không sắc tố)',
      meaning: 'Tuýp kem chứa chất kiềm nhưng không chứa hạt màu, dùng kết hợp Oxy để tăng sức nâng sáng nền hoặc pha loãng hạ độ đậm của màu nhuộm.'
    }
  ],
  objectives: [
    'Giải thích rõ cơ chế kép của Oxy trợ nhuộm (nâng sáng Melanin tự nhiên & phát triển hạt màu nhân tạo bên trong lớp Cortex).',
    'Thuộc lòng năng lực nâng sáng, độ bám hạt màu và phạm vi sử dụng an toàn của cả 4 nồng độ Oxy: 3% (10 Vol), 6% (20 Vol), 9% (30 Vol) và 12% (40 Vol).',
    'Áp dụng thành thục quy trình 3 bước tính công thức pha màu cơ bản (Tính chênh lệch Level → Chọn Oxy & Màu khử → Cân tỷ lệ 1:1 trên cân tiểu ly).',
    'Tránh được các sai lầm thường gặp khi pha màu như ước lượng bằng mắt không dùng cân, pha quá sớm để thuốc bị oxy hóa ngoài không khí, hoặc lạm dụng Oxy 12% sát da đầu.'
  ],
  coreConcepts: [
    {
      heading: '1. Bản chất của Oxy trợ nhuộm (Developer): Tại sao kem màu một mình không thể nhuộm tóc?',
      paragraphs: [
        'Kem màu nhuộm trong tuýp chứa chất kiềm (thường là Ammonia hoặc MEA) và các phân tử tiền màu cực nhỏ không màu. Nếu chỉ bôi kem màu mà không trộn Oxy, tóc hoàn toàn không lên màu. Khi trộn với Oxy trợ nhuộm (Hydrogen Peroxide — H₂O₂), chuỗi phản ứng 3 bước lập tức xảy ra:',
        '(1) Kiềm trong tuýp màu làm mở vảy biểu bì (Cuticle); (2) Oxy thấm vào lớp Cortex phá vỡ bớt hạt Melanin tối màu để nâng sáng nền tóc; (3) Đồng thời Oxy kết nối các phân tử tiền màu nhỏ phồng to thành hạt màu lớn bị "khóa kẹt" bền vững bên trong lõi Cortex.'
      ],
      note: 'Quy luật tỷ lệ nghịch cực kỳ quan trọng: Nồng độ Oxy càng THẤP (3%–6%) → tốc độ nâng chậm nhưng hạt màu bám càng ĐẬM, SÂU và BỀN MÀU. Nồng độ Oxy càng CAO (9%–12%) → nâng sáng mạnh nhưng phá hủy mất một phần hạt màu, dễ bị nhạt tông và nhanh phai.'
    },
    {
      heading: '2. Bảng quy chuẩn chọn 4 nồng độ Oxy tại salon Việt Nam',
      paragraphs: [
        'Người mới chỉ cần ghi nhớ đúng bảng 4 nồng độ dưới đây là có thể chọn chính xác Oxy cho 90% ca nhuộm cơ bản hằng ngày:'
      ],
      table: {
        headers: ['Nồng độ Oxy', 'Khả năng nâng sáng (nền tự nhiên)', 'Độ bám hạt màu', 'Trường hợp sử dụng chuẩn & Lưu ý'],
        rows: [
          ['Oxy 3% (10 Vol)', '0 – 1 tông (gần như không nâng)', 'Rất đậm (100%)', 'Nhuộm tối/hạ tông, nhuộm ngang tông, nhuộm màu thời trang lên nền tóc tẩy (ít hư tổn, giữ màu bền).'],
          ['Oxy 6% (20 Vol)', '1 – 2 tông', 'Cân bằng (80%)', 'Phủ bạc tiêu chuẩn, nhuộm nâu trầm/trung bình (Lv 3 → Lv 5), chấm chân tóc (tránh rực chân).'],
          ['Oxy 9% (30 Vol)', '2 – 3 tông', 'Trung bình (60%)', 'Nâng sáng từ nền đen tự nhiên (Lv 3 → Lv 6) cho phần thân – ngọn tóc khỏe; hạn chế bôi sát da đầu nhạy cảm.'],
          ['Oxy 12% (40 Vol)', '3 – 4 tông', 'Thấp (< 40%)', 'CHỈ dùng kết hợp màu nâng sáng (0/00) trên tóc đen khỏe cách da đầu 1.5 cm; CẤM bôi da đầu & CẤM pha tẩy cho tóc yếu.']
        ]
      }
    },
    {
      heading: '3. Quy tắc cân định lượng & thời gian vàng phát triển hạt màu',
      paragraphs: [
        'Quá trình phản ứng của thuốc nhuộm vĩnh viễn tiêu chuẩn diễn ra trong khoảng 30–40 phút: 15–20 phút đầu chủ yếu diễn ra quá trình MỞ BIỂU BÌ và NÂNG SÁNG NỀN; 15–20 phút sau mới là giai đoạn PHÁT TRIỂN VÀ KHÓA HẠT MÀU. Nếu bạn thấy nền tóc hơi sáng lên ở phút thứ 15–20 đã vội mang đi xả thì hạt màu chưa kịp bám sâu → gội 3 lần là trôi sạch màu ra vàng cam!'
      ]
    }
  ],
  preparation: {
    intro: 'Thói quen pha màu chuyên nghiệp ngay từ ngày đầu là "Luôn dùng cân tiểu ly — Không bao giờ bóp màu theo cảm tính":',
    items: [
      {
        name: 'Cân tiểu ly điện tử chính xác tới 0.1g hoặc 1g (có nút trừ bì Tare)',
        detail: 'Đảm bảo đúng tỷ lệ 1:1 (hoặc 1:1.5 theo hãng) và giúp lặp lại chính xác 100% công thức khi khách quay lại dặm chân.'
      },
      {
        name: 'Bát pha thuốc nhựa/silicone, cây đánh thuốc (hoặc cọ) sạch khô',
        detail: 'Bát dính nước thừa hoặc cặn thuốc cũ sẽ làm loãng và sai lệch phản ứng oxy hóa.'
      },
      {
        name: 'Đủ 4 chai Oxy chuẩn (3%, 6%, 9%, 12%) đóng kín nắp ngay sau khi rót',
        detail: 'Oxy để hở nắp hoặc để nơi nắng nóng sẽ bị bay hơi phân hủy thành nước, làm thuốc nhuộm không lên sáng được.'
      },
      {
        name: 'Sổ/phiếu ghi công thức khách hàng',
        detail: 'Ghi lại mã màu, số gam từng tuýp, nồng độ Oxy thân/chân và thời gian ủ.'
      }
    ]
  },
  steps: [
    {
      title: 'Bước 1: Tính chênh lệch cấp độ sáng (Target Level − Natural Level)',
      detail: 'Xác định Level hiện tại của tóc khách và Level màu mục tiêu khách chọn (Bài 19). Lấy Level mục tiêu trừ đi Level hiện tại để biết cần nâng bao nhiêu tông (hay giữ nguyên/hạ tông). Ví dụ: Tóc đen tự nhiên Level 3 muốn lên Nâu lạnh Level 6 → cần nâng 3 tông.',
      checkpoint: 'Xác định được rõ số tông cần nâng (0, 1–2, 2–3 hay > 3 tông cần tẩy/nâng nền riêng).'
    },
    {
      title: 'Bước 2: Chọn nồng độ Oxy riêng cho phần Thân – Ngọn và phần Chân tóc',
      detail: 'Dựa vào bảng Oxy ở Mục 2: Với ví dụ nâng 3 tông (Lv 3 → Lv 6), chọn Oxy 9% cho phần thân – ngọn (vùng nguội, khó lên sáng) và HẠ 1 bậc xuống Oxy 6% cho phần chân tóc (vùng nóng sát da đầu để không bị rực chân). Nếu nhuộm hạ tông từ Lv 7 về Lv 5 thì dùng Oxy 3% toàn bộ.',
      checkpoint: 'Không bao giờ dùng Oxy 12% cho chân tóc hoặc dùng Oxy 9% để nhuộm tối màu trên tóc đã tẩy.'
    },
    {
      title: 'Bước 3: Cân màu chính, màu khử (Mix) và Oxy theo đúng tỷ lệ trên cân tiểu ly',
      detail: 'Đặt bát lên cân bấm Tare (về 0). Bóp đúng số gam màu mục tiêu (tham khảo định lượng: tóc ngắn 40–60g màu, ngang vai 60–80g, dài dày 90–120g). Bấm Tare thêm 5–10% màu Mix khử (nếu nhuộm tông lạnh). Bấm Tare và rót đúng lượng Oxy theo tỷ lệ hãng (thường 1:1 với tổng lượng kem màu).',
      checkpoint: 'Tổng khối lượng kem màu và Oxy đúng tỷ lệ chuẩn (sai số < 2g); đậy nắp tuýp màu và chai Oxy ngay sau khi lấy.'
    },
    {
      title: 'Bước 4: Đánh đều thuốc mịn đồng nhất và tiến hành vào thuốc ngay lập tức',
      detail: 'Dùng cây đánh màu hoặc cọ khuấy đều theo vòng tròn cho đến khi hỗn hợp thành kem mịn đồng nhất, không còn vón cục kem màu bám đáy bát. Bắt đầu vào thuốc ngay trong vòng 5 phút sau khi trộn (không pha sẵn để ngoài không khí quá 15–20 phút).',
      checkpoint: 'Hỗn hợp kem mịn bóng đồng nhất, sẵn sàng chải lên tóc với hiệu lực tối đa.'
    }
  ],
  diagrams: [
    {
      src: 'assets/diagrams/bai-20-co-che-oxy-pha-mau.svg',
      title: 'Hình 20.1: So sánh 4 nồng độ Oxy trợ nhuộm (3%, 6%, 9%, 12%) & Quy trình 3 bước tính công thức pha màu',
      caption: 'Hàng trên đối chiếu trực tiếp năng lực nâng sáng, độ bám hạt màu và phạm vi an toàn của 4 mức Oxy; hàng dưới minh họa cụ thể 3 bước lập công thức từ tóc đen Level 3 lên Nâu lạnh Level 6.',
      alt: 'Sơ đồ 4 thẻ so sánh Oxy 3%, 6%, 9%, 12% (10 đến 40 Vol) và quy trình 3 bước tính chênh lệch Level, thêm màu Mix khử cam và cân tỷ lệ 1:1.'
    }
  ],
  commonMistakes: [
    {
      mistake: 'Nghĩ rằng dùng Oxy càng cao (9%–12%) thì màu nhuộm càng đẹp, càng bám lâu',
      cause: 'Hiểu nhầm "Oxy mạnh = thuốc tốt hơn" mà không nắm quy luật tỷ lệ nghịch giữa Nâng sáng và Bám hạt màu.',
      fix: 'Chỉ dùng nồng độ Oxy vừa đủ cho số tông cần nâng; nhuộm tối hoặc phủ màu trên nền sáng bắt buộc dùng Oxy 3% để hạt màu bám đậm, bóng và bền gấp đôi.'
    },
    {
      mistake: 'Pha sẵn bát thuốc nhuộm xong để chờ 20–30 phút (đi ăn cơm, cắt tóc hoặc gội đầu) rồi mới đem ra chải',
      cause: 'Không biết phản ứng oxy hóa bắt đầu chạy ngay khi kem màu gặp Oxy trong bát.',
      fix: 'Chỉ pha thuốc ngay trước khi bắt đầu chải lên đầu khách (sau khi đã chia 4 khu và choàng khăn xong xuôi); nếu thuốc pha để quá 30 phút bị đổi màu sẫm trong bát thì phải bỏ pha mới.'
    },
    {
      mistake: 'Ước lượng lượng màu và Oxy bằng mắt thường mà không dùng cân tiểu ly',
      cause: 'Ngại lấy cân vì thấy phiền, dẫn đến lúc pha dư Oxy (thuốc loãng chảy lem, màu nhạt), lúc thiếu Oxy (màu xỉn tối không đủ sáng).',
      fix: 'Rèn thói quen cân 100% mọi bát thuốc ngay từ ngày đầu học nghề; việc đặt bát lên cân chỉ tốn thêm 10 giây nhưng giúp kiểm soát màu chuẩn xác tuyệt đối.'
    },
    {
      mistake: 'Xả thuốc nhuộm quá sớm (mới 15–20 phút) hoặc ủ thêm máy kích nhiệt quá nóng để cho nhanh',
      cause: 'Vội vàng khi salon đông khách khiến hạt màu chưa kịp khóa chặt trong lớp Cortex.',
      fix: 'Ủ đủ 30–40 phút ở nhiệt độ phòng tự nhiên (tránh lạm dụng máy kích nhiệt gây khô tóc và sai lệch ánh sắc); kiểm tra kỹ ánh màu ở 3 vị trí bằng cách gạt sạch thuốc trước khi xả.'
    }
  ]
});
