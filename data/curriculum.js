/* ==========================================================================
   Giáo trình Nghề Tóc Cơ Bản (Chuẩn thực hành salon tại Việt Nam)
   Nguồn dữ liệu mục lục chính thức: 10 Phần → 10 Chương → 39 Bài
   ========================================================================== */

(function (global) {
  'use strict';

  global.SALON_LESSONS = global.SALON_LESSONS || {};

  global.registerLesson = function registerLesson(lessonData) {
    if (!lessonData || !lessonData.id) {
      return;
    }
    global.SALON_LESSONS[lessonData.id] = lessonData;
  };

  global.SALON_CURRICULUM = {
    meta: {
      title: 'Giáo trình Nghề Tóc Cơ Bản',
      subtitle: 'Tài liệu đào tạo thực hành chuẩn salon tại Việt Nam — Dành cho người mới bắt đầu',
      edition: 'Ấn bản toàn tập v3.0 (10 Phần – 39 Bài)',
      totalParts: 10,
      totalChapters: 10,
      totalLessons: 39
    },
    parts: [
      {
        id: 'phan-1',
        number: 1,
        label: 'Phần 1',
        title: 'Nền tảng nghề nghiệp & an toàn salon',
        description: 'Xây dựng tư duy làm nghề bền vững, hiểu bản chất sợi tóc – da đầu và làm chủ tư thế, an toàn lao động ngay từ ngày đầu.',
        chapters: [
          {
            id: 'chuong-1',
            number: 1,
            label: 'Chương 1',
            title: 'Tư duy & nền tảng ngành tóc',
            lessons: [
              {
                id: 'bai-01',
                number: 1,
                label: 'Bài 1',
                title: 'Tư duy nghề tóc hiện đại, văn hóa salon & lộ trình phát triển từ thợ phụ lên thợ chính',
                plannedFocus: 'Định vị đúng vai trò nghề tóc, kỷ luật vận hành salon Việt Nam và lộ trình nâng bậc 4 giai đoạn.',
                keywords: ['tư duy nghề tóc', 'văn hóa salon', 'thợ phụ', 'thợ chính', 'lộ trình', 'stylist', 'assistant']
              },
              {
                id: 'bai-02',
                number: 2,
                label: 'Bài 2',
                title: 'Giải phẫu sợi tóc, chu kỳ mọc tóc và các loại liên kết (Hydro, Muối, Disulfide)',
                plannedFocus: 'Cấu tạo 3 lớp của sợi tóc (Cuticle, Cortex, Medulla), 3 giai đoạn mọc tóc và cơ chế đóng/mở liên kết.',
                keywords: ['giải phẫu sợi tóc', 'cuticle', 'cortex', 'medulla', 'hydro', 'muối', 'disulfide', 'chu kỳ mọc tóc']
              },
              {
                id: 'bai-03',
                number: 3,
                label: 'Bài 3',
                title: 'Nhận diện chất tóc (sợi to/mảnh, độ xốp, độ đàn hồi) & các bệnh lý da đầu cần lưu ý',
                plannedFocus: 'Cách sờ và kiểm tra độ mảnh/to, độ xốp (porosity), độ đàn hồi (elasticity) và dấu hiệu da đầu không được làm hóa chất.',
                keywords: ['chất tóc', 'độ xốp', 'porosity', 'độ đàn hồi', 'elasticity', 'bệnh lý da đầu', 'gàu', 'viêm da']
              },
              {
                id: 'bai-04',
                number: 4,
                label: 'Bài 4',
                title: 'Ergonomics (tư thế đứng, cách cầm lược, cầm kéo, cầm máy sấy) & quy tắc vệ sinh, an toàn hóa chất',
                plannedFocus: 'Tư thế bảo vệ cột sống – cổ tay (Ergonomics), thao tác cầm dụng cụ không mỏi và nguyên tắc khử trùng, thông gió, đeo găng tay.',
                keywords: ['ergonomics', 'tư thế đứng', 'cầm kéo', 'cầm lược', 'vệ sinh salon', 'an toàn hóa chất']
              }
            ]
          }
        ]
      },
      {
        id: 'phan-2',
        number: 2,
        label: 'Phần 2',
        title: 'Kỹ năng cơ bản tại salon (Làm quen thao tác tay)',
        description: 'Rèn luyện đôi tay mềm dẻo, chính xác qua các công việc thực tế mỗi ngày tại salon: đón khách, gội xả, sấy và chia khu.',
        chapters: [
          {
            id: 'chuong-2',
            number: 2,
            label: 'Chương 2',
            title: 'Thao tác phục vụ & làm quen kỹ thuật tay',
            lessons: [
              {
                id: 'bai-05',
                number: 5,
                label: 'Bài 5',
                title: 'Quy trình đón tiếp, chuẩn bị khách hàng (choàng khăn, bảo vệ da/quần áo) & giao tiếp ứng xử cơ bản',
                plannedFocus: 'Quy chuẩn đón khách từ cửa vào ghế, choàng khăn cổ/áo choàng cắt – nhuộm đúng kỹ thuật và cách lắng nghe lịch sự.',
                keywords: ['đón tiếp', 'choàng khăn', 'bảo vệ da', 'giao tiếp salon', 'ứng xử']
              },
              {
                id: 'bai-06',
                number: 6,
                label: 'Bài 6',
                title: 'Kỹ thuật gội đầu chuẩn salon (kiểm soát nhiệt độ nước, lực ngón tay, quy trình xả sạch hóa chất)',
                plannedFocus: 'Kiểm tra nhiệt độ nước bằng cổ tay, dùng phần thịt đầu ngón tay, quy trình gội làm sạch và xả sạch thuốc uốn/nhuộm không sót chân tóc.',
                keywords: ['gội đầu', 'nhiệt độ nước', 'lực ngón tay', 'xả sạch hóa chất', 'bồn gội']
              },
              {
                id: 'bai-07',
                number: 7,
                label: 'Bài 7',
                title: 'Kỹ thuật sấy khô cơ bản & sấy tạo phom bằng tay (kiểm soát hướng gió, khoảng cách nhiệt)',
                plannedFocus: 'Nguyên lý thổi gió xuôi chiều biểu bì, giữ khoảng cách nhiệt an toàn 15–20cm và sấy khô chân trước – thân sau.',
                keywords: ['sấy khô', 'sấy tạo phom', 'hướng gió', 'nhiệt độ sấy', 'biểu bì']
              },
              {
                id: 'bai-08',
                number: 8,
                label: 'Bài 8',
                title: 'Nguyên lý chia khu vực hộp sọ (4 khu, 6 khu) & thao tác kẹp mỏ vịt, bắt tép tóc gọn gàng',
                plannedFocus: 'Chia đường ngôi giữa, đường qua đỉnh tai, chia 4 khu & 6 khu sạch sẽ và thao tác kẹp vịt không làm gãy nếp.',
                keywords: ['chia khu', '4 khu', '6 khu', 'kẹp mỏ vịt', 'bắt tép tóc', 'sectioning']
              }
            ]
          }
        ]
      },
      {
        id: 'phan-3',
        number: 3,
        label: 'Phần 3',
        title: 'Kỹ thuật cắt cơ bản (Tư duy hình khối)',
        description: 'Hiểu giải phẫu hộp sọ và 3 hình khối nền tảng (One-length, Graduation, Layer) để cắt chính xác theo nguyên lý thay vì học vẹt.',
        chapters: [
          {
            id: 'chuong-3',
            number: 3,
            label: 'Chương 3',
            title: 'Hình khối cắt nền tảng',
            lessons: [
              {
                id: 'bai-09',
                number: 9,
                label: 'Bài 9',
                title: 'Các điểm mốc giải phẫu hộp sọ & nguyên lý góc nâng (Elevation) – góc cắt (Cutting Angle)',
                plannedFocus: 'Xác định điểm đỉnh đầu, xương chẩm, hõm gáy, thái dương và cách góc nâng – góc cắt tạo ra trọng lượng hay độ bay.',
                keywords: ['điểm mốc hộp sọ', 'elevation', 'góc nâng', 'cutting angle', 'góc cắt', 'xương chẩm']
              },
              {
                id: 'bai-10',
                number: 10,
                label: 'Bài 10',
                title: 'Kỹ thuật cắt đường ngang (One-length / Bob bằng)',
                plannedFocus: 'Cắt góc 0 độ kiểm soát sức căng tự nhiên, giữ đường viền phẳng không bị hụt hai bên mang tai.',
                keywords: ['one-length', 'bob bằng', 'cắt đường ngang', 'góc 0 độ']
              },
              {
                id: 'bai-11',
                number: 11,
                label: 'Bài 11',
                title: 'Kỹ thuật cắt tầng thấp & trung (Graduation / Bob ôm gáy)',
                plannedFocus: 'Tạo độ phồng tích tụ trọng lượng vùng xương chẩm bằng góc nâng 15°–45° và kiểm soát đường chia chữ A/V.',
                keywords: ['graduation', 'tầng thấp', 'bob ôm gáy', 'trọng lượng tóc']
              },
              {
                id: 'bai-12',
                number: 12,
                label: 'Bài 12',
                title: 'Kỹ thuật cắt tầng cao cơ bản (Layer cơ bản) & cắt mái thông dụng (mái thưa, mái bay)',
                plannedFocus: 'Giảm trọng lượng bằng tầng cao (Layer ≥ 90°), kết nối khung mặt và cắt mái thưa, mái bay ôm gò má.',
                keywords: ['layer', 'tầng cao', 'mái thưa', 'mái bay', 'cắt mái']
              },
              {
                id: 'bai-13',
                number: 13,
                label: 'Bài 13',
                title: 'Kỹ thuật tỉa làm mềm ngọn cơ bản (Point cutting, dùng kéo tỉa đúng tỷ lệ)',
                plannedFocus: 'Tỉa mũi kéo (Point cutting) tạo độ mềm tự nhiên và nguyên tắc dùng kéo răng cưa không làm xù bề mặt.',
                keywords: ['point cutting', 'tỉa tóc', 'kéo tỉa', 'làm mềm ngọn']
              }
            ]
          }
        ]
      },
      {
        id: 'phan-4',
        number: 4,
        label: 'Phần 4',
        title: 'Hóa chất căn bản & thao tác phụ trợ (Uốn – Duỗi)',
        description: 'Nắm vững cơ chế mở – đóng liên kết hóa học, kiểm soát độ mềm hóa chuẩn xác để làm uốn và duỗi an toàn, bền phom.',
        chapters: [
          {
            id: 'chuong-4',
            number: 4,
            label: 'Chương 4',
            title: 'Nguyên lý & thao tác định hình tóc',
            lessons: [
              {
                id: 'bai-14',
                number: 14,
                label: 'Bài 14',
                title: 'Cơ chế hoạt động của thuốc uốn & duỗi',
                plannedFocus: 'Vai trò thuốc số 1 (kiềm/chất khử mở liên kết Disulfide) và thuốc số 2 (dập định hình tái tạo liên kết).',
                keywords: ['thuốc uốn', 'thuốc duỗi', 'thuốc số 1', 'thuốc số 2', 'disulfide', 'định hình']
              },
              {
                id: 'bai-15',
                number: 15,
                label: 'Bài 15',
                title: 'Kỹ thuật chia lớp & chải thuốc chuẩn xác',
                plannedFocus: 'Độ dày tép tóc chuẩn, giữ khoảng cách chân tóc an toàn 1–1.5cm và kiểm soát lượng thuốc đồng đều.',
                keywords: ['chia lớp', 'chải thuốc', 'vào thuốc uốn', 'chân tóc']
              },
              {
                id: 'bai-16',
                number: 16,
                label: 'Bài 16',
                title: 'Kỹ thuật kiểm tra độ giãn nở (mềm hóa) & quy trình xả thuốc, khử kiềm',
                plannedFocus: 'Cách thử độ đàn hồi/mềm hóa chính xác cho tóc khỏe – trung bình – yếu và quy trình xả sạch, khử kiềm cân bằng pH.',
                keywords: ['mềm hóa', 'giãn nở', 'khử kiềm', 'cân bằng pH', 'xả thuốc']
              },
              {
                id: 'bai-17',
                number: 17,
                label: 'Bài 17',
                title: 'Kỹ thuật quấn trục uốn lạnh & uốn nóng (Setting) cơ bản',
                plannedFocus: 'Chọn cỡ trục, giấy uốn chống gãy ngọn, kiểm soát lực căng đều tay và cài nhiệt máy Setting an toàn.',
                keywords: ['quấn trục', 'uốn lạnh', 'uốn nóng', 'setting', 'cỡ trục']
              },
              {
                id: 'bai-18',
                number: 18,
                label: 'Bài 18',
                title: 'Kỹ thuật kẹp là thẳng (Duỗi tự nhiên) & sấy hoàn thiện phom tóc uốn/duỗi',
                plannedFocus: 'Chọn mức nhiệt máy là theo chất tóc, góc kẹp không gãy chân tóc và kỹ thuật sấy xoắn tay hoàn thiện sóng uốn.',
                keywords: ['kẹp là thẳng', 'duỗi tự nhiên', 'máy là', 'sấy hoàn thiện']
              }
            ]
          }
        ]
      },
      {
        id: 'phan-5',
        number: 5,
        label: 'Phần 5',
        title: 'Kỹ thuật nhuộm & xử lý nền cơ bản',
        description: 'Làm chủ tư duy màu sắc, cấp độ sáng tối, nồng độ Oxy và thao tác vào thuốc nhuộm đồng màu không bị rực chân.',
        chapters: [
          {
            id: 'chuong-5',
            number: 5,
            label: 'Chương 5',
            title: 'Màu sắc & thao tác nhuộm căn bản',
            lessons: [
              {
                id: 'bai-19',
                number: 19,
                label: 'Bài 19',
                title: 'Vòng tròn màu sắc, cấp độ sáng tối (Level 1–10) & nguyên lý triệt sắc',
                plannedFocus: '3 màu gốc – màu bậc 2, màu ẩn dưới nền tóc châu Á (Level 1–10) và quy tắc màu đối xứng triệt vàng/cam/đỏ.',
                keywords: ['vòng tròn màu sắc', 'level', 'tone', 'cấp độ sáng tối', 'triệt sắc', 'màu ẩn']
              },
              {
                id: 'bai-20',
                number: 20,
                label: 'Bài 20',
                title: 'Cơ chế của Oxy trợ nhuộm (3%, 6%, 9%, 12%) & cách tính công thức pha màu cơ bản',
                plannedFocus: 'Khả năng nâng sáng và bám hạt màu của từng nồng độ Oxy, tỷ lệ pha chuẩn và công thức cộng trừ Level cơ bản.',
                keywords: ['oxy trợ nhuộm', 'oxy 3%', 'oxy 6%', 'oxy 9%', 'oxy 12%', 'công thức pha màu']
              },
              {
                id: 'bai-21',
                number: 21,
                label: 'Bài 21',
                title: 'Kỹ thuật vào thuốc nhuộm một màu đồng nhất',
                plannedFocus: 'Xử lý nhiệt da đầu (vùng nóng chân tóc), thứ tự vào thân – ngọn – chân và kiểm tra đều màu trước khi xả.',
                keywords: ['nhuộm một màu', 'vào thuốc nhuộm', 'rực chân tóc', 'đồng màu']
              },
              {
                id: 'bai-22',
                number: 22,
                label: 'Bài 22',
                title: 'Kỹ thuật nhuộm phủ bạc chuẩn & nâng tông cơ bản',
                plannedFocus: 'Đặc tính sợi tóc bạc, cách phối màu tự nhiên (N) tăng độ bám và kỹ thuật nâng tông không tẩy.',
                keywords: ['phủ bạc', 'tóc bạc', 'nâng tông', 'màu tự nhiên']
              }
            ]
          }
        ]
      },
      {
        id: 'phan-6',
        number: 6,
        label: 'Phần 6',
        title: 'Kỹ thuật nâng cao & tư duy tư vấn tổng hợp',
        description: 'Kết nối toàn bộ kỹ năng cắt – uốn – nhuộm – phục hồi với tư duy thiết kế theo gương mặt và tư vấn chuyên nghiệp.',
        chapters: [
          {
            id: 'chuong-6',
            number: 6,
            label: 'Chương 6',
            title: 'Thiết kế nâng cao, xử lý sự cố & tư vấn',
            lessons: [
              {
                id: 'bai-23',
                number: 23,
                label: 'Bài 23',
                title: 'Thiết kế cắt nâng cao theo dáng mặt, chất tóc & xử lý xoáy tóc khó',
                plannedFocus: 'Phân tích tỷ lệ dáng mặt (tròn, vuông, dài, trái xoan), điều chỉnh khung viền và xử lý xoáy gáy/xoáy mái.',
                keywords: ['dáng mặt', 'thiết kế cắt', 'xoáy tóc', 'khung mặt']
              },
              {
                id: 'bai-24',
                number: 24,
                label: 'Bài 24',
                title: 'Thiết kế uốn nâng cao (sóng lơi, layer cụp, phồng chân) & pha thuốc hạ nồng độ cho tóc yếu',
                plannedFocus: 'Kỹ thuật đi trục kết hợp cho sóng lơi/layer cụp và phương pháp pha loãng, cân bằng pH cho tóc hư tổn.',
                keywords: ['sóng lơi', 'layer cụp', 'phồng chân', 'hạ nồng độ thuốc', 'tóc yếu']
              },
              {
                id: 'bai-25',
                number: 25,
                label: 'Bài 25',
                title: 'Xử lý nền nâng cao: tẩy tóc an toàn, màu thời trang & xử lý tóc loang 2–3 khúc màu',
                plannedFocus: 'Kiểm soát bột tẩy bảo vệ da đầu, kỹ thuật bù sắc/cân bằng nền trên tóc loang 2–3 khúc màu.',
                keywords: ['tẩy tóc', 'màu thời trang', 'tóc loang', 'cân bằng nền', 'khúc màu']
              },
              {
                id: 'bai-26',
                number: 26,
                label: 'Bài 26',
                title: 'Khắc phục sự cố hóa chất tại salon & phục hồi cấu trúc chuyên sâu',
                plannedFocus: 'Xử lý khẩn cấp khi tóc bị nhũn, cháy ngọn, xỉn màu hoặc kích ứng da đầu; quy trình phục hồi lõi tóc.',
                keywords: ['sự cố hóa chất', 'tóc nhũn', 'cháy ngọn', 'phục hồi cấu trúc', 'keratin']
              },
              {
                id: 'bai-27',
                number: 27,
                label: 'Bài 27',
                title: 'Tư duy tư vấn khách hàng toàn diện, thiết kế dịch vụ & chăm sóc sau làm',
                plannedFocus: 'Quy trình tư vấn 5 bước chẩn đoán đúng nhu cầu – ngân sách, báo giá minh bạch và hướng dẫn khách tự chăm sóc tại nhà.',
                keywords: ['tư vấn khách hàng', 'thiết kế dịch vụ', 'chăm sóc sau làm', 'giữ chân khách']
              }
            ]
          }
        ]
      },
      {
        id: 'phan-7',
        number: 7,
        label: 'Phần 7',
        title: 'Các vấn đề thường gặp, sự cố & cách xử lý thực tế',
        description: 'Hệ thống hóa cây quyết định chẩn đoán nguyên nhân gốc rễ và phác đồ xử lý an toàn mọi sự cố thực chiến trong cắt, uốn – duỗi, nhuộm và tình huống khách hàng.',
        chapters: [
          {
            id: 'chuong-7',
            number: 7,
            label: 'Chương 7',
            title: 'Chẩn đoán & xử lý sự cố thực chiến tại salon',
            lessons: [
              {
                id: 'bai-28',
                number: 28,
                label: 'Bài 28',
                title: 'Sự cố & cách xử lý trong kỹ thuật Cắt',
                plannedFocus: 'Xử lý lệch hai bên, hụt góc/mất khối, tỉa quá tay xơ ngọn, xoáy tóc khó; đánh giá ngưỡng chỉnh sửa an toàn và phương án chuyển phom.',
                keywords: ['sự cố cắt tóc', 'lệch hai bên', 'hụt góc', 'mất khối', 'tỉa quá tay', 'chuyển phom', 'xoáy tóc khó']
              },
              {
                id: 'bai-29',
                number: 29,
                label: 'Bài 29',
                title: 'Sự cố & cách xử lý trong Uốn – Duỗi',
                plannedFocus: 'Xử lý không lên sóng, nhả sóng nhanh, gãy nếp/xù bông, mềm nhũn quá giãn, duỗi không thẳng/gãy gập; quy tắc dừng phục hồi trước khi làm lại.',
                keywords: ['sự cố uốn duỗi', 'nhả sóng', 'gãy nếp', 'xù bông', 'mềm nhũn', 'duỗi không thẳng', 'gãy chân tóc']
              },
              {
                id: 'bai-30',
                number: 30,
                label: 'Bài 30',
                title: 'Sự cố & cách xử lý trong Nhuộm – Xử lý nền & Tình huống khách hàng',
                plannedFocus: 'Xử lý lệch tông, loang 2–3 khúc, rực chân, sập màu, bóc nền cũ; quy trình bình tĩnh khắc phục khi khách không hài lòng hoặc kích ứng da đầu.',
                keywords: ['sự cố nhuộm', 'lệch tông', 'sập màu', 'rực chân', 'bóc màu', 'khách không hài lòng', 'kích ứng da đầu']
              }
            ]
          }
        ]
      },
      {
        id: 'phan-8',
        number: 8,
        label: 'Phần 8',
        title: 'Vấn đề tóc chuyên sâu & phục hồi tóc hư tổn',
        description: 'Chẩn đoán sâu 5 cấp độ hư tổn, làm chủ nguyên lý cân bằng Đạm – Ẩm và triển khai quy trình hấp phục hồi chuyên sâu kết hợp an toàn với uốn, duỗi, nhuộm, tẩy.',
        chapters: [
          {
            id: 'chuong-8',
            number: 8,
            label: 'Chương 8',
            title: 'Chẩn đoán hư tổn & phục hồi cấu trúc chuyên sâu',
            lessons: [
              {
                id: 'bai-31',
                number: 31,
                label: 'Bài 31',
                title: 'Phân tầng mức độ hư tổn sợi tóc & nhận diện vấn đề chuyên sâu',
                plannedFocus: 'Phân loại 5 cấp độ hư tổn, nhận diện tóc tẩy nhiều lần, tóc chồng hóa chất, cháy nhiệt/mủn yếu và ranh giới an toàn khi can thiệp.',
                keywords: ['phân tầng hư tổn', '5 cấp độ hư tổn', 'tóc tẩy nhiều lần', 'chồng hóa chất', 'cháy nhiệt', 'build-up', 'ranh giới an toàn']
              },
              {
                id: 'bai-32',
                number: 32,
                label: 'Bài 32',
                title: 'Nguyên lý phục hồi cấu trúc, cấp ẩm & cân bằng đạm – ẩm',
                plannedFocus: 'Phân biệt nhóm nối cầu, đạm/keratin/amino acid, cấp ẩm và khóa biểu bì; tránh lỗi thừa đạm cứng giòn hay phủ silicone bề mặt kém bền.',
                keywords: ['cân bằng đạm ẩm', 'protein moisture balance', 'thừa đạm', 'protein overload', 'thiếu đạm', 'keratin', 'amino acid', 'bond builder']
              },
              {
                id: 'bai-33',
                number: 33,
                label: 'Bài 33',
                title: 'Quy trình hấp phục hồi chuyên sâu tại salon & phác đồ kết hợp dịch vụ',
                plannedFocus: 'Quy trình hấp phục hồi 6 bước chuẩn, kiểm soát nhiệt/kẹp siêu âm, cách kết hợp khi uốn – duỗi – nhuộm – tẩy và lên lộ trình theo buổi.',
                keywords: ['hấp phục hồi chuyên sâu', 'quy trình 6 bước', 'kẹp siêu âm', 'phác đồ kết hợp', 'lộ trình phục hồi theo buổi']
              }
            ]
          }
        ]
      },
      {
        id: 'phan-9',
        number: 9,
        label: 'Phần 9',
        title: 'Tư duy nghề – Tư duy thợ – Tư duy chủ',
        description: 'Hoàn thiện bản lĩnh nghề nghiệp lâu dài: từ kỷ luật và đạo đức làm nghề, trách nhiệm và kỹ năng giữ khách của thợ chính đến tư duy quản trị hệ thống của chủ salon.',
        chapters: [
          {
            id: 'chuong-9',
            number: 9,
            label: 'Chương 9',
            title: 'Phát triển bản lĩnh nghề nghiệp & quản trị salon',
            lessons: [
              {
                id: 'bai-34',
                number: 34,
                label: 'Bài 34',
                title: 'Tư duy nghề — Nghề bền vững, kỷ luật chuyên môn & đạo đức làm nghề',
                plannedFocus: 'Xây dựng tư duy làm nghề bền vững thay vì chạy theo trào lưu ăn xổi, giữ kỷ luật chuyên môn và đạo đức bảo vệ mái tóc khách hàng.',
                keywords: ['tư duy nghề', 'nghề bền vững', 'kỷ luật chuyên môn', 'đạo đức làm nghề', 'craftsmanship']
              },
              {
                id: 'bai-35',
                number: 35,
                label: 'Bài 35',
                title: 'Tư duy thợ — Trách nhiệm đầu tóc, phối hợp đội ngũ & giữ chân khách hàng',
                plannedFocus: 'Tinh thần làm chủ kết quả từng mái tóc, kỹ năng giao việc – phối hợp thợ phụ và hệ thống giữ chân khách quay lại ổn định.',
                keywords: ['tư duy thợ', 'trách nhiệm đầu tóc', 'phối hợp đội ngũ', 'giữ chân khách hàng', 'ownership', 'retention']
              },
              {
                id: 'bai-36',
                number: 36,
                label: 'Bài 36',
                title: 'Tư duy chủ — Quản trị vận hành, giá trị dịch vụ & xây dựng hệ thống salon',
                plannedFocus: 'Chuyển đổi từ thợ giỏi sang chủ salon: chuẩn hóa quy trình SOP, tính giá trị & kiểm soát chi phí, đào tạo nhân sự kế cận và xây hệ thống.',
                keywords: ['tư duy chủ', 'quản trị vận hành', 'hệ thống salon', 'SOP', 'định giá dịch vụ', 'quản trị nhân sự']
              }
            ]
          }
        ]
      },
      {
        id: 'phan-10',
        number: 10,
        label: 'Phần 10',
        title: 'Kiểm tra trình độ tổng hợp & cách đánh giá',
        description: 'Hệ thống bộ đề thi lý thuyết – tình huống, 6 trạm thi thực hành tay nghề và thang điểm đánh giá minh bạch để tự kiểm tra và xét thăng bậc tại salon.',
        chapters: [
          {
            id: 'chuong-10',
            number: 10,
            label: 'Chương 10',
            title: 'Đánh giá năng lực, thi tay nghề & xét thăng cấp',
            lessons: [
              {
                id: 'bai-37',
                number: 37,
                label: 'Bài 37',
                title: 'Bộ đề kiểm tra lý thuyết & chẩn đoán tình huống thực tế',
                plannedFocus: 'Đề kiểm tra 3 cấp độ (trắc nghiệm, câu hỏi ngắn, chẩn đoán tình huống salon) kèm đáp án và giải thích chi tiết.',
                keywords: ['đề kiểm tra lý thuyết', 'trắc nghiệm nghề tóc', 'tình huống salon', 'đáp án', 'tự kiểm tra']
              },
              {
                id: 'bai-38',
                number: 38,
                label: 'Bài 38',
                title: 'Đề thi thực hành tay nghề theo từng hạng mục',
                plannedFocus: '6 bài thi thực hành chuẩn salon (chia khu, gội – sấy, cắt, uốn – duỗi, nhuộm – nền, phục hồi – tư vấn) kèm khung thời gian và tiêu chí đạt.',
                keywords: ['đề thi thực hành', 'kiểm tra tay nghề', '6 hạng mục', 'thời gian tiêu chuẩn', 'check-point thi']
              },
              {
                id: 'bai-39',
                number: 39,
                label: 'Bài 39',
                title: 'Thang điểm đánh giá, tiêu chí đạt chuẩn & lộ trình thăng cấp',
                plannedFocus: 'Thang chấm 100 điểm 4 nhóm tiêu chí, 4 lỗi điểm liệt, ngưỡng đạt/chưa đạt và lộ trình xét thăng bậc từ học viên lên thợ phụ – thợ chính.',
                keywords: ['thang điểm đánh giá', 'rubric', 'lỗi điểm liệt', 'tiêu chí đạt chuẩn', 'lộ trình thăng cấp']
              }
            ]
          }
        ]
      }
    ]
  };
})(window);
