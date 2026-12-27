// Ngân hàng câu hỏi Ôn tập Cuối kì I - Giáo dục Kinh tế và Pháp luật 10 (SGK Kết nối tri thức với cuộc sống)
// Chủ đề (topic):
//   'cd1' (Chủ đề 1: Nền kinh tế và các chủ thể của nền kinh tế - Bài 1, 2)
//   'cd2' (Chủ đề 2: Thị trường và cơ chế thị trường - Bài 3, 4)
//   'cd3' (Chủ đề 3: Ngân sách nhà nước và thuế - Bài 5, 6)
//   'cd4' (Chủ đề 4: Sản xuất kinh doanh và các mô hình sản xuất kinh doanh - Bài 7)
//   'cd5' (Chủ đề 5: Tín dụng và cách sử dụng các dịch vụ tín dụng trong đời sống - Bài 8, 9)
//   'cd6' (Chủ đề 6: Lập kế hoạch tài chính cá nhân - Bài 10)
// Mức độ (level): 'biet' (Nhận biết), 'hieu' (Thông hiểu), 'vd' (Vận dụng)

const TOPICS = {
  cd1: { label: 'Chủ đề 1: Nền kinh tế & các chủ thể', color: '#1d4ed8', bg: '#dbeafe' },
  cd2: { label: 'Chủ đề 2: Thị trường & Cơ chế thị trường', color: '#0369a1', bg: '#e0f2fe' },
  cd3: { label: 'Chủ đề 3: Ngân sách nhà nước & Thuế', color: '#0f766e', bg: '#ccfbf1' },
  cd4: { label: 'Chủ đề 4: Sản xuất kinh doanh & Mô hình', color: '#7c3aed', bg: '#ede9fe' },
  cd5: { label: 'Chủ đề 5: Tín dụng & Dịch vụ tín dụng', color: '#b45309', bg: '#fef3c7' },
  cd6: { label: 'Chủ đề 6: Kế hoạch tài chính cá nhân', color: '#be185d', bg: '#fce7f3' }
};

const LEVELS = {
  biet: { label: 'Nhận biết', color: '#475569', bg: '#f1f5f9' },
  hieu: { label: 'Thông hiểu', color: '#0369a1', bg: '#e0f2fe' },
  vd: { label: 'Vận dụng', color: '#7c3aed', bg: '#ede9fe' }
};

