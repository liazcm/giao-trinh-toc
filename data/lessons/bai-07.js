/* ==========================================================================
   Phần 2 – Chương 2 – Bài 7
   Kỹ thuật sấy khô cơ bản & sấy tạo phom bằng tay (kiểm soát hướng gió, khoảng cách nhiệt)
   ========================================================================== */

window.registerLesson({
  id: 'bai-07',
  readTime: '14 phút đọc',
  level: 'Cơ bản',
  summary: 'Nắm vững nguyên lý sấy khô và sấy tạo phom bằng tay chuẩn salon: kiểm soát hướng gió xuôi biểu bì 45°, giữ khoảng cách nhiệt an toàn 15–20 cm, sấy theo trình tự chân trước – thân ngọn sau và khóa phom bền bằng gió lạnh (Cool shot).',
  keywords: [
    'sấy khô cơ bản',
    'sấy tạo phom bằng tay',
    'hướng gió sấy',
    'khoảng cách nhiệt',
    'concentrator nozzle',
    'đầu mỏ vịt',
    'cool shot',
    'gió lạnh',
    'sấy phồng chân',
    'sấy cụp',
    'sấy xoắn tay'
  ],
  terms: [
    {
      term: 'Concentrator Nozzle (Đầu mỏ vịt tập trung gió)',
      meaning: 'Đầu chụp dẹt gắn ở miệng máy sấy giúp gom luồng gió đi thẳng, gọn và kiểm soát được hướng thổi xuôi chiều biểu bì (Cuticle), tránh làm bung xù tóc.'
    },
    {
      term: 'Airflow Direction (Hướng luồng gió sấy)',
      meaning: 'Góc đi của dòng khí nóng/ấm từ miệng máy sấy vào sợi tóc; tiêu chuẩn là nghiêng góc 45° xuôi từ chân xuống ngọn để ép phẳng vảy biểu bì giúp tóc bóng mượt.'
    },
    {
      term: 'Cool Shot (Chế độ gió lạnh khóa phom)',
      meaning: 'Nút thổi gió mát ở bước cuối khi tóc đã khô ~95–100%, giúp làm nguội sợi tóc nhanh để khóa chặt liên kết Hydro (Hydrogen Bond) giữ nếp phom bền lâu.'
    },
    {
      term: 'Rough Drying (Sấy khô thô 70–80% bằng tay)',
      meaning: 'Giai đoạn sấy làm ráo nhanh phần chân tóc và da đầu bằng các ngón tay trước khi đi vào tạo phom thân – ngọn hoặc dùng lược tròn.'
    },
    {
      term: 'Heat Protectant (Sản phẩm dưỡng bảo vệ nhiệt)',
      meaning: 'Tinh dầu hoặc xịt dưỡng thoa lên thân – ngọn tóc ẩm trước khi sấy để tạo lớp màng giảm mất ẩm và hạn chế hư tổn vảy biểu bì khi gặp nhiệt.'
    }
  ],
  objectives: [
    'Hiểu rõ mối liên hệ giữa kỹ thuật sấy với cấu trúc lớp biểu bì (Cuticle) và liên kết Hydro (Hydrogen Bond) để sấy tóc luôn bóng, vào nếp thay vì khô xù.',
    'Kiểm soát thuần thục 3 thông số vàng khi sấy: góc gió 45° xuôi chiều, khoảng cách miệng sấy 15–20 cm và di chuyển máy liên tục không gây bỏng rát da đầu/vành tai khách.',
    'Thực hiện đúng trình tự 4 bước sấy chuẩn salon (Thấm khăn 70% → Sấy chân & tạo phồng gốc → Sấy tạo phom thân/ngọn bằng tay → Khóa gió lạnh).',
    'Thành thạo 3 thao tác tạo phom cơ bản hoàn toàn bằng tay: sấy phồng chân tóc, sấy cụp chữ C tự nhiên và sấy xoắn lọn cho tóc uốn sóng.'
  ],
  coreConcepts: [
    {
      heading: '1. Nguyên lý cốt lõi: Tại sao cùng 1 máy sấy, thợ sấy lại bóng mượt còn người mới sấy bị xù?',
      paragraphs: [
        'Sự khác biệt không nằm ở máy sấy đắt tiền mà nằm ở việc người thợ hiểu hai nguyên lý đã học ở Bài 2: lớp biểu bì (Cuticle) xếp xuôi như ngói lợp từ gốc xuống ngọn, và liên kết Hydro (Hydrogen Bond) định hình khi khô ấm rồi khóa cứng khi nguội.',
        'Khi bạn tháo đầu mỏ vịt hoặc chĩa máy sấy từ dưới hất ngược lên trên, gió mạnh thổi tốc các vảy Cuticle dựng đứng và quật các sợi tóc đập vào nhau gây xù bông, mất bóng. Ngược lại, khi gắn đầu mỏ vịt (Concentrator nozzle) và thổi nghiêng góc 45° xuôi từ trên xuống dọc theo đường bàn tay vuốt, vảy Cuticle nằm ép phẳng, ánh sáng phản chiếu đều nên mái tóc nhìn rất mượt dù không cần kẹp là.'
      ],
      note: 'Nguyên tắc vàng: Luôn gắn đầu mỏ vịt (Concentrator nozzle) khi sấy tạo phom và chỉ tháo ra khi muốn sấy khô tơi nhanh ở vùng gáy dày (nhưng vẫn giữ hướng gió từ trên xuống).'
    },
    {
      heading: '2. Kiểm soát khoảng cách nhiệt, mức gió và độ ẩm trước khi sấy',
      paragraphs: [
        'Sấy tóc khi tóc còn sũng nước nhỏ giọt vừa tốn gấp đôi thời gian, vừa khiến sợi tóc chịu nhiệt quá lâu dẫn đến khô xơ. Trước khi bật máy, bắt buộc thấm khăn khô đến mức tóc chỉ còn ẩm khoảng 30% (đã ráo ~70% nước).'
      ],
      table: {
        headers: ['Giai đoạn / Chất tóc', 'Mức gió & Nhiệt độ', 'Khoảng cách miệng sấy', 'Mục tiêu kỹ thuật'],
        rows: [
          ['Sấy khô chân tóc (tóc khỏe, dày)', 'Gió mạnh • Nhiệt ấm vừa – cao', '15 – 20 cm, lắc tay liên tục', 'Làm khô nhanh chân tóc và da đầu đến ~80%, nâng phồng gốc tự nhiên.'],
          ['Sấy thân & ngọn tóc (tóc mảnh, tóc tẩy/yếu)', 'Gió vừa • Nhiệt ấm nhẹ', '18 – 20 cm, đi chậm xuôi chiều', 'Tránh sốc nhiệt cháy ngọn xốp cao, giữ độ ẩm và độ mềm mượt.'],
          ['Sấy tạo phom bằng tay (cụp C / xoắn sóng)', 'Gió nhẹ – vừa • Nhiệt ấm vừa', '15 cm, hướng gió 45° xuôi tay', 'Ôm giữ phom lọn tóc đều mà không làm bung tơi sóng uốn.'],
          ['Bước khóa phom kết thúc (Cool shot)', 'Gió vừa • Chế độ gió mát/lạnh', '15 cm trong 5 – 10 giây', 'Làm nguội sợi tóc nhanh để khóa liên kết Hydro, tăng độ bóng và độ bền nếp.']
        ]
      }
    },
    {
      heading: '3. Nguyên tắc sấy chân trước – thân ngọn sau & kỹ thuật tạo phom bằng tay',
      paragraphs: [
        'Rất nhiều người mới sấy khô phần ngọn trước trong khi chân tóc bên trong vẫn ướt ẩm. Kết quả là khi khách bước ra khỏi salon 15 phút, hơi ẩm từ chân tóc thấm xuống làm tóc bết xẹp và mất sạch phom vừa sấy.',
        'Trong thực tế salon Việt Nam, 70% khách hàng cắt tóc hằng ngày hoặc uốn sóng lơi muốn "về nhà chỉ cần sấy bằng tay vẫn đẹp" (không cần biết dùng lược tròn). Vì vậy làm chủ kỹ thuật sấy bằng tay cực kỳ quan trọng:'
      ],
      bullets: [
        'Sấy phồng chân tóc & xóa rẽ ngôi bết: Luồn 5 ngón tay vào sát chân tóc, lật hất tóc sang hướng ngược lại với đường ngôi khách hay chia (trái hất sang phải, phải hất sang trái, đỉnh hất về trước), thổi gió ấm vào gốc rồi mới thả về đúng ngôi.',
        'Sấy cụp chữ C bằng bàn tay (cho tóc Bob, Layer cụp): Đặt lòng bàn tay trái luồn phía trong ôm lấy phần thân – ngọn tóc, hơi khum cong cổ tay hướng vào trong gáy/cằm trong khi tay phải cầm máy sấy thổi xuôi 45° theo chiều bàn tay vuốt.',
        'Sấy xoắn lọn (cho tóc uốn sóng lơi / uốn cụp): Chia tóc thành 2–4 lọn lớn hai bên vai, dùng ngón tay xoắn nhẹ lọn tóc theo chiều cụp vào trong (hoặc lơi ra sau tùy kiểu uốn), thổi gió ấm nhẹ từ trên xuống dọc theo trục lọn xoắn, giữ yên 5 giây cho nguội rồi mới tách nhẹ bằng tay.'
      ]
    }
  ],
  preparation: {
    intro: 'Trước khi bắt đầu sấy cho khách, kiểm tra nhanh 4 điểm sau để quá trình sấy êm ái, an toàn và không làm gián đoạn:',
    items: [
      {
        name: 'Máy sấy công suất chuẩn salon (1800W–2200W) kèm đầu mỏ vịt',
        detail: 'Kiểm tra lưới hút gió phía sau sạch bụi tóc, nút nhiệt/gió lạnh hoạt động tốt và dây điện không xoắn rối vướng chân ghế.'
      },
      {
        name: 'Khăn bông khô sạch & lược răng thưa gỡ rối',
        detail: 'Thấm bóp ráo nước nhẹ nhàng và gỡ rối từ ngọn lên chân tóc trước khi bật máy sấy.'
      },
      {
        name: 'Tinh dầu hoặc kem dưỡng bảo vệ nhiệt (Heat protectant)',
        detail: 'Lấy 1–2 giọt nhỏ xoa đều hai lòng bàn tay rồi vuốt nhẹ phần thân và ngọn tóc (không bôi lên da đầu).'
      },
      {
        name: '2–4 kẹp mỏ vịt (cho tóc dày hoặc dài)',
        detail: 'Dùng kẹp vén tạm lớp tóc đỉnh lên trên để sấy khô kỹ lớp tóc gáy bên trong trước khi thả lớp trên xuống.'
      }
    ]
  },
  steps: [
    {
      title: 'Bước 1: Thấm khăn đúng cách, gỡ rối và thoa dưỡng chống nhiệt',
      detail: 'Dùng khăn bông ôm bóp nhẹ từng phần tóc từ trên xuống để thấm ráo khoảng 60–70% lượng nước (tuyệt đối không vò mạnh khăn lên tóc). Dùng lược răng thưa chải gỡ rối nhẹ từ phần ngọn dần lên đến chân tóc. Xoa 1–2 giọt dưỡng chống nhiệt ra lòng bàn tay và vuốt đều từ giữa thân xuống ngọn.',
      checkpoint: 'Tóc không còn nhỏ giọt nước, chải suôn mượt từ gốc tới ngọn không bị mắc rối.'
    },
    {
      title: 'Bước 2: Sấy khô chân tóc và da đầu đạt ~80% (tạo phồng tự nhiên)',
      detail: 'Bật gió vừa–mạnh, nhiệt ấm. Nếu tóc dày, kẹp tạm nửa lớp trên lên để sấy khô vùng chân gáy trước. Luồn các ngón tay trái vào sát chân tóc rũ nhẹ và lật tóc qua lại ngược chiều đường ngôi, tay phải đưa máy sấy cách da đầu 15–20 cm, lắc đều liên tục không dừng quá 2–3 giây tại một chỗ. Đặc biệt chú ý đưa ngón tay kiểm tra vùng sau tai và sát vành tai để tránh hơi nóng làm rát tai khách.',
      checkpoint: 'Chạm phần thịt ngón tay vào sát da đầu vùng gáy, đỉnh và sau tai thấy đã khô thoáng ~80%, chân tóc có độ bồng tự nhiên không bết sát đầu.'
    },
    {
      title: 'Bước 3: Sấy xuôi thân tóc và tạo phom phần ngọn bằng tay',
      detail: 'Hạ gió xuống mức vừa và gắn chặt đầu mỏ vịt. Chia tóc hai bên cân đối, hướng miệng sấy nghiêng 45° xuôi từ chân xuống ngọn theo chiều vuốt của bàn tay trái: ôm cong nhẹ lòng bàn tay vào trong nếu khách muốn phom cụp chữ C tự nhiên; hoặc chia 2–4 lọn xoắn nhẹ theo chiều sóng nếu khách có tóc uốn.',
      checkpoint: 'Bề mặt tóc mượt phẳng, không bị bung lông con xù bông, hai bên trái – phải cân đối về độ khô và hướng ôm.'
    },
    {
      title: 'Bước 4: Chuyển gió lạnh (Cool shot) khóa phom và kiểm tra hoàn thiện',
      detail: 'Khi tóc đạt độ khô khoảng 95–100%, bấm giữ chế độ gió lạnh (Cool shot) thổi xuôi dọc thân và phần ngọn đang tạo phom trong 5–10 giây mỗi bên. Khi sợi tóc nguội hẳn mới dùng các ngón tay rũ tơi nhẹ nhàng (không dùng lược dày chải bung sóng vừa sấy) và kiểm tra lại độ khô đều quanh gáy.',
      checkpoint: 'Sờ toàn bộ mái tóc thấy khô ráo đồng đều, mát tay, tóc bóng mượt tự nhiên và giữ nguyên độ phồng/cụp khi khách lắc nhẹ đầu.'
    }
  ],
  diagrams: [
    {
      src: 'assets/diagrams/bai-07-ky-thuat-say-tao-phom.svg',
      title: 'Hình 7.1: Nguyên lý hướng gió 45°, khoảng cách nhiệt 15–20 cm và quy trình 4 bước sấy tạo phom bằng tay',
      caption: 'Hàng trên so sánh trực quan góc sấy đúng (45° xuôi chiều Cuticle, gắn mỏ vịt, cách 15–20 cm) với 3 lỗi sấy sai phổ biến; hàng dưới hệ thống hóa 4 bước sấy chuẩn từ thấm khăn đến khóa gió lạnh.',
      alt: 'Sơ đồ 2 tầng: tầng trên so sánh hướng gió máy sấy đúng 45 độ cách 15-20cm giúp khép vảy Cuticle với lỗi sấy ngược từ dưới lên làm xù tóc; tầng dưới là quy trình 4 bước sấy tạo phom bằng tay.'
    }
  ],
  commonMistakes: [
    {
      mistake: 'Chĩa luồng gió máy sấy thẳng vào mặt, mắt hoặc thổi quá nóng vào vành tai khách',
      cause: 'Mải nhìn mái tóc phía trước mà không để ý hướng thoát gió của đầu mỏ vịt khi sấy vùng tóc mai và mái.',
      fix: 'Khi sấy vùng mái và hai bên mai, luôn đứng chếch sang bên hoặc phía sau nhẹ, đặt bàn tay trái chắn trước trán/vành tai khách và hướng luồng gió đi ngang hoặc chéo xuống dưới, tuyệt đối không thổi thẳng vào mặt.'
    },
    {
      mistake: 'Sấy quá nóng một chỗ làm bỏng rát da đầu hoặc cháy khô ngọn tóc yếu',
      cause: 'Để máy sấy dí sát tóc (< 5 cm) và giữ yên tay quá lâu với mong muốn tóc nhanh khô.',
      fix: 'Giữ vững khoảng cách 15–20 cm và luôn lắc cổ tay di chuyển máy liên tục; dùng chính mu bàn tay trái đặt gần khu vực tóc đang sấy làm "cảm biến nhiệt" — nếu tay mình thấy nóng rát thì da đầu khách cũng đang rát.'
    },
    {
      mistake: 'Tóc uốn sấy xong bị bung xù, mất hết lọn sóng',
      cause: 'Bật gió mạnh nhất thổi tơi từ dưới lên hoặc dùng tay cào rối khi tóc còn ướt.',
      fix: 'Với tóc uốn, sau khi sấy khô chân 80% thì hạ về mức gió nhẹ – ấm vừa, gom thành 2–4 lọn lớn xoắn theo chiều sóng và giữ nhẹ lọn tóc trên lòng bàn tay khi thổi gió xuôi, chờ nguội hẳn mới tách nhẹ.'
    },
    {
      mistake: 'Ngọn tóc khô cong còn chân tóc bên trong vùng gáy vẫn ẩm ướt',
      cause: 'Sấy lướt bên ngoài bề mặt tóc mà không tách lớp sấy vùng chân gáy trước.',
      fix: 'Luôn kẹp tạm lớp tóc đỉnh lên khi khách có tóc dày, ưu tiên sấy khô vùng chân gáy và sau tai đạt 80% trước rồi mới thả từng lớp trên xuống sấy hoàn thiện.'
    }
  ]
});