const MCQ_QUESTIONS = [
  // ========== CHỦ ĐỀ 1: NỀN KINH TẾ VÀ CÁC CHỦ THỂ CỦA NỀN KINH TẾ (Câu 1 - 10) ==========
  {
    id: 1,
    topic: 'cd1',
    level: 'biet',
    question: 'Trong các hoạt động kinh tế cơ bản của đời sống xã hội, hoạt động nào đóng vai trò cơ bản nhất, quyết định các hoạt động khác?',
    options: [
      'A. Hoạt động sản xuất.',
      'B. Hoạt động phân phối.',
      'C. Hoạt động trao đổi.',
      'D. Hoạt động tiêu dùng.'
    ],
    answer: 'A',
    explanation: 'Hoạt động sản xuất tạo ra của cải vật chất và dịch vụ cho xã hội, là cơ sở, tiền đề và đóng vai trò cơ bản, quyết định nhất đối với phân phối, trao đổi và tiêu dùng.'
  },
  {
    id: 2,
    topic: 'cd1',
    level: 'biet',
    question: 'Hoạt động đưa sản phẩm từ nơi sản xuất đến tay người tiêu dùng được gọi là hoạt động gì?',
    options: [
      'A. Hoạt động sản xuất.',
      'B. Hoạt động tiêu dùng.',
      'C. Hoạt động phân phối – trao đổi.',
      'D. Hoạt động dự trữ.'
    ],
    answer: 'C',
    explanation: 'Phân phối là việc phân chia các yếu tố sản xuất cho các ngành, đơn vị sản xuất và phân chia sản phẩm từ người sản xuất đến người tiêu dùng; trao đổi là việc đưa sản phẩm đến tay người tiêu dùng. Hai khâu này đóng vai trò cầu nối giữa sản xuất và tiêu dùng.'
  },
  {
    id: 3,
    topic: 'cd1',
    level: 'biet',
    question: 'Trong đời sống kinh tế, hoạt động tiêu dùng giữ vai trò là',
    options: [
      'A. mục đích và động lực thúc đẩy sản xuất phát triển.',
      'B. khâu trung gian kết nối các doanh nghiệp với nhau.',
      'C. công cụ quản lý vĩ mô của bộ máy nhà nước.',
      'D. quá trình tạo ra trực tiếp các yếu tố đầu vào của sản xuất.'
    ],
    answer: 'A',
    explanation: 'Tiêu dùng là việc con người sử dụng sản phẩm hàng hóa, dịch vụ để thỏa mãn nhu cầu sản xuất và sinh hoạt. Tiêu dùng là mục đích cuối cùng và là động lực thúc đẩy, định hướng cho sản xuất phát triển.'
  },
  {
    id: 4,
    topic: 'cd1',
    level: 'biet',
    question: 'Chủ thể nào trong nền kinh tế sử dụng các yếu tố sản xuất để tạo ra hàng hóa, dịch vụ nhằm đáp ứng nhu cầu xã hội và thu lợi nhuận?',
    options: [
      'A. Chủ thể sản xuất.',
      'B. Chủ thể tiêu dùng.',
      'C. Chủ thể trung gian.',
      'D. Chủ thể Nhà nước.'
    ],
    answer: 'A',
    explanation: 'Chủ thể sản xuất gồm các nhà đầu tư, người sản xuất, kinh doanh trực tiếp sử dụng yếu tố sản xuất (vốn, lao động, tài nguyên, công nghệ) để tạo ra hàng hóa, dịch vụ phục vụ xã hội và tìm kiếm lợi nhuận.'
  },
  {
    id: 5,
    topic: 'cd1',
    level: 'biet',
    question: 'Trong nền kinh tế thị trường, chủ thể nào đóng vai trò là cầu nối giúp kết nối quan hệ mua – bán giữa người sản xuất và người tiêu dùng?',
    options: [
      'A. Chủ thể sản xuất.',
      'B. Chủ thể trung gian.',
      'C. Chủ thể tiêu dùng.',
      'D. Chủ thể Nhà nước.'
    ],
    answer: 'B',
    explanation: 'Chủ thể trung gian (thương nhân, đại lý, siêu thị, sàn thương mại điện tử, nhà môi giới chứng khoán, bất động sản, việc làm...) đóng vai trò cầu nối giữa sản xuất và tiêu dùng, giúp nền kinh tế vận hành linh hoạt, hiệu quả.'
  },
  {
    id: 6,
    topic: 'cd1',
    level: 'hieu',
    question: 'Hoạt động nào sau đây thể hiện vai trò quản lý kinh tế của chủ thể Nhà nước trong nền kinh tế?',
    options: [
      'A. Mở chuỗi cửa hàng bán lẻ để phân phối nông sản sạch.',
      'B. Ban hành hệ thống pháp luật, chính sách thuế và bình ổn giá thị trường.',
      'C. Nghiên cứu thị hiếu khách hàng để thiết kế mẫu mã quần áo mới.',
      'D. Mua sắm hàng hóa thân thiện môi trường cho gia đình.'
    ],
    answer: 'B',
    explanation: 'Chủ thể Nhà nước thực hiện chức năng quản lý nhà nước về kinh tế thông qua việc xây dựng chiến lược, quy hoạch, ban hành pháp luật, chính sách kinh tế, điều tiết thị trường và khắc phục những khuyết tật của thị trường.'
  },
  {
    id: 7,
    topic: 'cd1',
    level: 'hieu',
    question: 'Ngoài mục tiêu tìm kiếm lợi nhuận, chủ thể sản xuất còn phải thực hiện trách nhiệm xã hội nào sau đây?',
    options: [
      'A. Tối đa hóa doanh thu bằng mọi giá kể cả dùng phụ gia cấm.',
      'B. Cung cấp hàng hóa an toàn, không gây hại cho sức khỏe và môi trường.',
      'C. Chỉ sản xuất hàng hóa xa xỉ cho nhóm khách hàng thu nhập cao.',
      'D. Hạn chế công khai nguồn gốc nguyên liệu để giữ bí mật kinh doanh.'
    ],
    answer: 'B',
    explanation: 'Theo SGK GD KTPL 10, chủ thể sản xuất không chỉ hướng tới lợi nhuận mà còn có trách nhiệm xã hội: cung cấp những hàng hóa, dịch vụ bảo đảm chất lượng, không gây tổn hại tới sức khỏe, lợi ích con người và môi trường sinh thái.'
  },
  {
    id: 8,
    topic: 'cd1',
    level: 'hieu',
    question: 'Hành vi nào dưới đây thể hiện trách nhiệm xã hội của chủ thể tiêu dùng?',
    options: [
      'A. Ưu tiên mua sản phẩm giá rẻ nhất mà không quan tâm nguồn gốc.',
      'B. Mua sắm theo trào lưu dẫn đến lãng phí thực phẩm và đồ dùng.',
      'C. Lựa chọn sản phẩm xanh, tiết kiệm năng lượng và tẩy chay hàng giả.',
      'D. Chấp nhận sử dụng hàng hóa kém chất lượng để tiết kiệm chi phí.'
    ],
    answer: 'C',
    explanation: 'Chủ thể tiêu dùng có trách nhiệm đối với sự phát triển bền vững của xã hội thông qua việc tiêu dùng thông minh, tiết kiệm, ưu tiên sản phẩm thân thiện với môi trường và kiên quyết nói không với hàng giả, hàng độc hại.'
  },
  {
    id: 9,
    topic: 'cd1',
    level: 'vd',
    question: 'Chị M mở một sàn giao dịch trực tuyến kết nối các hợp tác xã trồng trái cây ở miền Tây với các siêu thị và người mua tại TP. Hồ Chí Minh. Trong nền kinh tế, chị M đang đóng vai trò là',
    options: [
      'A. chủ thể sản xuất.',
      'B. chủ thể trung gian.',
      'C. chủ thể tiêu dùng.',
      'D. chủ thể Nhà nước.'
    ],
    answer: 'B',
    explanation: 'Chị M không trực tiếp trồng trái cây cũng không mua để tự tiêu dùng, mà tổ chức kết nối giữa nơi sản xuất (hợp tác xã) với người phân phối/tiêu dùng → đây là vai trò của chủ thể trung gian.'
  },
  {
    id: 10,
    topic: 'cd1',
    level: 'vd',
    question: 'Khi giá xăng dầu thế giới tăng đột biến, Chính phủ quyết định giảm thuế bảo vệ môi trường đối với xăng dầu và sử dụng Quỹ bình ổn giá để tránh gây sốc cho sản xuất và đời sống. Việc làm này thể hiện vai trò nào của chủ thể Nhà nước?',
    options: [
      'A. Trực tiếp thay thế doanh nghiệp sản xuất mọi loại hàng hóa.',
      'B. Điều tiết, bình ổn kinh tế vĩ mô và bảo đảm an sinh xã hội.',
      'C. Làm cầu nối giao dịch giữa người mua và người bán lẻ.',
      'D. Định hướng tiêu dùng thông qua quảng cáo thương mại.'
    ],
    answer: 'B',
    explanation: 'Sử dụng công cụ thuế và quỹ bình ổn giá là biểu hiện rõ nét vai trò quản lý vĩ mô, điều tiết thị trường, bình ổn giá cả và bảo vệ đời sống nhân dân của chủ thể Nhà nước.'
  },

  // ========== CHỦ ĐỀ 2: THỊ TRƯỜNG VÀ CƠ CHẾ THỊ TRƯỜNG (Câu 11 - 20) ==========
  {
    id: 11,
    topic: 'cd2',
    level: 'biet',
    question: 'Theo nghĩa hiện đại trong kinh tế học, thị trường được hiểu là',
    options: [
      'A. chỉ những khu chợ truyền thống có người bán và người mua gặp mặt trực tiếp.',
      'B. lĩnh vực trao đổi, mua bán mà ở đó các chủ thể kinh tế tác động qua lại lẫn nhau để xác định giá cả và số lượng hàng hóa, dịch vụ.',
      'C. nơi Nhà nước cấp phát hàng hóa theo định mức cho toàn dân.',
      'D. hệ thống các nhà máy, xí nghiệp trực tiếp chế tạo ra tư liệu sản xuất.'
    ],
    answer: 'B',
    explanation: 'Thị trường là lĩnh vực trao đổi, mua bán mà ở đó các chủ thể kinh tế tác động qua lại lẫn nhau để xác định giá cả và số lượng hàng hóa, dịch vụ (bao gồm cả thị trường truyền thống lẫn thị trường trực tuyến).'
  },
  {
    id: 12,
    topic: 'cd2',
    level: 'biet',
    question: 'Căn cứ vào đối tượng giao dịch, mua bán, thị trường được phân chia thành những loại nào sau đây?',
    options: [
      'A. Thị trường trong nước và thị trường quốc tế.',
      'B. Thị trường tư liệu sản xuất và thị trường tư liệu tiêu dùng.',
      'C. Thị trường hàng hóa và thị trường dịch vụ.',
      'D. Thị trường cạnh tranh hoàn hảo và thị trường độc quyền.'
    ],
    answer: 'C',
    explanation: 'Theo đối tượng giao dịch, mua bán, thị trường chia thành thị trường hàng hóa (lúa gạo, xăng dầu, quần áo...) và thị trường dịch vụ (du lịch, tài chính, y tế, chăm sóc sắc đẹp...).'
  },
  {
    id: 13,
    topic: 'cd2',
    level: 'biet',
    question: 'Thị trường lúa gạo, thị trường máy móc nông nghiệp và thị trường nguyên liệu thép thuộc cách phân loại nào dưới đây?',
    options: [
      'A. Phân loại theo phạm vi hoạt động.',
      'B. Phân loại theo đối tượng giao dịch cụ thể (thị trường hàng hóa).',
      'C. Phân loại theo tính chất cạnh tranh.',
      'D. Phân loại theo chủ thể quản lý.'
    ],
    answer: 'B',
    explanation: 'Lúa gạo, máy móc, nguyên liệu thép đều là hàng hóa vật chất cụ thể → thuộc nhóm thị trường hàng hóa khi phân loại theo đối tượng giao dịch.'
  },
  {
    id: 14,
    topic: 'cd2',
    level: 'biet',
    question: 'Khi một sản phẩm được người tiêu dùng chấp nhận mua trên thị trường, điều đó chứng tỏ thị trường đã thực hiện chức năng nào?',
    options: [
      'A. Chức năng thừa nhận.',
      'B. Chức năng dự trữ.',
      'C. Chức năng cưỡng chế.',
      'D. Chức năng phân phối thu nhập.'
    ],
    answer: 'A',
    explanation: 'Chức năng thừa nhận của thị trường là thừa nhận công dụng xã hội của hàng hóa và lao động đã hao phí để sản xuất ra nó. Nếu hàng hóa bán được tức là đã được thị trường thừa nhận.'
  },
  {
    id: 15,
    topic: 'cd2',
    level: 'hieu',
    question: 'Thị trường cung cấp cho người sản xuất và người tiêu dùng biết về quy mô cung – cầu, giá cả, chất lượng, chủng loại hàng hóa là biểu hiện của chức năng nào?',
    options: [
      'A. Chức năng thừa nhận.',
      'B. Chức năng thông tin.',
      'C. Chức năng điều tiết.',
      'D. Chức năng kiểm soát.'
    ],
    answer: 'B',
    explanation: 'Chức năng thông tin của thị trường giúp các chủ thể nắm bắt kịp thời tình hình cung – cầu, giá cả, chất lượng, mẫu mã, điều kiện mua bán để đưa ra quyết định kinh tế phù hợp.'
  },
  {
    id: 16,
    topic: 'cd2',
    level: 'biet',
    question: 'Hệ thống các quan hệ kinh tế mang tính tự điều chỉnh tuân theo yêu cầu của các quy luật kinh tế (giá trị, cung – cầu, cạnh tranh) được gọi là',
    options: [
      'A. cơ chế kế hoạch hóa tập trung.',
      'B. cơ chế thị trường.',
      'C. cơ chế bao cấp hành chính.',
      'D. cơ chế phân phối bình quân.'
    ],
    answer: 'B',
    explanation: 'Cơ chế thị trường là hệ thống các quan hệ kinh tế mang tính tự điều chỉnh tuân theo yêu cầu của các quy luật kinh tế cơ bản như quy luật giá trị, quy luật cung – cầu, quy luật cạnh tranh.'
  },
  {
    id: 17,
    topic: 'cd2',
    level: 'hieu',
    question: 'Nội dung nào sau đây là ưu điểm nổi bật của cơ chế thị trường?',
    options: [
      'A. Tự động xóa bỏ hoàn toàn sự phân hóa giàu – nghèo trong xã hội.',
      'B. Ngăn chặn triệt để tình trạng ô nhiễm môi trường và hàng giả.',
      'C. Kích thích tính năng động, sáng tạo, ứng dụng khoa học – công nghệ và phân bổ nguồn lực hiệu quả.',
      'D. Loại bỏ hoàn toàn nguy cơ khủng hoảng kinh tế chu kỳ.'
    ],
    answer: 'C',
    explanation: 'Ưu điểm của cơ chế thị trường là kích thích sáng tạo, thúc đẩy đổi mới công nghệ, nâng cao năng suất, phân bổ nguồn lực tối ưu và đáp ứng ngày càng tốt nhu cầu người tiêu dùng. Các phương án A, B, D chính là nhược điểm của cơ chế thị trường.'
  },
  {
    id: 18,
    topic: 'cd2',
    level: 'hieu',
    question: 'Nhược điểm nào sau đây đòi hỏi Nhà nước phải can thiệp, điều tiết đối với cơ chế thị trường?',
    options: [
      'A. Hàng hóa ngày càng đa dạng về mẫu mã và chất lượng.',
      'B. Tiềm ẩn rủi ro khủng hoảng, ô nhiễm môi trường, cạnh tranh không lành mạnh và phân hóa giàu – nghèo.',
      'C. Doanh nghiệp chủ động tìm kiếm thị trường tiêu thụ mới.',
      'D. Người tiêu dùng có nhiều sự lựa chọn phù hợp với thu nhập.'
    ],
    answer: 'B',
    explanation: 'Vì chạy theo lợi nhuận tối đa, cơ chế thị trường tự phát tiềm ẩn nhiều khuyết tật: khủng hoảng kinh tế, ô nhiễm môi trường, cạn kiệt tài nguyên, gian lận thương mại và phân hóa giàu – nghèo sâu sắc.'
  },
  {
    id: 19,
    topic: 'cd2',
    level: 'biet',
    question: 'Giá bán thực tế của hàng hóa trên thị trường hay giá cả hàng hóa được thỏa thuận giữa người mua và người bán được gọi là',
    options: [
      'A. giá thành sản xuất.',
      'B. giá cả thị trường.',
      'C. giá trị thặng dư.',
      'D. giá niêm yết cố định.'
    ],
    answer: 'B',
    explanation: 'Giá cả thị trường là giá bán thực tế của hàng hóa trên thị trường hay giá cả hàng hóa được thỏa thuận giữa người mua và người bán tại một thời điểm, địa điểm nhất định.'
  },
  {
    id: 20,
    topic: 'cd2',
    level: 'vd',
    question: 'Nhận thấy giá sầu riêng xuất khẩu tăng cao và mang lại lợi nhuận lớn, nhiều doanh nghiệp chế biến nông sản đã chuyển vốn đầu tư sang mở rộng dây chuyền cấp đông sầu riêng. Hiện tượng này phản ánh trực tiếp chức năng nào của giá cả thị trường và thị trường?',
    options: [
      'A. Chức năng phân bổ nguồn lực và điều tiết, kích thích sản xuất.',
      'B. Chức năng xóa bỏ cạnh tranh giữa các doanh nghiệp.',
      'C. Chức năng phân phối lại thu nhập cho người yếu thế.',
      'D. Chức năng quản lý hành chính của cơ quan nhà nước.'
    ],
    answer: 'A',
    explanation: 'Giá cả tăng cao phát đi tín hiệu lợi nhuận, từ đó điều tiết và phân bổ các nguồn lực (vốn, lao động, công nghệ) dịch chuyển sang ngành có hiệu quả cao hơn — đây là chức năng phân bổ nguồn lực và điều tiết, kích thích sản xuất.'
  },

  // ========== CHỦ ĐỀ 3: NGÂN SÁCH NHÀ NƯỚC VÀ THUẾ (Câu 21 - 30) ==========
  {
    id: 21,
    topic: 'cd3',
    level: 'biet',
    question: 'Ngân sách nhà nước là toàn bộ các khoản thu, chi của Nhà nước được dự toán và thực hiện trong một khoảng thời gian nhất định do cơ quan nào quyết định?',
    options: [
      'A. Các tập đoàn kinh tế tư nhân.',
      'B. Cơ quan nhà nước có thẩm quyền (Quốc hội).',
      'C. Các ngân hàng thương mại cổ phần.',
      'D. Hiệp hội bảo vệ người tiêu dùng.'
    ],
    answer: 'B',
    explanation: 'Ngân sách nhà nước mang tính pháp lý cao, do cơ quan nhà nước có thẩm quyền (Quốc hội) quyết định và thực hiện trong một năm tài chính để bảo đảm thực hiện các chức năng, nhiệm vụ của Nhà nước.'
  },
  {
    id: 22,
    topic: 'cd3',
    level: 'biet',
    question: 'Hoạt động thu, chi của ngân sách nhà nước được thực hiện theo nguyên tắc nào dưới đây?',
    options: [
      'A. Hoàn trả trực tiếp đầy đủ cả gốc và lãi cho người nộp.',
      'B. Không hoàn trả trực tiếp.',
      'C. Tự nguyện đóng góp tùy theo sở thích từng cá nhân.',
      'D. Chia đều khoản thu cho tất cả doanh nghiệp trong nước.'
    ],
    answer: 'B',
    explanation: 'Một đặc điểm quan trọng của ngân sách nhà nước là hoạt động thu, chi thực hiện theo nguyên tắc không hoàn trả trực tiếp (người nộp thuế không nhận lại ngay khoản tiền tương ứng mà hưởng lợi gián tiếp qua hạ tầng, y tế, giáo dục, quốc phòng...).'
  },
  {
    id: 23,
    topic: 'cd3',
    level: 'hieu',
    question: 'Việc Nhà nước chi ngân sách xây dựng đường cao tốc, trường học vùng sâu vùng xa và hỗ trợ hộ nghèo thể hiện vai trò nào của ngân sách nhà nước?',
    options: [
      'A. Chỉ phục vụ mục tiêu thu lợi nhuận thương mại cho Nhà nước.',
      'B. Định hướng phát triển kinh tế – xã hội và bảo đảm công bằng, an sinh xã hội.',
      'C. Thay thế hoàn toàn vai trò đầu tư của khu vực kinh tế tư nhân.',
      'D. Hạn chế sự phát triển của các đô thị lớn.'
    ],
    answer: 'B',
    explanation: 'Ngân sách nhà nước giúp đầu tư phát triển kết cấu hạ tầng, định hướng sản xuất vào những vùng/lĩnh vực cần thiết và thực hiện công bằng xã hội thông qua các chính sách phúc lợi, hỗ trợ người yếu thế.'
  },
  {
    id: 24,
    topic: 'cd3',
    level: 'biet',
    question: 'Khoản nộp ngân sách nhà nước mang tính bắt buộc của tổ chức, hộ gia đình, hộ kinh doanh, cá nhân theo quy định của pháp luật được gọi là',
    options: [
      'A. từ thiện.',
      'B. thuế.',
      'C. tín dụng.',
      'D. cổ tức.'
    ],
    answer: 'B',
    explanation: 'Thuế là một khoản nộp ngân sách nhà nước bắt buộc của tổ chức, hộ gia đình, hộ kinh doanh, cá nhân theo quy định của các luật thuế.'
  },
  {
    id: 25,
    topic: 'cd3',
    level: 'biet',
    question: 'Đối với ngân sách nhà nước, thuế giữ vai trò là',
    options: [
      'A. nguồn thu phụ, không ổn định và chiếm tỉ trọng nhỏ.',
      'B. nguồn thu chính, ổn định và quan trọng nhất của ngân sách nhà nước.',
      'C. khoản vay tạm thời phải hoàn trả có lãi cho công dân.',
      'D. nguồn vốn đầu tư độc quyền của các ngân hàng thương mại.'
    ],
    answer: 'B',
    explanation: 'Thuế là nguồn thu chính, ổn định và chiếm tỉ trọng lớn nhất trong tổng thu ngân sách nhà nước; đồng thời là công cụ điều tiết thị trường và điều tiết thu nhập.'
  },
  {
    id: 26,
    topic: 'cd3',
    level: 'biet',
    question: 'Loại thuế nào sau đây thuộc nhóm thuế trực thu?',
    options: [
      'A. Thuế giá trị gia tăng (GTGT).',
      'B. Thuế tiêu thụ đặc biệt.',
      'C. Thuế thu nhập cá nhân.',
      'D. Thuế xuất khẩu, nhập khẩu.'
    ],
    answer: 'C',
    explanation: 'Thuế trực thu đánh trực tiếp vào thu nhập hoặc tài sản của tổ chức, cá nhân (người nộp thuế đồng thời là người chịu thuế), điển hình là Thuế thu nhập cá nhân và Thuế thu nhập doanh nghiệp.'
  },
  {
    id: 27,
    topic: 'cd3',
    level: 'hieu',
    question: 'Điểm khác biệt cơ bản giữa thuế gián thu và thuế trực thu là ở thuế gián thu,',
    options: [
      'A. người nộp thuế đồng thời là người trực tiếp chịu thuế.',
      'B. thuế được cộng vào giá bán hàng hóa, dịch vụ nên người tiêu dùng là người chịu thuế cuối cùng.',
      'C. chỉ áp dụng đối với các doanh nghiệp có vốn đầu tư nước ngoài.',
      'D. công dân có quyền tự quyết định mức thuế mình muốn đóng.'
    ],
    answer: 'B',
    explanation: 'Ở thuế gián thu (GTGT, tiêu thụ đặc biệt, bảo vệ môi trường, xuất nhập khẩu...), doanh nghiệp/người bán là người nộp thuế cho Nhà nước, nhưng khoản thuế đã cấu thành trong giá bán nên người tiêu dùng cuối cùng mới là người chịu thuế.'
  },
  {
    id: 28,
    topic: 'cd3',
    level: 'hieu',
    question: 'Nhà nước áp dụng mức thuế tiêu thụ đặc biệt cao đối với thuốc lá, rượu bia nhằm mục đích chủ yếu nào sau đây?',
    options: [
      'A. Khuyến khích người dân tiêu dùng nhiều hơn các mặt hàng này.',
      'B. Hạn chế sản xuất và tiêu dùng những hàng hóa không có lợi cho sức khỏe cộng đồng.',
      'C. Hỗ trợ các doanh nghiệp sản xuất rượu bia tăng nhanh lợi nhuận.',
      'D. Xóa bỏ hoàn toàn thuế giá trị gia tăng trên thị trường.'
    ],
    answer: 'B',
    explanation: 'Thuế là công cụ điều tiết thị trường, hướng dẫn sản xuất và tiêu dùng. Đánh thuế tiêu thụ đặc biệt cao vào rượu bia, thuốc lá giúp hạn chế tiêu dùng sản phẩm có hại cho sức khỏe và tăng thu ngân sách.'
  },
  {
    id: 29,
    topic: 'cd3',
    level: 'vd',
    question: 'Anh K mua một chiếc máy tính xách tay tại cửa hàng điện máy với hóa đơn ghi rõ đã bao gồm 10% thuế GTGT. Trong trường hợp này, anh K đang là người chịu loại thuế nào?',
    options: [
      'A. Thuế trực thu.',
      'B. Thuế gián thu.',
      'C. Thuế thu nhập doanh nghiệp.',
      'D. Thuế tài nguyên.'
    ],
    answer: 'B',
    explanation: 'Thuế giá trị gia tăng (GTGT / VAT) là thuế gián thu đánh vào giá trị tăng thêm của hàng hóa, dịch vụ. Cửa hàng điện máy kê khai nộp thuế, còn anh K (người mua hàng) là người chịu thuế gián tiếp qua giá mua.'
  },
  {
    id: 30,
    topic: 'cd3',
    level: 'vd',
    question: 'Hành vi nào dưới đây của công dân là thực hiện đúng nghĩa vụ đối với ngân sách nhà nước và pháp luật về thuế?',
    options: [
      'A. Khai báo doanh thu thấp hơn thực tế để giảm số thuế phải nộp.',
      'B. Yêu cầu người bán không xuất hóa đơn để né thuế giá trị gia tăng.',
      'C. Kê khai trung thực, nộp thuế đầy đủ, đúng hạn và sử dụng tiết kiệm tài sản công.',
      'D. Chậm nộp thuế nhiều tháng vì cho rằng Nhà nước đã có nhiều nguồn thu khác.'
    ],
    answer: 'C',
    explanation: 'Công dân có nghĩa vụ kê khai thuế trung thực, nộp thuế đầy đủ và đúng thời hạn theo quy định pháp luật; đồng thời sử dụng tiết kiệm, hiệu quả các khoản kinh phí từ ngân sách nhà nước.'
  },

  // ========== CHỦ ĐỀ 4: SẢN XUẤT KINH DOANH VÀ CÁC MÔ HÌNH SXKD (Câu 31 - 40) ==========
  {
    id: 31,
    topic: 'cd4',
    level: 'biet',
    question: 'Sản xuất kinh doanh là quá trình sử dụng các yếu tố đầu vào để tạo ra sản phẩm hàng hóa, dịch vụ cung cấp cho thị trường nhằm mục đích cơ bản là',
    options: [
      'A. thu lợi nhuận và đáp ứng nhu cầu tiêu dùng của xã hội.',
      'B. chỉ để tự cung tự cấp trong nội bộ gia đình.',
      'C. thực hiện hoạt động từ thiện không thu phí.',
      'D. thay thế vai trò quản lý hành chính của Nhà nước.'
    ],
    answer: 'A',
    explanation: 'Sản xuất kinh doanh tạo ra hàng hóa, dịch vụ đáp ứng nhu cầu thị trường để thu lợi nhuận; đồng thời góp phần tạo việc làm, tăng thu nhập, đóng góp ngân sách và thúc đẩy tăng trưởng kinh tế.'
  },
  {
    id: 32,
    topic: 'cd4',
    level: 'biet',
    question: 'Mô hình sản xuất kinh doanh nào sau đây có đặc điểm quy mô nhỏ lẻ, vốn ít, bộ máy gọn nhẹ, do một cá nhân hoặc các thành viên hộ gia đình đăng ký thành lập và chịu trách nhiệm bằng toàn bộ tài sản?',
    options: [
      'A. Công ty cổ phần.',
      'B. Mô hình hộ sản xuất kinh doanh.',
      'C. Công ty trách nhiệm hữu hạn hai thành viên trở lên.',
      'D. Doanh nghiệp nhà nước.'
    ],
    answer: 'B',
    explanation: 'Hộ sản xuất kinh doanh do một cá nhân hoặc các thành viên hộ gia đình đăng ký thành lập, chịu trách nhiệm bằng toàn bộ tài sản của mình đối với hoạt động kinh doanh; quy mô nhỏ, linh hoạt, dễ quản lý.'
  },
  {
    id: 33,
    topic: 'cd4',
    level: 'biet',
    question: 'Mô hình Hợp tác xã được thành lập dựa trên nguyên tắc tổ chức nào sau đây?',
    options: [
      'A. Do một cá nhân duy nhất bỏ toàn bộ vốn và toàn quyền quyết định.',
      'B. Tổ chức kinh tế tập thể, đồng sở hữu, có tư cách pháp nhân, do ít nhất 7 thành viên tự nguyện thành lập và bình đẳng trong quản lý.',
      'C. Doanh nghiệp chỉ được hoạt động trong lĩnh vực ngân hàng, tài chính.',
      'D. Thành viên góp nhiều vốn hơn thì có số phiếu biểu quyết nhiều hơn.'
    ],
    answer: 'B',
    explanation: 'Theo SGK GD KTPL 10, Hợp tác xã là tổ chức kinh tế tập thể, đồng sở hữu, có tư cách pháp nhân, do ít nhất 7 thành viên tự nguyện thành lập; các thành viên bình đẳng trong quản lý (mỗi thành viên có 1 phiếu biểu quyết không phụ thuộc vốn góp).'
  },
  {
    id: 34,
    topic: 'cd4',
    level: 'biet',
    question: 'Doanh nghiệp do một cá nhân làm chủ và tự chịu trách nhiệm bằng toàn bộ tài sản của mình về mọi hoạt động của doanh nghiệp là',
    options: [
      'A. công ty trách nhiệm hữu hạn một thành viên.',
      'B. doanh nghiệp tư nhân.',
      'C. công ty hợp danh.',
      'D. công ty cổ phần.'
    ],
    answer: 'B',
    explanation: 'Doanh nghiệp tư nhân do một cá nhân làm chủ, chịu trách nhiệm vô hạn bằng toàn bộ tài sản của mình, không có tư cách pháp nhân và không được phát hành bất kỳ loại chứng khoán nào.'
  },
  {
    id: 35,
    topic: 'cd4',
    level: 'biet',
    question: 'Trong các loại hình doanh nghiệp sau, loại hình nào có vốn điều lệ được chia thành nhiều phần bằng nhau gọi là cổ phần và có quyền phát hành cổ phần để huy động vốn?',
    options: [
      'A. Doanh nghiệp tư nhân.',
      'B. Công ty hợp danh.',
      'C. Công ty trách nhiệm hữu hạn.',
      'D. Công ty cổ phần.'
    ],
    answer: 'D',
    explanation: 'Công ty cổ phần có vốn điều lệ chia thành nhiều phần bằng nhau gọi là cổ phần; tối thiểu 3 cổ đông và không hạn chế số lượng tối đa; có quyền phát hành cổ phần, trái phiếu và các chứng khoán khác.'
  },
  {
    id: 36,
    topic: 'cd4',
    level: 'hieu',
    question: 'Điểm khác nhau cơ bản về trách nhiệm tài sản giữa chủ doanh nghiệp tư nhân và chủ sở hữu công ty TNHH một thành viên là',
    options: [
      'A. chủ doanh nghiệp tư nhân chịu trách nhiệm vô hạn, còn chủ công ty TNHH một thành viên chịu trách nhiệm hữu hạn trong phạm vi vốn điều lệ.',
      'B. cả hai đều chỉ chịu trách nhiệm trong phạm vi vốn đã góp.',
      'C. chủ công ty TNHH một thành viên phải chịu trách nhiệm bằng toàn bộ tài sản cá nhân.',
      'D. doanh nghiệp tư nhân được phát hành cổ phiếu còn công ty TNHH thì không.'
    ],
    answer: 'A',
    explanation: 'Chủ doanh nghiệp tư nhân chịu trách nhiệm vô hạn bằng toàn bộ tài sản của mình (kể cả tài sản không đưa vào kinh doanh), còn chủ sở hữu công ty TNHH 1 thành viên chỉ chịu trách nhiệm trong phạm vi số vốn điều lệ của công ty.'
  },
  {
    id: 37,
    topic: 'cd4',
    level: 'hieu',
    question: 'Công ty trách nhiệm hữu hạn hai thành viên trở lên có quy định về số lượng thành viên như thế nào?',
    options: [
      'A. Tối thiểu 3 thành viên và không giới hạn tối đa.',
      'B. Từ 2 đến tối đa 50 thành viên (là tổ chức hoặc cá nhân).',
      'C. Phải có ít nhất 7 thành viên là cá nhân.',
      'D. Chỉ gồm duy nhất 2 cá nhân hợp danh.'
    ],
    answer: 'B',
    explanation: 'Công ty TNHH hai thành viên trở lên có từ 2 đến 50 thành viên là tổ chức hoặc cá nhân; các thành viên chịu trách nhiệm trong phạm vi số vốn đã cam kết góp vào doanh nghiệp.'
  },
  {
    id: 38,
    topic: 'cd4',
    level: 'hieu',
    question: 'Trong công ty hợp danh, nhóm thành viên nào bắt buộc phải là cá nhân và chịu trách nhiệm bằng toàn bộ tài sản của mình về các nghĩa vụ của công ty?',
    options: [
      'A. Cổ đông phổ thông.',
      'B. Thành viên hợp danh (ít nhất 2 thành viên).',
      'C. Thành viên góp vốn.',
      'D. Người lao động làm công ăn lương.'
    ],
    answer: 'B',
    explanation: 'Công ty hợp danh phải có ít nhất 2 thành viên hợp danh là cá nhân, là chủ sở hữu chung và chịu trách nhiệm vô hạn bằng toàn bộ tài sản của mình; ngoài ra có thể có thêm thành viên góp vốn chịu trách nhiệm hữu hạn.'
  },
  {
    id: 39,
    topic: 'cd4',
    level: 'biet',
    question: 'Doanh nghiệp nhà nước là doanh nghiệp do Nhà nước nắm giữ tỉ lệ vốn điều lệ như thế nào?',
    options: [
      'A. Dưới 20% vốn điều lệ.',
      'B. Từ 30% đến 49% vốn điều lệ.',
      'C. Trên 50% vốn điều lệ (hoặc 100% vốn điều lệ).',
      'D. Không nắm giữ vốn nhưng cử người giám sát.'
    ],
    answer: 'C',
    explanation: 'Doanh nghiệp nhà nước bao gồm các doanh nghiệp do Nhà nước nắm giữ 100% vốn điều lệ hoặc trên 50% vốn điều lệ / tổng số cổ phần có quyền biểu quyết.'
  },
  {
    id: 40,
    topic: 'cd4',
    level: 'vd',
    question: 'Bốn người bạn cùng góp vốn mở một xưởng sản xuất đồ gỗ nội thất. Họ muốn có tư cách pháp nhân, chỉ chịu trách nhiệm trong phạm vi số vốn góp và muốn sau này có thể phát hành cổ phiếu ra công chúng để huy động vốn mở rộng quy mô lớn. Họ nên chọn mô hình nào?',
    options: [
      'A. Hộ sản xuất kinh doanh.',
      'B. Doanh nghiệp tư nhân.',
      'C. Công ty cổ phần.',
      'D. Công ty hợp danh.'
    ],
    answer: 'C',
    explanation: 'Có 4 người (đạt yêu cầu tối thiểu 3 cổ đông), muốn có tư cách pháp nhân, trách nhiệm hữu hạn và đặc biệt là có quyền phát hành cổ phiếu huy động vốn đại chúng → chỉ Công ty cổ phần đáp ứng đầy đủ các tiêu chí này.'
  },

  // ========== CHỦ ĐỀ 5: TÍN DỤNG VÀ CÁCH SỬ DỤNG CÁC DỊCH VỤ TÍN DỤNG (Câu 41 - 50) ==========
  {
    id: 41,
    topic: 'cd5',
    level: 'biet',
    question: 'Tín dụng là quan hệ vay mượn giữa người cho vay và người vay dựa trên nguyên tắc cốt lõi nào sau đây?',
    options: [
      'A. Không hoàn trả trực tiếp.',
      'B. Có hoàn trả cả gốc và lãi sau một thời hạn nhất định.',
      'C. Chỉ hoàn trả phần gốc, không tính lãi suất.',
      'D. Hoàn trả vô thời hạn tùy theo điều kiện người vay.'
    ],
    answer: 'B',
    explanation: 'Khái niệm tín dụng nhấn mạnh 3 đặc điểm cơ bản: dựa trên sự tin tưởng, có tính tạm thời (thời hạn xác định) và có tính hoàn trả cả gốc và lãi.'
  },
  {
    id: 42,
    topic: 'cd5',
    level: 'biet',
    question: 'Nội dung nào sau đây KHÔNG phải là đặc điểm cơ bản của quan hệ tín dụng?',
    options: [
      'A. Dựa trên sự tin tưởng giữa người cho vay và người vay.',
      'B. Có tính tạm thời trong một thời hạn xác định.',
      'C. Có tính hoàn trả cả gốc và lãi.',
      'D. Chuyển giao vĩnh viễn quyền sở hữu số tiền vay cho người vay.'
    ],
    answer: 'D',
    explanation: 'Trong quan hệ tín dụng, người cho vay chỉ chuyển giao tạm thời quyền sử dụng vốn trong một thời hạn nhất định chứ không chuyển giao vĩnh viễn quyền sở hữu.'
  },
  {
    id: 43,
    topic: 'cd5',
    level: 'hieu',
    question: 'Tín dụng góp phần nâng cao hiệu quả sử dụng vốn của toàn xã hội chủ yếu thông qua việc',
    options: [
      'A. luân chuyển nguồn vốn tạm thời nhàn rỗi từ nơi thừa vốn đến nơi cần vốn sản xuất, kinh doanh và tiêu dùng.',
      'B. cất giữ tiền mặt cố định trong kho dự trữ của các hộ gia đình.',
      'C. xóa bỏ hoàn toàn sự chênh lệch chi phí giữa mua trả ngay và trả góp.',
      'D. thay thế toàn bộ nguồn thu thuế của ngân sách nhà nước.'
    ],
    answer: 'A',
    explanation: 'Vai trò quan trọng hàng đầu của tín dụng là tập trung, luân chuyển các nguồn vốn tạm thời nhàn rỗi đến những nơi cần vốn để đầu tư sản xuất, kinh doanh, thúc đẩy tăng trưởng kinh tế và nâng cao đời sống.'
  },
  {
    id: 44,
    topic: 'cd5',
    level: 'biet',
    question: 'Hình thức cho vay của ngân hàng mà người vay KHÔNG cần tài sản bảo đảm, chủ yếu dựa vào uy tín cá nhân và thu nhập ổn định được gọi là',
    options: [
      'A. cho vay thế chấp.',
      'B. cho vay tín chấp.',
      'C. tín dụng thương mại.',
      'D. phát hành trái phiếu.'
    ],
    answer: 'B',
    explanation: 'Cho vay tín chấp là hình thức vay không cần tài sản bảo đảm, ngân hàng xét duyệt dựa trên uy tín, lịch sử tín dụng và khả năng thu nhập trả nợ của người vay.'
  },
  {
    id: 45,
    topic: 'cd5',
    level: 'biet',
    question: 'Hình thức cho vay mà người vay phải dùng tài sản thuộc quyền sở hữu của mình (như nhà đất, ô tô, sổ tiết kiệm) để bảo đảm nghĩa vụ trả nợ là',
    options: [
      'A. cho vay tín chấp.',
      'B. cho vay thế chấp.',
      'C. thẻ ghi nợ nội địa.',
      'D. tín dụng thương mại.'
    ],
    answer: 'B',
    explanation: 'Cho vay thế chấp yêu cầu người vay phải có tài sản bảo đảm hợp pháp; nếu người vay không thực hiện được nghĩa vụ trả nợ, ngân hàng có quyền xử lý tài sản bảo đảm theo quy định pháp luật.'
  },
  {
    id: 46,
    topic: 'cd5',
    level: 'biet',
    question: 'Quan hệ tín dụng giữa các doanh nghiệp với nhau dưới hình thức mua bán chịu hàng hóa (trả chậm) được gọi là',
    options: [
      'A. tín dụng ngân hàng.',
      'B. tín dụng thương mại.',
      'C. tín dụng nhà nước.',
      'D. tín dụng tiêu dùng.'
    ],
    answer: 'B',
    explanation: 'Tín dụng thương mại là quan hệ tín dụng giữa các doanh nghiệp thông qua hình thức mua bán chịu hàng hóa (trả chậm, trả góp), với công cụ lưu thông phổ biến là thương phiếu.'
  },
  {
    id: 47,
    topic: 'cd5',
    level: 'hieu',
    question: 'Hoạt động nào dưới đây thuộc hình thức tín dụng nhà nước?',
    options: [
      'A. Công ty A bán chịu lô nguyên liệu vải cho công ty may B trong 60 ngày.',
      'B. Kho bạc Nhà nước phát hành trái phiếu chính phủ và Ngân hàng Chính sách xã hội cho sinh viên có hoàn cảnh khó khăn vay vốn ưu đãi.',
      'C. Anh T quẹt thẻ tín dụng ngân hàng thương mại để mua ti vi trả góp.',
      'D. Cửa hàng điện thoại hợp tác với công ty tài chính cho khách mua trả góp.'
    ],
    answer: 'B',
    explanation: 'Tín dụng nhà nước là quan hệ tín dụng giữa Nhà nước với các chủ thể khác (huy động vốn qua trái phiếu chính phủ, tín phiếu kho bạc; hoặc cho vay ưu đãi qua Ngân hàng Chính sách xã hội, Ngân hàng Phát triển Việt Nam).'
  },
  {
    id: 48,
    topic: 'cd5',
    level: 'hieu',
    question: 'Khi sử dụng thẻ tín dụng (credit card) để thanh toán mua sắm, người tiêu dùng cần lưu ý đặc điểm nào sau đây?',
    options: [
      'A. Chỉ được chi tiêu số tiền có sẵn trong tài khoản tiết kiệm của mình.',
      'B. Được chi tiêu trước, trả tiền sau trong hạn mức và có thời gian miễn lãi (thường tối đa 45 ngày); nếu trả chậm sẽ bị tính lãi suất và phí phạt cao.',
      'C. Không bao giờ phải chịu bất kỳ khoản lãi hay phí nào dù trả chậm.',
      'D. Thẻ tín dụng là hình thức vay của tín dụng đen.'
    ],
    answer: 'B',
    explanation: 'Thẻ tín dụng là công cụ của tín dụng tiêu dùng cho phép chi tiêu trước, trả tiền sau trong hạn mức ngân hàng cấp. Nếu thanh toán đầy đủ đúng hạn miễn lãi (thường đến 45 ngày) thì không mất lãi; nếu quá hạn sẽ chịu lãi suất và phí phạt rất cao.'
  },
  {
    id: 49,
    topic: 'cd5',
    level: 'vd',
    question: 'Một chiếc xe máy có giá bán trả ngay bằng tiền mặt là 36 triệu đồng. Nếu mua trả góp qua công ty tài chính trong 12 tháng, tổng số tiền khách hàng phải trả là 41,4 triệu đồng. Khoản chênh lệch 5,4 triệu đồng phản ánh điều gì?',
    options: [
      'A. Mua tín dụng luôn có chi phí thấp hơn mua bằng tiền mặt.',
      'B. Chi phí sử dụng dịch vụ tín dụng (lãi suất, phí) làm tổng chi phí mua trả góp cao hơn mua trả ngay bằng tiền mặt.',
      'C. Khoản tiền thưởng khuyến mãi mà công ty tài chính tặng khách hàng.',
      'D. Thuế thu nhập cá nhân bắt buộc khi mua xe máy.'
    ],
    answer: 'B',
    explanation: 'Khi sử dụng tín dụng mua trả góp, người mua được sở hữu ngay sản phẩm nhưng tổng số tiền phải trả thường cao hơn mua tiền mặt do phát sinh lãi suất và phí dịch vụ. Vì vậy cần cân nhắc kỹ nhu cầu và khả năng trả nợ.'
  },
  {
    id: 50,
    topic: 'cd5',
    level: 'vd',
    question: 'Gặp khó khăn tạm thời về vốn kinh doanh, chị H thấy tờ rơi quảng cáo “Vay nóng không cần giấy tờ, giải ngân trong 5 phút” với lãi suất cắt cổ và điều khoản mập mờ. Lời khuyên đúng đắn nhất dành cho chị H là gì?',
    options: [
      'A. Vay ngay để giải quyết nhanh khó khăn trước mắt, lãi suất tính sau.',
      'B. Tuyệt đối tránh xa hình thức tín dụng đen này; nên tìm đến ngân hàng hoặc tổ chức tín dụng hợp pháp để được tư vấn gói vay minh bạch.',
      'C. Vay thử một khoản nhỏ rồi vay thêm chỗ khác để trả lãi.',
      'D. Giới thiệu cho người thân cùng vay để được giảm phí thủ tục.'
    ],
    answer: 'B',
    explanation: 'Quảng cáo “vay nóng không cần giấy tờ, giải ngân siêu tốc, lãi suất cắt cổ” là dấu hiệu điển hình của tín dụng đen trái pháp luật, tiềm ẩn rủi ro nợ nần chồng chất và mất an toàn. Người dân chỉ nên sử dụng dịch vụ tín dụng tại các tổ chức tín dụng hợp pháp.'
  },

  // ========== CHỦ ĐỀ 6: LẬP KẾ HOẠCH TÀI CHÍNH CÁ NHÂN (Câu 51 - 60) ==========
  {
    id: 51,
    topic: 'cd6',
    level: 'biet',
    question: 'Kế hoạch tài chính cá nhân là bản kế hoạch thu, chi giúp quản lý tiền bạc của cá nhân, bao gồm các quyết định về hoạt động nào sau đây?',
    options: [
      'A. Thu nhập, chi tiêu, tiết kiệm, đầu tư để thực hiện mục tiêu tài chính cá nhân.',
      'B. Ban hành chính sách thuế và phân bổ ngân sách quốc gia.',
      'C. Chỉ ghi lại các khoản tiền đã tiêu mà không cần mục tiêu.',
      'D. Độc quyền kiểm soát giá cả hàng hóa trên toàn thị trường.'
    ],
    answer: 'A',
    explanation: 'Kế hoạch tài chính cá nhân là bản kế hoạch thu, chi giúp quản lý tiền bạc của cá nhân bao gồm các quyết định về thu nhập, chi tiêu, tiết kiệm, đầu tư… nhằm đạt được mục tiêu tài chính trong một khoảng thời gian nhất định.'
  },
  {
    id: 52,
    topic: 'cd6',
    level: 'biet',
    question: 'Theo SGK Giáo dục Kinh tế và Pháp luật 10 (Kết nối tri thức), dựa vào thời hạn thực hiện, kế hoạch tài chính cá nhân gồm mấy loại?',
    options: [
      'A. 2 loại (ngắn hạn và dài hạn).',
      'B. 3 loại (ngắn hạn, trung hạn và dài hạn).',
      'C. 4 loại (theo ngày, tuần, tháng và năm).',
      'D. 5 loại (tùy theo mức thu nhập của từng người).'
    ],
    answer: 'B',
    explanation: 'Kế hoạch tài chính cá nhân gồm 3 loại: ngắn hạn (dưới 3 tháng), trung hạn (từ 3 đến 6 tháng) và dài hạn (từ 6 tháng trở lên).'
  },
  {
    id: 53,
    topic: 'cd6',
    level: 'biet',
    question: 'Kế hoạch tài chính cá nhân ngắn hạn thường gắn với khoảng thời gian là bao lâu?',
    options: [
      'A. Dưới 3 tháng.',
      'B. Từ 3 đến 6 tháng.',
      'C. Từ 6 tháng đến 1 năm.',
      'D. Trên 2 năm.'
    ],
    answer: 'A',
    explanation: 'Kế hoạch tài chính cá nhân ngắn hạn có thời gian thực hiện dưới 3 tháng, thường nhằm cân đối thu – chi hằng tuần/tháng hoặc tiết kiệm cho một mục tiêu nhỏ.'
  },
  {
    id: 54,
    topic: 'cd6',
    level: 'biet',
    question: 'Kế hoạch tài chính cá nhân trung hạn có thời gian thực hiện là',
    options: [
      'A. dưới 1 tháng.',
      'B. từ 3 đến 6 tháng.',
      'C. từ 1 đến 3 năm.',
      'D. trên 5 năm.'
    ],
    answer: 'B',
    explanation: 'Theo SGK GD KTPL 10 (KNTT), kế hoạch tài chính cá nhân trung hạn gắn với khoảng thời gian từ 3 đến 6 tháng.'
  },
  {
    id: 55,
    topic: 'cd6',
    level: 'hieu',
    question: 'Bạn L đặt mục tiêu tiết kiệm tiền trong 9 tháng để mua một chiếc xe đạp mới phục vụ việc đi học. Kế hoạch tài chính cá nhân của bạn L thuộc loại nào?',
    options: [
      'A. Kế hoạch tài chính cá nhân ngắn hạn.',
      'B. Kế hoạch tài chính cá nhân trung hạn.',
      'C. Kế hoạch tài chính cá nhân dài hạn.',
      'D. Kế hoạch tài chính không xác định thời hạn.'
    ],
    answer: 'C',
    explanation: 'Thời gian thực hiện là 9 tháng (từ 6 tháng trở lên) → thuộc loại kế hoạch tài chính cá nhân dài hạn.'
  },
  {
    id: 56,
    topic: 'cd6',
    level: 'biet',
    question: 'Bước đầu tiên trong quy trình 4 bước lập kế hoạch tài chính cá nhân là gì?',
    options: [
      'A. Tuân thủ kế hoạch tài chính cá nhân.',
      'B. Thiết lập quy tắc thu – chi cá nhân.',
      'C. Xác định các mục tiêu tài chính và thời hạn thực hiện.',
      'D. Vay thêm tiền để mở rộng quy mô chi tiêu.'
    ],
    answer: 'C',
    explanation: '4 bước lập kế hoạch tài chính cá nhân gồm: (1) Xác định mục tiêu tài chính và thời hạn thực hiện; (2) Theo dõi và kiểm soát thu – chi cá nhân; (3) Thiết lập quy tắc thu – chi cá nhân; (4) Tuân thủ kế hoạch tài chính cá nhân.'
  },
  {
    id: 57,
    topic: 'cd6',
    level: 'hieu',
    question: 'Tầm quan trọng của việc lập và thực hiện tốt kế hoạch tài chính cá nhân KHÔNG bao gồm nội dung nào sau đây?',
    options: [
      'A. Giúp cân đối thu – chi, tránh lãng phí, thâm hụt và nợ nần.',
      'B. Giúp chủ động đạt được các mục tiêu tài chính và có quỹ dự phòng rủi ro.',
      'C. Đảm bảo cá nhân luôn giàu có nhanh chóng mà không cần lao động hay học tập.',
      'D. Rèn luyện tính tự chủ, tiết kiệm, kỷ luật và được mọi người tôn trọng.'
    ],
    answer: 'C',
    explanation: 'Lập kế hoạch tài chính giúp quản lý tiền bạc khoa học, chủ động và lành mạnh chứ không phải cách làm giàu tức thì không cần lao động hay học tập.'
  },
  {
    id: 58,
    topic: 'cd6',
    level: 'hieu',
    question: 'Khi theo dõi và phân loại các khoản chi tiêu cá nhân của học sinh, khoản chi nào sau đây thuộc nhóm chi tiêu thiết yếu KHÔNG nên cắt bỏ tùy tiện?',
    options: [
      'A. Tiền nạp game trực tuyến và mua đồ chơi theo trào lưu.',
      'B. Tiền ăn sáng, tài liệu học tập và chi phí đi lại đến trường.',
      'C. Tiền mua trà sữa, đồ ăn vặt hằng ngày cùng bạn bè.',
      'D. Tiền mua phụ kiện trang trí đắt tiền vượt khả năng tài chính.'
    ],
    answer: 'B',
    explanation: 'Ăn uống đủ dinh dưỡng (như ăn sáng), học tập, sức khỏe và đi lại là những khoản chi thiết yếu. Khi cần tiết kiệm, phải cắt giảm khoản chi không thiết yếu chứ không cắt bỏ khoản chi thiết yếu gây hại cho sức khỏe và học tập.'
  },
  {
    id: 59,
    topic: 'cd6',
    level: 'vd',
    question: 'Tháng này bạn N lỡ chi tiêu vượt định mức do mua nhiều truyện tranh và đồ ăn vặt. Để kế hoạch tài chính không bị thâm hụt, bạn N nên làm gì?',
    options: [
      'A. Nhịn ăn sáng cả tuần tiếp theo để bù lại số tiền đã tiêu.',
      'B. Vay tiền qua ứng dụng vay nhanh trên mạng để tiêu tiếp.',
      'C. Rà soát sổ ghi chép, cắt giảm ngay các khoản chi không thiết yếu trong thời gian tới và tuân thủ chặt định mức.',
      'D. Bỏ luôn kế hoạch tài chính vì cho rằng lập kế hoạch không có tác dụng.'
    ],
    answer: 'C',
    explanation: 'Khi chi vượt mức, giải pháp đúng đắn là rà soát lại các khoản chi, cắt giảm khoản chi không thiết yếu (truyện tranh, ăn vặt...) để cân đối lại ngân sách, tuyệt đối không cắt giảm chi thiết yếu ảnh hưởng sức khỏe hay vay nợ thiếu kiểm soát.'
  },
  {
    id: 60,
    topic: 'cd6',
    level: 'vd',
    question: 'Bạn P đã xác định mục tiêu tiết kiệm 600.000 đồng trong 4 tháng để mua một bộ sách tham khảo và đã ghi chép đầy đủ thu – chi hằng tuần. Tuy nhiên, mỗi khi thấy đồ giảm giá trên mạng, P lại mua ngay nên sau 2 tháng vẫn chưa tiết kiệm được đồng nào. Bạn P đang thực hiện chưa tốt bước nào?',
    options: [
      'A. Bước 1: Xác định mục tiêu tài chính.',
      'B. Bước 2: Theo dõi thu – chi cá nhân.',
      'C. Bước 4: Tuân thủ kế hoạch tài chính cá nhân.',
      'D. Phân loại mục tiêu tài chính dài hạn.'
    ],
    answer: 'C',
    explanation: 'Bạn P đã xác định rõ mục tiêu và thời hạn (4 tháng — trung hạn) và có ghi chép thu chi, nhưng thiếu kỷ luật, chi tiêu cảm tính khi thấy giảm giá nên vi phạm Bước 4: Tuân thủ kế hoạch tài chính cá nhân.'
  }
];

// ========== PHẦN II: TRẮC NGHIỆM ĐÚNG / SAI (8 câu = 32 ý) ==========
const TF_QUESTIONS = [
  {
    id: 1,
    topic: 'cd1',
    context: 'Đọc thông tin tình huống sau đây:',
    excerpt: 'Gia đình ông B ở Bắc Giang trồng vải thiều theo tiêu chuẩn VietGAP, không sử dụng thuốc bảo vệ thực vật vượt ngưỡng cho phép. Đến mùa thu hoạch, công ty xuất nhập khẩu X đứng ra thu mua toàn bộ vải thiều của gia đình ông B và các hộ lân cận để đóng gói, vận chuyển bán cho hệ thống siêu thị trong nước và xuất khẩu sang Nhật Bản. Trong khi đó, chính quyền địa phương hỗ trợ tập huấn kỹ thuật canh tác sạch và xúc tiến thương mại cho sản phẩm vải thiều địa phương.',
    statements: [
      {
        key: 'a',
        text: 'Gia đình ông B đóng vai trò là chủ thể sản xuất và đã thực hiện tốt trách nhiệm xã hội đối với sức khỏe người tiêu dùng.',
        answer: true,
        explanation: 'Đúng. Gia đình ông B trực tiếp trồng vải thiều (chủ thể sản xuất) và tuân thủ quy trình VietGAP an toàn, bảo vệ sức khỏe người tiêu dùng và môi trường.'
      },
      {
        key: 'b',
        text: 'Công ty xuất nhập khẩu X và hệ thống siêu thị đóng vai trò là chủ thể trung gian trong nền kinh tế.',
        answer: true,
        explanation: 'Đúng. Công ty X và siêu thị thực hiện thu mua, đóng gói, phân phối đưa sản phẩm từ người trồng đến tay người tiêu dùng — đây chính là vai trò cầu nối của chủ thể trung gian.'
      },
      {
        key: 'c',
        text: 'Hoạt động tập huấn kỹ thuật và xúc tiến thương mại của chính quyền địa phương thể hiện vai trò của chủ thể tiêu dùng.',
        answer: false,
        explanation: 'Sai. Chính quyền địa phương hỗ trợ tập huấn, xúc tiến thương mại là biểu hiện vai trò quản lý, kiến tạo môi trường thuận lợi cho sản xuất của chủ thể Nhà nước, không phải chủ thể tiêu dùng.'
      },
      {
        key: 'd',
        text: 'Trong chuỗi hoạt động kinh tế trên, hoạt động phân phối – trao đổi là hoạt động cơ bản nhất quyết định hoạt động sản xuất.',
        answer: false,
        explanation: 'Sai. Hoạt động sản xuất mới là hoạt động cơ bản nhất, đóng vai trò quyết định đối với phân phối, trao đổi và tiêu dùng.'
      }
    ]
  },
  {
    id: 2,
    topic: 'cd2',
    context: 'Đọc thông tin tình huống sau đây:',
    excerpt: 'Vào dịp gần Tết Nguyên đán, nhu cầu mua hoa tươi và giỏ quà đặc sản tăng mạnh khiến giá các mặt hàng này tăng từ 15% đến 25%. Nắm bắt thông tin giá cả và thị hiếu chuộng sản phẩm xanh, nhiều nhà vườn và cơ sở chế biến đã mở rộng diện tích trồng hoa chất lượng cao, thiết kế hộp quà bằng tre nứa thân thiện môi trường nên tiêu thụ rất nhanh. Ngược lại, một số cơ sở sản xuất bánh kẹo kém chất lượng, không rõ nguồn gốc bị khách hàng quay lưng và chịu thua lỗ nặng.',
    statements: [
      {
        key: 'a',
        text: 'Việc sản phẩm hộp quà bằng tre nứa bán chạy còn bánh kẹo kém chất lượng bị tồn kho thể hiện chức năng thừa nhận của thị trường.',
        answer: true,
        explanation: 'Đúng. Thị trường thừa nhận công dụng xã hội của sản phẩm đáp ứng đúng nhu cầu, chất lượng (hộp quà xanh) và loại thải sản phẩm kém chất lượng.'
      },
      {
        key: 'b',
        text: 'Các nhà vườn nắm bắt biến động giá hoa tăng 15% – 25% để mở rộng sản xuất thể hiện chức năng thông tin và chức năng điều tiết, kích thích của thị trường.',
        answer: true,
        explanation: 'Đúng. Giá cả tăng cung cấp tín hiệu (chức năng thông tin) và kích thích các chủ thể mở rộng quy mô sản xuất vào mặt hàng đang có nhu cầu cao (chức năng điều tiết, kích thích).'
      },
      {
        key: 'c',
        text: 'Thị trường hoa tươi và bánh kẹo trong tình huống trên thuộc loại thị trường dịch vụ.',
        answer: false,
        explanation: 'Sai. Hoa tươi và bánh kẹo là các hàng hóa vật chất cụ thể nên thuộc thị trường hàng hóa (tư liệu tiêu dùng), không phải thị trường dịch vụ.'
      },
      {
        key: 'd',
        text: 'Cơ chế thị trường luôn tự động ngăn chặn được mọi hành vi sản xuất hàng giả, hàng kém chất lượng mà không cần sự quản lý của Nhà nước.',
        answer: false,
        explanation: 'Sai. Cạnh tranh không lành mạnh, sản xuất hàng giả, hàng kém chất lượng là một nhược điểm cố hữu của cơ chế thị trường tự phát, nên luôn cần pháp luật và sự kiểm soát của Nhà nước.'
      }
    ]
  },
  {
    id: 3,
    topic: 'cd3',
    context: 'Đọc thông tin tình huống sau đây:',
    excerpt: 'Năm 2026, công ty TNHH Minh Phát đạt doanh thu cao từ sản xuất thiết bị chiếu sáng tiết kiệm điện. Công ty thực hiện kê khai và nộp đầy đủ thuế thu nhập doanh nghiệp, thuế giá trị gia tăng đúng thời hạn. Anh Q là kỹ sư làm việc tại công ty, có mức thu nhập chịu thuế theo quy định nên hằng tháng đều đóng thuế thu nhập cá nhân. Nguồn thu thuế từ các doanh nghiệp và công dân được Nhà nước phân bổ vào ngân sách để đầu tư nâng cấp bệnh viện công lập, xây dựng trường học và trợ cấp cho các vùng chịu ảnh hưởng thiên tai.',
    statements: [
      {
        key: 'a',
        text: 'Thuế thu nhập doanh nghiệp mà công ty Minh Phát nộp và thuế thu nhập cá nhân mà anh Q nộp đều là thuế trực thu.',
        answer: true,
        explanation: 'Đúng. Cả thuế thu nhập doanh nghiệp (TNDN) và thuế thu nhập cá nhân (TNCN) đều đánh trực tiếp vào thu nhập của tổ chức, cá nhân → đều là thuế trực thu.'
      },
      {
        key: 'b',
        text: 'Thuế giá trị gia tăng là thuế gián thu nên người tiêu dùng mua thiết bị chiếu sáng mới là người chịu thuế cuối cùng.',
        answer: true,
        explanation: 'Đúng. Thuế GTGT được cộng vào giá bán sản phẩm; công ty Minh Phát kê khai nộp cho Nhà nước nhưng người mua hàng là người chịu khoản thuế này.'
      },
      {
        key: 'c',
        text: 'Do công ty Minh Phát và anh Q đã đóng thuế đầy đủ nên Nhà nước có nghĩa vụ hoàn trả trực tiếp lại số tiền thuế đó cho họ vào cuối năm.',
        answer: false,
        explanation: 'Sai. Ngân sách nhà nước hoạt động theo nguyên tắc không hoàn trả trực tiếp; người nộp thuế hưởng lợi gián tiếp qua hạ tầng, y tế, giáo dục, quốc phòng, an ninh...'
      },
      {
        key: 'd',
        text: 'Việc Nhà nước dùng ngân sách nâng cấp bệnh viện, trường học và trợ cấp vùng thiên tai thể hiện vai trò bảo đảm an sinh xã hội và phân phối lại thu nhập của ngân sách nhà nước.',
        answer: true,
        explanation: 'Đúng. Ngân sách nhà nước giúp đầu tư cho giáo dục, y tế, phòng chống thiên tai và thực hiện công bằng, an sinh xã hội.'
      }
    ]
  },
  {
    id: 4,
    topic: 'cd4',
    context: 'Đọc thông tin tình huống sau đây:',
    excerpt: 'Ban đầu, bà H mở một cơ sở sản xuất mứt trái cây quy mô hộ gia đình với 4 lao động là người thân trong nhà. Sau 5 năm, thương hiệu mứt của bà được thị trường ưa chuộng. Để mở rộng nhà xưởng, xuất khẩu ra nước ngoài và huy động thêm vốn lớn, bà H đã cùng 4 đối tác khác chuyển đổi cơ sở thành Công ty cổ phần Nông sản Xanh với vốn điều lệ 15 tỉ đồng chia thành 1,5 triệu phần bằng nhau. Các cổ đông thống nhất chịu trách nhiệm về các khoản nợ của công ty trong phạm vi số vốn đã góp.',
    statements: [
      {
        key: 'a',
        text: 'Ở giai đoạn đầu (mô hình hộ kinh doanh), bà H chỉ phải chịu trách nhiệm hữu hạn trong phạm vi số vốn đăng ký kinh doanh.',
        answer: false,
        explanation: 'Sai. Hộ sản xuất kinh doanh phải chịu trách nhiệm bằng toàn bộ tài sản của mình đối với hoạt động kinh doanh (trách nhiệm vô hạn), không phải trách nhiệm hữu hạn.'
      },
      {
        key: 'b',
        text: 'Công ty cổ phần Nông sản Xanh đáp ứng đúng quy định về số lượng cổ đông tối thiểu (từ 3 cổ đông trở lên) và có tư cách pháp nhân.',
        answer: true,
        explanation: 'Đúng. Công ty có 5 cổ đông (bà H và 4 đối tác, thỏa mãn điều kiện tối thiểu 3 cổ đông), có tư cách pháp nhân kể từ ngày được cấp Giấy chứng nhận đăng ký doanh nghiệp.'
      },
      {
        key: 'c',
        text: 'Mỗi phần bằng nhau trong vốn điều lệ của Công ty cổ phần Nông sản Xanh được gọi là cổ phần, và công ty có quyền phát hành cổ phần để huy động thêm vốn.',
        answer: true,
        explanation: 'Đúng. Đặc trưng nổi bật của công ty cổ phần là vốn điều lệ chia thành nhiều phần bằng nhau gọi là cổ phần và công ty có quyền phát hành chứng khoán (cổ phần, trái phiếu) để huy động vốn.'
      },
      {
        key: 'd',
        text: 'Nếu công ty gặp rủi ro phá sản, các cổ đông phải dùng toàn bộ tài sản cá nhân bên ngoài công ty để trả nợ thay cho công ty.',
        answer: false,
        explanation: 'Sai. Cổ đông trong công ty cổ phần chỉ chịu trách nhiệm hữu hạn về các khoản nợ và nghĩa vụ tài sản khác của doanh nghiệp trong phạm vi số vốn đã góp vào doanh nghiệp.'
      }
    ]
  },
  {
    id: 5,
    topic: 'cd5',
    context: 'Đọc thông tin tình huống sau đây:',
    excerpt: 'Gia đình anh T có thu nhập ổn định nên đã gửi tiết kiệm 200 triệu đồng tại Ngân hàng thương mại A. Cùng thời điểm đó, để mở rộng trang trại chăn nuôi, anh T thế chấp giấy chứng nhận quyền sử dụng đất để vay 500 triệu đồng tại ngân hàng này với thời hạn 3 năm, trả gốc và lãi định kỳ hằng tháng. Ngoài ra, con gái anh T đang học đại học cũng được Ngân hàng Chính sách xã hội giải ngân khoản vay tín dụng sinh viên với lãi suất ưu đãi.',
    statements: [
      {
        key: 'a',
        text: 'Khoản vay 500 triệu đồng của anh T tại Ngân hàng thương mại A thuộc hình thức tín dụng ngân hàng theo phương thức cho vay thế chấp.',
        answer: true,
        explanation: 'Đúng. Anh T dùng tài sản bảo đảm (giấy chứng nhận quyền sử dụng đất) để vay vốn tại ngân hàng thương mại → đây là cho vay thế chấp thuộc tín dụng ngân hàng.'
      },
      {
        key: 'b',
        text: 'Vì anh T trả nợ gốc và lãi định kỳ hằng tháng nên khoản vay này không mang đặc điểm hoàn trả của tín dụng.',
        answer: false,
        explanation: 'Sai. Trả nợ gốc và lãi định kỳ hằng tháng chính là hình thức thực hiện đầy đủ nguyên tắc hoàn trả cả gốc và lãi của tín dụng (phương thức trả góp).'
      },
      {
        key: 'c',
        text: 'Khoản vay vốn ưu đãi dành cho con gái anh T tại Ngân hàng Chính sách xã hội thuộc hình thức tín dụng nhà nước.',
        answer: true,
        explanation: 'Đúng. Nhà nước thực hiện tín dụng ưu đãi cho sinh viên, hộ nghèo, đối tượng chính sách thông qua Ngân hàng Chính sách xã hội là một hình thức của tín dụng nhà nước.'
      },
      {
        key: 'd',
        text: 'Việc anh T gửi tiền tiết kiệm và ngân hàng dùng nguồn vốn huy động để cho vay sản xuất thể hiện vai trò luân chuyển vốn nhàn rỗi của tín dụng.',
        answer: true,
        explanation: 'Đúng. Ngân hàng tập trung các nguồn vốn tạm thời nhàn rỗi trong xã hội để cho vay phục vụ sản xuất, kinh doanh và đời sống, nâng cao hiệu quả sử dụng vốn.'
      }
    ]
  },
  {
    id: 6,
    topic: 'cd6',
    context: 'Đọc thông tin tình huống sau đây:',
    excerpt: 'Bạn M là học sinh lớp 10, mỗi tháng được bố mẹ cho 600.000 đồng tiền tiêu vặt và ăn sáng. M đặt mục tiêu trong 5 tháng sẽ tiết kiệm được 750.000 đồng để đăng ký một khóa học kỹ năng thuyết trình trực tuyến. Hằng ngày, M ghi chép cẩn thận các khoản thu – chi vào sổ tay, giữ nguyên tiền ăn sáng và sách vở, đồng thời cắt giảm một nửa tiền mua trà sữa và đồ ăn vặt. Nhờ kiên trì thực hiện đúng quy tắc đã đặt ra, sau 5 tháng M đã hoàn thành mục tiêu mà vẫn bảo đảm sức khỏe và học tập tốt.',
    statements: [
      {
        key: 'a',
        text: 'Kế hoạch tài chính cá nhân của bạn M (thời hạn 5 tháng) thuộc loại kế hoạch tài chính trung hạn.',
        answer: true,
        explanation: 'Đúng. Theo SGK GD KTPL 10 (KNTT), kế hoạch tài chính cá nhân trung hạn có thời gian thực hiện từ 3 đến 6 tháng (5 tháng nằm trong khoảng này).'
      },
      {
        key: 'b',
        text: 'Bạn M đã thực hiện đầy đủ 4 bước lập kế hoạch tài chính cá nhân: xác định mục tiêu, theo dõi thu – chi, thiết lập quy tắc thu – chi và tuân thủ kế hoạch.',
        answer: true,
        explanation: 'Đúng. M đã có mục tiêu rõ ràng (750.000đ trong 5 tháng), ghi chép thu chi hằng ngày, phân bổ hợp lý (giữ chi thiết yếu, giảm chi không thiết yếu) và kiên trì tuân thủ đến cùng.'
      },
      {
        key: 'c',
        text: 'Để rút ngắn thời gian tiết kiệm xuống còn 2 tháng, bạn M nên cắt bỏ hoàn toàn tiền ăn sáng hằng ngày.',
        answer: false,
        explanation: 'Sai. Ăn sáng là khoản chi thiết yếu liên quan trực tiếp đến sức khỏe và hiệu quả học tập; nguyên tắc lập kế hoạch tài chính cá nhân không cho phép cắt giảm các khoản chi thiết yếu gây hại sức khỏe.'
      },
      {
        key: 'd',
        text: 'Lập kế hoạch tài chính cá nhân giúp học sinh chủ động thực hiện mục tiêu, tránh lãng phí và rèn luyện thói quen chi tiêu lành mạnh.',
        answer: true,
        explanation: 'Đúng. Đây là những ý nghĩa và tầm quan trọng cốt lõi của việc lập kế hoạch tài chính cá nhân đối với học sinh.'
      }
    ]
  },
  {
    id: 7,
    topic: 'cd2',
    context: 'Đọc thông tin tình huống sau đây:',
    excerpt: 'Trong bối cảnh cạnh tranh gay gắt trên thị trường điện thoại thông minh, hãng công nghệ V đã đầu tư mạnh vào nghiên cứu trí tuệ nhân tạo, cải tiến thời lượng pin và tối ưu quy trình sản xuất để hạ giá thành sản phẩm. Nhờ đó, người tiêu dùng được tiếp cận điện thoại cấu hình tốt với mức giá hợp lý hơn. Tuy nhiên, trên thị trường cũng xuất hiện một số cửa hàng nhỏ lẻ nhập linh kiện trôi nổi, làm giả nhãn mác để bán kiếm lời, buộc cơ quan quản lý thị trường phải thanh tra và xử phạt nghiêm.',
    statements: [
      {
        key: 'a',
        text: 'Việc hãng V đầu tư công nghệ mới để nâng cao chất lượng và hạ giá thành sản phẩm phản ánh ưu điểm của cơ chế thị trường.',
        answer: true,
        explanation: 'Đúng. Cơ chế thị trường kích thích doanh nghiệp đổi mới sáng tạo, ứng dụng khoa học – công nghệ, tăng năng suất và đáp ứng tốt hơn nhu cầu người tiêu dùng.'
      },
      {
        key: 'b',
        text: 'Tình trạng một số cửa hàng làm giả nhãn mác, bán linh kiện trôi nổi để kiếm lời là biểu hiện nhược điểm của cơ chế thị trường.',
        answer: true,
        explanation: 'Đúng. Chạy theo lợi nhuận bằng thủ đoạn cạnh tranh không lành mạnh (hàng giả, hàng nhái, gian lận thương mại) là một nhược điểm của cơ chế thị trường.'
      },
      {
        key: 'c',
        text: 'Sự can thiệp xử phạt của cơ quan quản lý thị trường làm triệt tiêu động lực cạnh tranh của các doanh nghiệp làm ăn chân chính.',
        answer: false,
        explanation: 'Sai. Ngược lại, việc Nhà nước xử phạt hành vi làm hàng giả giúp bảo vệ doanh nghiệp làm ăn chân chính, bảo vệ người tiêu dùng và tạo môi trường cạnh tranh lành mạnh.'
      },
      {
        key: 'd',
        text: 'Giá cả thị trường chỉ có duy nhất một chức năng là cung cấp thông tin, không có tác dụng phân bổ nguồn lực sản xuất.',
        answer: false,
        explanation: 'Sai. Giá cả thị trường có 3 chức năng: cung cấp thông tin, phân bổ nguồn lực sản xuất và là công cụ để Nhà nước quản lý, kích thích, điều tiết nền kinh tế.'
      }
    ]
  },
  {
    id: 8,
    topic: 'cd5',
    context: 'Đọc thông tin tình huống sau đây:',
    excerpt: 'Để chuẩn bị hàng hóa cho mùa cao điểm, Công ty may mặc K ký hợp đồng mua chịu 500 triệu đồng vải nguyên liệu của Công ty dệt S với thời hạn thanh toán sau 90 ngày thông qua thương phiếu. Trong khi đó, anh D là nhân viên của công ty K dùng thẻ tín dụng có hạn mức 30 triệu đồng để mua một chiếc máy giặt trả góp; do không kiểm soát chi tiêu và quên thanh toán đúng kỳ hạn miễn lãi 45 ngày, anh D đã phải chịu khoản lãi suất quá hạn và phí phạt khá lớn.',
    statements: [
      {
        key: 'a',
        text: 'Giao dịch mua bán chịu vải nguyên liệu giữa Công ty K và Công ty S thuộc hình thức tín dụng thương mại.',
        answer: true,
        explanation: 'Đúng. Quan hệ mua bán chịu hàng hóa giữa các doanh nghiệp với nhau sử dụng công cụ thương phiếu là đặc trưng của tín dụng thương mại.'
      },
      {
        key: 'b',
        text: 'Việc anh D sử dụng thẻ tín dụng để mua máy giặt phục vụ sinh hoạt gia đình thuộc hình thức tín dụng tiêu dùng.',
        answer: true,
        explanation: 'Đúng. Tín dụng tiêu dùng đáp ứng nhu cầu chi tiêu sinh hoạt của cá nhân, hộ gia đình (qua vay trả góp, thẻ tín dụng...).'
      },
      {
        key: 'c',
        text: 'Khi sử dụng thẻ tín dụng, chủ thẻ không cần quan tâm đến ngày sao kê và thời hạn miễn lãi vì ngân hàng luôn miễn lãi trọn đời.',
        answer: false,
        explanation: 'Sai. Thẻ tín dụng chỉ miễn lãi trong khoảng thời gian quy định (thường tối đa 45 ngày); nếu thanh toán chậm sẽ phát sinh lãi suất và phí phạt rất cao.'
      },
      {
        key: 'd',
        text: 'Bài học rút ra từ trường hợp của anh D là trước khi sử dụng dịch vụ tín dụng cần cân đối khả năng trả nợ và tuân thủ đúng thời hạn thanh toán.',
        answer: true,
        explanation: 'Đúng. Người sử dụng dịch vụ tín dụng phải đọc kỹ điều khoản, chi tiêu trong khả năng chi trả và thanh toán đúng hạn để tránh rủi ro nợ xấu và lãi phạt.'
      }
    ]
  }
];

// ========== PHẦN III: TỰ LUẬN (6 câu trọng tâm cho 6 Chủ đề) ==========
const ESSAY_QUESTIONS = [
  {
    id: 1,
    topic: 'cd1',
    question: 'Phân tích mối quan hệ giữa các hoạt động kinh tế cơ bản trong đời sống xã hội và nêu vai trò của 4 chủ thể trong nền kinh tế.',
    intro: 'Đời sống kinh tế vận hành thông qua 4 hoạt động cơ bản gắn bó chặt chẽ với nhau (sản xuất, phân phối, trao đổi, tiêu dùng) và sự tham gia phối hợp của 4 chủ thể kinh tế.',
    points: [
      {
        heading: 'Mối quan hệ giữa các hoạt động kinh tế cơ bản',
        detail: 'Sản xuất là hoạt động cơ bản, quyết định nhất, tạo ra sản phẩm hàng hóa/dịch vụ. Phân phối – trao đổi đóng vai trò cầu nối đưa sản phẩm từ sản xuất đến tiêu dùng. Tiêu dùng là mục đích cuối cùng và là động lực định hướng cho sản xuất phát triển.'
      },
      {
        heading: 'Chủ thể sản xuất',
        detail: 'Sử dụng các yếu tố sản xuất để tạo ra hàng hóa, dịch vụ đáp ứng nhu cầu xã hội và thu lợi nhuận; có trách nhiệm xã hội bảo vệ sức khỏe người tiêu dùng và môi trường.'
      },
      {
        heading: 'Chủ thể tiêu dùng',
        detail: 'Mua sắm hàng hóa, dịch vụ phục vụ sinh hoạt và sản xuất; có vai trò định hướng sản xuất và trách nhiệm tiêu dùng văn minh, tiết kiệm, thân thiện môi trường.'
      },
      {
        heading: 'Chủ thể trung gian',
        detail: 'Là cầu nối (đại lý, siêu thị, thương nhân, môi giới...) kết nối người sản xuất với người tiêu dùng, giúp nền kinh tế vận hành linh hoạt, hiệu quả.'
      },
      {
        heading: 'Chủ thể Nhà nước',
        detail: 'Quản lý vĩ mô nền kinh tế bằng pháp luật, chiến lược, quy hoạch, chính sách; tạo môi trường thuận lợi, bình ổn thị trường, khắc phục khuyết tật thị trường và bảo đảm an sinh xã hội.'
      }
    ]
  },
  {
    id: 2,
    topic: 'cd2',
    question: 'Trình bày các chức năng cơ bản của thị trường; phân tích ưu điểm và nhược điểm của cơ chế thị trường.',
    points: [
      {
        heading: '3 chức năng cơ bản của thị trường',
        detail: '(1) Chức năng thừa nhận: thừa nhận công dụng xã hội của hàng hóa và lao động hao phí. (2) Chức năng thông tin: cung cấp tín hiệu về cung – cầu, giá cả, chất lượng, chủng loại. (3) Chức năng điều tiết, kích thích hoặc hạn chế: điều tiết nguồn lực sản xuất và tiêu dùng theo biến động giá cả, lợi nhuận.'
      },
      {
        heading: 'Ưu điểm của cơ chế thị trường',
        detail: 'Kích thích tính năng động, sáng tạo của các chủ thể; thúc đẩy ứng dụng khoa học – công nghệ nâng cao năng suất; phân bổ các nguồn lực kinh tế hợp lý, hiệu quả; đáp ứng ngày càng phong phú nhu cầu của người tiêu dùng.'
      },
      {
        heading: 'Nhược điểm của cơ chế thị trường',
        detail: 'Tiềm ẩn rủi ro khủng hoảng kinh tế, lạm phát, thất nghiệp; phát sinh thủ đoạn cạnh tranh không lành mạnh (hàng giả, hàng nhái, đầu cơ); gây ô nhiễm môi trường, cạn kiệt tài nguyên; làm gia tăng phân hóa giàu – nghèo, bất bình đẳng xã hội.'
      },
      {
        heading: 'Liên hệ giải pháp khắc phục',
        detail: 'Cần có sự quản lý, điều tiết của Nhà nước bằng pháp luật, chính sách thuế, quỹ bình ổn và an sinh xã hội nhằm phát huy ưu điểm, hạn chế nhược điểm của cơ chế thị trường.'
      }
    ]
  },
  {
    id: 3,
    topic: 'cd3',
    question: 'Trình bày vai trò của ngân sách nhà nước và thuế; phân biệt thuế trực thu với thuế gián thu (nêu ví dụ minh họa).',
    points: [
      {
        heading: 'Vai trò của ngân sách nhà nước',
        detail: 'Cung cấp nguồn tài chính duy trì hoạt động bộ máy nhà nước; định hướng phát triển sản xuất, đầu tư hạ tầng; công cụ điều tiết thị trường, bình ổn giá cả, kiềm chế lạm phát; điều tiết thu nhập đảm bảo công bằng, an sinh xã hội; tạo quỹ dự trữ quốc gia phòng chống thiên tai, dịch bệnh.'
      },
      {
        heading: 'Vai trò của thuế',
        detail: 'Là nguồn thu chính, ổn định và quan trọng nhất của ngân sách nhà nước; là công cụ điều tiết thị trường, hướng dẫn sản xuất – tiêu dùng; góp phần điều tiết thu nhập, thực hiện công bằng xã hội.'
      }
    ],
    table: {
      headers: ['Tiêu chí', 'Phân biệt Thuế trực thu & Thuế gián thu'],
      rows: [
        ['Thuế trực thu', 'Đánh trực tiếp vào thu nhập, lợi ích thu được của tổ chức/cá nhân; người nộp thuế đồng thời là người chịu thuế. Ví dụ: Thuế thu nhập cá nhân (TNCN), Thuế thu nhập doanh nghiệp (TNDN).'],
        ['Thuế gián thu', 'Đánh gián tiếp thông qua giá cả hàng hóa, dịch vụ; doanh nghiệp/người bán kê khai nộp thuế thay, còn người tiêu dùng là người chịu thuế cuối cùng. Ví dụ: Thuế giá trị gia tăng (GTGT/VAT), Thuế tiêu thụ đặc biệt, Thuế xuất nhập khẩu, Thuế bảo vệ môi trường.']
      ]
    }
  },
  {
    id: 4,
    topic: 'cd4',
    question: 'So sánh đặc điểm cơ bản của các mô hình sản xuất kinh doanh phổ biến (Hộ kinh doanh, Hợp tác xã, Doanh nghiệp tư nhân, Công ty TNHH, Công ty cổ phần). Em hãy vận dụng tư vấn lựa chọn mô hình phù hợp cho một nhóm bạn trẻ khởi nghiệp có vốn vừa phải, muốn hạn chế rủi ro tài sản cá nhân.',
    table: {
      headers: ['Mô hình SXKD', 'Đặc điểm cốt lõi (Chủ sở hữu · Trách nhiệm tài sản · Huy động vốn)'],
      rows: [
        ['Hộ sản xuất kinh doanh', 'Do 1 cá nhân hoặc hộ gia đình thành lập; quy mô nhỏ, vốn ít, quản lý đơn giản; chịu trách nhiệm bằng toàn bộ tài sản.'],
        ['Hợp tác xã', 'Kinh tế tập thể, đồng sở hữu, có tư cách pháp nhân; tối thiểu 7 thành viên; quản lý dân chủ, bình đẳng (mỗi thành viên 1 phiếu biểu quyết).'],
        ['Doanh nghiệp tư nhân', 'Do 1 cá nhân làm chủ; chịu trách nhiệm vô hạn bằng toàn bộ tài sản; không có tư cách pháp nhân; không được phát hành chứng khoán.'],
        ['Công ty TNHH', '1 thành viên hoặc 2–50 thành viên; có tư cách pháp nhân; chịu trách nhiệm hữu hạn trong phạm vi vốn góp; không được phát hành cổ phần.'],
        ['Công ty cổ phần', 'Vốn điều lệ chia thành cổ phần; tối thiểu 3 cổ đông, không hạn chế tối đa; có tư cách pháp nhân; chịu trách nhiệm hữu hạn; được phát hành cổ phần, trái phiếu huy động vốn lớn.']
      ]
    },
    points: [
      {
        heading: 'Vận dụng tư vấn mô hình cho nhóm bạn trẻ khởi nghiệp',
        detail: 'Nếu nhóm có từ 2–50 người, vốn vừa phải, muốn bộ máy gọn và chỉ chịu trách nhiệm trong phạm vi vốn góp (hạn chế rủi ro tài sản cá nhân) → nên chọn Công ty TNHH hai thành viên trở lên. Nếu nhóm có từ 3 người trở lên và có định hướng gọi vốn đầu tư rộng rãi, phát hành cổ phần mở rộng quy mô lớn trong tương lai → nên chọn Công ty cổ phần.'
      }
    ]
  },
  {
    id: 5,
    topic: 'cd5',
    question: 'Phân tích các đặc điểm, vai trò của tín dụng và trình bày những lưu ý quan trọng đối với học sinh, người dân khi sử dụng các dịch vụ tín dụng hiện nay.',
    points: [
      {
        heading: '3 đặc điểm cơ bản của tín dụng',
        detail: '(1) Dựa trên sự tin tưởng (lòng tin vào uy tín, khả năng trả nợ). (2) Có tính tạm thời (chuyển giao quyền sử dụng vốn trong thời hạn xác định). (3) Có tính hoàn trả cả gốc và lãi.'
      },
      {
        heading: 'Vai trò của tín dụng',
        detail: 'Tập trung và luân chuyển nguồn vốn tạm thời nhàn rỗi đến nơi cần vốn; là công cụ điều tiết kinh tế – xã hội của Nhà nước; thúc đẩy sản xuất, lưu thông, tiêu dùng, tạo việc làm và nâng cao đời sống nhân dân.'
      },
      {
        heading: 'Lưu ý khi sử dụng dịch vụ tín dụng',
        detail: 'Chỉ vay khi thực sự cần thiết và có khả năng trả nợ; so sánh chênh lệch chi phí giữa mua tiền mặt và mua trả góp; đọc kỹ lãi suất, thời hạn miễn lãi (thẻ tín dụng thường tối đa 45 ngày), phí phạt trong hợp đồng; thanh toán đúng hạn để giữ uy tín tín dụng; tuyệt đối tránh xa “tín dụng đen” (vay nóng, lãi suất cắt cổ trái pháp luật).'
      }
    ]
  },
  {
    id: 6,
    topic: 'cd6',
    question: 'a) Trình bày phân loại, tầm quan trọng và 4 bước lập kế hoạch tài chính cá nhân.\nb) Vận dụng: Hãy xây dựng một bản kế hoạch tài chính cá nhân cụ thể cho bản thân em (học sinh lớp 10) với ngân sách 500.000 đồng/tháng để đạt mục tiêu tiết kiệm mua một món đồ phục vụ học tập.',
    points: [
      {
        heading: 'Phân loại theo thời hạn (3 loại)',
        detail: 'Kế hoạch ngắn hạn (dưới 3 tháng); kế hoạch trung hạn (từ 3 đến 6 tháng); kế hoạch dài hạn (từ 6 tháng trở lên).'
      },
      {
        heading: 'Tầm quan trọng',
        detail: 'Giúp kiểm soát thu – chi, tránh lãng phí, thâm hụt và nợ nần; chủ động đạt mục tiêu tài chính; tạo quỹ dự phòng rủi ro; rèn luyện tính tự chủ, tiết kiệm, kỷ luật và được mọi người tôn trọng.'
      },
      {
        heading: '4 bước lập kế hoạch tài chính cá nhân',
        detail: 'Bước 1: Xác định mục tiêu tài chính và thời hạn thực hiện. Bước 2: Theo dõi và kiểm soát thu – chi cá nhân. Bước 3: Thiết lập quy tắc thu – chi cá nhân (ưu tiên chi thiết yếu, tiết kiệm, giảm chi không thiết yếu). Bước 4: Tuân thủ kế hoạch tài chính cá nhân và điều chỉnh linh hoạt khi có phát sinh.'
      },
      {
        heading: 'Vận dụng lập kế hoạch mẫu (ngân sách 500.000đ/tháng)',
        detail: '• Mục tiêu (trung hạn – 4 tháng): Tiết kiệm 600.000đ để mua bộ sách tham khảo và đèn học chống cận (mỗi tháng tiết kiệm 150.000đ).\n• Phân bổ quy tắc thu – chi/tháng: Chi thiết yếu (ăn sáng, tài liệu, đi lại): 250.000đ (50%); Tiết kiệm mục tiêu: 150.000đ (30%); Quỹ dự phòng & phát sinh lành mạnh: 100.000đ (20%).\n• Cam kết tuân thủ: Ghi chép thu – chi hằng ngày, hạn chế trà sữa/ăn vặt/game, không cắt giảm tiền ăn sáng hay học tập.'
      }
    ]
  }
];

const STUDY_TIPS = [
  {
    title: 'Mẹo phân biệt nhanh các cặp khái niệm dễ nhầm',
    items: [
      'Thuế trực thu (TNCN, TNDN: người nộp = người chịu) ↔ Thuế gián thu (GTGT, TTĐB, XNK, BVMT: cộng vào giá, người tiêu dùng chịu).',
      'Cho vay tín chấp (không cần tài sản bảo đảm, dựa uy tín/thu nhập) ↔ Cho vay thế chấp (có tài sản bảo đảm như nhà đất, ô tô).',
      'Trách nhiệm vô hạn (Hộ KD, DNTN, TV hợp danh) ↔ Trách nhiệm hữu hạn (Công ty TNHH, Công ty cổ phần, TV góp vốn).'
    ]
  },
  {
    title: 'Các con số "vàng" cần nhớ trong SGK KTPL 10',
    items: [
      'Hợp tác xã: tối thiểu 7 thành viên (mỗi thành viên 1 phiếu biểu quyết).',
      'Công ty TNHH 2 TV trở lên: từ 2 đến 50 thành viên; Công ty cổ phần: tối thiểu 3 cổ đông, không giới hạn tối đa.',
      'Doanh nghiệp nhà nước: Nhà nước nắm giữ trên 50% (hoặc 100%) vốn điều lệ.',
      'Kế hoạch tài chính cá nhân: Ngắn hạn (< 3 tháng) · Trung hạn (3 – 6 tháng) · Dài hạn (≥ 6 tháng).'
    ]
  },
  {
    title: 'Kỹ năng làm câu hỏi tình huống Đúng / Sai & Tự luận',
    items: [
      'Với Đúng / Sai: Đọc kỹ chủ thể trong tình huống (ai sản xuất, ai làm cầu nối, ai quản lý) và chú ý từ khóa bẫy như “chỉ”, “luôn”, “hoàn trả trực tiếp”, “cắt bỏ ăn sáng”.',
      'Với Tự luận CĐ 4 (Mô hình SXKD): Luôn đối chiếu 3 tiêu chí: số lượng thành viên, trách nhiệm tài sản (vô hạn/hữu hạn), khả năng huy động vốn.',
      'Với Tự luận CĐ 6 (Kế hoạch tài chính): Phải đủ 4 yếu tố: Mục tiêu + số tiền cụ thể + thời hạn rõ ràng + phân bổ chi thiết yếu / tiết kiệm / dự phòng hợp lý.'
    ]
  }
];

const QUICK_REF_TABLES = {
  chuthe: {
    title: '4 Chủ thể cơ bản của nền kinh tế (Chủ đề 1)',
    headers: ['Chủ thể', 'Hoạt động chính', 'Vai trò & Trách nhiệm xã hội'],
    rows: [
      ['Chủ thể sản xuất', 'Sử dụng yếu tố sản xuất tạo ra hàng hóa, dịch vụ', 'Đáp ứng nhu cầu xã hội, thu lợi nhuận; bảo vệ sức khỏe người tiêu dùng và môi trường.'],
      ['Chủ thể tiêu dùng', 'Mua hàng hóa, dịch vụ phục vụ sinh hoạt & sản xuất', 'Định hướng, tạo động lực cho sản xuất; tiêu dùng văn minh, bền vững, thân thiện môi trường.'],
      ['Chủ thể trung gian', 'Kết nối người sản xuất với người tiêu dùng (đại lý, siêu thị, môi giới)', 'Làm cầu nối giúp nền kinh tế vận hành linh hoạt, hiệu quả hơn.'],
      ['Chủ thể Nhà nước', 'Quản lý vĩ mô bằng pháp luật, chiến lược, chính sách', 'Tạo môi trường pháp lý, bình ổn thị trường, khắc phục khuyết tật, đảm bảo an sinh xã hội.']
    ]
  },
  thitruong: {
    title: 'Chức năng thị trường & Cơ chế thị trường (Chủ đề 2)',
    headers: ['Nội dung', 'Đặc điểm cốt lõi'],
    rows: [
      ['3 chức năng thị trường', 'Thừa nhận (công dụng xã hội của hàng hóa) · Thông tin (cung – cầu, giá cả, chất lượng) · Điều tiết, kích thích hoặc hạn chế sản xuất & tiêu dùng.'],
      ['Ưu điểm cơ chế thị trường', 'Kích thích năng động, sáng tạo; ứng dụng KH–CN; phân bổ nguồn lực hiệu quả; thỏa mãn tốt hơn nhu cầu người tiêu dùng.'],
      ['Nhược điểm cơ chế thị trường', 'Tiềm ẩn khủng hoảng, lạm phát; cạnh tranh không lành mạnh (hàng giả, gian lận); ô nhiễm môi trường; phân hóa giàu – nghèo.'],
      ['Chức năng giá cả thị trường', 'Cung cấp thông tin · Phân bổ nguồn lực sản xuất · Công cụ để Nhà nước quản lý, kích thích, điều tiết nền kinh tế.']
    ]
  },
  thue: {
    title: 'Ngân sách nhà nước & Phân loại Thuế (Chủ đề 3)',
    headers: ['Khái niệm / Loại', 'Đặc điểm nhận diện & Ví dụ'],
    rows: [
      ['Ngân sách nhà nước', 'Toàn bộ thu – chi của Nhà nước dự toán trong 1 năm do Quốc hội quyết định; tính pháp lý cao; nguyên tắc không hoàn trả trực tiếp.'],
      ['Thuế trực thu', 'Đánh trực tiếp vào thu nhập/tài sản; người nộp đồng thời là người chịu thuế. VD: Thuế TNCN, Thuế TNDN.'],
      ['Thuế gián thu', 'Cộng vào giá bán hàng hóa/dịch vụ; người tiêu dùng là người chịu thuế cuối cùng. VD: Thuế GTGT (VAT), TTĐB, XNK, BVMT.']
    ]
  },
  mohinh: {
    title: 'So sánh các Mô hình sản xuất kinh doanh (Chủ đề 4)',
    headers: ['Mô hình', 'Thành viên / Chủ sở hữu', 'Trách nhiệm & Đặc điểm'],
    rows: [
      ['Hộ kinh doanh', '1 cá nhân hoặc hộ gia đình', 'Trách nhiệm vô hạn bằng toàn bộ tài sản; quy mô nhỏ, vốn ít, quản lý đơn giản.'],
      ['Hợp tác xã', 'Tối thiểu 7 thành viên tự nguyện', 'Có tư cách pháp nhân, đồng sở hữu; bình đẳng quản lý (1 thành viên = 1 phiếu biểu quyết).'],
      ['Doanh nghiệp tư nhân', '1 cá nhân làm chủ', 'Trách nhiệm vô hạn; không có tư cách pháp nhân; không phát hành chứng khoán.'],
      ['Công ty hợp danh', 'Ít nhất 2 TV hợp danh (+ TV góp vốn)', 'TV hợp danh: vô hạn; TV góp vốn: hữu hạn; có tư cách pháp nhân; không phát hành chứng khoán.'],
      ['Công ty TNHH', '1 thành viên hoặc 2 – 50 thành viên', 'Trách nhiệm hữu hạn trong phạm vi vốn góp; có tư cách pháp nhân; không phát hành cổ phần.'],
      ['Công ty cổ phần', 'Tối thiểu 3 cổ đông, không hạn chế tối đa', 'Trách nhiệm hữu hạn; vốn chia thành cổ phần; được phát hành cổ phần, trái phiếu huy động vốn lớn.']
    ]
  },
  tindung: {
    title: 'Đặc điểm & Các Dịch vụ Tín dụng (Chủ đề 5)',
    headers: ['Hình thức / Nội dung', 'Đặc điểm nhận diện'],
    rows: [
      ['3 đặc điểm tín dụng', 'Dựa trên sự tin tưởng · Có tính tạm thời (thời hạn xác định) · Có tính hoàn trả cả gốc và lãi.'],
      ['Tín dụng ngân hàng', 'Cho vay tín chấp (dựa uy tín/thu nhập, không tài sản bảo đảm) · Cho vay thế chấp (có tài sản bảo đảm) · Cho vay trả góp.'],
      ['Tín dụng thương mại', 'Mua bán chịu hàng hóa giữa các doanh nghiệp với nhau; công cụ lưu thông là thương phiếu.'],
      ['Tín dụng tiêu dùng', 'Cho cá nhân/hộ gia đình vay tiêu dùng (mua trả góp, thẻ tín dụng chi trước trả sau, miễn lãi tối đa 45 ngày).'],
      ['Tín dụng nhà nước', 'Phát hành trái phiếu chính phủ, tín phiếu kho bạc; cho vay ưu đãi qua Ngân hàng Chính sách xã hội.']
    ]
  },
  taichinh: {
    title: 'Phân loại & 4 Bước lập Kế hoạch tài chính cá nhân (Chủ đề 6)',
    headers: ['Nội dung', 'Chi tiết trọng tâm'],
    rows: [
      ['Ngắn hạn', 'Thời gian dưới 3 tháng — cân đối thu chi hằng tuần/tháng, tiết kiệm khoản nhỏ.'],
      ['Trung hạn', 'Thời gian từ 3 đến 6 tháng — tiết kiệm mua đồ dùng, khóa học vừa.'],
      ['Dài hạn', 'Thời gian từ 6 tháng trở lên — mục tiêu tài chính lớn (mua xe, học tập dài hạn...).'],
      ['4 bước lập kế hoạch', 'B1: Xác định mục tiêu & thời hạn → B2: Theo dõi & kiểm soát thu – chi → B3: Thiết lập quy tắc thu – chi → B4: Tuân thủ kế hoạch.']
    ]
  }
};

function getRefTableForQuestion(q, kind = 'mcq') {
  if (!q) return null;
  if (q.topic === 'cd1') {
    let row = 0;
    if (kind === 'mcq') {
      if ([5, 9].includes(q.id)) row = 2;
      else if ([6, 10].includes(q.id)) row = 3;
      else if ([3, 8].includes(q.id)) row = 1;
    }
    return { table: QUICK_REF_TABLES.chuthe, highlightRow: row };
  }
  if (q.topic === 'cd2') {
    let row = 0;
    if (kind === 'mcq') {
      if (q.id === 17) row = 1;
      else if (q.id === 18) row = 2;
      else if ([19, 20].includes(q.id)) row = 3;
    }
    return { table: QUICK_REF_TABLES.thitruong, highlightRow: row };
  }
  if (q.topic === 'cd3') {
    let row = 0;
    if (kind === 'mcq') {
      if (q.id === 26) row = 1;
      else if ([27, 28, 29].includes(q.id)) row = 2;
    }
    return { table: QUICK_REF_TABLES.thue, highlightRow: row };
  }
  if (q.topic === 'cd4') {
    let row = 5;
    if (kind === 'mcq') {
      if (q.id === 32) row = 0;
      else if (q.id === 33) row = 1;
      else if ([34, 36].includes(q.id)) row = 2;
      else if (q.id === 38) row = 3;
      else if (q.id === 37) row = 4;
    }
    return { table: QUICK_REF_TABLES.mohinh, highlightRow: row };
  }
  if (q.topic === 'cd5') {
    let row = 0;
    if (kind === 'mcq') {
      if ([44, 45].includes(q.id)) row = 1;
      else if (q.id === 46) row = 2;
      else if ([48, 49].includes(q.id)) row = 3;
      else if (q.id === 47) row = 4;
    }
    return { table: QUICK_REF_TABLES.tindung, highlightRow: row };
  }
  if (q.topic === 'cd6') {
    let row = 3;
    if (kind === 'mcq') {
      if (q.id === 53) row = 0;
      else if (q.id === 54) row = 1;
      else if (q.id === 55) row = 2;
    }
    return { table: QUICK_REF_TABLES.taichinh, highlightRow: row };
  }
  return null;
}
