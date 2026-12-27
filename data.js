// Dữ liệu Đề cương Ôn tập Cuối kì I - Giáo dục Kinh tế và Pháp luật 10 (Năm học 2026 – 2027)
// Nguồn: HƯỚNG DẪN ÔN TẬP CKI -10 26-27.docx (Bài 1 đến Bài 10 - đủ 6 Chủ đề)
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
  {
    "id": 1,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "biet",
    "question": "Việc làm nào dưới đây thể hiện trách nhiệm xã hội của hoạt động sản xuất?",
    "options": [
      "A. Công ti H sản xuất hàng hóa gắn với bảo vệ môi trường.",
      "B. Cửa hàng xăng dầu A gia lận trong việc bán hàng.",
      "C. Công ti E làm giả hoá đơn để được miễn giảm thuế.",
      "D. Ông K xả chất thải chưa qua xử lý ra môi trường"
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Công ti H sản xuất hàng hóa gắn với bảo vệ môi trường.” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 2,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "vd",
    "question": "Khi tiến hành phân bổ nguyên vật liệu của công ty tới các bộ phận khác nhau trong dây chuyền sản xuất, quá trình này này gắn liền với hoạt động nào dưới đây của nền kinh tế xã hội ?",
    "options": [
      "A. sản xuất.",
      "B. tiêu dùng.",
      "C. phân phối.",
      "D. trao đổi."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “phân phối.” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 3,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "biet",
    "question": "Trong các hoạt động của con người, hoạt động sản xuất đóng vai trò là hoạt động",
    "options": [
      "A. ít quan trọng.",
      "B. bình thường nhất.",
      "C. thiết yếu nhất.",
      "D. cơ bản nhất."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “cơ bản nhất.” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 4,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "biet",
    "question": "Trong nền kinh tế thị trường, việc làm nào dưới đây của các chủ thể kinh tế gắn liền với hoạt động phân phối ?",
    "options": [
      "A. Công ty A điều chỉnh cơ cấu mặt hàng sản xuất.",
      "B. Công ty A điều chỉnh nhiệm vụ các nhân viên.",
      "C. Công ty A điều chỉnh cơ cấu nhân sự công ty.",
      "D. Công ty A nhập nguyên liệu để tăng ca sản xuất."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Công ty A điều chỉnh cơ cấu mặt hàng sản xuất.” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 5,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "biet",
    "question": "Trong các hoạt động kinh tế, hoạt động nào đóng vai trò trung gian, kết nối người sản xuất với người tiêu dùng?",
    "options": [
      "A. Hoạt động vận chuyển - tiêu dùng",
      "B. Hoạt động phân phối - trao đổi",
      "C. Hoạt động sản xuất - vận chuyển",
      "D. Hoạt động sản xuất - tiêu thụ"
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Hoạt động phân phối - trao đổi” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 6,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "biet",
    "question": "Trao đổi là hoạt động đưa sản phẩm đến tay người",
    "options": [
      "A. lao động.",
      "B. tiêu dùng.",
      "C. phân phối.",
      "D. sản xuất."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “tiêu dùng.” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 7,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "biet",
    "question": "Phân phối - trao đổi là hoạt động có vai trò",
    "options": [
      "A. giải quyết lợi ích kinh tế của chủ doanh nghiệp.",
      "B. là cầu nối sản xuất với tiêu dùng.",
      "C. phân bổ nguồn lực cho sản xuất kinh doanh.",
      "D. là động lực kích thích người lao động."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “là cầu nối sản xuất với tiêu dùng.” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 8,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "biet",
    "question": "Trong mối quan hệ giữa sản xuất và tiêu dùng, thì phân phối và trao đổi đóng vai trò là",
    "options": [
      "A. trung gian.",
      "B. nâng đỡ.",
      "C. quyết định",
      "D. triệt tiêu."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “trung gian.” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 9,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "hieu",
    "question": "Quá trình con người sử dụng các sản phẩm hàng hóa và dịch vụ để thỏa mãn nhu cầu sản xuất và sinh hoạt là biểu hiện của hoạt động",
    "options": [
      "A. tiêu dùng.",
      "B. lao động.",
      "C. sản xuất.",
      "D. phân phối."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “tiêu dùng.” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 10,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "vd",
    "question": "Nội dung nào dưới đây không phải là vai trò của hoạt động tiêu dùng?",
    "options": [
      "A. Động lực cho sản xuất phát triển.",
      "B. “Đơn đặt hàng\" cho sản xuất.",
      "C. Điều tiết hoạt động trao đổi.",
      "D. Quyết định phân phối thu nhập."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Quyết định phân phối thu nhập.” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 11,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "biet",
    "question": "Hoạt động nào dưới đây là căn cứ quan trọng để xác định số lượng, cơ cấu, chất lượng hình thức sản phẩm đối với sản xuất ?",
    "options": [
      "A. sản xuất.",
      "B. tiêu dùng.",
      "C. phân phối.",
      "D. lao động."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “tiêu dùng.” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 12,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "hieu",
    "question": "Phát biểu nào dưới đây là sai về hoạt động phân phối và trao đổi trong nền kinh tế?",
    "options": [
      "A. Phân phối là quá trình phân chia các yếu tố cho sản xuất và phân chi kết quả sản xuất cho tiêu dùng.",
      "B. Trao đổi là đưa sản phẩm sau khi sản xuất đến với người tiêu dùng.",
      "C. Phân phối trao đổi là mục đích của sản xuất, là đơn đặt hàng của sản xuất.",
      "D. Phân phối trao đổi là khâu trung gian, cầu nối giữa sản xuất và tiêu dùng."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Phân phối trao đổi là mục đích của sản xuất, là đơn đặt hàng của sản xuất.” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 13,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "hieu",
    "question": "Phát biểu nào dưới đây là sai về hoạt động tiêu dùng trong nền kinh tế?",
    "options": [
      "A. Tiêu dùng là sử dụng các sản phẩm hàng hóa, dịch vụ để thảo mãn nhu cầu của con người",
      "B. Tiêu dùng là mục đích của sản xuất, là đơn đặt hàng của sản xuất.",
      "C. Tiêu dùng bao gồm tiêu dùng cho sản xuất và tiêu dùng cho sinh hoạt.",
      "D. Tiêu dùng là hoạt động độc lập không phụ thuộc vào hoạt động sản xuất."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Tiêu dùng là hoạt động độc lập không phụ thuộc vào hoạt động sản xuất.” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 14,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "hieu",
    "question": "Phát biểu nào dưới đây là sai về mối quan hệ giữa hoạt động sản xuất, phân phối, trao đổi và tiêu dùng?",
    "options": [
      "A. Sản xuất là hoạt động cơ bản, quyết định các hoạt động phân phối, trao đổi, tiêu dùng.",
      "B. Tiêu dùng là hoạt động cơ bản, quyết định các hoạt động sản xuất, phân phối và trao đổi.",
      "C. Phân phối, trao đổi đóng vai trò trung gian là cầu nối giữa sản xuất với tiêu dùng.",
      "D. Phân phối có thể tác động tích cực hoặc tiêu cực tới hoạt động trao đổi."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Tiêu dùng là hoạt động cơ bản, quyết định các hoạt động sản xuất, phân phối và trao đổi.” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 15,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "biet",
    "question": "Quá trình con người sử dụng các yếu tố sản xuất để tạo ra các sản phầm đáp ứng nhu cầu của đời sống xã hội là nội dung của khái niệm hoạt động",
    "options": [
      "A. tiêu dùng",
      "B. phân phối.",
      "C. sản xuất",
      "D. trao đổi."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “sản xuất” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 16,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "hieu",
    "question": "Quá trình con người sử dụng các sản phẩm hàng hóa và dịch vụ để thỏa mãn nhu cầu sản xuất và sinh hoạt là biểu hiện của hoạt động",
    "options": [
      "A. tiêu dùng.",
      "B. lao động.",
      "C. sản xuất.",
      "D. phân phối."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “tiêu dùng.” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 17,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "biet",
    "question": "Hãy chỉ ra hoạt động sản xuất trong các hoạt động dưới đây ?",
    "options": [
      "A. Trồng lúa chất lượng cao.",
      "B. Vận chuyển vật liệu vào kho.",
      "C. Mang rau ra chợ bán.",
      "D. Nấu cháo cho mẹ."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Trồng lúa chất lượng cao.” (theo Hướng dẫn ôn tập KTCK I — Bài 1)."
  },
  {
    "id": 18,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "vd",
    "question": "Hoạt động nào dưới đây công ty X thể hiện vai trò là chủ thể sản xuất?",
    "options": [
      "A. Quy định các mức khen thưởng.",
      "B. Sản xuất sản phẩm may mặc.",
      "C. Thu hẹp quy mô sản xuất.",
      "D. Điều chỉnh các nguồn lực."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Sản xuất sản phẩm may mặc.” (theo Hướng dẫn ôn tập KTCK I — Bài 1).",
    "excerpt": "Công ty X sản xuất đa dạng các sản phẩm may mặc. Năm qua, do kí được hợp đồng có giá trị lớn về sản phẩm áo sơ mi nam với đối tác nước ngoài nên Ban Giám đốc đã quyết định thu hẹp sản xuất một số sản phẩm có mức tiêu thụ chậm, tập trung nguồn lực như máy móc, nguyên liệu, nhân công.... để thực hiện đơn hàng này. Kinh doanh thành công, doanh thu và lợi nhuận tăng lên rõ rệt nên công ty có điều kiện tăng thêm thu nhập cho cán bộ và nhân viên. Công ty còn quy định mức thưởng xứng đáng với sự đóng góp của mỗi cá nhân nên ai cũng phấn khởi, có thêm động lực để lao động sản xuất."
  },
  {
    "id": 19,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "vd",
    "question": "Việc thu hẹp sản xuất một số sản phẩm có mức tiêu thụ chậm tập trung nguồn lực cho các đơn hàng tốt là biểu hiện của việc thực hiện hoạt động nào dưới đây?",
    "options": [
      "A. Sản xuất.",
      "B. Phân phối.",
      "C. Trao đổi.",
      "D. Tiêu dùng."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Phân phối.” (theo Hướng dẫn ôn tập KTCK I — Bài 1).",
    "excerpt": "Công ty X sản xuất đa dạng các sản phẩm may mặc. Năm qua, do kí được hợp đồng có giá trị lớn về sản phẩm áo sơ mi nam với đối tác nước ngoài nên Ban Giám đốc đã quyết định thu hẹp sản xuất một số sản phẩm có mức tiêu thụ chậm, tập trung nguồn lực như máy móc, nguyên liệu, nhân công.... để thực hiện đơn hàng này. Kinh doanh thành công, doanh thu và lợi nhuận tăng lên rõ rệt nên công ty có điều kiện tăng thêm thu nhập cho cán bộ và nhân viên. Công ty còn quy định mức thưởng xứng đáng với sự đóng góp của mỗi cá nhân nên ai cũng phấn khởi, có thêm động lực để lao động sản xuất."
  },
  {
    "id": 20,
    "topic": "cd1",
    "bai": "Bài 1",
    "level": "vd",
    "question": "Họat động góp phần tạo điều kiện để công nhân có điều kiện tăng thêm thu nhập cũng như bổ sung các quy định về khen thưởng chính là biểu hiện hoạt động kinh tế nào dưới đây?",
    "options": [
      "A. Phân phối.",
      "B. Trao đổi.",
      "C. Tiêu dùng.",
      "D. Sản xuất."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Phân phối.” (theo Hướng dẫn ôn tập KTCK I — Bài 1).",
    "excerpt": "Công ty X sản xuất đa dạng các sản phẩm may mặc. Năm qua, do kí được hợp đồng có giá trị lớn về sản phẩm áo sơ mi nam với đối tác nước ngoài nên Ban Giám đốc đã quyết định thu hẹp sản xuất một số sản phẩm có mức tiêu thụ chậm, tập trung nguồn lực như máy móc, nguyên liệu, nhân công.... để thực hiện đơn hàng này. Kinh doanh thành công, doanh thu và lợi nhuận tăng lên rõ rệt nên công ty có điều kiện tăng thêm thu nhập cho cán bộ và nhân viên. Công ty còn quy định mức thưởng xứng đáng với sự đóng góp của mỗi cá nhân nên ai cũng phấn khởi, có thêm động lực để lao động sản xuất."
  },
  {
    "id": 21,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Trong nền kinh tế hàng hóa, chủ thể nào dưới đây tiến hành các hoạt động mua hàng rồi bán lại cho các đại lý?",
    "options": [
      "A. chủ thể nhà nước.",
      "B. chủ thể tiêu dùng.",
      "C. chủ thể sản xuất.",
      "D. chủ thể trung gian."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “chủ thể trung gian.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 22,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Chủ thể sản xuất là những người",
    "options": [
      "A. phân phối hàng hóa, dịch vụ.",
      "B. hỗ trợ sản xuất hàng hóa, dịch vụ.",
      "C. trao đổi hàng hóa, dịch vụ.",
      "D. sản xuất ra hàng hóa, dịch vụ"
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “sản xuất ra hàng hóa, dịch vụ” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 23,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Nội dung nào dưới đây là vai trò của chủ thể tiêu dùng?",
    "options": [
      "A. Tiết kiệm năng lượng.",
      "B. Tạo ra sản phầm phù hợp với nhu cầu của xã hội.",
      "C. Giúp nền kinh tế linh hoạt hơn.",
      "D. Định hướng, tạo động lực cho sản xuất phát triển."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Định hướng, tạo động lực cho sản xuất phát triển.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 24,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Trong nền kinh tế, chủ thể nào đóng vai trò là cầu nối giữa chủ thể sản xuất và chủ thể tiêu dùng?",
    "options": [
      "A. Chủ thể trung gian.",
      "B. Nhà đầu tư chứng khoán.",
      "C. Chủ thể doang nghiệp.",
      "D. Chủ thể nhà nước."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Chủ thể trung gian.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 25,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "vd",
    "question": "Chủ thể trung gian không có vai trò nào dưới đây ?",
    "options": [
      "A. Cầu nối giữa sản xuất và tiêu dùng.",
      "B. Phân phối hàng hóa đến tay người tiêu dùng.",
      "C. Thúc đẩy sản xuất và tiêu dùng hiệu quả",
      "D. Tạo ra sản phẩm hàng hóa cho người tiêu dùng."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Tạo ra sản phẩm hàng hóa cho người tiêu dùng.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 26,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Chủ thể nào đóng vai trò quan trọng trong việc tạo ra hàng hoá cho xã hội, phục vụ nhu cầu tiêu dùng?",
    "options": [
      "A. Chủ thể trung gian",
      "B. Doanh nghiệp Nhà nước",
      "C. Các điểm bán hàng",
      "D. Chủ thể sản xuất"
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Chủ thể sản xuất” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 27,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "vd",
    "question": "Mô hình kinh tế thị trường có sự điều tiết ở từng nước, từng giai đoạn có thể khác nhau tuỳ thuộc vào mức độ can thiệp của Chính phủ đối với thị trường, song tất cả các mô hình đều có điểm chung là không thể thiếu vai trò kinh tế của chủ thể nào?",
    "options": [
      "A. Chủ thể sản xuất",
      "B. Chủ thể tiêu dùng",
      "C. Chủ thể Nhà nước",
      "D. Người sản xuất kinh doanh"
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Chủ thể Nhà nước” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 28,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "vd",
    "question": "Nội dung nào dưới đây không thể hiện vai trò của chủ thể kinh tế nhà nước?",
    "options": [
      "A. Gia tăng tỷ lệ thất nghiệp.",
      "B. Tạo môi trường pháp lý thuận lợi.",
      "C. Đảm bảo xã hội ổn định.",
      "D. Đảm bảo ổn định chính trị."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Gia tăng tỷ lệ thất nghiệp.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 29,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Trong nền kinh tế, chủ thể trung gian đóng vai trò như thế nào trong mối quan hệ với chủ thể sản xuất và chủ thể tiêu dùng?",
    "options": [
      "A. độc lập.",
      "B. cầu nối",
      "C. cuối cùng.",
      "D. sản xuất."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “cầu nối” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 30,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Trong nền kinh tế nước ta, chủ thể nào đóng vai trò quản lý toàn bộ nền kinh tế quốc dân?",
    "options": [
      "A. Chủ thể trung gian.",
      "B. Chủ thể nhà nước",
      "C. Chủ thể tiêu dùng.",
      "D. Chủ thể sản xuất."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Chủ thể nhà nước” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 31,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Trong nền kinh tế hàng hóa, chủ thể tiêu dùng thường gắn với việc làm nào dưới đây?",
    "options": [
      "A. Mua gạo về ăn.",
      "B. Giới thiệu việc làm.",
      "C. Sản xuất hàng hóa.",
      "D. Phân phối hàng hóa."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Mua gạo về ăn.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 32,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "vd",
    "question": "Đối tượng nào dưới đây không đóng vai trò là chủ thể trung gian?",
    "options": [
      "A. Người môi giới việc làm.",
      "B. Nhà phân phối.",
      "C. Người mua hàng.",
      "D. Đại lý bán lẻ."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Người mua hàng.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 33,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "vd",
    "question": "Trong nền kinh tế, chủ thể nào dưới đây không đóng vai trò là chủ thể sản xuất?",
    "options": [
      "A. Hộ kinh doanh.",
      "B. Người kinh doanh.",
      "C. Người sản xuất.",
      "D. Người tiêu dùng."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Người tiêu dùng.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 34,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Trong nền kinh tế, chủ thể nào dưới đây đóng vai trò là chủ thể trung gian khi tham gia vào các quan hệ kinh tế?",
    "options": [
      "A. Hộ kinh tế gia đình.",
      "B. Ngân hàng nhà nước.",
      "C. Nhà đầu tư bất động sản.",
      "D. Trung tâm siêu thị điện máy."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Trung tâm siêu thị điện máy.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 35,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Trong nền kinh tế hàng hóa, việc làm nào dưới đây thể hiện vai trò quản lý kinh tế của nhà nước?",
    "options": [
      "A. Tiếp thị sản phẩm hàng hóa.",
      "B. Hoàn thiện hệ thống pháp luật.",
      "C. Môi giới bất động sản.",
      "D. Tìm hiểu giá cả thị trường"
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Hoàn thiện hệ thống pháp luật.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 36,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "vd",
    "question": "Việc làm nào dưới đây không phù hợp với trách nhiệm xã hội của chủ thể tiêu dùng?",
    "options": [
      "A. Sử dụng sản phẩm gây độc hại với con người.",
      "B. Sử dụng hàng hóa thân thiện môi trường.",
      "C. Không tiêu dùng hàng hóa gây hại cho con người.",
      "D. Sử dụng chuỗi sản phẩm tiêu dùng xanh"
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Sử dụng sản phẩm gây độc hại với con người.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 37,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Một trong những vai trò của chủ thể kinh tế nhà nước là",
    "options": [
      "A. thúc đẩy lạm phát gia tăng.",
      "B. tăng tỷ lệ thất nghiệp cơ học.",
      "C. giảm tỷ lệ trẻ mù chữ.",
      "D. quản lý vĩ mô nền kinh tế."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “quản lý vĩ mô nền kinh tế.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 38,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Trong nền kinh tế hàng hóa, chủ thể nào dưới đây tiến hành các hoạt động mua hàng, tích trữ hàng hóa rồi bán lại cho các đại lý?",
    "options": [
      "A. Chủ thể sản xuất.",
      "B. Chủ thể nhà nước",
      "C. Chủ thể tiêu dùng.",
      "D. Chủ thể trung gian."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Chủ thể trung gian.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 39,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Trong nền kinh tế hàng hóa, người tiến hành các hoạt động mua hàng hóa, dịch vụ để thỏa mãn các nhu cầu tiêu dùng cho sản xuất được gọi là",
    "options": [
      "A. chủ thể tiêu dùng.",
      "B. chủ thể trung gian.",
      "C. chủ thể nhà nước",
      "D. chủ thể sản xuất."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “chủ thể tiêu dùng.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 40,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Mục tiêu cơ bản mà các chủ thể sản xuất hướng tới là",
    "options": [
      "A. làm công tác từ thiện",
      "B. triệt tiêu đối thủ.",
      "C. tiêu dùng.",
      "D. lợi nhuận."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “lợi nhuận.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 41,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "vd",
    "question": "Điều tiết và tạo điều kiện thuận lợi cho các ngành kinh tế khác nhau hoạt động sản xuất kinh doanh hiệu quả là vai trò của chủ thê kinh tế nào?",
    "options": [
      "A. Chủ thể sản xuất",
      "B. Chủ thể tiêu dùng",
      "C. Chủ thể trung gian",
      "D. Chủ thể Nhà nước"
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Chủ thể Nhà nước” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 42,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Nội dung nào dưới đây là vai trò của chủ thể sản xuất?",
    "options": [
      "A. Là cầu nối giữa sản xuất với tiêu dùng.",
      "B. Tạo môi trường cho sự phát triển kinh tế.",
      "C. Sử dụng các yếu tố sản xuất để sản xuất.",
      "D. Là cầu nối giữa tiêu dùng và phân phối."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Sử dụng các yếu tố sản xuất để sản xuất.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 43,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Trong nền kinh tế, chủ thể nào dưới đây đóng vai trò là chủ thể sản xuất?",
    "options": [
      "A. Người mua hàng.",
      "B. Người vận chuyển.",
      "C. Người sản xuất.",
      "D. Cơ quan thuế."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Người sản xuất.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 44,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "biet",
    "question": "Thực hiện vai trò kết nối trong các quan hệ mua - bán, giúp cho nền kinh tế linh hoạt, hiệu quả là vai trò của chủ thể kinh tế nào dưới đây?",
    "options": [
      "A. Người sản xuất kinh doanh",
      "B. Chủ thể trung gian",
      "C. Chủ thể Nhà nước",
      "D. Người tiêu dùng"
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Chủ thể trung gian” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 45,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "vd",
    "question": "Trong nền kinh tế nước ta, chủ thể nhà nước có vai trò quản lý toàn bộ nền kinh tế quốc dân thông qua việc thực hiện chức năng quản lý nhà nước về lĩnh vực nào dưới đây?",
    "options": [
      "A. Giáo dục.",
      "B. Kinh tế.",
      "C. Văn hóa.",
      "D. Xã hội."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Kinh tế.” (theo Hướng dẫn ôn tập KTCK I — Bài 2)."
  },
  {
    "id": 46,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "vd",
    "question": "Vai trò của chủ thể kinh tế nhà nước được thể hiện trong thông tin trên như thế nào?",
    "options": [
      "A. Cho vay vốn để kinh doanh.",
      "B. Hỗ trợ về kỹ thuật chăn nuôi.",
      "C. Tạo đầu ra cho sản phẩm.",
      "D. Hỗ trợ giải quyết việc làm."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Cho vay vốn để kinh doanh.” (theo Hướng dẫn ôn tập KTCK I — Bài 2).",
    "excerpt": "Những ngày đầu bắt tay vào chăn nuôi dê, do chưa nắm vững kĩ thuật nên anh H gặp rất nhiều khó khăn. Không nản chí, anh tự sưu tầm tài liệu, tìm hiểu cách phòng và điều trị các chứng bệnh trên đàn dê. Được sự hỗ trợ vốn của Ngân hàng chính sách xã hội với số vốn trên 100 triệu đồng, anh H đã mạnh dạn tái đàn. Hiện đàn dê của gia đình anh H đã phát triển gần 1 000 con. Để có đầu ra cho sản phẩm anh H đã kết nối với các nhà hàng và các khu du lịch để quảng bá và giới thiệu sản phẩm nhờ đó mà thương hiệu thịt dê do anh H xây dựng ngày càng được mọi người đón nhận, qua đó góp phần mang lại thu nhập ổn định, tạo việc làm cho nhiều người dân."
  },
  {
    "id": 47,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "vd",
    "question": "Xét về bản chất nền kinh tế, hoạt động của anh H gắn liền với chủ thể nào dưới đây của nền kinh tế?",
    "options": [
      "A. Chủ thể sản xuất.",
      "B. chủ thể trung gian",
      "C. chủ thể nhà nước.",
      "D. Chủ thể tiêu dùng"
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Chủ thể sản xuất.” (theo Hướng dẫn ôn tập KTCK I — Bài 2).",
    "excerpt": "Những ngày đầu bắt tay vào chăn nuôi dê, do chưa nắm vững kĩ thuật nên anh H gặp rất nhiều khó khăn. Không nản chí, anh tự sưu tầm tài liệu, tìm hiểu cách phòng và điều trị các chứng bệnh trên đàn dê. Được sự hỗ trợ vốn của Ngân hàng chính sách xã hội với số vốn trên 100 triệu đồng, anh H đã mạnh dạn tái đàn. Hiện đàn dê của gia đình anh H đã phát triển gần 1 000 con. Để có đầu ra cho sản phẩm anh H đã kết nối với các nhà hàng và các khu du lịch để quảng bá và giới thiệu sản phẩm nhờ đó mà thương hiệu thịt dê do anh H xây dựng ngày càng được mọi người đón nhận, qua đó góp phần mang lại thu nhập ổn định, tạo việc làm cho nhiều người dân."
  },
  {
    "id": 48,
    "topic": "cd1",
    "bai": "Bài 2",
    "level": "vd",
    "question": "Để sản phẩm của mình đến được tới người tiêu dùng, anh H đã rất chú trọng khâu nào dưới đây.",
    "options": [
      "A. Nâng giá sản phẩm.",
      "B. Tạo nguồn doanh thu.",
      "C. Kết nối với các nhà hàng.",
      "D. Giải quyết vấn đề việc làm."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Kết nối với các nhà hàng.” (theo Hướng dẫn ôn tập KTCK I — Bài 2).",
    "excerpt": "Những ngày đầu bắt tay vào chăn nuôi dê, do chưa nắm vững kĩ thuật nên anh H gặp rất nhiều khó khăn. Không nản chí, anh tự sưu tầm tài liệu, tìm hiểu cách phòng và điều trị các chứng bệnh trên đàn dê. Được sự hỗ trợ vốn của Ngân hàng chính sách xã hội với số vốn trên 100 triệu đồng, anh H đã mạnh dạn tái đàn. Hiện đàn dê của gia đình anh H đã phát triển gần 1 000 con. Để có đầu ra cho sản phẩm anh H đã kết nối với các nhà hàng và các khu du lịch để quảng bá và giới thiệu sản phẩm nhờ đó mà thương hiệu thịt dê do anh H xây dựng ngày càng được mọi người đón nhận, qua đó góp phần mang lại thu nhập ổn định, tạo việc làm cho nhiều người dân."
  },
  {
    "id": 49,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "vd",
    "question": "Thị trường không có yếu tố nào dưới đây?",
    "options": [
      "A. Nhạc sỹ.",
      "B. Người mua.",
      "C. Tiền tệ.",
      "D. Hàng hóa."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Nhạc sỹ.” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 50,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "vd",
    "question": "Hành vi chủ thể kinh tế nào dưới đây không đúng khi tham gia vào thị trường?",
    "options": [
      "A. Doanh nghiệp bán lẻ X tăng giá các mặt hàng khi chi phí vận chuyển tăng cao.",
      "B. Giá rau ở chợ M tăng đột biến do rau khan hiếm, nhập về ít.",
      "C. Công ti H giảm giá mua thanh long do đối tác ngừng hợp đồng thu mua.",
      "D. Trạm xăng dầu B đóng cửa không bán vì giá xăng tăng lên vào ngày mai."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Trạm xăng dầu B đóng cửa không bán vì giá xăng tăng lên vào ngày mai.” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 51,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "biet",
    "question": "Căn cứ vào tính chất và cơ chế vận hành, thị trường được chia thành:",
    "options": [
      "A. Thị trường cạnh tranh hoàn hảo, thị trường cạnh tranh không hoàn hảo.",
      "B. Thị trường tư liệu sản xuất, thị trường tư liệu tiêu dùng.",
      "C. Thị trường trong nước, thị trường ngoài nước.",
      "D. Thị trường ô tô, thị trường bảo hiểm, thị trường chứng khoán,..."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Thị trường cạnh tranh hoàn hảo, thị trường cạnh tranh không hoàn hảo.” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 52,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "biet",
    "question": "Trong nền kinh tế hàng hóa, một trong những chức năng cơ bản của thị trường là chức năng",
    "options": [
      "A. làm trung gian trao đổi.",
      "B. đo lường giá trị hàng hóa.",
      "C. thừa nhận giá trị hàng hóa.",
      "D. biểu hiện bằng giá cả."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “thừa nhận giá trị hàng hóa.” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 53,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "biet",
    "question": "Một trong những quan hệ cơ bản của thị trường là quan hệ",
    "options": [
      "A. Cầu – cạnh tranh.",
      "B. Cầu – nhà nước",
      "C. Cầu – sản xuất.",
      "D. cung – cầu."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “cung – cầu.” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 54,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "biet",
    "question": "Sản xuất hàng hóa số lượng bao nhiêu, giá cả như thế nào do nhân tố nào sau đây quyết định?",
    "options": [
      "A. Người làm dịch vụ.",
      "B. Nhà nước.",
      "C. Thị trường.",
      "D. Người sản xuất."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Thị trường.” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 55,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "vd",
    "question": "Trong nền kinh tế hàng hóa, thị trường không có chức năng cơ bản nào sau đây?",
    "options": [
      "A. Điều tiết sản xuất.",
      "B. Cung cấp thông tin.",
      "C. Kích thích tiêu dùng.",
      "D. Phương tiện cất trữ."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Phương tiện cất trữ.” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 56,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "biet",
    "question": "Căn cứ vào tiêu chí/ đặc điểm nào để phân chia các loại thị trường như thị trường vàng, thị trường bảo hiểm, thị trường bất động sản?",
    "options": [
      "A. Phạm vi hoạt động",
      "B. Đối tượng hàng hoá",
      "C. Tính chất và cơ chế vận hành",
      "D. Vai trò của các đối tượng mua bán"
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Đối tượng hàng hoá” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 57,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "vd",
    "question": "Nội dung nào dưới đây không phải là chức năng của thị trường?",
    "options": [
      "A. Cung cấp hàng hoá, dịch vụ ra thị trường.",
      "B. Điều tiết, kích thích hoặc hạn chế sản xuất và tiêu dùng.",
      "C. Cung cấp thông tin cho người sản xuất và người tiêu dùng.",
      "D. Thừa nhận công dụng xã hội của hàng hoá"
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Cung cấp hàng hoá, dịch vụ ra thị trường.” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 58,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "biet",
    "question": "Trong nền kinh tế hàng hóa, một trong những chức năng cơ bản của thị trường là chức năng",
    "options": [
      "A. biểu hiện giá trị hàng hóa.",
      "B. làm môi giới trao đổi",
      "C. thông tin giá cả hàng hóa.",
      "D. trao đổi hàng hóa."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “thông tin giá cả hàng hóa.” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 59,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "biet",
    "question": "Các nhân tố cơ bản của thị trường là",
    "options": [
      "A. hàng hoá, giá cả, địa điểm mua bán.",
      "B. hàng hoá, tiền tệ, giá cả.",
      "C. hàng hoá, tiền tệ, người mua, người bán.",
      "D. tiền tệ, người mua, người bán."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “hàng hoá, tiền tệ, người mua, người bán.” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 60,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "biet",
    "question": "Thị trường giúp người tiêu dùng điều chỉnh việc mua sao cho có lợi nhất là thể hiện chức năng nào sau đây?",
    "options": [
      "A. Cung cấp thông tin.",
      "B. Tiền tệ thế giới.",
      "C. Thúc đẩy độc quyền.",
      "D. Phương tiện cất trữ."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Cung cấp thông tin.” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 61,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "biet",
    "question": "Theo phạm vi của quan hệ mua bán, thị trường được phân chia thành thị trường",
    "options": [
      "A. trong nước và quốc tế.",
      "B. hoàn hảo và không hoàn hảo.",
      "C. truyền thống và trực tuyến.",
      "D. cung - cầu về hàng hóa."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “trong nước và quốc tế.” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 62,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "biet",
    "question": "Trong nền kinh tế hàng hóa, một trong những chức năng cơ bản của thị trường là chức năng",
    "options": [
      "A. trao đổi hàng hóa.",
      "B. thực hiện hàng hóa.",
      "C. đánh giá hàng hóa.",
      "D. thông tin."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “thông tin.” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 63,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "biet",
    "question": "Khi người bán đem hàng hoá ra thị trường, hàng hoá nào thích hợp với nhu cầu của xã hội thì bán được, điều đó thể hiện chức năng nào của thị trường?",
    "options": [
      "A. Gắn kết nền kinh tế thành một chỉnh thể",
      "B. Kích thích sự sáng tạo của mỗi chủ thể kinh tế",
      "C. Thừa nhận giá trị và giá trị sử dụng",
      "D. Gắn kết nền kinh tế quốc gia với nền kinh tế thế giới"
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Thừa nhận giá trị và giá trị sử dụng” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 64,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "vd",
    "question": "Nông dân ở địa phương D chuyển từ trồng dưa hấu sang trồng dứa khi nhận thấy sức tiêu thụ dưa hấu chậm là biểu hiện nào của chức năng của thị trường?",
    "options": [
      "A. Kích thích sự sáng tạo của mỗi chủ thể kinh tế",
      "B. Thừa nhận giá trị và giá trị sử dụng",
      "C. Gắn kết nền kinh tế thành một chỉnh thể",
      "D. Gắn kết nền kinh tế quốc gia với nền kinh tế thế giới"
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Kích thích sự sáng tạo của mỗi chủ thể kinh tế” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 65,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "biet",
    "question": "Việc phân chia các loại thị trường như thị trường trong nước, thị trường quốc tế là là căn cứ vào",
    "options": [
      "A. vai trò sản phẩm.",
      "B. cách thức vận hành.",
      "C. đối tượng giao dịch, mua bán.",
      "D. phạm vi không gian."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “phạm vi không gian.” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 66,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "vd",
    "question": "Khi thấy giá bất động sản tăng, anh B đã bán căn nhà mà trước đó anh đã mua nên thu được lợi nhuận cao. Anh B đã vận dụng chức năng nào dưới đây của thị trường?",
    "options": [
      "A. Lưu thông.",
      "B. Thanh toán.",
      "C. Đại diện.",
      "D. Thông tin."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Thông tin.” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 67,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "biet",
    "question": "Việc phân chia các loại thị trường như thị trường dầu mỏ, thị trường tiền tệ, thị trường chứng khoán là căn cứ vào",
    "options": [
      "A. phạm vi không gian.",
      "B. tính chất vận hành.",
      "C. đối tượng giao dịch, mua bán.",
      "D. vai trò sản phẩm."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “đối tượng giao dịch, mua bán.” (theo Hướng dẫn ôn tập KTCK I — Bài 3)."
  },
  {
    "id": 68,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "vd",
    "question": "Nếu xét theo phạm vi không gian, cà phê Việt Nam ðýợc bán ở những thị trýờng nào dýới ðây?",
    "options": [
      "A. Trong nước và quốc tế.",
      "B. Cà phê nhân và chế biến",
      "C. Nguyên liệu và thành phẩm.",
      "D. Giao dịch số và truyền thống."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Trong nước và quốc tế.” (theo Hướng dẫn ôn tập KTCK I — Bài 3).",
    "excerpt": "Cà phê là nông sản xuất khẩu chủ lực của Việt Nam với sự tham gia của nhiều chủ thể khác nhau trong quá trình sản xuất, chế biến và tiêu thụ. Kênh xuất khẩu phần lớn dưới hình thức nguyên liệu thô (cà phê nhân) chiếm đến 95% sản lượng cà phê sản xuất ra. Các doanh nghiệp chế biến sử dụng nguyên liệu từ cà phê nhân để chế biến ra cà phê rang xay, cà phê hoà tan, cà phê hoà tan 3 trong 1,... Những sản phẩm này được xuất khẩu đi một số quốc gia trên thế giới hoặc tiêu thụ nội địa. Trong bối cảnh chuyển đổi số nền kinh tế, bên cạnh các kênh giao dịch truyền thống trực tiếp của thị trường cà phê thì ngày càng có nhiều doanh nghiệp sản xuất và kinh doanh cà phê sử dụng sản giao dịch điện tử để kết nối với khách hàng, đẩy mạnh tiêu thụ sản phẩm."
  },
  {
    "id": 69,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "vd",
    "question": "Chủ thể tham gia vào thị trýờng cà phê nhân là",
    "options": [
      "A. Người tiêu dùng.",
      "B. Các doanh nghiệp.",
      "C. Nhà nước.",
      "D. Người phân phối."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Các doanh nghiệp.” (theo Hướng dẫn ôn tập KTCK I — Bài 3).",
    "excerpt": "Cà phê là nông sản xuất khẩu chủ lực của Việt Nam với sự tham gia của nhiều chủ thể khác nhau trong quá trình sản xuất, chế biến và tiêu thụ. Kênh xuất khẩu phần lớn dưới hình thức nguyên liệu thô (cà phê nhân) chiếm đến 95% sản lượng cà phê sản xuất ra. Các doanh nghiệp chế biến sử dụng nguyên liệu từ cà phê nhân để chế biến ra cà phê rang xay, cà phê hoà tan, cà phê hoà tan 3 trong 1,... Những sản phẩm này được xuất khẩu đi một số quốc gia trên thế giới hoặc tiêu thụ nội địa. Trong bối cảnh chuyển đổi số nền kinh tế, bên cạnh các kênh giao dịch truyền thống trực tiếp của thị trường cà phê thì ngày càng có nhiều doanh nghiệp sản xuất và kinh doanh cà phê sử dụng sản giao dịch điện tử để kết nối với khách hàng, đẩy mạnh tiêu thụ sản phẩm."
  },
  {
    "id": 70,
    "topic": "cd2",
    "bai": "Bài 3",
    "level": "vd",
    "question": "Chủ thể kinh tế nào không được đề cập trong thông tin trên?",
    "options": [
      "A. Sản xuất.",
      "B. Trung gian.",
      "C. Tiêu dùng.",
      "D. Nhà nước."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 3).",
    "excerpt": "Cà phê là nông sản xuất khẩu chủ lực của Việt Nam với sự tham gia của nhiều chủ thể khác nhau trong quá trình sản xuất, chế biến và tiêu thụ. Kênh xuất khẩu phần lớn dưới hình thức nguyên liệu thô (cà phê nhân) chiếm đến 95% sản lượng cà phê sản xuất ra. Các doanh nghiệp chế biến sử dụng nguyên liệu từ cà phê nhân để chế biến ra cà phê rang xay, cà phê hoà tan, cà phê hoà tan 3 trong 1,... Những sản phẩm này được xuất khẩu đi một số quốc gia trên thế giới hoặc tiêu thụ nội địa. Trong bối cảnh chuyển đổi số nền kinh tế, bên cạnh các kênh giao dịch truyền thống trực tiếp của thị trường cà phê thì ngày càng có nhiều doanh nghiệp sản xuất và kinh doanh cà phê sử dụng sản giao dịch điện tử để kết nối với khách hàng, đẩy mạnh tiêu thụ sản phẩm."
  },
  {
    "id": 71,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Trong nền kinh tế hàng hóa, nội dung nào dưới đây không thể hiện mặt tích cực của cơ chế thị trường?",
    "options": [
      "A. Hạ giá thành sản phẩm.",
      "B. Sử dụng những thủ đoạn phi pháp.",
      "C. Đổi mới công nghệ sản xuất.",
      "D. Thúc đẩy tăng trưởng kinh tế."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Sử dụng những thủ đoạn phi pháp.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 72,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Số tiền phải trả cho một hàng hoá để bù đắp những chi phí sản xuất và lưu thông hàng hoá đó được gọi",
    "options": [
      "A. giá trị sử dụng",
      "B. tiêu dùng sản phẩm.",
      "C. phân phối sản phẩm.",
      "D. giá cả hàng hoá."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “giá cả hàng hoá.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 73,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "biet",
    "question": "Xét về mặt bản chất của nền kinh tế, việc điều tiết của cơ chế thị trường được ví như",
    "options": [
      "A. thượng đế",
      "B. mệnh lệnh.",
      "C. ý niệm tuyệt đối.",
      "D. bàn tay vô hình."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “bàn tay vô hình.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 74,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "biet",
    "question": "Giá bán thực tế của hàng hoá do tác động qua lại giữa các chủ thể kinh tế trên thị trường tại một thời điểm, địa điểm nhất định được gọi là",
    "options": [
      "A. giá cả cá biệt.",
      "B. giá cả thị trường.",
      "C. giá trị thặng dư.",
      "D. giá trị sử dụng."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “giá cả thị trường.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 75,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Số tiền phải trả cho một hàng hoá để bù đắp những chi phí sản xuất và lưu thông hàng hoá đó được gọi là",
    "options": [
      "A. phân phối sản phẩm.",
      "B. tiêu dùng sản phẩm.",
      "C. giá cả hàng hoá.",
      "D. giá trị sử dụng"
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “giá cả hàng hoá.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 76,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Hệ thông các quan hệ mang tính điều chỉnh tuân theo yêu cầu của các quy luật kinh tế được gọi là:",
    "options": [
      "A. Thị trường.",
      "B. Cơ chế thị trường.",
      "C. Giá cả thị trường.",
      "D. Kinh tế thị trường."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Cơ chế thị trường.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 77,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "biet",
    "question": "Một trong những tác động tích cực của cơ chế thị trường là",
    "options": [
      "A. tăng cường đầu cơ tích trữ.",
      "B. hủy hoại môi trường sống.",
      "C. xuất hiện nhiều hàng giả.",
      "D. thúc đẩy tăng trưởng kinh tế."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “thúc đẩy tăng trưởng kinh tế.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 78,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Trong sản xuất và kinh doanh hàng hóa, mặt tích cực của cơ chế thị trường thể hiện ở việc, các chủ thể kinh tế vì nhằm giành nhiều lợi nhuận về mình đã không ngừng",
    "options": [
      "A. đầu tư đổi mới công nghệ.",
      "B. bán hàng giả gây rối thị trường.",
      "C. hủy hoại tài nguyên thiên nhiên.",
      "D. xả trực tiếp chất thải ra môi trường."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “đầu tư đổi mới công nghệ.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 79,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Trong sản xuất và kinh doanh hàng hóa, mặt tích cực của cơ chế thị trường thể hiện ở việc, các chủ thể kinh tế vì nhằm giành nhiều lợi nhuận về mình đã không ngừng",
    "options": [
      "A. khai thác cạn kiệt tài nguyên.",
      "B. đổi mới quản lý sản xuất.",
      "C. kích thích đầu cơ găm hàng.",
      "D. hủy hoại môi trường."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “đổi mới quản lý sản xuất.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 80,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "biet",
    "question": "Trong nền kinh tế hàng hóa, khi các quan hệ kinh tế tự điều chỉnh theo yêu của các quy luật kinh tế cơ bản được gọi là",
    "options": [
      "A. cơ chế quan liêu.",
      "B. cơ chế phân phối",
      "C. cơ chế thị trường",
      "D. cơ chế bao cấp."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “cơ chế thị trường” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 81,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "biet",
    "question": "Một trong những cơ chế kinh tế được các quốc gia vận dụng để điều hành nền kinh tế đó là",
    "options": [
      "A. cơ chế tự cung tự cấp.",
      "B. cơ chế kế hoạch hoá tập trung.",
      "C. Cơ chế chỉ huy của Chính phủ.",
      "D. Cơ chế thị trường."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Cơ chế thị trường.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 82,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Bao gồm hệ thống các quan hệ kinh tế, cùng với đó là cơ chế tự điều chỉnh thông qua các quy luật kinh tế cơ bản là nội dung của khái niệm nào dưới đây?",
    "options": [
      "A. cơ chế tự điều tiết.",
      "B. cơ chế tự cân bằng.",
      "C. cơ chế thị trường.",
      "D. cơ chế rủi ro."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “cơ chế thị trường.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 83,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Giá cả thị trường chịu không chịu tác động của yếu tố nào dưới đây",
    "options": [
      "A. Quy luật giá trị.",
      "B. Niềm tin tôn giáo.",
      "C. Quan hệ cung cầu sản phẩm.",
      "D. Thị hiếu người tiêu dùng."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Niềm tin tôn giáo.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 84,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "biet",
    "question": "Giá cả thị trường chịu tác động của yếu tố nào dưới đây",
    "options": [
      "A. Bộ trưởng thương mại.",
      "B. Chủ tịch hội đồng quản trị.",
      "C. Người mua.",
      "D. Nhà quản lý tiềm năng."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Người mua.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 85,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "biet",
    "question": "Nhận định nào dưới đây nói về nhược điểm của cơ chế thị trường.",
    "options": [
      "A. Thúc đẩy phát triển kinh tế.",
      "B. Kích thích đổi mới công nghệ.",
      "C. Làm cho môi trường bị suy thoái.",
      "D. Khai thác tối đa mọi nguồn lực."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Làm cho môi trường bị suy thoái.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 86,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Trong nền kinh tế hàng hóa, giá cả thị trường được hình thành thông qua việc thỏa thuận giữa các chủ thể kinh tế tại",
    "options": [
      "A. quốc gia giàu có.",
      "B. thời điểm cụ thể.",
      "C. một cơ quan nhà nước.",
      "D. một địa điểm giao hàng."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “thời điểm cụ thể.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 87,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Khi các chủ thể kinh tế căn cứ vào các thông tin của giá cả thị trường để đưa ra các quyết định phù hợp nhằm thu được lợi nhuận về mình là nói về",
    "options": [
      "A. khái niệm giá cả thị trường.",
      "B. quy luật của giá cả thị trường.",
      "C. bản chất của giá cả thị trường.",
      "D. chức năng giá cả thị trường."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “chức năng giá cả thị trường.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 88,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Nội dung nào dưới đây không phản ánh ưu điểm của cơ chế thị trường?",
    "options": [
      "A. Tăng cường thao túng thị trường của doanh nghiệp.",
      "B. Điều tiết sản xuất và lưu thông hàng hoá.",
      "C. Tạo động lực sáng tạo cho các chủ thể kinh tế.",
      "D. Kích thích chủ thể kinh tế cải tiến kĩ thuật."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Tăng cường thao túng thị trường của doanh nghiệp.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 89,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Trong nền kinh tế hàng hóa, nội dung nào dưới đây không thể hiện mặt tích cực của cơ chế thị trường?",
    "options": [
      "A. tung tin bịa đặt về đối thủ.",
      "B. Thu lợi nhuận cho người kinh doanh.",
      "C. Tìm kiếm các hợp đồng có lợi",
      "D. Nâng cao chất lượng cuộc sống"
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “tung tin bịa đặt về đối thủ.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 90,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Trong nền kinh tế hàng hóa, giá cả thị trường được hình thành thông qua việc thỏa thuận giữa",
    "options": [
      "A. người tiêu dùng với nhau.",
      "B. người phân phối và trao đổi.",
      "C. người sản xuất với nhau.",
      "D. người mua và người bán."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “người mua và người bán.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 91,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "biet",
    "question": "Căn cứ vào giá cả thị trường, các chủ thể kinh tế đưa ra những quyết định trong việc điều tiết hoạt động sản xuất của mình là phản ánh chức năng nào dưới đây của giá cả thị trường?",
    "options": [
      "A. Thông tin.",
      "B. Điều hành.",
      "C. Điều tiết.",
      "D. Thay đổi."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Thông tin.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 92,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Giá cả thị trường chịu không chịu tác động của yếu tố nào dưới đây",
    "options": [
      "A. Sở thích nghệ thuật.",
      "B. Quy luật cạnh tranh.",
      "C. Phong cách tiêu dùng.",
      "D. Tâm lý tiêu dùng."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Sở thích nghệ thuật.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 93,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Nội dung nào dưới đây không thể hiện chức năng của giá cả thị trường?",
    "options": [
      "A. tạo ra nguồn của cải vật chất cho người tiêu dùng.",
      "B. Cung cấp thông tin nhằm cho các chủ thể kinh tế.",
      "C. Điều tiết duy trì sự ổn định và phát triển kinh tế.",
      "D. Công cụ để quản lý vĩ mô nền kinh tế thị trường."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “tạo ra nguồn của cải vật chất cho người tiêu dùng.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 94,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Thông qua việc phân bổ nguồn lực sản xuất giá cả thị trường góp phần điều tiết các yếu tố sản xuất giữa",
    "options": [
      "A. khái niệm giá cả thị trường.",
      "B. quy luật của giá cả thị trường.",
      "C. bản chất của giá cả thị trường.",
      "D. chức năng giá cả thị trường."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “chức năng giá cả thị trường.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 95,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "biet",
    "question": "Một trong những quy luật kinh tế tác động tới việc tự điều chỉnh của cơ chế thị trường là quy luật",
    "options": [
      "A. giá trị thương mại.",
      "B. giá trị thặng dư.",
      "C. lợi nhuận.",
      "D. cạnh tranh."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “cạnh tranh.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 96,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "biet",
    "question": "Một trong những chức năng của giá cả thị trường là",
    "options": [
      "A. thúc đẩy thất nghiệp.",
      "B. gia tăng lạm phát.",
      "C. cung cấp dòng tiền.",
      "D. cung cấp thông tin."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “cung cấp thông tin.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 97,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "biet",
    "question": "Giá cả thị trường là gì",
    "options": [
      "A. giá mà người bán áp đặt cho người mua.",
      "B. giá mà người mua muốn trả cho người bán.",
      "C. giá do Nhà nước quy định.",
      "D. giá bán thực tế của hàng hoá trên thị trường."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “giá bán thực tế của hàng hoá trên thị trường.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 98,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "biet",
    "question": "Nội dung nào sau đây được xem là mặt hạn chế của cơ chế thị trường ?",
    "options": [
      "A. Đầu cơ tích trữ gây rối loạn thị trường.",
      "B. Thúc đẩy tăng trưởng kinh tế.",
      "C. Kích thích sức sản xuất.",
      "D. Khai thác tối đa mọi nguồn lực."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Đầu cơ tích trữ gây rối loạn thị trường.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 99,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Trong nền kinh tế hàng hóa, giá cả thị trường được hình thành thông qua việc thỏa thuận giữa",
    "options": [
      "A. người tiêu dùng với nhau.",
      "B. người sản xuất với nhau.",
      "C. người mua và người bán.",
      "D. người phân phối và trao đổi."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “người mua và người bán.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 100,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Trong sản xuất và kinh doanh hàng hóa, nội dung nào dưới đây không thể hiện mặt tích cực của cơ chế thị trường?",
    "options": [
      "A. Làm giả thương hiệu hàng hóa.",
      "B. Giành nguồn nguyên liệu thuận lợi.",
      "C. Giành ưu thế về khoa học công nghệ.",
      "D. Thúc đẩy tăng trưởng kinh tế"
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Làm giả thương hiệu hàng hóa.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 101,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "biet",
    "question": "Để hạn chế những mặt tiêu cực, mặt trái của cơ chế thị trường đòi hỏi phải có vai trò quản lý kinh tế của chủ thể nào dưới đây",
    "options": [
      "A. Doanh nghiệp.",
      "B. Nhà nước.",
      "C. Người sản xuất.",
      "D. Người tiêu dùng"
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 102,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "biet",
    "question": "Hành vi của chủ thể kinh tế nào sau đây vận dụng tốt cơ chế thị trường?",
    "options": [
      "A. Tiệm thuốc T đẩy giá thuốc lên khi thấy trên thị trường thuốc khan hiếm.",
      "B. Công ti H ngưng bán xăng dầu và tích trữ khi nghe tin giá xăng tăng lên.",
      "C. Doanh nghiệp mở rộng vùng trồng nguyên liệu khi đơn hàng của các đối tác tăng cao.",
      "D. Cửa hàng vật tư y tế B đã bán khẩu trang y tế bán với giá cao khi nhu cẩu mua của người dân tăng cao."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Doanh nghiệp mở rộng vùng trồng nguyên liệu khi đơn hàng của các đối tác tăng cao.” (theo Hướng dẫn ôn tập KTCK I — Bài 4)."
  },
  {
    "id": 103,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Chủ thể sản xuất trong thông tin trên là",
    "options": [
      "A. người tiêu dùng.",
      "B. người nuôi cá.",
      "C. người bán cá.",
      "D. người mua cá."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “người nuôi cá.” (theo Hướng dẫn ôn tập KTCK I — Bài 4).",
    "excerpt": "Cá Basa là một loại thuỷ sản được nhiều người tiêu dùng ưa thích. Một vài năm gần đây, do điều kiện sản xuất bất lợi, sản lượng cá giảm làm giá cá Basa trên thị trường tăng cao. Do giá tăng, nhiều người tiêu dùng có xu hướng chuyển dần sang dùng sản phẩm thuỷ sản khác để thay thế. Nhu cầu tiêu dùng cá Basa giảm sút trên thị trường trong một khoảng thời gian dài làm giảm giá sản phẩm này. Giá cả giảm, lợi nhuận thấp khiến người nuôi cá Basa cân nhắc chuyển vốn sang sản xuất sản phẩm khác. Trong khi đó, giá cả Basa giảm dần lại có thể kéo người tiêu dùng quay trở lại mua sản phẩm. Theo thời gian, tác động qua lại giữa các chủ thể kinh tế đã tự phát xác định giá cả sản phẩm cá Basa ở mỗi thời điểm trên thị trường"
  },
  {
    "id": 104,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Yếu tố nào dưới đây đã tác động đến hành vi của các chủ thể sản xuất và tiêu dùng trông thông tin trên?",
    "options": [
      "A. Giá cả sản phẩm.",
      "B. Chất lượng cá bán.",
      "C. Tâm lý người mua.",
      "D. Lợi nhuận người bán."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Giá cả sản phẩm.” (theo Hướng dẫn ôn tập KTCK I — Bài 4).",
    "excerpt": "Cá Basa là một loại thuỷ sản được nhiều người tiêu dùng ưa thích. Một vài năm gần đây, do điều kiện sản xuất bất lợi, sản lượng cá giảm làm giá cá Basa trên thị trường tăng cao. Do giá tăng, nhiều người tiêu dùng có xu hướng chuyển dần sang dùng sản phẩm thuỷ sản khác để thay thế. Nhu cầu tiêu dùng cá Basa giảm sút trên thị trường trong một khoảng thời gian dài làm giảm giá sản phẩm này. Giá cả giảm, lợi nhuận thấp khiến người nuôi cá Basa cân nhắc chuyển vốn sang sản xuất sản phẩm khác. Trong khi đó, giá cả Basa giảm dần lại có thể kéo người tiêu dùng quay trở lại mua sản phẩm. Theo thời gian, tác động qua lại giữa các chủ thể kinh tế đã tự phát xác định giá cả sản phẩm cá Basa ở mỗi thời điểm trên thị trường"
  },
  {
    "id": 105,
    "topic": "cd2",
    "bai": "Bài 4",
    "level": "vd",
    "question": "Nếu xét theo vai trò của đối tượng tham gia giao dịch thì sản phẩm cá Basa thuộc thị trường nào dưới đây?",
    "options": [
      "A. Tư liệu sản xuất.",
      "B. Hàng tiêu dùng.",
      "C. Hàng may mặc.",
      "D. Khoa học, công nghệ."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Hàng tiêu dùng.” (theo Hướng dẫn ôn tập KTCK I — Bài 4).",
    "excerpt": "Cá Basa là một loại thuỷ sản được nhiều người tiêu dùng ưa thích. Một vài năm gần đây, do điều kiện sản xuất bất lợi, sản lượng cá giảm làm giá cá Basa trên thị trường tăng cao. Do giá tăng, nhiều người tiêu dùng có xu hướng chuyển dần sang dùng sản phẩm thuỷ sản khác để thay thế. Nhu cầu tiêu dùng cá Basa giảm sút trên thị trường trong một khoảng thời gian dài làm giảm giá sản phẩm này. Giá cả giảm, lợi nhuận thấp khiến người nuôi cá Basa cân nhắc chuyển vốn sang sản xuất sản phẩm khác. Trong khi đó, giá cả Basa giảm dần lại có thể kéo người tiêu dùng quay trở lại mua sản phẩm. Theo thời gian, tác động qua lại giữa các chủ thể kinh tế đã tự phát xác định giá cả sản phẩm cá Basa ở mỗi thời điểm trên thị trường"
  },
  {
    "id": 106,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "vd",
    "question": "Theo quy định của Luật ngân sách, Ngân sách nhà nước không gồm các khoản thu nào?",
    "options": [
      "A. Thu viện trợ.",
      "B. Thu từ dầu thô.",
      "C. Thu từ đầu tư phát triển.",
      "D. Thu nội địa."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Thu từ đầu tư phát triển.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 107,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "biet",
    "question": "Ngân sách nhà nước do cơ quan nào quyết định để đảm bảo thực hiện các chức năng, nhiệm vụ của nhà nước?",
    "options": [
      "A. Chính phủ.",
      "B. Chủ tịch nước.",
      "C. cơ quan địa phương.",
      "D. cơ quan nhà nước có thẩm quyền."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “cơ quan nhà nước có thẩm quyền.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 108,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "biet",
    "question": "Theo quy định của Luật ngân sách thì ngân sách địa phương là các khoản thu và các khoản chi ngân sách nhà nước thuộc nhiệm vụ chi của cấp.",
    "options": [
      "A. nhà nước.",
      "B. địa phương",
      "C. địa phương",
      "D. trung ương."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “địa phương” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 109,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "biet",
    "question": "Toàn bộ các khọản thu, chi của Nhà nước được dự toán và thực hiện trong một khoảng thời gian nhất định do cơ quan nhà nước có thẩm quyền quyết định để bảo đảm thực hiện các chức năng, nhiệm vụ của Nhà nước đượ gọi là",
    "options": [
      "A. tài chính nhà nước.",
      "B. kho bạc nhà nước.",
      "C. tiền tệ nhà nước.",
      "D. ngân sách nhà nước."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “ngân sách nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 110,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "biet",
    "question": "Trường hợp nào dưới đây được gọi là bội chi ngân sách nhà nước?",
    "options": [
      "A. Tổng thu nhỏ hơn tổng chi",
      "B. Tổng thu lớn hơn hoặc bằng tổng chi.",
      "C. Tổng thu nhỏ hơn hoặc bằng tổng chi.",
      "D. Tổng thu lớn hơn tổng chi"
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Tổng thu lớn hơn tổng chi” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 111,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "biet",
    "question": "Một trong những vai trò của ngân sách nhà nước đó là",
    "options": [
      "A. công cụ để Nhà nước điều tiết thị trường.",
      "B. tạo lập quỹ phòng chống thiên tai",
      "C. tạo lập quỹ dự trữ quốc gia .",
      "D. công cụ để đẩy mạnh xuất khẩu."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “công cụ để Nhà nước điều tiết thị trường.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 112,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "biet",
    "question": "Nhà nước có quyền gì đối với các khoản thu, chi của ngân sách nhà nước?",
    "options": [
      "A. quyền sử dụng",
      "B. quyền quyết định",
      "C. quyền sở hữu",
      "D. quyền sở hữu và quyết định"
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “quyền sở hữu và quyết định” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 113,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "vd",
    "question": "Ngân sách nhà nước không gồm các khoản chi nào?",
    "options": [
      "A. Chi cải cách tiền lương.",
      "B. Các khoản chi quỹ từ thiện.",
      "C. Bổ sung Quỹ dự trữ tài chính.",
      "D. Dự phòng ngân sách nhà nước."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Các khoản chi quỹ từ thiện.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 114,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "biet",
    "question": "Theo quy định của Luật ngân sách, Ngân sách nhà nước gồm khoản chi nào dưới đây?",
    "options": [
      "A. Cân đối từ hoạt động xuất nhập khẩu.",
      "B. Chi đầu tư phát triển.",
      "C. Chi quỹ bảo trợ quốc tế.",
      "D. Chi quỹ bảo trợ trẻ em."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Chi đầu tư phát triển.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 115,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "biet",
    "question": "Một trong những vai trò cơ bản của ngân sách nhà nước là góp phần",
    "options": [
      "A. hoàn trả trực tiếp cho người dân.",
      "B. chia đều sản phẩm thặng dư.",
      "C. duy trì hoạt động bộ máy nhà nước.",
      "D. phân chia mọi nguồn thu nhập."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “duy trì hoạt động bộ máy nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 116,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "biet",
    "question": "Một trong những đặc điểm của ngân sách nhà nước là ngân sách nhà nước",
    "options": [
      "A. phân chia cho mọi người.",
      "B. ai cũng có quyền lấy.",
      "C. có rất nhiều tiền bạc.",
      "D. có tính pháp lý cao."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “có tính pháp lý cao.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 117,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "biet",
    "question": "Theo quy định của Luật ngân sách thì ngân sách nhà nước bao gồm ngân sách",
    "options": [
      "A. cấp địa phương.",
      "B. cấp trung ương.",
      "C. trung ương và địa phương.",
      "D. trung ương và quốc gia."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “trung ương và địa phương.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 118,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "biet",
    "question": "Một trong những vai trò cơ bản của ngân sách nhà nước là góp phần",
    "options": [
      "A. xóa bỏ cạnh tranh.",
      "B. xóa bỏ giàu nghèo.",
      "C. gia tăng độc quyền.",
      "D. điều tiết thị trường."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “điều tiết thị trường.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 119,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "vd",
    "question": "Việc làm nào dưới đây của công dân không góp phần tham gia đóng góp vào ngân sách nhà nước?",
    "options": [
      "A. Thành lập doanh nghiệp.",
      "B. Phá hoại tài sản công cộng.",
      "C. Nộp thuế, phí và lệ phí.",
      "D. Tham gia lao động công ích."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Phá hoại tài sản công cộng.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 120,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "biet",
    "question": "Theo quy định của Luật ngân sách, Ngân sách nhà nước gồm các khoản chi nào dưới đây",
    "options": [
      "A. Cải cách tiền lương.",
      "B. Cân đối từ hoạt động xuất khẩu.",
      "C. Cân đối từ hoạt động nhập khẩu.",
      "D. Thu viện trợ, thu từ dầu thô."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Cải cách tiền lương.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 121,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "biet",
    "question": "Việc tạo lập và sử dụng ngân sách nhà nước được tiến hành trên cơ sở nào?",
    "options": [
      "A. Luật Bảo vệ bí mật nhà nước.",
      "B. Luật Quản lý, sử dụng vốn nhà nước",
      "C. Luật Bồi thường nhà nước.",
      "D. Luật Ngân sách nhà nước."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Luật Ngân sách nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 122,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "vd",
    "question": "Ý kiến nào dưới đây của ông T không đúng khi nói về đặc điểm của ngân sách nhà nước?",
    "options": [
      "A. Ngân sách nhà nước là các khoản thu chi không được dự toán.",
      "B. Ngân sách nhà nước phải do Quốc hội thông qua và quyết định.",
      "C. Ngân sách nhà nước do Chính phủ tổ chức thực hiện.",
      "D. Ngân sách nhà nước được thiết lập và thực thi vì lợi ích chung."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Ngân sách nhà nước là các khoản thu chi không được dự toán.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 123,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "vd",
    "question": "Theo Luật ngân sách nhà nước, nội dung nào dưới đây không phải là đặc điểm của ngân sách nhà nước?",
    "options": [
      "A. Việc tạo lập và sử dụng ngân sách nhà nước phải theo Luật Ngân sách nhà nước.",
      "B. Nhà nước là chủ thể duy nhất có quyền quyết định các khoản thu ngân sách",
      "C. Ngân sách nhà nước hướng tới mục tiêu giải quyết các quan hệ lợi ích chung",
      "D. Nhà nước sẽ hoàn trả cho người dân những khoản mà họ đóng góp vào ngân sách"
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Nhà nước sẽ hoàn trả cho người dân những khoản mà họ đóng góp vào ngân sách” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 124,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "biet",
    "question": "Nhận định nào dưới đây nói về vai trò của ngân sách nhà nước?",
    "options": [
      "A. Ngân sách nhà nước do Chính phủ tổ chức thực hiện.",
      "B. Ngân sách nhà nước là các khoản thu, chi được dự toán.",
      "C. Ngân sách nhà nước được thực thi vì lợi ích quốc gia.",
      "D. Ngân sách nhà nước là công cụ huy động nguồn lực tài chính"
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Ngân sách nhà nước được thực thi vì lợi ích quốc gia.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 125,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "vd",
    "question": "Nội dung nào dưới đây không phản ánh quyền của người dân về ngân sách nhà nước?",
    "options": [
      "A. Quyền giám sát hiệu quả sự dụng ngân sách.",
      "B. Quyền được nhận tiền trực tiếp từ ngân sách.",
      "C. Quyền kiến nghị kiểm toán ngân sách nhà nước.",
      "D. Quyền được biết về thông tin ngân sách."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Quyền được nhận tiền trực tiếp từ ngân sách.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 126,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "vd",
    "question": "Nguồn nào dưới đây không được tính vào thu ngân sách nhà nước?",
    "options": [
      "A. Lợi tức góp vốn từ tổ chức kinh tế, thu hổi vốn từ tổ chức kinh tế, bán và cho thuê tài sản nhà nước, đóng góp tự nguyện.",
      "B. Thuế, phí, lệ phí có tính chất thuế (như thuế giá trị gia tăng, thuế thu nhập doanh nghiệp, thuếthu nhập cá nhân,...).",
      "C. Hoạt động sự nghiệp công có nguồn thu ví dụ như trường học công, bệnh viện công, trung tâm thể thao,...",
      "D. Khoản vaỵ, viện trợ không hoàn lại từ nước ngoài cho các doanh nghiệp."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Hoạt động sự nghiệp công có nguồn thu ví dụ như trường học công, bệnh viện công, trung tâm thể thao,...” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 127,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "hieu",
    "question": "Phát biểu nào sau đây là sai về vai trò của ngân sách nhà nước?",
    "options": [
      "A. Ngân sách nhà nước đảm bảo nền kinh tế phát triển ổn định, bền vững",
      "B. Ngân sách nhà nước cung cấp tài chính duy trì hoạt động của nhà nước.",
      "C. Ngân sách nhà nước điều tiết thị trường, bình ổn giá cả hàng hóa",
      "D. Ngân sách nhà nước trả lương cho lao động trong doanh nghiệp tư nhân."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Ngân sách nhà nước trả lương cho lao động trong doanh nghiệp tư nhân.” (theo Hướng dẫn ôn tập KTCK I — Bài 5)."
  },
  {
    "id": 128,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "vd",
    "question": "Việc triển khai thu và chi ngân sách nhà nước do cơ quan nào dưới đây chịu trách nhiệm thực hiện?",
    "options": [
      "A. Quốc hội.",
      "B. Chính phủ.",
      "C. Chủ tịch nước.",
      "D. Chủ tich Quốc hội."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Chính phủ.” (theo Hướng dẫn ôn tập KTCK I — Bài 5).",
    "excerpt": "Ngân sách nhà nước là một kế hoạch tài chính cần được Quốc hội biểu quyết thông qua trước khi thi hành. Ngân sách nhà nước còn là kế hoạch tài chính của toàn thể quốc gia được trao cho Chính phủ tổ chức thực hiện, được Quốc hội thông qua và giám sát trực tiếp. Ngân sách nhà nước được xem là nguồn tài chính lớn của quốc gia, là một quỹ tiền tệ tập trung của Nhà nước, phù hợp cho các hoạt động chi đầu tư phát triển xây dựng cơ sở hạ tầng, đảm bảo vì lợi ích chung của toàn xã hội như: trợ cấp cho nhân dân các vùng bị thiên tai, dịch bệnh, tài trợ cho các doanh nghiệp trong nước bằng biện pháp trợ giá nhằm phục hồi một số ngành sản xuất quan trọng nào đó của đất nước. Bên cạnh đó, ngân sách nhà nước cũng phản ánh mối tương quan giữa quyền lập pháp và quyền hành pháp trong quá trình xây dựng và thực hiện ngân sách."
  },
  {
    "id": 129,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "vd",
    "question": "Vai trò của ngân sách nhà nước không thể hiện ở việc thực hiện nhiệm vụ nào dưới đây?",
    "options": [
      "A. Chi đầu tư phát triển.",
      "B. Chi phục hồi sản xuất.",
      "C. Chi hoạt động bộ máy nhà nước.",
      "D. Chi phát triển doanh nghiệp tư nhân."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Chi phát triển doanh nghiệp tư nhân.” (theo Hướng dẫn ôn tập KTCK I — Bài 5).",
    "excerpt": "Ngân sách nhà nước là một kế hoạch tài chính cần được Quốc hội biểu quyết thông qua trước khi thi hành. Ngân sách nhà nước còn là kế hoạch tài chính của toàn thể quốc gia được trao cho Chính phủ tổ chức thực hiện, được Quốc hội thông qua và giám sát trực tiếp. Ngân sách nhà nước được xem là nguồn tài chính lớn của quốc gia, là một quỹ tiền tệ tập trung của Nhà nước, phù hợp cho các hoạt động chi đầu tư phát triển xây dựng cơ sở hạ tầng, đảm bảo vì lợi ích chung của toàn xã hội như: trợ cấp cho nhân dân các vùng bị thiên tai, dịch bệnh, tài trợ cho các doanh nghiệp trong nước bằng biện pháp trợ giá nhằm phục hồi một số ngành sản xuất quan trọng nào đó của đất nước. Bên cạnh đó, ngân sách nhà nước cũng phản ánh mối tương quan giữa quyền lập pháp và quyền hành pháp trong quá trình xây dựng và thực hiện ngân sách."
  },
  {
    "id": 130,
    "topic": "cd3",
    "bai": "Bài 5",
    "level": "vd",
    "question": "Chủ thể có thẩm quyền quyết định các vấn đề liên quan đến thu và chi ngân sách là",
    "options": [
      "A. Quốc hội.",
      "B. Chính phủ.",
      "C. Hội đồng nhân dân.",
      "D. Ủy ban nhân dân."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Quốc hội.” (theo Hướng dẫn ôn tập KTCK I — Bài 5).",
    "excerpt": "Ngân sách nhà nước là một kế hoạch tài chính cần được Quốc hội biểu quyết thông qua trước khi thi hành. Ngân sách nhà nước còn là kế hoạch tài chính của toàn thể quốc gia được trao cho Chính phủ tổ chức thực hiện, được Quốc hội thông qua và giám sát trực tiếp. Ngân sách nhà nước được xem là nguồn tài chính lớn của quốc gia, là một quỹ tiền tệ tập trung của Nhà nước, phù hợp cho các hoạt động chi đầu tư phát triển xây dựng cơ sở hạ tầng, đảm bảo vì lợi ích chung của toàn xã hội như: trợ cấp cho nhân dân các vùng bị thiên tai, dịch bệnh, tài trợ cho các doanh nghiệp trong nước bằng biện pháp trợ giá nhằm phục hồi một số ngành sản xuất quan trọng nào đó của đất nước. Bên cạnh đó, ngân sách nhà nước cũng phản ánh mối tương quan giữa quyền lập pháp và quyền hành pháp trong quá trình xây dựng và thực hiện ngân sách."
  },
  {
    "id": 131,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "biet",
    "question": "Thuế là một khoản nộp ngân sách nhà nước có tính chất gì?",
    "options": [
      "A. Bắt buộc.",
      "B. Tự nguyện.",
      "C. Không bắt buộc.",
      "D. Cưỡng chế."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Bắt buộc.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 132,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Những người có thu nhập cao trong doanh nghiệp phải trích một khoản tiền từ phần thu nhập để nộp vào ngân sách nhà nước theo loại thuế gì?",
    "options": [
      "A. Thuế giá trị gia tăng.",
      "B. Thuế thu nhập cá nhân.",
      "C. Thuế tiêu thụ đặc biệt.",
      "D. Thuế nhập khẩu."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Thuế thu nhập cá nhân.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 133,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "biet",
    "question": "Loại thuế nhằm điều tiết việc sản xuất và tiêu dùng xã hội cũng như nhập khẩu hàng hoá được gọi là gì?",
    "options": [
      "A. Thuế giá trị gia tăng.",
      "B. Thuế thu nhập cá nhân.",
      "C. Thuế nhập khẩu.",
      "D. Thuế tiêu thụ đặc biệt."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Thuế nhập khẩu.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 134,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Doanh nghiệp sản xuất ô tô A bán xe ô tô, trong quá trình vận hành, tử máy khói bụi từ xe ô tô gây ô nhiễm môi trường, vậy doanh nghiệp A phải đóng loại thuế gì?",
    "options": [
      "A. Thuế giá trị gia tăng.",
      "B. Thuế bảo vệ môi trường.",
      "C. Thuế nhập khẩu.",
      "D. Thuế tiêu thụ đặc biệt."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Thuế bảo vệ môi trường.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 135,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Loại thuế nào sau đây không thuộc thuế trực thu?",
    "options": [
      "A. Thuế thu nhập doanh nghiệp.",
      "B. Thuế sử dụng đất nông nghiệp.",
      "C. Thuế sử dụng đất phi nông nghiệp.",
      "D. Thuế xuất khẩu, nhập khẩu."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Thuế xuất khẩu, nhập khẩu.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 136,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "biet",
    "question": "Loại thuế điều tiết trực tiếp vào thu nhập hoặc tài sản của người nộp thuế gọi là gì?",
    "options": [
      "A. Thuế giá trị gia tăng.",
      "B. Thuế tiêu thụ đặc biệt.",
      "C. Thuế gián thu.",
      "D. Thuế trực thu."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Thuế trực thu.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 137,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "biet",
    "question": "Loại thuế được cộng vào giá bán hàng hóa, dịch vụ và do người tiêu dùng trả khi sử dụng sản phẩm đó được gọi là gì?",
    "options": [
      "A. Thuế giá trị gia tăng.",
      "B. Thuế thu nhập doanh nghiệp.",
      "C. Thuế thu nhập cá nhân.",
      "D. Thuế bảo vệ môi trường."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Thuế giá trị gia tăng.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 138,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "biet",
    "question": "Hành vi trốn thuế từ 100 triệu đồng trở lên sẽ bị khép vào tội gì?",
    "options": [
      "A. hình sự.",
      "B. dân sự.",
      "C. hành chính.",
      "D. kỉ luật."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “hình sự.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 139,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "biet",
    "question": "Theo quy định của pháp luật, thuế là khoản thu mang tính",
    "options": [
      "A. bắt buộc.",
      "B. tự nguyện.",
      "C. thỏa thuận.",
      "D. điều hòa."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “bắt buộc.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 140,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "biet",
    "question": "Thuế là nguồn thu chính của",
    "options": [
      "A. các hộ kinh doanh.",
      "B. các doanh nghiệp.",
      "C. ngân sách gia đình.",
      "D. ngân sách nhà nước."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “ngân sách nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 141,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Một trong những vai trò của thuế biểu hiện ở việc, nhà nước sử dụng thuế là một trong những công cụ để",
    "options": [
      "A. điều tiết sản xuất.",
      "B. triệt tiêu sản xuất.",
      "C. thu hồi vốn đầu tư.",
      "D. phân bổ vốn đầu tư."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “điều tiết sản xuất.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 142,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Một trong những vai trò của thuế biểu hiện ở việc, nhà nước sử dụng thuế là một trong những công cụ để",
    "options": [
      "A. điều tiết thu nhập.",
      "B. đầu cơ tích trữ.",
      "C. kiềm chế tăng trưởng.",
      "D. gia tăng thất nghiệp."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “điều tiết thu nhập.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 143,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Một trong những vai trò của thuế biểu hiện ở việc nhà nước sử dụng thuế là một trong những công cụ để thực hiện",
    "options": [
      "A. công bằng xã hội.",
      "B. gia tăng lạm phát.",
      "C. thủ đoạn phi pháp.",
      "D. đầu cơ tích trữ."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “công bằng xã hội.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 144,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Trong quá trình quản lý nền kinh tế, công cụ quan trọng nhất để điều hành nền kinh tế là",
    "options": [
      "A. thuế.",
      "B. tuyên truyền.",
      "C. giáo dục.",
      "D. công nghệ."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “thuế.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 145,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Theo quy định của pháp luật về thuế, nội dung nào dưới đây không thể hiện vai trò của thuế?",
    "options": [
      "A. Thực hiện công bằng xã hội.",
      "B. Điều tiết thị trường tiêu dùng.",
      "C. Điều tiết thu nhập trong xã hội.",
      "D. Gia tăng sự lệ thuộc vào nhà nước"
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Gia tăng sự lệ thuộc vào nhà nước” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 146,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Đối với ngân sách nhà nước, thuế không chỉ là phần thu quan trọng nhất mà còn mang tính chất",
    "options": [
      "A. nhất thời, cục bộ.",
      "B. ổn định lâu dài.",
      "C. tượng trưng lệ thuộc.",
      "D. tạm thời dễ thay đổi"
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “ổn định lâu dài.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 147,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "biet",
    "question": "Loại thuế nào dưới đây mà nhà nước sẽ thu trực tiếp từ phần thu nhập của thể nhân hoặc pháp nhân.",
    "options": [
      "A. Thuế trực thu.",
      "B. Thuế gián thu.",
      "C. Thuế giá trị gia tăng.",
      "D. Thuế bảo vệ môi trường."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Thuế trực thu.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 148,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "biet",
    "question": "Theo quy định của pháp luật, những người có thu nhập cao phải trích nộp một khoản tiền từ phần thu nhập của mình để nộp vào ngân sách được gọi là",
    "options": [
      "A. thuế giá trị gia tăng.",
      "B. thuế thu nhập cá nhân.",
      "C. thuế tiêu thụ đặc biệt.",
      "D. thuế bảo vệ môi trường."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “thuế thu nhập cá nhân.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 149,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Loại thuế thu trên giá trị tăng thêm của hàng hóa, dịch vụ phát sinh trong quá trình từ sản xuất, lưu thông và tiêu dùng ở trong nước được gọi là",
    "options": [
      "A. thuế giá trị gia tăng.",
      "B. thuế thu nhập cá nhân.",
      "C. thuế tiêu thụ đặc biệt.",
      "D. thuế bảo vệ môi trường."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “thuế giá trị gia tăng.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 150,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Khoản tiền mà bắt buộc các cá nhân và tổ chức khi tiến hành hoạt động kinh doanh theo quy định của pháp luật được gọi là",
    "options": [
      "A. thuế",
      "B. viện trợ.",
      "C. vay nợ.",
      "D. hỗ trợ."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “thuế” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 151,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "biet",
    "question": "Loại thuế thu vào các hàng hóa, dịch vụ đặc biệt được gọi là thuế",
    "options": [
      "A. tiêu thụ đặc biệt.",
      "B. thu nhập cá nhân.",
      "C. giá trị gia tăng.",
      "D. thu nhập doanh nghiệp."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “tiêu thụ đặc biệt.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 152,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "biet",
    "question": "Loại thuế thu vào các hàng hóa khi sử dụng gây tác động xấu đến môi trường được gọi là thuế",
    "options": [
      "A. bảo vệ môi trường.",
      "B. thu nhập cá nhân.",
      "C. giá trị gia tăng.",
      "D. thu nhập doanh nghiệp."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “bảo vệ môi trường.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 153,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Công dân thực hiện tốt pháp luật về thuế khi thực hiện hành vi nào dưới đây?",
    "options": [
      "A. làm giả hồ sơ nộp thuế.",
      "B. gian lận kê khai nộp thuế.",
      "C. kê khai đầy đủ hồ sơ thuế.",
      "D. hủy hoại hồ sơ thuế."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “kê khai đầy đủ hồ sơ thuế.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 154,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "biet",
    "question": "Theo quy định của pháp luật, người nộp thuế có nghĩa vụ",
    "options": [
      "A. hưởng các ưu đãi vế thuế.",
      "B. kê khai chính xác hồ sơ thuế.",
      "C. được cung cấp thông tin về thuế.",
      "D. được cấp mã số thuế."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “kê khai chính xác hồ sơ thuế.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 155,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Khoản thuế tính trên giá trị tăng thêm của hàng hoá, dịch vụ phát sinh trong quá trình từ sản xuất, lưu thông đến tiêu dùng là thuế",
    "options": [
      "A. giá trị gia tăng",
      "B. thu nhập doanh nghiệp",
      "C. xuất nhập khẩu",
      "D. tiêu thụ đặc biệt"
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “giá trị gia tăng” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 156,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Thuế thu đối với tổ chức, cá nhân sản xuất, nhập khẩu hàng hoá, kinh doanh dịch vụ thuộc diện Nhà nước cần thiết điều tiết tiêu dùng là...",
    "options": [
      "A. thuế giá trị gia tăng.",
      "B. thuế thu nhập doanh nghiệp.",
      "C. thuế xuất nhập khẩu.",
      "D. thuế tiêu thụ đặc biệt."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “thuế xuất nhập khẩu.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 157,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Loại thuế nào do các nhà sản xuất, thương nhân hoặc người cung cấp dịch vụ nộp cho Nhà nước thông qua việc cộng số thuê này vào giá bán cho người tiêu dùng chịu?",
    "options": [
      "A. Thuế trực thu",
      "B. Thuế Nhà nước",
      "C. Thuế gián thu",
      "D. Thuế địa phương"
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Thuế gián thu” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 158,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Vai trò nào sau đây không phải của thuê?",
    "options": [
      "A. Thuế là nguồn thu quan trọng nhất cho ngân sách nhà nước.",
      "B. Thuế là công cụ kích thích đầu tư nhằm thúc đẩy tăng trưởng kinh tế.",
      "C. Thuế thực hiện công bằng an sinh xã hội.",
      "D. Thuế là công cụ hiệu quả nhất để điều tiết thu nhập."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Thuế là công cụ kích thích đầu tư nhằm thúc đẩy tăng trưởng kinh tế.” (theo Hướng dẫn ôn tập KTCK I — Bài 6)."
  },
  {
    "id": 159,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Doanh nghiệp DH là chủ thể nào dưới đây của nền kinh tế.",
    "options": [
      "A. Chủ thể sản xuất.",
      "B. Chủ thể tiêu dùng.",
      "C. Chủ thể trung gian.",
      "D. Chủ thể nhà nước."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Chủ thể sản xuất.” (theo Hướng dẫn ôn tập KTCK I — Bài 6).",
    "excerpt": "Là một đơn vị hoạt động trong lĩnh vực xuất khẩu hàng may mặc, những năm qua, doanh nghiệp DH luôn nỗ lực phát triển sản xuất, kinh doanh cũng như chấp hành nghĩa vụ thuế với Nhà nước. Trong năm 2022 doanh nghiệp được vinh danh là đơn vị nộp thuế thu nhập doanh nghiệp tiêu biểu. Bên cạnh đó, đơn vị cũng hoàn thành tốt việc triển khai thu thế giá trị gia tăng và việc hoàn thuế theo quy định. Ngoài sản xuất kinh doanh, doanh nghiệp đã làm tốt công tác xã hội, tích cực tham gia và đóng góp kinh phí mua ủng hộ quỹ vac xin, cũng như chăm lo đời sống vật chất và tinh thần cho người lao động."
  },
  {
    "id": 160,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Doanh nghiệp DH không phải nộp loại thuế nào dưới đây?",
    "options": [
      "A. Thuế thu nhập doanh nghiệp.",
      "B. Thuế giá trị gia tăng.",
      "C. Thuế xuất khẩu.",
      "D. Thuế sử dụng đất nông nghiệp."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Thuế sử dụng đất nông nghiệp.” (theo Hướng dẫn ôn tập KTCK I — Bài 6).",
    "excerpt": "Là một đơn vị hoạt động trong lĩnh vực xuất khẩu hàng may mặc, những năm qua, doanh nghiệp DH luôn nỗ lực phát triển sản xuất, kinh doanh cũng như chấp hành nghĩa vụ thuế với Nhà nước. Trong năm 2022 doanh nghiệp được vinh danh là đơn vị nộp thuế thu nhập doanh nghiệp tiêu biểu. Bên cạnh đó, đơn vị cũng hoàn thành tốt việc triển khai thu thế giá trị gia tăng và việc hoàn thuế theo quy định. Ngoài sản xuất kinh doanh, doanh nghiệp đã làm tốt công tác xã hội, tích cực tham gia và đóng góp kinh phí mua ủng hộ quỹ vac xin, cũng như chăm lo đời sống vật chất và tinh thần cho người lao động."
  },
  {
    "id": 161,
    "topic": "cd3",
    "bai": "Bài 6",
    "level": "vd",
    "question": "Trong vấn đề nộp thuế, doanh nghiệp DH phải nộp loại thuế trực thu nào dưới đây?",
    "options": [
      "A. Thuế xuất khẩu.",
      "B. Thuế nhập khẩu.",
      "C. Thuế thu nhập doanh nghiệp.",
      "D. Thuế giá trị gia tăng."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Thuế thu nhập doanh nghiệp.” (theo Hướng dẫn ôn tập KTCK I — Bài 6).",
    "excerpt": "Là một đơn vị hoạt động trong lĩnh vực xuất khẩu hàng may mặc, những năm qua, doanh nghiệp DH luôn nỗ lực phát triển sản xuất, kinh doanh cũng như chấp hành nghĩa vụ thuế với Nhà nước. Trong năm 2022 doanh nghiệp được vinh danh là đơn vị nộp thuế thu nhập doanh nghiệp tiêu biểu. Bên cạnh đó, đơn vị cũng hoàn thành tốt việc triển khai thu thế giá trị gia tăng và việc hoàn thuế theo quy định. Ngoài sản xuất kinh doanh, doanh nghiệp đã làm tốt công tác xã hội, tích cực tham gia và đóng góp kinh phí mua ủng hộ quỹ vac xin, cũng như chăm lo đời sống vật chất và tinh thần cho người lao động."
  },
  {
    "id": 162,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Sản xuất kinh doanh không có vai trò nào dưới đây",
    "options": [
      "A. Thúc đẩy phát triển kinh tế.",
      "B. Đem lại cuộc sống ấm no",
      "C. Phát triển văn hóa, xã hội.",
      "D. Hủy hoại môi trường."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Hủy hoại môi trường.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 163,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Một trong những ưu điểm của mô hình sản xuất hộ kinh doanh là",
    "options": [
      "A. vốn đầu tư lớn.",
      "B. có nhiều công ty con.",
      "C. huy động nhiều lao động.",
      "D. quản lý gọn nhẹ."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “quản lý gọn nhẹ.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 164,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Trong mọi mô hình sản xuất kinh doanh thì yếu tố nào sau đây quyết định sự thành công?",
    "options": [
      "A. Con người",
      "B. Tài chính",
      "C. Dây chuyền, công nghệ, máy móc",
      "D. Bí quyết kinh doanh"
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Dây chuyền, công nghệ, máy móc” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 165,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Doanh nghiệp do một cá nhân làm chủ và tự chịu trách nhiệm bằng toàn bộ tài sản của mình về mọi hoạt động của doanh nghiệp là nội dung của khái niệm doanh nghiệp nào dưới đây?",
    "options": [
      "A. Doanh nghiệp tư nhân.",
      "B. Công ty hợp danh.",
      "C. Liên minh hợp tác xã.",
      "D. Công ty cổ phần"
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Doanh nghiệp tư nhân.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 166,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Một trong những ưu điểm của mô hình sản xuất hộ kinh doanh là",
    "options": [
      "A. quy mô nhỏ.",
      "B. không phải đóng thuế.",
      "C. không cần đăng ký.",
      "D. quy mô lớn."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “quy mô nhỏ.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 167,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "biet",
    "question": "Muốn làm chủ một mô hình sản xuất kinh doanh, chúng ta cần có những yếu tố nào?",
    "options": [
      "A. Sự may mắn trong cuộc sống",
      "B. Kiến thức, kĩ năng, kinh nghiệm để thực hiện mục tiêu",
      "C. Sự quyết tâm, kiên trì thực hiện ý tưởng kinh doanh",
      "D. Nguồn lực gồm nguồn lực về tài chính (tiền) và con người"
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Kiến thức, kĩ năng, kinh nghiệm để thực hiện mục tiêu” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 168,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "biet",
    "question": "Mô hình kinh tế nào dưới đây dựa trên hình thức đồng sở hữu, do ít nhất 7 thành viên tự nguyện thành lập và hợp tác tương trợ lẫn nhau trong hoạt động sản xuất, kinh doanh?",
    "options": [
      "A. Công ty hợp danh",
      "B. Hộ kinh doanh.",
      "C. Hộ gia đình.",
      "D. Hợp tác xã."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Hợp tác xã.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 169,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Chủ thể mô hình hộ sản xuất kinh doanh là công dân Việt Nam, do một cá nhân hoặc một",
    "options": [
      "A. tổng công ty.",
      "B. tập đoàn.",
      "C. pháp nhân.",
      "D. nhóm người."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “nhóm người.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 170,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "biet",
    "question": "Quá trình con người sử dụng sức lao động, vốn, kỹ thuật, tài nguyên thiên nhiên để tạo ra hàng hóa, dịch vụ cung cấp cho thị trường và thu được lợi nhuận được gọi là hoạt động",
    "options": [
      "A. lao động nghệ thuật.",
      "B. chính trị - xã hội.",
      "C. thực nghiệm khoa học.",
      "D. sản xuất kinh doanh."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “sản xuất kinh doanh.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 171,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Một trong những đặc điểm của doanh nghiệp là có tính",
    "options": [
      "A. tổ chức.",
      "B. phi lợi nhuận.",
      "C. tính nhân đạo.",
      "D. tự phát."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “tổ chức.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 172,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Sản xuất kinh doanh không có vai trò nào dưới đây",
    "options": [
      "A. Tạo ra sản phẩm hàng hóa.",
      "B. Đáp ứng nhu cầu tiêu dùng.",
      "C. Tạo việc làm cho xã hội.",
      "D. Thúc đẩy khủng hoảng."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Thúc đẩy khủng hoảng.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 173,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Hình thức sản xuất kinh doanh với các thành viên có tài sản chung, cùng đóng góp công sức để sản xuất kinh doanh được gọi là gì ?",
    "options": [
      "A. Mô hình kinh tế hộ gia đình.",
      "B. Mô hình kinh tế khác.",
      "C. Mô hình kinh tế hợp tác xã.",
      "D. Mô hình kinh tế doanh nghiệp."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Mô hình kinh tế hộ gia đình.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 174,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Một trong những vai trò quan trọng của sản xuất kinh doanh là góp phần",
    "options": [
      "A. giải quyết việc làm.",
      "B. tàn phá môi trường.",
      "C. duy trì thất nghiệp.",
      "D. thúc đẩy khủng hoảng."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “giải quyết việc làm.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 175,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Theo quy định của pháp luật mô hình hộ kinh doanh được đăng kí kinh doanh tại",
    "options": [
      "A. một địa điểm.",
      "B. ba địa điểm.",
      "C. hai địa điểm.",
      "D. nhiều địa điểm."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “một địa điểm.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 176,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Một trong những ưu điểm của mô hình sản xuất hộ kinh doanh là",
    "options": [
      "A. có nguồn vốn lớn.",
      "B. dễ tạo việc làm.",
      "C. dễ trốn thuế.",
      "D. sử dụng nhiều lao động."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “dễ tạo việc làm.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 177,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Đâu không phải là vai trò của sản xuất kinh doanh?",
    "options": [
      "A. Nâng thu nhập bình quân đầu người",
      "B. Giảm tỉ lệ tệ nạn xã hội",
      "C. Kích thích sự phát triển của khoa học kĩ thuật",
      "D. Tạo ra sự công bằng cho mọi người trong xã hội"
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Giảm tỉ lệ tệ nạn xã hội” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 178,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Một trong những đặc điểm của doanh nghiệp là có tính",
    "options": [
      "A. kinh doanh.",
      "B. phi tổ chức.",
      "C. thiếu bền vững.",
      "D. bất hợp pháp."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “kinh doanh.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 179,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Một trong những hạn chế của mô hình sản xuất hộ kinh doanh là",
    "options": [
      "A. khó đầu tư trang thiết bị.",
      "B. dễ quản lý sản xuất.",
      "C. sử dụng nhiều lao động.",
      "D. tạo ra nhiều việc làm."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “khó đầu tư trang thiết bị.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 180,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Về thành viên, công ty hợp danh có ít nhất là mấy chủ sở hữu ?",
    "options": [
      "A. bốn.",
      "B. hai.",
      "C. ba",
      "D. một."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “hai.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 181,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Loại hình doanh nghiệp có từ 2 đến 50 thành viên là loại hình doanh nghiệp nào dưới đây?",
    "options": [
      "A. Công ty cổ phần.",
      "B. Doanh nghiệp tư nhân.",
      "C. Công ty trách nhiệm hữu hạn một thành viên.",
      "D. Công ty trách nhiệm hữu hạn hai thành viên trở lên"
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Công ty cổ phần.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 182,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Một trong những đặc điểm của doanh nghiệp là có tính",
    "options": [
      "A. phi hợp pháp.",
      "B. phi lợi nhuận.",
      "C. từ thiện",
      "D. hợp pháp."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “hợp pháp.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 183,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Trong nền sản xuất xã hội, doanh nghiệp là một đơn vị",
    "options": [
      "A. phân phối của cải vật chất.",
      "B. sản xuất của cải vật chất.",
      "C. tạo điều kiện đề con người được lao động.",
      "D. phân phối và sản xuất của cải vật chất."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “sản xuất của cải vật chất.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 184,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Việc thực hiện liên tục một, một số hoặc tất cả công đoạn của quá trình từ đầu tư, sản xuất, tiêu thụ sản phẩm hoặc cung ứng dịch vụ trên thị trường nhằm mục đích thu được lợi nhuận gọi là gì?",
    "options": [
      "A. Đầu tư.",
      "B. Sản xuất",
      "C. Kinh doanh.",
      "D. Tiêu dùng."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Kinh doanh.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 185,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "biet",
    "question": "Mô hình của hộ sản xuất kinh doanh",
    "options": [
      "A. có quy mô đầu tư vốn lớn.",
      "B. có quy mô nhỏ lẻ.",
      "C. có quy mô sản xuất phong phú.",
      "D. có quy mô hiện đại."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “có quy mô nhỏ lẻ.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 186,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "biet",
    "question": "Mô hình kinh tế nào dưới đây là tổ chức kinh tế tập thể, đồng sở hữu, được thành lập trên tinh thần tự nguyện vì lợi ích chung của các thành viên?",
    "options": [
      "A. Doanh nghiệp tư nhân.",
      "B. Công ty cổ phần.",
      "C. Mô hình kinh tế hợp tác xã.",
      "D. Mô hình kinh tế hộ gia đỉnh."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Mô hình kinh tế hợp tác xã.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 187,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Một trong những vai trò quan trọng của sản xuất kinh doanh là góp phần tạo ra sản phẩm nhằm",
    "options": [
      "A. đáp ứng nhu cầu của con người.",
      "B. duy trì tình trạng thất nghiệp.",
      "C. thúc đẩy khủng hoảng kinh tế.",
      "D. kìm chế sự tăng trưởng."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “đáp ứng nhu cầu của con người.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 188,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "biet",
    "question": "Mô hình kinh tế hợp tác xã được thành lập dựa trên nguyên tắc cơ bản nào dưới đây?",
    "options": [
      "A. Cưỡng chế.",
      "B. Tự nguyện.",
      "C. Bắt buộc.",
      "D. Độc lập."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Tự nguyện.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 189,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "biet",
    "question": "Quá trình còn người tiến hành hoạt động sản xuất để tạo ra sản phẩm hàng hoá/dịch vụ đáp ứng nhu cầu của thị trường, nhằm mục đích thu được lợi nhuận là nội dung của khái niệm",
    "options": [
      "A. Lạm phát do cầu đẩy.",
      "B. Sản xuất kinh doanh",
      "C. Khủng hoảng kinh tế.",
      "D. Kích cầu tiêu dùng."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Sản xuất kinh doanh” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 190,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Ưu điểm của mô hình hợp tác xã so với mô hình hộ sản xuất kinh doanh là",
    "options": [
      "A. tự tổ chức sản xuất kinh doanh.",
      "B. có sự tương trợ , giúp đỡ lẫn nhau.",
      "C. có quy mô nhỏ lẻ.",
      "D. có quyền tự làm chủ trong kinh doanh."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “có sự tương trợ , giúp đỡ lẫn nhau.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 191,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Mô hình sản xuất kinh doanh do một hộ gia đình làm chủ, tự tổ chức sản xuất kinh doanh theo định hướng phát triển kinh tế của Nhà nước là nội dung của khái niệm",
    "options": [
      "A. hợp tác xã kinh doanh.",
      "B. hộ sản xuất kinh doanh.",
      "C. công ty một thành viên.",
      "D. công ty hợp danh."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “hộ sản xuất kinh doanh.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 192,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Đối với doanh nghiệp tư nhân thì chủ sở hữu duy nhất của doanh nghiệp là",
    "options": [
      "A. người đóng góp nhiều vốn.",
      "B. cá nhân chủ doanh nghiệp.",
      "C. tất cả thành viên của doanh nghiệp.",
      "D. nhiều thành viên tham gia."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “cá nhân chủ doanh nghiệp.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 193,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Là tổ chức có tên riêng, có tài sản, có trụ sở giao dịch, được thành lập hoặc đăng ký thành lập theo quy định của pháp luật nhằm mục đích kinh doanh là nội dung của khái niệm",
    "options": [
      "A. giám đốc công ty hợp danh.",
      "B. giám đốc.",
      "C. chủ tịch hội đồng quản trị.",
      "D. doanh nghiệp."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “doanh nghiệp.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 194,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Đối với xã hội, hoạt động sản xuất kinh doanh góp phần",
    "options": [
      "A. duy trì thương hiệu.",
      "B. gia tăng lạm phát.",
      "C. đáp ứng tiêu dùng.",
      "D. tạo ra thu nhập."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “đáp ứng tiêu dùng.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 195,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Một trong những hạn chế của mô hình sản xuất hộ kinh doanh là",
    "options": [
      "A. dễ tạo việc làm.",
      "B. quản lý gọn nhẹ.",
      "C. khó huy động vốn.",
      "D. có quy mô nhỏ."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “khó huy động vốn.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 196,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Mô hình sản xuất kinh doanh được hiểu là",
    "options": [
      "A. tập trung mọi nguồn lực của doanh nghiệp để đạt được mục tiêu.",
      "B. tạo ra giá trị tích cực cho doanh nghiệp, người tiêu dùng và xã hội.",
      "C. tăng thu, giảm chi một cách tối đa để mang về lợi nhuận cao nhất.",
      "D. thoả mãn nhu cầu tối đa của người tiêu dùng."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “tạo ra giá trị tích cực cho doanh nghiệp, người tiêu dùng và xã hội.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 197,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Sản xuất kinh doanh là",
    "options": [
      "A. hoạt động quyết định sự hưng thịnh của một quốc gia.",
      "B. quá trình tối đa hoá mọi nguồn lực tạo ra sản phẩm và thu về lợi nhuận.",
      "C. hoạt động tổ chức công việc cho người lao động.",
      "D. hoạt động chỉ sinh lời cho doanh nghiệp."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “quá trình tối đa hoá mọi nguồn lực tạo ra sản phẩm và thu về lợi nhuận.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 198,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "biet",
    "question": "Mô hình kinh tế hợp tác xã là mô hình kinh tế thể hiện tính chất nào dưới đây?",
    "options": [
      "A. Tính hợp tác và tính tư nhân.",
      "B. Tính kinh tế và tính xã hội.",
      "C. Tính tư nhân và tính xã hội.",
      "D. Tính kinh tế và tính tư nhân."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Tính hợp tác và tính tư nhân.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 199,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "biet",
    "question": "Theo quy định của pháp luật, để thành lập mô hình kinh tế hợp tác xã phải có tối thiểu bao nhiêu thành viên tham gia thành lập?",
    "options": [
      "A. 5 thành viên.",
      "B. 6 thành viên.",
      "C. 7 thành viên.",
      "D. 8 thành viên."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “7 thành viên.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 200,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "biet",
    "question": "Xét về loại hình sở hữu, mô hình kinh tế hợp tác xã được dựa trên hình thức sở hữu nào dưới đây?",
    "options": [
      "A. Sở hữu tư nhân.",
      "B. sở hữu tập thể.",
      "C. sở hữu nhà nước.",
      "D. Sở hữu cá nhân."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “sở hữu tập thể.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 201,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Doanh nghiệp do một cá nhân làm chủ và tự chịu trách nhiệm bằng toàn bộ tài sản của mình về các hoạt động của công ty là mô hình doanh nghiệp",
    "options": [
      "A. tư nhân.",
      "B. hợp tác xã.",
      "C. công ty hợp danh.",
      "D. nhà nước."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “tư nhân.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 202,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Công ty cổ phần được hình thành như thế nào?",
    "options": [
      "A. Bằng vốn điều lệ.",
      "B. Bằng vốn của một cá nhân.",
      "C. Bằng vốn của nhà nước.",
      "D. Bằng vốn đóng góp của nhiều người."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Bằng vốn đóng góp của nhiều người.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 203,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Mục đích hoạt động chủ yếu của doanh nghiệp là",
    "options": [
      "A. kinh doanh.",
      "B. thực hiện các hoạt động công ích.",
      "C. duy trì việc làm cho người lao động.",
      "D. mua bán hàng hoá."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “kinh doanh.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 204,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Về mặt pháp lý, đại diện theo pháp luật của doanh nghiệp tư nhân là",
    "options": [
      "A. nhân viên ủy quyền.",
      "B. kế toán doanh nghiệp.",
      "C. chủ doanh nghiệp.",
      "D. luật sư đại diện."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “chủ doanh nghiệp.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 205,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Doanh nghiệp tư nhân là doanh nghiệp do",
    "options": [
      "A. một tập thể làm chủ.",
      "B. nhà nước góp vốn.",
      "C. một tổ chức làm chủ.",
      "D. một cá nhân làm chủ."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “một cá nhân làm chủ.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 206,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Theo quy định của pháp luật mô hình hộ kinh doanh được đăng kí sử dụng không quá bao nhiêu lao động",
    "options": [
      "A. 10 lao động.",
      "B. 40 lao động.",
      "C. 30 lao động.",
      "D. 20 lao động."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “10 lao động.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 207,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Nội dung nào đúng về mô hình công ti trách nhiệm hữu hạn từ 2 thành viên trở lên?",
    "options": [
      "A. Có từ 2 đến 40 thành viên là tổ chức cá nhân.",
      "B. Có từ 2 đến 60 thành viên là tổ chức cá nhân.",
      "C. Có từ 2 đến 30 thành viên là tổ chức cá nhân.",
      "D. Có từ 2 đến 50 thành viên là tổ chức cá nhân."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Có từ 2 đến 50 thành viên là tổ chức cá nhân.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 208,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Nhận định nào sau đây không đúng về mô hình sản xuất kinh doanh hộ gia đình?",
    "options": [
      "A. Mô hình sản xuất kinh doanh nhỏ do cá nhân và hộ gia đình thành lập.",
      "B. Mô hình sản xuất kinh doanh gặp nhiều khó khăn về việc vay vốn.",
      "C. Mô hình sản xuất kinh doanh chỉ dành cho lĩnh vực nông nghiệp.",
      "D. Mô hình sản xuất kinh doanh sử dụng từ 10 lao động trở lên."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Mô hình sản xuất kinh doanh chỉ dành cho lĩnh vực nông nghiệp.” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 209,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Đâu là đặc điểm nổi trội của mô hình công ti cổ phần",
    "options": [
      "A. Có khả năng phát triển thành công ti có quy mô lớn",
      "B. Không chịu trách nhiệu hữu hạn trong số vốn góp",
      "C. Là mô hình công ti có số lượng nhân viên đông nhất",
      "D. Được phát hành cổ phiếu, trái phiếu và không hạn chế số lượng cổ đông"
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Được phát hành cổ phiếu, trái phiếu và không hạn chế số lượng cổ đông” (theo Hướng dẫn ôn tập KTCK I — Bài 7)."
  },
  {
    "id": 210,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Mô hình sản xuất kinh doanh của ông A là mô hình",
    "options": [
      "A. Công ty tư nhân.",
      "B. Công ty cổ phần.",
      "C. Hợp tác xã.",
      "D. Doanh nghiệp nhà nước."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Công ty cổ phần.” (theo Hướng dẫn ôn tập KTCK I — Bài 7).",
    "excerpt": "Khi Nhà nước thực hiện việc đẩy mạnh cổ phần hoá doanh nghiệp nhằm nâng cao năng lực tài chính, đổi mới công nghệ, đổi mới phương thức quản lí, nâng cao hiệu quả và sức cạnh tranh của nền kinh tế ông A quyết định chuyển đổi mô hình kinh doanh thành công ty cổ phần. Ông ưu tiên cho nhân viên công ty tham gia cổ đông chỉ chịu trách nhiệm về các khoản nợ và nghĩa vụ tài sản khác trong phạm vi số vốn đã góp vào, được quyền nhượng cổ phần. Công ty cũng đã nhiều lần phát hành trái phiếu thành công, tạo ra nguồn tài chính cho công ty. Các cổ đông được chia lợi tức tăng hằng năm, khiến họ càng tin tưởng vào công ty hơn."
  },
  {
    "id": 211,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Vốn điều lệ của công ty sau khi chuyển đổi được chia thành các phần bằng nhau gọi là",
    "options": [
      "A. trái phiếu.",
      "B. tín phiếu.",
      "C. cổ đông.",
      "D. cổ phần."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “cổ phần.” (theo Hướng dẫn ôn tập KTCK I — Bài 7).",
    "excerpt": "Khi Nhà nước thực hiện việc đẩy mạnh cổ phần hoá doanh nghiệp nhằm nâng cao năng lực tài chính, đổi mới công nghệ, đổi mới phương thức quản lí, nâng cao hiệu quả và sức cạnh tranh của nền kinh tế ông A quyết định chuyển đổi mô hình kinh doanh thành công ty cổ phần. Ông ưu tiên cho nhân viên công ty tham gia cổ đông chỉ chịu trách nhiệm về các khoản nợ và nghĩa vụ tài sản khác trong phạm vi số vốn đã góp vào, được quyền nhượng cổ phần. Công ty cũng đã nhiều lần phát hành trái phiếu thành công, tạo ra nguồn tài chính cho công ty. Các cổ đông được chia lợi tức tăng hằng năm, khiến họ càng tin tưởng vào công ty hơn."
  },
  {
    "id": 212,
    "topic": "cd4",
    "bai": "Bài 7",
    "level": "vd",
    "question": "Việc ông A ưu tiên cho nhân viên công ty tham gia vào góp vốn cổ đông và hàng năm đều chia cổ tức là thực hiện hoạt động nào dưới đây của nền kinh tế.",
    "options": [
      "A. Sản xuất.",
      "B. Phân phối.",
      "C. Trao đổi.",
      "D. Tiêu dùng."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Phân phối.” (theo Hướng dẫn ôn tập KTCK I — Bài 7).",
    "excerpt": "Khi Nhà nước thực hiện việc đẩy mạnh cổ phần hoá doanh nghiệp nhằm nâng cao năng lực tài chính, đổi mới công nghệ, đổi mới phương thức quản lí, nâng cao hiệu quả và sức cạnh tranh của nền kinh tế ông A quyết định chuyển đổi mô hình kinh doanh thành công ty cổ phần. Ông ưu tiên cho nhân viên công ty tham gia cổ đông chỉ chịu trách nhiệm về các khoản nợ và nghĩa vụ tài sản khác trong phạm vi số vốn đã góp vào, được quyền nhượng cổ phần. Công ty cũng đã nhiều lần phát hành trái phiếu thành công, tạo ra nguồn tài chính cho công ty. Các cổ đông được chia lợi tức tăng hằng năm, khiến họ càng tin tưởng vào công ty hơn."
  },
  {
    "id": 213,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Một trong những đặc điểm của tín dụng là",
    "options": [
      "A. tính vĩnh viễn.",
      "B. tính bắt buộc.",
      "C. tính phổ biến.",
      "D. dựa trên sự tin tưởng."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “dựa trên sự tin tưởng.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 214,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "vd",
    "question": "Nội dung nào dưới đây không phải là vai trò của tín dụng?",
    "options": [
      "A. Nâng cao hiệu quả sử dụng vốn.",
      "B. Hạn chế bớt tiêu dùng",
      "C. Tăng vòng quay của vốn, tiết kiệm tiền mặt trong lưu thông.",
      "D. Là công cụ điều tiết kinh tế - xã hội của Nhà nước."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Hạn chế bớt tiêu dùng” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 215,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Trong quá trình cho vay có sự chênh lệch giữa chi phí sử dụng tiền mặt và chi phí sử dụng dịch vụ tín dụng được gọi là gì ?",
    "options": [
      "A. Tiền dịch vụ.",
      "B. Tiền lãi.",
      "C. Tiền gốc.",
      "D. Tiền phát sinh."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Tiền lãi.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 216,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "vd",
    "question": "Tín dụng không có vai trò nào dưới đây?",
    "options": [
      "A. Tín dụng là công cụ thúc đẩy sự lưu thông của hàng hoá và tiền tệ.",
      "B. Tín dụng là công cụ giúp thúc đẩy kinh doanh, đầu tư sinh lời.",
      "C. Tín dụng làm gia tăng mối quan hệ chủ nợ - con nợ trong xã hội.",
      "D. Tín dụng thúc đẩy quá trình tập trung vốn và tập trung sản xuất."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Tín dụng làm gia tăng mối quan hệ chủ nợ - con nợ trong xã hội.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 217,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Theo quy định của pháp luật những tổ chức nào sau đây được phép cấp tín dụng?",
    "options": [
      "A. Kho bạc",
      "B. Chi cục thuế",
      "C. Các ngân hàng thương mại",
      "D. Tiệm cầm đổ"
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Các ngân hàng thương mại” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 218,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Một trong những vai trò của tín dụng là huy động nguồn vốn nhàn dỗi vào",
    "options": [
      "A. cá độ bóng đá.",
      "B. lừa đảo chiếm đoạt tài sản.",
      "C. sản xuất kinh doanh.",
      "D. các dịch vụ đỏ đen."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “sản xuất kinh doanh.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 219,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Nội dung nào dưới đây phản ánh tính tạm thời của việc sử dụng dịch vụ tín dụng?",
    "options": [
      "A. Nhường quyền sử dụng tạm thời một lượng vốn trong thời gian vô hạn.",
      "B. Nhượng quyền sử dụng tạm thời một lượng vốn trong thời gian nhất định.",
      "C. Tặng một lượng vốn cá nhân cho người khác.",
      "D. Chuyển giao hoàn toàn quyền sử dụng một lượng vốn."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Nhượng quyền sử dụng tạm thời một lượng vốn trong thời gian nhất định.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 220,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Tín dụng là khái niệm thể hiện quan hệ kinh tế giữa chủ thể sở hữu (người cho vay) và chủ thể sử dụng nguồn vốn nhàn rỗi (người vay), theo nguyên tắc hoàn trả có kỳ hạn",
    "options": [
      "A. nguyên phần gốc ban đầu.",
      "B. nguyên phần lãi phải trả.",
      "C. đủ số vốn ban đầu.",
      "D. cả vốn gốc và lãi."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “cả vốn gốc và lãi.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 221,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "vd",
    "question": "Nội dung nào dưới đây không phản ánh vai trò của tín dụng ?",
    "options": [
      "A. Là công cụ điều tiết kinh tế xã hội .",
      "B. Hạn chế bớt tiêu dùng.",
      "C. Nâng cao hiệu quả sử dụng vốn.",
      "D. Thúc đẩy sản xuất, lưu thông."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Hạn chế bớt tiêu dùng.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 222,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Một trong những đặc điểm của tín dụng là có tính",
    "options": [
      "A. một phía.",
      "B. tạm thời.",
      "C. cưỡng chế.",
      "D. bắt buộc."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “tạm thời.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 223,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Có thể nhận biết sự chênh lệch giữa chi phí sử dụng tiền mặt và mua tín dụng bằng cách nào?",
    "options": [
      "A. Tính lãi suất cho vay và khoản vay",
      "B. Mua tín dụng bằng số tiền tương ứng",
      "C. Tính lãi suất cho vay",
      "D. Không có sự chênh lệch đáng kể."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Tính lãi suất cho vay và khoản vay” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 224,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Nội dung nào dưới đây thể hiện bản chất của quan hệ tín dụng?",
    "options": [
      "A. Quan hệ kinh tế giữa người cho vay và người vay trong một thời gian nhất định có hoàn trả cả vốn lẫn lãi.",
      "B. Nhường quyền sở hữu một lượng tiền cho người khác.",
      "C. Cho người khác sử dụng một lượng tiền nhàn rỗi để được hưởng tiền lãi.",
      "D. Là quan hệ vay mượn có lãi hoặc không có lãi."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Là quan hệ vay mượn có lãi hoặc không có lãi.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 225,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Bản chất của tín dụng là quan hệ giữa người cho vay và",
    "options": [
      "A. người giúp đỡ.",
      "B. người đi vay.",
      "C. cơ quan nhà nước.",
      "D. người lao động."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “người đi vay.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 226,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Một trong những vai trò của tín dụng là",
    "options": [
      "A. bần cùng hóa người đi vay nợ.",
      "B. tăng lượng vốn đầu tư sản xuất.",
      "C. kiềm chế việc làm trái pháp luật.",
      "D. tư bản hóa chủ thể cho vay nợ."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “tăng lượng vốn đầu tư sản xuất.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 227,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Nội dung nào dưới đây đề cập đến vai trò của người cho vay trong mối quan hệ tín dụng?",
    "options": [
      "A. Người cho vay chuyển giao quyền sử dụng tiền cho người đi vay.",
      "B. Người cho vay cho vay tiền mặt.",
      "C. Người cho vay chuyển giao quyền sử dụng tiền hoặc hàng hoá cho người đi vay.",
      "D. Người cho vay chuyển giao quyền sử dụng tiền hoặc hàng hoá cho vay cho người đi vay trong một thời gian nhất định."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Người cho vay chuyển giao quyền sử dụng tiền hoặc hàng hoá cho vay cho người đi vay trong một thời gian nhất định.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 228,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Thực hiện đúng đắn hoạt động tín dụng sẽ góp phần",
    "options": [
      "A. gia tăng tỷ lệ lạm phát.",
      "B. gây bất ổn cho xã hội.",
      "C. cải thiện cuộc sống dân cư.",
      "D. gia tăng tỷ lệ nợ xấu."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “cải thiện cuộc sống dân cư.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 229,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "vd",
    "question": "Nội dung nào sau đây không phản ánh đặc điểm của tín dụng ?",
    "options": [
      "A. Dựa trên sự tin tưởng.",
      "B. Tính hoàn trả.",
      "C. Tính tạm thời.",
      "D. Tính bắt buộc."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Tính bắt buộc.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 230,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "vd",
    "question": "Nội dung nào dưới đây không thể hiện đặc điểm của tín dụng?",
    "options": [
      "A. Nhường quyền sử dụng một lượng tiền nhàn rỗi cho người khác sử dụng trong một thời hạn nhất định.",
      "B. Mức lãi suất cho vay được thoả thuận giữa người cho vay và người vay.",
      "C. Dựa trên sự tin tưởng.",
      "D. Khi đến hạn người vay trả đủ tiền lãi sẽ được kéo dài thêm thời hạn cho vay."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Khi đến hạn người vay trả đủ tiền lãi sẽ được kéo dài thêm thời hạn cho vay.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 231,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "vd",
    "question": "Nội dung nào dưới đây không phản ánh đặc điểm của tín dụng ?",
    "options": [
      "A. Lãi suất cho vay phụ thuộc vào lòng tin.",
      "B. Nhường quyền sử dung tạm thời một lượng vốn trong một thời hạn nhất định.",
      "C. Dựa trên sự tin tưởng.",
      "D. Đến thời hạn người vay có nghĩa vụ trả vốn gốc và lãi."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Lãi suất cho vay phụ thuộc vào lòng tin.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 232,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Đến thời hạn tín dụng, người vay có nghĩa vụ và trách nhiệm gì?",
    "options": [
      "A. Hoàn trả cả vốn gốc và lãi vô điều kiện.",
      "B. Hoàn trả vốn gốc vô điều kiện.",
      "C. Hoàn trả lãi vô điều kiện.",
      "D. Hoàn trả vốn gốc hoặc lãi ."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Hoàn trả cả vốn gốc và lãi vô điều kiện.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 233,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Sự chênh lệch giữa chi phí sử dụng tiền mặt và mua tín dụng được hiểu là...",
    "options": [
      "A. chi phí sử dụng tiền mặt.",
      "B. chi phí mua tín dụng.",
      "C. số tiền phải trả cho việc sử dụng tín dụng, bao gồm số tiền vay và lãi suất cho vay.",
      "D. khoản chi phí phản ánh sự chênh lệch giữa số tiền vay và số tiền lãi."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “số tiền phải trả cho việc sử dụng tín dụng, bao gồm số tiền vay và lãi suất cho vay.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 234,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Nội dung nào dưới đây đề cập đến vai trò của người cho đi vay trong mối quan hệ tín dụng?",
    "options": [
      "A. Người đi vay không cần trả nợ đúng hạn, chỉ cần đảm bảo trả đủ số tiền đã vay.",
      "B. Người đi vay có thể trả bằng giá trị hàng hoá tương đương với khoản vay khi đến hạn trả nợ.",
      "C. Người đi vay phải trả toàn bộ số tiền trong thời hạn cam kết trả nợ.",
      "D. Người đi vay phải trả số tiền đã vay khi đến hạn trả nợ có hoặc không kèm một khoản lãi."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Người đi vay phải trả số tiền đã vay khi đến hạn trả nợ có hoặc không kèm một khoản lãi.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 235,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Một trong những đặc điểm của tín dụng là",
    "options": [
      "A. triệt tiêu khả năng làm ăn của nhau.",
      "B. dựa trên sự tin tưởng lẫn nhau.",
      "C. ép buộc và cưỡng chế lẫn nhau.",
      "D. ép buộc nhau khi gặp khó khăn."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “dựa trên sự tin tưởng lẫn nhau.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 236,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Một trong những đặc điểm của tín dụng là có tính",
    "options": [
      "A. hoàn trả cả gốc và lãi.",
      "B. chỉ cần trả phần lãi.",
      "C. không cần hoàn trả.",
      "D. chỉ cần trả phần gốc."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “hoàn trả cả gốc và lãi.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 237,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Tín dụng có vai trò như thế nào trong đời sống xã hội ?",
    "options": [
      "A. Là công cụ điều tiết kinh tế- xã hội của Nhà nước.",
      "B. Là công cụ giảm tỉ lệ mắc bệnh.",
      "C. Là công cụ giảm tỉ lệ ô nhiễm môi trường.",
      "D. Là công cụ giảm lạm phát."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Là công cụ điều tiết kinh tế- xã hội của Nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 238,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Mối quan hệ kinh tế diễn ra giữa một bên là người cho vay với một bên là người đi vay theo nguyên tắc hoàn trả có kỳ hạn cả gốc và lãi là nội dung của khái niệm",
    "options": [
      "A. sản xuất.",
      "B. tín dụng.",
      "C. trả góp.",
      "D. tiêu dùng"
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “tín dụng.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 239,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Tín dụng là mối quan hệ giữa",
    "options": [
      "A. người cho vay với nhau.",
      "B. các thành viên trong gia đình.",
      "C. người vay và người cho vay.",
      "D. người vay với nhau."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “người vay và người cho vay.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 240,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "vd",
    "question": "Nội dung nào sau đây không phản ánh đặc điểm của tín dụng ?",
    "options": [
      "A. Dựa trên cơ sở lòng tin.",
      "B. Có tính vô hạn.",
      "C. Có tính hoàn trả cả gốc lẫn lãi.",
      "D. Có tính thời hạn."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Có tính vô hạn.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 241,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "biet",
    "question": "Một trong những đặc điểm của tín dụng là",
    "options": [
      "A. có tính phổ biến.",
      "B. có tính bắt buộc.",
      "C. có tính tạm thời.",
      "D. có tính vĩnh viễn."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “có tính tạm thời.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 242,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "vd",
    "question": "Một trong những vai trò của tín dụng đó là công cụ để nhà nước",
    "options": [
      "A. gia tăng tỷ lệ nợ xấu.",
      "B. áp đặt quyền lực của mình.",
      "C. điều tiết vĩ mô nền kinh tế.",
      "D. đẩy nhanh tỷ lệ thất nghiệp."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “điều tiết vĩ mô nền kinh tế.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 243,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "vd",
    "question": "Nội dung nào dưới đây không phản ánh đặc điểm của tín dụng ?",
    "options": [
      "A. Có tính hoàn trả cả gốc và lãi.",
      "B. Dựa trên sự tin tưởng.",
      "C. Có tính tạm thời.",
      "D. Chỉ cần hoàn trả gốc hoặc lãi."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Chỉ cần hoàn trả gốc hoặc lãi.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 244,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "vd",
    "question": "Nội dung nào dưới đây không đúng khi nói về đặc điểm của tín dụng?",
    "options": [
      "A. Tín dụng dựa trên sự chuyển nhượng tài sản không thời hạn hoặc có tính hoàn trả.",
      "B. Tín dụng dựa trên sự chuỵển giao toàn bộ tài sản cho bên vay tín dụng.",
      "C. Tín dụng dựa trên cơ sở lòng tin giữa người đi vay và người cho vay.",
      "D. Tín dụng dựa trên nguyên tắc không chỉ hoàn trả lãi, mà còn trả cả vốn."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Tín dụng dựa trên sự chuyển nhượng tài sản không thời hạn hoặc có tính hoàn trả.” (theo Hướng dẫn ôn tập KTCK I — Bài 8)."
  },
  {
    "id": 245,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "vd",
    "question": "Ngân hàng đóng vai trò gì trong mối quan hệ vay mượn tiền để mua nhà của ông D?",
    "options": [
      "A. Bên cho vay.",
      "B. Bên hỗ trợ.",
      "C. Bên được vay.",
      "D. Bên môi giới."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Bên cho vay.” (theo Hướng dẫn ôn tập KTCK I — Bài 8).",
    "excerpt": "Ông D có nhu cầu vay tiền ngân hàng để mua nhà ở. Với khả năng tài chính hiện tại, ông chỉ trả được 40% trị giá ngôi nhà. Ông dự định đến ngân hàng để vay 60% số tiền còn lại. Khi xem xét hồ sơ của ông, ngân hàng quyết định cho ông vay 60% số tiền còn lại trong thời hạn 10 năm với lãi suất 8,2% năm. Đổi lại, ông phải thế chấp sổ đỏ của ngôi nhà. Trong vòng 10 năm, ông D phải cam kết hoàn trả số tiền lãi và vốn đúng tiến độ thì mới nhận lại sổ đỏ."
  },
  {
    "id": 246,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "vd",
    "question": "Tính tạm thời trong quan hệ tín dụng giữa ông D và ngân hàng thể hiện ở việc ông D phải cam kết hoàn trả số tiền lãi và vốn trong thời hạn",
    "options": [
      "A. 10 năm.",
      "B. 1 năm.",
      "C. 2 năm.",
      "D. 3 năm."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “10 năm.” (theo Hướng dẫn ôn tập KTCK I — Bài 8).",
    "excerpt": "Ông D có nhu cầu vay tiền ngân hàng để mua nhà ở. Với khả năng tài chính hiện tại, ông chỉ trả được 40% trị giá ngôi nhà. Ông dự định đến ngân hàng để vay 60% số tiền còn lại. Khi xem xét hồ sơ của ông, ngân hàng quyết định cho ông vay 60% số tiền còn lại trong thời hạn 10 năm với lãi suất 8,2% năm. Đổi lại, ông phải thế chấp sổ đỏ của ngôi nhà. Trong vòng 10 năm, ông D phải cam kết hoàn trả số tiền lãi và vốn đúng tiến độ thì mới nhận lại sổ đỏ."
  },
  {
    "id": 247,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "vd",
    "question": "Trong thông tin trên, mục đích của việc sử dụng dịch vụ tín dụng của ông D là để",
    "options": [
      "A. phục vụ sản xuất.",
      "B. mua bất động sản.",
      "C. vay tiêu dùng.",
      "D. vay chứng khoán."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “vay tiêu dùng.” (theo Hướng dẫn ôn tập KTCK I — Bài 8).",
    "excerpt": "Ông D có nhu cầu vay tiền ngân hàng để mua nhà ở. Với khả năng tài chính hiện tại, ông chỉ trả được 40% trị giá ngôi nhà. Ông dự định đến ngân hàng để vay 60% số tiền còn lại. Khi xem xét hồ sơ của ông, ngân hàng quyết định cho ông vay 60% số tiền còn lại trong thời hạn 10 năm với lãi suất 8,2% năm. Đổi lại, ông phải thế chấp sổ đỏ của ngôi nhà. Trong vòng 10 năm, ông D phải cam kết hoàn trả số tiền lãi và vốn đúng tiến độ thì mới nhận lại sổ đỏ."
  },
  {
    "id": 248,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "vd",
    "question": "Xét về bản chất của tín dụng thì mối quan hệ giữa anh A và ngân hàng là mối quan hệ giữa",
    "options": [
      "A. người đi vay với nhau.",
      "B. người cho vay với nhau.",
      "C. người vay và cho vay.",
      "D. người vay với người vay."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “người vay và cho vay.” (theo Hướng dẫn ôn tập KTCK I — Bài 8).",
    "excerpt": "Để có thêm vốn thực hiện dự án nuôi cá tầm thương phẩm, anh A quyết định đến ngân hàng đề nghị được vay tiền. Sau khi xem xét mục đích, hiệu quả sử dụng vốn, khả năng hoàn trả nợ vay, trong quá khứ anh A luôn trả nợ đúng thời hạn, phía ngân hàng hoàn toàn tin tưởng và quyết định cho anh vay 100 triệu đồng với lãi suất ưu đãi, thời hạn vay 2 năm. Anh A cam kết sẽ hoàn trả đầy đủ số tiền vay cộng thêm phần tiền lãi đúng kì hạn như đã thoả thuận với ngân hàng."
  },
  {
    "id": 249,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "vd",
    "question": "Vai trò của tín dụng được thể hiện trong thông tin trên là nhằm",
    "options": [
      "A. phục vụ mở rộng sản xuất.",
      "B. phục vụ hoạt động tiêu dùng.",
      "C. đầu tư kinh doanh chứng khoán.",
      "D. đầu tư nhà ở và bất động sản."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “phục vụ mở rộng sản xuất.” (theo Hướng dẫn ôn tập KTCK I — Bài 8).",
    "excerpt": "Để có thêm vốn thực hiện dự án nuôi cá tầm thương phẩm, anh A quyết định đến ngân hàng đề nghị được vay tiền. Sau khi xem xét mục đích, hiệu quả sử dụng vốn, khả năng hoàn trả nợ vay, trong quá khứ anh A luôn trả nợ đúng thời hạn, phía ngân hàng hoàn toàn tin tưởng và quyết định cho anh vay 100 triệu đồng với lãi suất ưu đãi, thời hạn vay 2 năm. Anh A cam kết sẽ hoàn trả đầy đủ số tiền vay cộng thêm phần tiền lãi đúng kì hạn như đã thoả thuận với ngân hàng."
  },
  {
    "id": 250,
    "topic": "cd5",
    "bai": "Bài 8",
    "level": "vd",
    "question": "Yếu tố nào dưới đây quyết định việc ngân hàng hoàn toàn tin tưởng và quyết định quyết định cho anh Avay 100 triệu đồng với lãi suất ưu đãi, thời hạn vay 2 năm?",
    "options": [
      "A. Lịch sử tín dụng tốt.",
      "B. Có nhiều tài sản thế chấp.",
      "C. Có nhiều quan hệ xã hội.",
      "D. Lịch sử bản thân đầy đủ."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Lịch sử tín dụng tốt.” (theo Hướng dẫn ôn tập KTCK I — Bài 8).",
    "excerpt": "Để có thêm vốn thực hiện dự án nuôi cá tầm thương phẩm, anh A quyết định đến ngân hàng đề nghị được vay tiền. Sau khi xem xét mục đích, hiệu quả sử dụng vốn, khả năng hoàn trả nợ vay, trong quá khứ anh A luôn trả nợ đúng thời hạn, phía ngân hàng hoàn toàn tin tưởng và quyết định cho anh vay 100 triệu đồng với lãi suất ưu đãi, thời hạn vay 2 năm. Anh A cam kết sẽ hoàn trả đầy đủ số tiền vay cộng thêm phần tiền lãi đúng kì hạn như đã thoả thuận với ngân hàng."
  },
  {
    "id": 251,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Một trong những căn cứ quan trọng để thực hiện hình thức tín dụng cho vay thế chấp được thực hiện là người vay phải có",
    "options": [
      "A. đầy đủ quan hệ nhân thân.",
      "B. tài sản đảm bảo.",
      "C. địa vị chính trị.",
      "D. tư cách pháp nhân."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “tài sản đảm bảo.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 252,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Chủ thể cho vay của tín dụng nhà nước đó là",
    "options": [
      "A. người nước ngoài.",
      "B. doanh nghiệp.",
      "C. người dân.",
      "D. nhà nước."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 253,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Hình thức tín dụng nào Nhà nước là chủ thể vay tiền và có nghĩa vụ trả nợ?",
    "options": [
      "A. Tín dụng nhà nước.",
      "B. Tín dụng ngân hàng.",
      "C. Tín dụng thương mại.",
      "D. Tín dụng tiêu dùng."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Tín dụng nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 254,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Một trong những ưu điểm khi thực hiện hình thức tín dụng cho vay thế chấp là",
    "options": [
      "A. không cần hồ sơ thủ tục.",
      "B. số tiền được vay thường lớn.",
      "C. thủ tục đơn giản.",
      "D. dựa vào sở thích của người vay."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “số tiền được vay thường lớn.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 255,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Cho vay tín chấp dựa vào đặc điểm nào của người vay?",
    "options": [
      "A. Uy tín của người vay và có tài sản đảm bảo.",
      "B. Uy tín của người vay và không cần tài sản đảm bảo.",
      "C. Có tài sản đảm bảo.",
      "D. Là công chức, viên chức nhà nước."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Uy tín của người vay và không cần tài sản đảm bảo.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 256,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Hình thức tín dụng nào trong đó người cho vay là các tổ chức tín dụng và người vay là người tiêu dùng nhằm tạo điều kiện để thỏa mãn các nhu cầu về mua sắm hàng hóa",
    "options": [
      "A. tư nhân.",
      "B. thương mại.",
      "C. nhà nước.",
      "D. tiêu dùng."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “tiêu dùng.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 257,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Quan hệ tín dụng bằng tiền giữa một bên là ngân hàng với một bên là các chủ thể kinh tế dựa trên nguyên tắc thỏa thuận và có hoàn trả được gọi là dịch vụ tín dụng",
    "options": [
      "A. tiêu dùng.",
      "B. doanh nghiệp.",
      "C. ngân hàng.",
      "D. cá nhân."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “ngân hàng.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 258,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Hình thức tín dụng trong đó người cho vay dựa vào uy tín của người vay, không cần tài sản bảo đảm là hình thức tín dụng nào dưới đây?",
    "options": [
      "A. Tín dụng đen.",
      "B. Cho vay trả góp.",
      "C. Cho vay tín chấp.",
      "D. Cho vay thế chấp."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Cho vay tín chấp.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 259,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Người mua tham gia mua trái phiếu chính phủ để được hưởng lãi suất vay thuộc dịch vụ tín dụng nào?",
    "options": [
      "A. Tín dụng ngân hàng.",
      "B. Tín dụng tiêu dùng.",
      "C. Tín dụng thương mại.",
      "D. Tín dụng nhà nước."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Tín dụng nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 260,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Quan hệ tín dụng giữa nhà nước với các nước khác trên thế giới gọi là hình thức tín dụng",
    "options": [
      "A. tiêu dùng.",
      "B. cá nhân.",
      "C. doanh nghiệp.",
      "D. nhà nước."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 261,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Với loại hình tín dụng nhà nước, nhà nước cung cấp dịch vụ tín dụng cho các chủ thể của nền kinh tế thông qua việc",
    "options": [
      "A. cho vay đầu tư hỗ trợ.",
      "B. phát hành thẻ tiêu dùng.",
      "C. đầu tư mua vàng tích trữ.",
      "D. cấp tiền không thu hồi."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “cho vay đầu tư hỗ trợ.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 262,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Với loại hình tín dụng nhà nước, nhà nước cung cấp dịch vụ tín dụng cho các chủ thể của nền kinh tế thông qua việc",
    "options": [
      "A. thu mua tiền của dân.",
      "B. thường xuyên đổi tiền.",
      "C. bảo lãnh tín dụng.",
      "D. đầu tư mua vàng tích trữ."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “bảo lãnh tín dụng.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 263,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Một trong những hình thức của tín dụng ngân hàng là",
    "options": [
      "A. Cho vay tín chấp.",
      "B. trái phiếu doanh nghiệp.",
      "C. công trái xây dựng tổ quốc.",
      "D. trái phiếu chính phủ."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Cho vay tín chấp.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 264,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Hình thức vay tín dụng ngân hàng nào sau đây người vay phải trả lãi hàng tháng và một phần nợ gốc?",
    "options": [
      "A. Vay thấu chi.",
      "B. Vay tín chấp.",
      "C. Vay thế chấp.",
      "D. Vay trả góp."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Vay trả góp.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 265,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Nội dung nào sau đây không phải đặc điểm của tín dụng thương mại?",
    "options": [
      "A. Là mối quan hệ tín dụng thông qua ngân hàng.",
      "B. Là mối quan hệ tín dụng giữa các doanh nghiệp.",
      "C. Doanh nghiệp mua phải hoàn trả vốn gốc và lãi trong thời hạn đã thõa thuận.",
      "D. Là hình thức mua bán chịu của doanh nghiệp."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Là mối quan hệ tín dụng thông qua ngân hàng.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 266,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Người vay có lịch sử tín dụng tốt, thu nhập ổn định nhưng không có tài sản đảm bảo thì có thể vay tín dụng ngân hàng bằng hình thức nào sau đây?",
    "options": [
      "A. Vay trả góp.",
      "B. Vay tín chấp.",
      "C. Vay thấu chi.",
      "D. Vay thế chấp."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Vay tín chấp.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 267,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Ngân hàng chính sách xã hội là một trong những loại hình tín dụng thuộc",
    "options": [
      "A. tín dụng doanh nghiệp",
      "B. tín dụng nhà nước.",
      "C. tín dụng thương mại.",
      "D. tín dụng tiêu dùng."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “tín dụng nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 268,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Một trong những hạn chế khi thực hiện hình thức tín dụng cho vay tín chấp là",
    "options": [
      "A. thời gian cho vay ngắn.",
      "B. phải chứng minh nhiều tài sản.",
      "C. thời hạn trả nợ rất lâu dài.",
      "D. bên vay chuẩn bị nhiều hồ sơ."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “thời gian cho vay ngắn.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 269,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Hình thức tín dụng nào dưới đây không có sự tham gia của hệ thống ngân hàng?",
    "options": [
      "A. Tín dụng thương mai.",
      "B. Tín dụng ngân hàng.",
      "C. Tín dụng nhà nước.",
      "D. Cho vay thế chấp."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Tín dụng thương mai.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 270,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Hình thức tín dụng thể hiện mối quan hệ giữa nhà nước với các chủ thể khác của nền kinh tế là nội dung của dịch vụ tín dụng nào dưới đây?",
    "options": [
      "A. Tín dụng thương mại.",
      "B. Tín dụng doanh nghiệp.",
      "C. Tín dụng tiêu dùng.",
      "D. Tín dụng nhà nước."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Tín dụng nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 271,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Người vay tham gia mua hàng hóa trả góp của doanh nghiệp liên kết với công ty tài chính thuộc dịch vụ tín dụng nào sau đây?",
    "options": [
      "A. Tín dụng ngân hàng.",
      "B. Tín dụng tiêu dùng",
      "C. Tín dụng nhà nước.",
      "D. Tín dụng thương mại."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Tín dụng tiêu dùng” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 272,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Một trong những mục đích của tín dụng nhà nước đó là không vì",
    "options": [
      "A. mục đích hỗ trợ.",
      "B. phát triển kinh tế.",
      "C. mục đích kinh doanh.",
      "D. mục đích lợi nhuận."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “mục đích lợi nhuận.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 273,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Công trái xây dựng Tổ quốc là một trong những loại hình tín dụng thuộc",
    "options": [
      "A. tín dụng nhà nước.",
      "B. tiết kiệm thương mại.",
      "C. tín dụng doanh nghiệp",
      "D. tiết kiệm tiêu dùng."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “tín dụng nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 274,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Đối tượng đi vay của tín dụng nhà nước không bao hàm tác nhân nào dưới đây?",
    "options": [
      "A. doanh nghiệp.",
      "B. người dân.",
      "C. nhà nước.",
      "D. người nước ngoài."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 275,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Quan hệ tín dụng giữa nhà nước với các chủ thể kinh tế được gọi là hình thức tín dụng",
    "options": [
      "A. tiêu dùng.",
      "B. doanh nghiệp.",
      "C. nhà nước.",
      "D. cá nhân."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 276,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Đặc điểm nào sau đây của ngân hàng chính sách xã hội khác với các ngân hàng thương mại khác?",
    "options": [
      "A. Thủ tục đơn giản, lãi suất cao.",
      "B. Được thỏa thuận thời hạn trả nợ.",
      "C. Là hình thức dịch vụ tín dụng.",
      "D. Không vì mục đích lợi nhuận."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Không vì mục đích lợi nhuận.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 277,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Trong tín dụng thương mại, thì người bán chịu hàng hóa được gọi là người",
    "options": [
      "A. cầm cố.",
      "B. cho vay.",
      "C. siết nợ",
      "D. đi vay."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “cho vay.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 278,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Với loại hình tín dụng nhà nước, nhà nước cung cấp dịch vụ tín dụng cho các chủ thể của nền kinh tế thông qua việc",
    "options": [
      "A. đầu tư mua vàng tích trữ.",
      "B. hỗ trợ lãi xuất đầu tư.",
      "C. phát hành thẻ tiêu dùng.",
      "D. cấp tiền không thu hồi."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “hỗ trợ lãi xuất đầu tư.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 279,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Một trong những đặc điểm của tín dụng nhà nước đó là được nhà nước",
    "options": [
      "A. hỗ trợ hồ sơ thủ tục.",
      "B. hỗ trợ khi phá sản.",
      "C. đảm bảo khả năng thanh toán.",
      "D. hỗ trợ lãi suất tiền gửi."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “đảm bảo khả năng thanh toán.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 280,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Hình thức tín dụng trong đó hàng tháng người vay phải trả lãi và một phần số nợ gốc là loại hình tín dụng nào dưới đây?",
    "options": [
      "A. Cho vay thế chấp.",
      "B. Trái phiếu doanh nghiệp.",
      "C. Cho vay tín chấp.",
      "D. Cho vay trả góp."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Cho vay trả góp.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 281,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Hình thức tín dụng cho vay từ ngân hàng chính sách xã hội thuộc dịch vụ tín dụng nào sau đây?",
    "options": [
      "A. Tín dụng nhà nước.",
      "B. Tín dụng ngân hàng.",
      "C. Tín dụng tiêu dùng.",
      "D. Tín dụng thương mại."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Tín dụng nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 282,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Trong tín dụng thương mại, thì người mua chịu hàng hóa được gọi là người",
    "options": [
      "A. cho vay.",
      "B. cầm cố.",
      "C. đi vay.",
      "D. siết nợ."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “đi vay.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 283,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Dịch vụ tín dụng được thực hiện bằng hình thức mua bán chịu giữa các doanh nghiệp thuộc loại tín dụng nào sau đây?",
    "options": [
      "A. Tín dụng nhà nước.",
      "B. Tín dụng tiêu dùng.",
      "C. Tín dụng thương mại.",
      "D. Tín dụng ngân hàng."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Tín dụng thương mại.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 284,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Một trong những đặc điểm của hình thức tín dụng cho vay tín chấp là người vay không cần tài sản đảm bảo, việc cho vạy chủ yếu dựa vào",
    "options": [
      "A. thu nhập của người vay.",
      "B. uy tín người vay",
      "C. địa vị xã hội của người vay.",
      "D. quyền lực người vay."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “uy tín người vay” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 285,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Một trong những hình thức của tín dụng ngân hàng là",
    "options": [
      "A. cho vay trả góp.",
      "B. trái phiếu chính phủ.",
      "C. công trái xây dựng tổ quốc.",
      "D. trái phiếu doanh nghiệp."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “cho vay trả góp.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 286,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Một trong những hình thức của tín dụng nhà nước là",
    "options": [
      "A. cho vay trả góp.",
      "B. trái phiếu chính phủ.",
      "C. cho vay tín chấp.",
      "D. thẻ tín dụng."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “trái phiếu chính phủ.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 287,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Hình thức tín dụng nào dưới đây không phải là tín dụng ngân hàng?",
    "options": [
      "A. Cho vay tín chấp.",
      "B. Cho vay trả góp.",
      "C. Công trái nhà nước.",
      "D. Cho vay thế chấp."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Công trái nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 288,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Khi lựa chọn dịch vụ tín dụng ngân hàng, chủ thể cho vay và chủ thể đi vay dựa trên nguyên tắc",
    "options": [
      "A. quyền lực.",
      "B. thỏa thuận.",
      "C. gián tiếp.",
      "D. ủy quyền."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “thỏa thuận.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 289,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Hình thức phát hành trái phiếu chính phủ thuộc dịch vụ tín dụng nào sau đây?",
    "options": [
      "A. Tín dụng thương mại.",
      "B. Tín dụng nhà nước.",
      "C. Tín dụng ngân hàng.",
      "D. Tín dụng tiêu dùng."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Tín dụng nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 290,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Một trong những căn cứ quan trọng để thực hiện hình thức tín dụng cho vay tín chấp là dựa vào",
    "options": [
      "A. uy tín của chủ thể đi vay.",
      "B. tiềm lực của chủ thể cho vay.",
      "C. quan hệ của chủ thể cho vay.",
      "D. mong muốn của người đi vay."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “uy tín của chủ thể đi vay.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 291,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Mua bán trả chậm hàng hóa là một trong những hình thức của tín dụng",
    "options": [
      "A. tiêu dùng.",
      "B. tư nhân.",
      "C. nhà nước.",
      "D. thương mại."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “thương mại.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 292,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Một trong những đặc điểm của tín dụng nhà nước đó là được nhà nước",
    "options": [
      "A. hỗ trợ lãi suất vay.",
      "B. đảm bảo không mất tiền lãi.",
      "C. miễn phí lãi suất.",
      "D. đảm bảo khả năng thanh toán."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “đảm bảo khả năng thanh toán.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 293,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Hình thức cho vay đòi hỏi người vay phải có tài sản thế chấp có giá trị tương đương với lượng vốn cho vay là hình thức tín dụng nào dưới đây?",
    "options": [
      "A. Cho vay thế chấp.",
      "B. Cho vay tín chấp.",
      "C. Tín dụng đen.",
      "D. Cho vay trả góp."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Cho vay thế chấp.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 294,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Một trong những hạn chế khi thực hiện hình thức tín dụng cho vay tín chấp là",
    "options": [
      "A. thủ tục rườm rà.",
      "B. số tiền vay thường ít.",
      "C. phải đặt cọc tài sản.",
      "D. phải chứng minh tài sản."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “số tiền vay thường ít.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 295,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Mua bán chịu hàng hóa là một trong những hình thức của tín dụng",
    "options": [
      "A. doanh nghiệp.",
      "B. ngân hàng.",
      "C. thương mại.",
      "D. nhà nước"
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “thương mại.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 296,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Trái phiếu chính phủ là một trong những loại hình tín dụng thuộc",
    "options": [
      "A. tín dụng thương mại.",
      "B. tín dụng nhà nước.",
      "C. tín dụng tiêu dùng.",
      "D. tín dụng doanh nghiệp"
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “tín dụng nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 297,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Hình thức cho vay trong đó ngân hàng cùng người vay xác định và thỏa thuận số lãi vốn vay phải trả cộng với số nợ gốc được chia ra để trả nợ theo nhiều kỳ hạn trong thời gian vay là hình thức tín dụng nào dưới đây?",
    "options": [
      "A. Ủy nhiệm chi.",
      "B. Cho vay tín chấp.",
      "C. Cho vay thế chấp.",
      "D. Cho vay trả góp."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Cho vay trả góp.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 298,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Nội dung nào dưới đây không phải là đặc điểm của tín dụng tiêu dùng?",
    "options": [
      "A. Người vay là cá nhân, hộ gia đình.",
      "B. Số tiền được vay thường không lớn.",
      "C. Bao gồm cả tiêu dùng của doanh nghiệp.",
      "D. Mục đích vay để tiêu dùng."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Số tiền được vay thường không lớn.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 299,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Để sử dụng dịch vụ tín dụng một cách có trách nhiệm, cần",
    "options": [
      "A. vay vốn ở ngân hàng này để trả nợ ở ngân hàng khác.",
      "B. thanh toán số tiền nợ và khoản tiền lãi đúng hạn.",
      "C. chỉ trả lãi đúng hạn, số tiền gốc ban đầu trả sau.",
      "D. sử dụng tiền mặt cho các hoạt động chi tiêu."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “thanh toán số tiền nợ và khoản tiền lãi đúng hạn.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 300,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Quan hệ tín dụng giữa nhà nước với các tổ chức nước ngoài gọi là hình thức tín dụng",
    "options": [
      "A. doanh nghiệp.",
      "B. tiêu dùng.",
      "C. nhà nước.",
      "D. cá nhân."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “nhà nước.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 301,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Dịch vụ cho vay trả góp của công ty tài chính là một trong những hình thức của tín dụng",
    "options": [
      "A. tiêu dùng",
      "B. ngân hàng.",
      "C. nhà nước.",
      "D. doanh nghiệp."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “tiêu dùng” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 302,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Quan hệ tín dụng giữa các chủ thể sản xuất kinh doanh thông qua các hình thức như mua bán chịu hàng hóa, trả góp hoặc trả chậm là hình thức tín dụng",
    "options": [
      "A. doanh nghiệp.",
      "B. cá nhân.",
      "C. nhà nước.",
      "D. thương mại."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “thương mại.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 303,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Hình thức cho vay nào đòi hỏi người vay phải có tài sản đảm bảo có giá trị tương đương với số vốn vay?",
    "options": [
      "A. Vay thế chấp.",
      "B. Vay tín chấp.",
      "C. Vay thấu chi.",
      "D. Vay trả góp."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Vay thế chấp.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 304,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Một trong những ưu điểm khi thực hiện hình thức tín dụng cho vay tín chấp là",
    "options": [
      "A. quy trình vay phức tạp.",
      "B. hồ sơ trải qua nhiều khâu.",
      "C. thủ tục đơn giản.",
      "D. số tiền được vay rất lớn."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “thủ tục đơn giản.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 305,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Khi vay ngân hàng người vay cần phải có tài sản đảm bảo khi vay là tín dụng ngân hàng thuộc hình thức nào?",
    "options": [
      "A. Vay thế chấp.",
      "B. Vay trả góp.",
      "C. Vay tín chấp.",
      "D. Vay thấu chi."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Vay thế chấp.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 306,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Hình thức cho vay nào mà người vay có thể trả nợ gốc và lãi trong nhiều đợt?",
    "options": [
      "A. Vay tín chấp.",
      "B. Vay thế chấp.",
      "C. Vay trả góp.",
      "D. Vay thấu chi."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Vay trả góp.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 307,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Với hình thức tín dụng tiêu dùng, người cho vay là",
    "options": [
      "A. mọi tổ chức xã hội",
      "B. các tổ chức đoàn thể.",
      "C. tổ chức tín dụng.",
      "D. cá nhân có thu nhập."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “tổ chức tín dụng.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 308,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Hình thức tín dụng nào dưới đây có đối tượng cho vay là hàng hóa?",
    "options": [
      "A. Tín dụng nhà nước.",
      "B. Tín dụng thương mại.",
      "C. Cho vạy trả góp.",
      "D. Tín dụng ngân hàng."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Tín dụng thương mại.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 309,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Nội dung nào dưới đây không phải là đặc điểm của tín dụng nhà nước?",
    "options": [
      "A. Theo kế hoạch, chủ trương của Nhà nước.",
      "B. Cho vay với lãi suất ưu đãi.",
      "C. Chủ thể cung ứng vốn để cấp tín dụng là Nhà nước.",
      "D. Người được cấp vốn tín dụng nhà nước không phải hoàn trả."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Người được cấp vốn tín dụng nhà nước không phải hoàn trả.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 310,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Việc phát hành thẻ tín dụng, gắn liền với hình thức tín dụng nào dưới đây?",
    "options": [
      "A. ngân hàng.",
      "B. nhà nước.",
      "C. doanh nghiệp.",
      "D. tiêu dùng"
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “tiêu dùng” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 311,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Tín dụng thương mại là quan hệ tín dụng giữa các chủ thể nào sau đây?",
    "options": [
      "A. Doanh nghiệp với Nhà nước.",
      "B. Ngân hàng với Nhà nước.",
      "C. Doanh nghiệp với ngân hàng.",
      "D. Doanh nghiệp với doanh nghiệp."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Doanh nghiệp với doanh nghiệp.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 312,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Nội dung nào dưới đây không thể hiện đặc điểm của tín dụng thương mại?",
    "options": [
      "A. Chủ thể cho vay là doanh nghiệp.",
      "B. Chủ thể đi vay là doanh nghiệp.",
      "C. Thanh toán khoản vay cũng bằng hàng hoá.",
      "D. Đối tượng cho vay là hàng hoá."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Thanh toán khoản vay cũng bằng hàng hoá.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 313,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Nguyên tắc hoạt động cơ bản của tín dụng nhà nước đó là không vì",
    "options": [
      "A. mục đích vay tiền.",
      "B. lợi ích của người gửi.",
      "C. mục đích lợi nhuận.",
      "D. mục tiêu ổn định kinh tế."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “mục đích lợi nhuận.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 314,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Hình thức bán chịu trả góp là một hình thức của tín dụng",
    "options": [
      "A. tiêu dùng",
      "B. ngân hàng.",
      "C. doanh nghiệp.",
      "D. nhà nước."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “tiêu dùng” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 315,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "biet",
    "question": "Hình thức tín dụng nào dưới đây có đối tượng huy động là hàng hóa?",
    "options": [
      "A. Cho vạy trả góp.",
      "B. Tín dụng nhà nước.",
      "C. Tín dụng thương mại.",
      "D. tín dụng ngân hàng."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Tín dụng thương mại.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 316,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Chị H vay tiền của ngân hàng X 20 triệu đồng để mua xe. Hàng tháng H phải trả một phần nợ gốc và lãi cho ngân hàng. H đã tham gia dịch vụ tín dụng ngân hàng nào sau đây?",
    "options": [
      "A. Vay thế chấp.",
      "B. Vay tín chấp.",
      "C. Vay thấu chi.",
      "D. Vay trả góp."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Vay trả góp.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 317,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Chị M cán bộ xã Z muốn vay tín dụng ngân hàng nhưng không có tài sản thế chấp. Nếu lịch sử tín dụng tốt, chị M có thể tham gia vay dịch vụ tín dụng nào?",
    "options": [
      "A. Vay tín chấp",
      "B. Vay trả góp.",
      "C. Vay thế chấp.",
      "D. Vay thấu chi."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Vay tín chấp” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 318,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Bạn M dùng tiền nhàn rỗi mua trái phiếu chính phủ của Nhà nước. Trong trường hợp này chủ thể cho vay là ai?",
    "options": [
      "A. Là Ngân hàng Nhà nước.",
      "B. Là Ngân hàng chính sách xã hội.",
      "C. Là Nhà nước.",
      "D. Là bạn M."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Là bạn M.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 319,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Anh H vay trả góp ngân hàng K. Hàng tháng anh H phải trả cho ngân hàng K những loại tiền nào sau đây?",
    "options": [
      "A. Trả nợ gốc và không trả lãi.",
      "B. Một phần nợ gốc và lãi.",
      "C. Một phần nợ gốc và một phần lãi.",
      "D. Một phần lãi và tất cả nợ gốc."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Một phần nợ gốc và lãi.” (theo Hướng dẫn ôn tập KTCK I — Bài 9)."
  },
  {
    "id": 320,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Hình thức tín dụng nào được đề cập trong thông tin trên?",
    "options": [
      "A. Vay thế chấp.",
      "B. Vay trả góp.",
      "C. Vay tín chấp.",
      "D. Vay thấu chi."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Vay thế chấp.” (theo Hướng dẫn ôn tập KTCK I — Bài 9).",
    "excerpt": "Ông H cầm cố tài sản tại Ngân hàng X. Đến hạn trả nợ, ông không thực hiện được nghĩa vụ hoàn trả số tiền vay. Trong hợp đồng cam kết không có thoả thuận về cách xử lý tài sản cầm cố. Ông H cho rằng tài sản cầm cố đó vẫn thuộc về mình nên đã đem bán."
  },
  {
    "id": 321,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Ông H đã thực hiện không đúng nội dung nào dưới đây trong hợp đồng với ngân hàng?",
    "options": [
      "A. Quyền.",
      "B. Nghĩa vụ.",
      "C. Trách nhiệm pháp lý.",
      "D. Trách nhiệm góp vốn."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Nghĩa vụ.” (theo Hướng dẫn ôn tập KTCK I — Bài 9).",
    "excerpt": "Ông H cầm cố tài sản tại Ngân hàng X. Đến hạn trả nợ, ông không thực hiện được nghĩa vụ hoàn trả số tiền vay. Trong hợp đồng cam kết không có thoả thuận về cách xử lý tài sản cầm cố. Ông H cho rằng tài sản cầm cố đó vẫn thuộc về mình nên đã đem bán."
  },
  {
    "id": 322,
    "topic": "cd5",
    "bai": "Bài 9",
    "level": "vd",
    "question": "Vì ông H không thực hiện đúng thỏa thuận trả nợ và cố tính đem bán tài sản đã thế chấp nên Ngân hàng X có quyền",
    "options": [
      "A. xử lý tài sản cầm cố.",
      "B. khởi kiện ra tòa án.",
      "C. xóa nợ cho ông H.",
      "D. thuê xã hội đen đòi nợ."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “khởi kiện ra tòa án.” (theo Hướng dẫn ôn tập KTCK I — Bài 9).",
    "excerpt": "Ông H cầm cố tài sản tại Ngân hàng X. Đến hạn trả nợ, ông không thực hiện được nghĩa vụ hoàn trả số tiền vay. Trong hợp đồng cam kết không có thoả thuận về cách xử lý tài sản cầm cố. Ông H cho rằng tài sản cầm cố đó vẫn thuộc về mình nên đã đem bán."
  },
  {
    "id": 323,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "vd",
    "question": "Việc không xây dựng và thực hiện kế hoạch tài chính sẽ khiến mỗi người",
    "options": [
      "A. được người khác tôn trọng.",
      "B. duy trì tài chính lành mạnh.",
      "C. chi tiêu hoang phí và không kiểm soát",
      "D. chủ động tính toán chi tiêu"
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “chi tiêu hoang phí và không kiểm soát” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 324,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Toàn bộ những vấn đề liên quan đến thu nhập, chi tiêu, tiết kiệm, đầu tư…của mỗi người được gọi là",
    "options": [
      "A. tài chính doanh nghiệp.",
      "B. tài chính gia đình.",
      "C. tài chính thương mại.",
      "D. tài chính cá nhân."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “tài chính cá nhân.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 325,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Bản kế hoạch thu chi giúp quản lí tiền bạc của cá nhân bao gồm các quyết định về hoạt động tài chính như thu nhập, chi tiêu, tiết kiệm, đầu tư,... để thực hiện những mục tiêu tài chính của cá nhân được gọi là",
    "options": [
      "A. Kế hoạch tài chính gia đình.",
      "B. Kế hoạch tài chính doanh nghiệp.",
      "C. Kế hoạch tài chính cá nhân",
      "D. Kế hoạch phân bổ ngân sách."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Kế hoạch tài chính cá nhân” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 326,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "vd",
    "question": "Nội dung nào sau đây không phải đặc điểm của kế hoạch tài chính cá nhân dài hạn?",
    "options": [
      "A. Thực hiện mục tiêu ngắn hạn và trung hạn.",
      "B. Mục tiêu thường là khoản tiền lớn.",
      "C. Thời gian thực hiện dưới 6 tháng.",
      "D. Thời gian thực hiện trên 6 tháng."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Thời gian thực hiện dưới 6 tháng.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 327,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "vd",
    "question": "Lập kế hoạch tài chính để xây dựng nguồn tiền tiết kiệm không bao gồm khoản thu nào sau đây?",
    "options": [
      "A. Tiền lương.",
      "B. Tiền làm thêm.",
      "C. Tiền được chu cấp.",
      "D. Tiền vay nợ."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Tiền vay nợ.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 328,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Mục tiêu kế hoạch tài chính ngắn hạn giải quyết lượng tiền tiết kiệm thường là:",
    "options": [
      "A. một khoản tiền lớn.",
      "B. một khoản tiền nhỏ.",
      "C. nhiều khoản tiền lớn.",
      "D. một khoản tiền rất lớn."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “một khoản tiền nhỏ.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 329,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Bản kế hoạch về thu chi ngân sách nhằm thực hiện một mục tiêu tài chính trong một thời gian từ 3 đến 6 tháng được gọi là",
    "options": [
      "A. Kế hoạch tài chính cá nhân vô thời hạn.",
      "B. Kế hoạch tài chính cá nhân ngắn hạn.",
      "C. Kế hoạch tài chính cá nhân trung hạn.",
      "D. Kế hoạch tài chính cá nhân dài hạn."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Kế hoạch tài chính cá nhân trung hạn.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 330,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Khi thực hiện theo dõi và kiểm soát thu chi, cá nhân cần phải:",
    "options": [
      "A. Chỉ xác định khoản tiết kiệm.",
      "B. Tách khoản chi thiết yếu và không thiết yếu.",
      "C. Chỉ xác định khoản chi không thiết yếu.",
      "D. Chỉ xác định khoản chi thiết yếu."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Tách khoản chi thiết yếu và không thiết yếu.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 331,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Kế hoạch tài chính cá nhân ngắn hạn thường gắn với khoảng thời gian là",
    "options": [
      "A. dưới 12 tháng.",
      "B. dưới 3 tháng.",
      "C. dưới 10 tháng.",
      "D. dưới 26 tháng."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “dưới 3 tháng.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 332,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Cá nhân muốn tiết kiệm một khoản tiền trong vòng 2 tháng nên lựa chọn loại kế hoạch tài chính nào sau đây?",
    "options": [
      "A. Kế hoạch dài hạn.",
      "B. Kế hoạch trung hạn.",
      "C. Kế hoạch vô thời hạn.",
      "D. Kế hoạch ngắn hạn."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Kế hoạch ngắn hạn.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 333,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Để phân loại kế hoạch tài chính cá nhân cần dựa vào đặc điểm nào sau đây?",
    "options": [
      "A. Mục đích thực hiện kế hoạch.",
      "B. Số tiền thực hiện kế hoạch.",
      "C. Chủ thể thực hiện kế hoạch.",
      "D. Thời gian thực hiện kế hoạch."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Thời gian thực hiện kế hoạch.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 334,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "vd",
    "question": "Khi cá nhân chi tiêu quá mức quy định theo kế hoạch, khi điều chỉnh không được cắt giảm khoản chi nào sau đây?",
    "options": [
      "A. Khoản chi thiết yếu.",
      "B. Khoản chi không thiết yếu.",
      "C. Khoản chi donate cho idol.",
      "D. Khoản chi nạp thẻ game Free Fire."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Khoản chi thiết yếu.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 335,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Xét về mối quan hệ thì kế hoạch tài chính cá nhân ngắn hạn là cơ sở để thực hiện kế hoạch tài chính",
    "options": [
      "A. công cộng.",
      "B. dài hạn.",
      "C. vô hạn.",
      "D. tập thể."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “dài hạn.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 336,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Cá nhân lập tài chính thu, chi và tiết kiệm đối với khoản tiền lớn trong thời gian dài nên chọn loại kế hoạch tài chính nào sau đây?",
    "options": [
      "A. Kế hoạch ngắn hạn.",
      "B. Kế hoạch dài hạn.",
      "C. Kế hoạch trung hạn.",
      "D. Kế hoạch vô thời hạn."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Kế hoạch dài hạn.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 337,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Kế hoạch tài chính cá nhân trung hạn thường gắn với khoảng thời gian là",
    "options": [
      "A. từ 3 đến 6 tháng.",
      "B. từ 1 đến 2 tháng.",
      "C. từ 10 đến 24 tháng.",
      "D. từ 24 đến 48 tháng."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “từ 3 đến 6 tháng.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 338,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Tầm quan trọng của việc kiểm soát tài chính cá nhân là gì?",
    "options": [
      "A. Giúp cá nhân sử dụng tiền hiệu quả.",
      "B. Giúp cá nhân đầu cơ tích trữ.",
      "C. Giúp cá nhân hưởng thụ cuộc sống.",
      "D. Giúp cá nhân gây quỹ từ thiện."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Giúp cá nhân sử dụng tiền hiệu quả.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 339,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Một trong những đặc điểm của kế hoạch tài chính cá nhân ngắn hạn là",
    "options": [
      "A. có kế hoạch thực hiện lâu dài.",
      "B. thực hiện trong thời gian dài.",
      "C. gắn với một số tiền lớn.",
      "D. gắn với một số tiền nhỏ."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “gắn với một số tiền nhỏ.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 340,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Cá nhân muốn tiết kiệm một khoản tiền trong vòng 5 tháng nên lựa chọn loại kế hoạch tài chính nào sau đây?",
    "options": [
      "A. Kế hoạch dài hạn.",
      "B. Kế hoạch vô thời hạn.",
      "C. Kế hoạch trung hạn.",
      "D. Kế hoạch ngắn hạn."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Kế hoạch trung hạn.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 341,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Bản kế hoạch về thu chi ngân sách nhằm thực hiện một mục tiêu tài chính trong một thời gian từ 6 tháng trở lên được gọi là",
    "options": [
      "A. Kế hoạch tài chính cá nhân dài hạn.",
      "B. Kế hoạch tài chính cá nhân vô thời hạn.",
      "C. Kế hoạch tài chính cá nhân ngắn hạn.",
      "D. Kế hoạch tài chính cá nhân trung hạn."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Kế hoạch tài chính cá nhân dài hạn.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 342,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "vd",
    "question": "Cá nhân không thể hiện tốt kỹ năng lập và thực hiện kế hoạch tài chính cá nhân khi thực hiện hành vi nào dưới đây?",
    "options": [
      "A. Xây dựng kế hoạch chi tiêu cụ thể.",
      "B. Cân nhắc cụ thể các khoản chi tiêu.",
      "C. Tự do tiêu tiền trong thẻ của bố mẹ.",
      "D. Tính toán những khoản cần thiết để tiêu dùng."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Tự do tiêu tiền trong thẻ của bố mẹ.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 343,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Vì sao phải lập kế hoạch tài chính cá nhân?",
    "options": [
      "A. Để đầu cơ tích trữ, chờ đến khi tiến lên giá thì tuồn ra ngoài thị trường.",
      "B. Để sử dụng tiền một cách hưởng thụ và phóng khoáng.",
      "C. Để đầu tư sinh lời và sử dụng nguồn tiền cá nhân một cách hiệu quả.",
      "D. Để thúc đẩy sự tăng trưởng kinh tế của đất nước."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Để đầu tư sinh lời và sử dụng nguồn tiền cá nhân một cách hiệu quả.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 344,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Tầm quan trọng của việc kiểm soát tài chính cá nhân là gì?",
    "options": [
      "A. Giúp cá nhân hưởng thụ cuộc sống.",
      "B. Giúp cá nhân sử dụng tiền hiệu quả.",
      "C. Giúp cá nhân gây quỹ từ thiện.",
      "D. Giúp cá nhân đầu cơ tích trữ."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Giúp cá nhân sử dụng tiền hiệu quả.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 345,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Việc làm nào dưới đây thể hiện cá nhân có kỹ năng lập và thực hiện kế hoạch tài chính cá nhân?",
    "options": [
      "A. Ghi chép cụ thể các khoản cần chi tiêu.",
      "B. Tiêu đến đâu thì lo đến đấy",
      "C. Tự do tiêu tiền sau đó xin bố mẹ.",
      "D. Sử dụng thẻ tín dụng một cách thoải mái."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Ghi chép cụ thể các khoản cần chi tiêu.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 346,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "vd",
    "question": "Nội dung nào dưới đây không liên quan đến tài chính cá nhân?",
    "options": [
      "A. thu nhập.",
      "B. Việc làm.",
      "C. Tiết kiệm.",
      "D. Chi tiêu."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Việc làm.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 347,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Cá nhân muốn tiết kiệm một khoản tiền trong vòng 2 năm nên lựa chọn loại kế hoạch tài chính nào sau đây?",
    "options": [
      "A. Kế hoạch trung hạn.",
      "B. Kế hoạch vô thời hạn.",
      "C. Kế hoạch ngắn hạn.",
      "D. Kế hoạch dài hạn."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Kế hoạch dài hạn.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 348,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "vd",
    "question": "Việc không xây dựng và thực hiện kế hoạch tài chính sẽ khiến mỗi người",
    "options": [
      "A. thực hiện được mục tiêu tài chính.",
      "B. tiết kiệm tiền bạc một cách hợp lý.",
      "C. điều chỉnh chi tiêu của bản thân.",
      "D. mất kiểm soát trong việc chi tiêu"
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “mất kiểm soát trong việc chi tiêu” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 349,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Loại kế hoạch tài chính nào sau đây đảm bảo mục tiêu khoản tiền nhỏ trong thời gian 3 đến 6 tháng?",
    "options": [
      "A. Ngắn hạn.",
      "B. Dài hạn.",
      "C. Vô thời hạn.",
      "D. Trung hạn."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Trung hạn.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 350,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Khi lập kế hoạch tài chính cá nhân, ngoài các khoản chi thiết yếu, người lập kế hoạch cần xây dựng thêm khoản chi nào sau đây?",
    "options": [
      "A. Chi phí phát sinh không xác định.",
      "B. Khoản chi đi chơi với bạn bè.",
      "C. Khoản chi đi chơi với người yêu.",
      "D. Khoản chi đóng tiền nợ môn."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “Chi phí phát sinh không xác định.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 351,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Bản kế hoạch về thu chi ngân sách nhằm thực hiện một mục tiêu tài chính trong một thời gian dưới 3 tháng được gọi là",
    "options": [
      "A. Kế hoạch tài chính cá nhân dài hạn.",
      "B. Kế hoạch tài chính cá nhân vô thời hạn.",
      "C. Kế hoạch tài chính cá nhân trung hạn.",
      "D. Kế hoạch tài chính cá nhân ngắn hạn."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Kế hoạch tài chính cá nhân ngắn hạn.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 352,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Hành động nào sau đây thể hiện là người biết kiểm soát tài chính cá nhân?",
    "options": [
      "A. Luôn mua sắm hàng hiệu trong khi khả năng tài chính không đáp ứng việc trả nợ.",
      "B. Suy nghĩ về quỹ tiết kiệm trước khi mua hàng.",
      "C. Sử dụng thẻ tín dụng một cách thoải mái.",
      "D. Mượn nợ bạn bè để mua được món đồ mình thích, từ từ tiết kiệm trả bạn sau."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Suy nghĩ về quỹ tiết kiệm trước khi mua hàng.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 353,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Để lập được kế hoạch tài chính cá nhân, cần lưu ý điều gì?",
    "options": [
      "A. Tư duy hệ thống và có tầm nhìn xa.",
      "B. Khả năng trả nợ của bản thân.",
      "C. Uy tín và khả nàng sử dụng tiền của cá nhân.",
      "D. Loại kế hoạch tài chính và mục tiêu tài chính cá nhân tương ứng."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Loại kế hoạch tài chính và mục tiêu tài chính cá nhân tương ứng.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 354,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Khi thực hiện thu chi, nếu cá nhân chi vượt mức quy định thì cá nhân cần phải làm gì?",
    "options": [
      "A. Xin tiền ba mẹ bù vào.",
      "B. Cắt giảm các khoản chi không thiết yếu.",
      "C. Cắt giảm các khoản chi thiết yếu.",
      "D. Ghi nợ, kế hoạch tài chính lần sau bù lại."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Cắt giảm các khoản chi không thiết yếu.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 355,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Có mấy loại kế hoạch tài chính cá nhân?",
    "options": [
      "A. 5",
      "B. 6",
      "C. 3",
      "D. 4"
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “3” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 356,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "vd",
    "question": "Việc làm nào dưới đây thể hiện công dân biết lập kế hoạch tài chính cá nhân?",
    "options": [
      "A. Chi tiêu theo sở thích.",
      "B. tự do tiêu sài phung phí.",
      "C. tính toán và cân đối chi tiêu.",
      "D. chi tiêu không có kế hoạch."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “tính toán và cân đối chi tiêu.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 357,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "vd",
    "question": "Để kế hoạch tài chính không bị thâm hụt người lập kế hoạch cần phải làm gì?",
    "options": [
      "A. Không xây dựng khoản tiết kiệm",
      "B. Tích cực thu, giảm chi.",
      "C. Thiết lập quy tắc thu, chi hợp lý.",
      "D. Luôn thu, không chi."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Thiết lập quy tắc thu, chi hợp lý.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 358,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "vd",
    "question": "Kế hoạch tài chính cá nhân không gắn liền với hoạt động nào dưới đây?",
    "options": [
      "A. Hoạt động tiết kiệm.",
      "B. Hoạt động nghệ thuật.",
      "C. Hoạt động thu nhập.",
      "D. Hoạt động chi tiêu."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “Hoạt động nghệ thuật.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 359,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Việc làm nào dưới đây thể hiện cá nhân có kỹ năng lập và thực hiện kế hoạch tài chính cá nhân?",
    "options": [
      "A. Vay tín dụng đen để trả vào nhưng khoản còn nợ",
      "B. Luôn mua sắm những gì mình thích dù ko có tiền.",
      "C. Xây dựng dự toán chi tiêu trong tháng.",
      "D. Mượn bạn bè mua cái mình thích rồi tính sau."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Xây dựng dự toán chi tiêu trong tháng.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 360,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Kế hoạch tài chính cá nhân của mỗi cá nhân luôn luôn gắn với một",
    "options": [
      "A. mối quan hệ đa chiều",
      "B. giai đoạn thời gian.",
      "C. thủ tục phức tạp.",
      "D. người có địa vị."
    ],
    "answer": "B",
    "explanation": "Đáp án đúng là “giai đoạn thời gian.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 361,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "biet",
    "question": "Kế hoạch tài chính cá nhân dài hạn thường gắn với khoảng thời gian là",
    "options": [
      "A. từ 6 tháng trở lên.",
      "B. từ 2 tháng trở lên.",
      "C. từ 1 tháng trở lên.",
      "D. không xác định."
    ],
    "answer": "A",
    "explanation": "Đáp án đúng là “từ 6 tháng trở lên.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 362,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "vd",
    "question": "Khi xây dựng kế hoạch tài chính cá nhân, M đã dành toàn bộ các khoản thu nhập mà mình có được để tiết kiệm với mong muốn kế hoạch tiết kiệm của mình sẽ nhanh chóng hoàn thành. Trong trường hợp này, kế hoạch của M thiếu nội dung gì?",
    "options": [
      "A. Các khoản chi không thiết yếu.",
      "B. Các khoản thu nhập tăng thêm.",
      "C. Các khoản thu nhập thường xuyên.",
      "D. Các khoản chi tiêu thiết yếu."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Các khoản chi tiêu thiết yếu.” (theo Hướng dẫn ôn tập KTCK I — Bài 10)."
  },
  {
    "id": 363,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "vd",
    "question": "Kế hoạch tài chính cá nhân của bạn M thuộc loại kế hoạch nào dưới đây?",
    "options": [
      "A. Ngắn hạn.",
      "B. Vô thời hạn.",
      "C. Trung hạn.",
      "D. Dài hạn."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Dài hạn.” (theo Hướng dẫn ôn tập KTCK I — Bài 10).",
    "excerpt": "Bước vào học kỳ 2 lớp 10, với mục đích tiết kiệm một khoản tiền để tham dự khóa học tiếng anh trực tuyến, bạn M đã xây dựng kế hoạch tài chính cá nhân với thời gian là từ 6-8 tháng để khi vào lớp 11 bạn có thể đăng ký tham dự. Để thực hiện kế hoạch này, bạn M đã vạch rõ các khoản thu, chi cụ thể, thời gian thực hiện. Tuy nhiên, khi thực hiện do thiếu tính quyết đoán, M thường xuyên thực hiện không đúng kế hoạch đã đề ra."
  },
  {
    "id": 364,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "vd",
    "question": "Bạn M đã vi phạm nội dung nào sau đây của kế hoạch tài chính cá nhân?",
    "options": [
      "A. Xác định mục tiêu tài chính.",
      "B. Thiết lập quy tắc thu chi cá nhân.",
      "C. Theo dõi thu chi cá nhân.",
      "D. Tuân thủ kế hoạch tài chính."
    ],
    "answer": "D",
    "explanation": "Đáp án đúng là “Tuân thủ kế hoạch tài chính.” (theo Hướng dẫn ôn tập KTCK I — Bài 10).",
    "excerpt": "Bước vào học kỳ 2 lớp 10, với mục đích tiết kiệm một khoản tiền để tham dự khóa học tiếng anh trực tuyến, bạn M đã xây dựng kế hoạch tài chính cá nhân với thời gian là từ 6-8 tháng để khi vào lớp 11 bạn có thể đăng ký tham dự. Để thực hiện kế hoạch này, bạn M đã vạch rõ các khoản thu, chi cụ thể, thời gian thực hiện. Tuy nhiên, khi thực hiện do thiếu tính quyết đoán, M thường xuyên thực hiện không đúng kế hoạch đã đề ra."
  },
  {
    "id": 365,
    "topic": "cd6",
    "bai": "Bài 10",
    "level": "vd",
    "question": "Việc làm nào dưới đây sẽ giúp M có thể hoàn thành được kế hoạch tài chính cá nhân đã lập ra?",
    "options": [
      "A. Xác định mục tiêu đề ra.",
      "B. Chỉ rõ thời gian thực hiện.",
      "C. Quyết tâm thực hiện kế hoạch.",
      "D. Phân chia các khoản thu chi."
    ],
    "answer": "C",
    "explanation": "Đáp án đúng là “Quyết tâm thực hiện kế hoạch.” (theo Hướng dẫn ôn tập KTCK I — Bài 10).",
    "excerpt": "Bước vào học kỳ 2 lớp 10, với mục đích tiết kiệm một khoản tiền để tham dự khóa học tiếng anh trực tuyến, bạn M đã xây dựng kế hoạch tài chính cá nhân với thời gian là từ 6-8 tháng để khi vào lớp 11 bạn có thể đăng ký tham dự. Để thực hiện kế hoạch này, bạn M đã vạch rõ các khoản thu, chi cụ thể, thời gian thực hiện. Tuy nhiên, khi thực hiện do thiếu tính quyết đoán, M thường xuyên thực hiện không đúng kế hoạch đã đề ra."
  }
];

// ========== PHẦN II: TRẮC NGHIỆM ĐÚNG / SAI (10 câu = 40 ý) ==========
const TF_QUESTIONS = [
  {
    "id": 1,
    "topic": "cd1",
    "bai": "Bài 1",
    "context": "Đọc thông tin sau đây (Bài 1) và chọn Đúng hoặc Sai cho mỗi ý a, b, c, d:",
    "excerpt": "Công nghệ sản xuất sản phẩm âm nhạc là một quy trình khép kín, bao gồm nhiều công đoạn được gắn kết với nhau. Thông qua các nền tảng số, hạ tầng số, những sản phẩm âm nhạc có giá trị nghệ thuật và tính nhân văn cao sẽ đến với công chúng, đi sâu vào đời sống tinh thần của nhân dân và đóng góp tích cực cho việc thưởng thức âm nhạc của công chúng, cũng như góp phần định hướng dư luận. Những sản phẩm âm nhạc đó giúp con người sống tốt hơn, nhân văn hơn và đóng góp cho xã hội nhiều hơn.",
    "statements": [
      {
        "key": "a",
        "text": "Hoạt động sản xuất âm nhạc là biểu hiện của hoạt động sản xuất",
        "answer": true,
        "explanation": "Đúng. Vì cũng góp phần tạo ra sản phẩm phục đáp ứng nhu cầu của con người"
      },
      {
        "key": "b",
        "text": "Những tác phẩm có giá trị nghệ thuật và nhân văn chính là thể hiện trách nhiệm xã hội của chủ thể kinh tế.",
        "answer": true,
        "explanation": "Đúng. Vì những giá trị này sẽ đóng góp quan trọng và tích cực cho đời sống xã hội"
      },
      {
        "key": "c",
        "text": "Hoạt động thưởng thức âm nhạc của công chính không phản ánh hoạt động tiêu dùng.",
        "answer": false,
        "explanation": "Sai. Vì đây cũng là biểu hiện của hoạt động tiêu dùng"
      },
      {
        "key": "d",
        "text": "Quá trình truyền tải các sản phẩm âm nhạc của nhà sản xuất thông qua các nền tảng số và hạ tầng số để đưa sản phẩm đến tay công chúng là biểu hiện của hoạt động phân phối.",
        "answer": true,
        "explanation": "Đúng. Chính là phân phối cho tiêu dùng nhưng ở dạng tinh thần"
      }
    ]
  },
  {
    "id": 2,
    "topic": "cd1",
    "bai": "Bài 2",
    "context": "Đọc thông tin sau đây (Bài 2) và chọn Đúng hoặc Sai cho mỗi ý a, b, c, d:",
    "excerpt": "Chủ Doanh nghiệp X sản xuất kinh doanh nông sản. Nắm bắt được xu hướng sử dụng sản phẩm nông sản hữu cơ của người tiêu dùng. Với sự hỗ trợ lãi xuất từ chương trình mục tiêu quốc gia mỗi xã một sản phẩm OCOP, Doanh nghiệp X đã chuyển hướng kinh doanh và không ngừng ứng dụng khoa học kỹ thuật để mở rộng sản xuất. Bên cạnh đó, doanh nghiệp rất chú trọng xây dựng chuỗi cung ứng sản phẩm thông qua các điểm bán và giới thiệu sản phẩm từ trên không gian mạng đến các điểm bán hàng bình ổn trong siêu thị. Nhờ đó hoạt động kinh doanh của doanh nghiệp đã mang lại kết quả tích cực.",
    "statements": [
      {
        "key": "a",
        "text": "Doanh nghiệp X vừa là chủ thể sản xuất vừa là chủ thể trung gian trong các hoạt động sản xuất, kinh doanh.",
        "answer": true,
        "explanation": "Đúng. Vì doanh nghiệp bên cạnh tạo ra sản phẩm còn thực hiện luôn khâu phân phối sản phẩm."
      },
      {
        "key": "b",
        "text": "Vai trò của chủ thể nhà nước thể hiện trong việc hỗ trợ bao tiêu hàng hóa cho doanh nghiệp.",
        "answer": false,
        "explanation": "Sai. Ở đây doanh nghiệp chỉ được hỗ trợ lãi xuất."
      },
      {
        "key": "c",
        "text": "Xây dựng chuỗi cung ứng sản phẩm là một hình thức hoạt động của chủ thể trung gian trong sản xuất kinh doanh.",
        "answer": true,
        "explanation": "Đúng. Chuỗi cung ứng này sẽ góp phần đưa sản phẩm đến tay người tiêu dùng."
      },
      {
        "key": "d",
        "text": "Sản xuất và tiêu thụ các sản phẩm nông sản hữu cơ là thể hiện trách nhiệm xã hội của công dân.",
        "answer": true,
        "explanation": "Đúng. Vì đây là những sản phẩm vừa an toàn với môi trường vừa góp phần bảo vệ sức khỏe người dân."
      }
    ]
  },
  {
    "id": 3,
    "topic": "cd2",
    "bai": "Bài 3",
    "context": "Đọc thông tin sau đây (Bài 3) và chọn Đúng hoặc Sai cho mỗi ý a, b, c, d:",
    "excerpt": "Nhận thấy nhu cầu của người tiêu dùng về sản phẩm dầu gội tự nhiên mà trên thị trường chưa có, Công ti hoá mĩ phẩm A vừa đưa ra thị trường loại sản phẩm dầu gội bồ kết sả chanh. Sản phẩm được người tiêu dùng đón nhận và đánh giá cao. Vì thế, công ti mở rộng thêm quy mô sản xuất và nghiên cứu đưa ra các sản phẩm mới như: bồ kết hà thủ ô, bồ kết hương nhu, bồ kết hương bưởi,… để phát triển kinh doanh",
    "statements": [
      {
        "key": "a",
        "text": "Công ty hóa mỹ phẩm A là doanh nghiệp hoạt động với tư cách là chủ thể trung gian.",
        "answer": false,
        "explanation": "Sai. Đây là chủ thể sản xuất, vì doang nghiệp trực tiếp tạo ra sản phẩm."
      },
      {
        "key": "b",
        "text": "Công ty đã vận dụng tốt chức năng của thông tin của thị trường.",
        "answer": true,
        "explanation": "Đúng. Vì từ các thông tin có được về người tiêu dùng, công ty đã chủ động điều chỉnh sản phẩm."
      },
      {
        "key": "c",
        "text": "Công ty đã vận dụng tốt chức năng điều tiết sản xuất kinh doanh.",
        "answer": true,
        "explanation": "Đúng. Vì công ty đã chủ động điều chỉnh quy mô sản xuất để phù hợp."
      },
      {
        "key": "d",
        "text": "Sản phẩm được người tiêu dùng đón nhận và đánh giá cao là thể hiện chức năng thừa nhận của thị trường.",
        "answer": true,
        "explanation": "Đúng. Vì người tiêu dùng đã chấp nhận các sản phẩm của công ty."
      }
    ]
  },
  {
    "id": 4,
    "topic": "cd2",
    "bai": "Bài 4",
    "context": "Đọc thông tin sau đây (Bài 4) và chọn Đúng hoặc Sai cho mỗi ý a, b, c, d:",
    "excerpt": "Trong những năm qua, cơ cấu sản xuất một số loại nông sản xuất khẩu chủ lực của Việt Nam thường xuyên biến động, mà nguyên nhân chính là do biến động giá cả. Sự tăng giá hồ tiêu giai đoạn 2010 - 2015 khiến nhiều hộ nông dân các tỉnh Bình Dương, Bình Phước, Đăk Lăk phá bỏ vườn cà phê, vườn điều để chuyển sang trồng hồ tiêu. Tuy nhiên, do sự cạnh tranh từ các nước khác có cùng thế mạnh trồng hồ tiêu làm thị trường xuất khẩu của Việt Nam bị thu hẹp, giá hồ tiêu giảm mạnh từ năm 2017 đến năm 2019. Nhiều hộ trồng hồ tiêu lại chuyển sang trồng các loại cây ăn quả xuất khẩu tốt, hiện có giá cao như chuối, mít, sầu riêng, bưởi,",
    "statements": [
      {
        "key": "a",
        "text": "Giá cả nông sản của Việt Nam chịu tác động rất lớn từ thị trường thế giới.",
        "answer": true,
        "explanation": "Đúng. Vì những biến động của thị trường thế giới sẽ tác động đến giá cả và nguồn cung của thị trường nông sản trong nước"
      },
      {
        "key": "b",
        "text": "Người nông dân liên tục chuyển đổi mô hình sản xuất là phù hợp với quy luật của giá cả thị trường.",
        "answer": false,
        "explanation": "Sai. Việc liên tục điều chỉnh cách thức sản xuất thể hiện tính tự phát, cục bộ không có chiến lược sản xuất cụ thể."
      },
      {
        "key": "c",
        "text": "Cơ quan nhà nước cần dự báo và đưa ra khuyến cáo kịp thời tránh người dân ồ ạt chuyển đổi cây trồng.",
        "answer": true,
        "explanation": "Đúng. Vì nếu dự báo tốt, người dân sẽ chuyển đổi phù hợp tránh tác động đến cung cầu."
      },
      {
        "key": "d",
        "text": "Việc thay đổi liên tục cơ cấu cây trồng sẽ dẫn đến lãng phí nguồn lực sản xuất.",
        "answer": true,
        "explanation": "Đúng. Vì đây là kiểu làm ăn tự phát, thiệt thòi luôn đứng về phía nông dân."
      }
    ]
  },
  {
    "id": 5,
    "topic": "cd3",
    "bai": "Bài 5",
    "context": "Đọc thông tin sau đây (Bài 5) và chọn Đúng hoặc Sai cho mỗi ý a, b, c, d:",
    "excerpt": "Báo cáo của Bộ Tài chính cho biết, giáo dục nghề nghiệp là bộ phận của hệ thống giáo dục quốc dân. Hằng năm, ngân sách nhà nước đều ưu tiên bố trí kinh phí cho lĩnh vực giáo dục đào tạo và dạy nghề đảm bảo tỷ lệ theo quy định tại Nghị quyết số 29–NQ/TW về đổi mới căn bản, toàn diện giáo dục và đào tạo, đáp ứng nhu cầu công nghiệp hóa, hiện đại hoá trong điều kiện kinh tế thị trường định hướng xã hội chủ nghĩa và hội nhập quốc tế. Cụ thể, chi thường xuyên ngân sách nhà nước cho giáo dục, đào tạo và dạy nghề năm 2019 là 244 835 tỉ đồng, bằng 24,49% tổng chi thường xuyên ngân sách nhà nước (ngân sách trung ương 28 335 tỷ đồng, ngân sách địa phương 216 500 tỷ đồng), năm 2020 là 258 750 tỷ đồng, bằng 24,49% tổng chi thường xuyên ngân sách nhà nước (ngân sách trung trong 30 250 tỷ đồng, ngân sách địa phương 228 500 tỉ đồng)",
    "statements": [
      {
        "key": "a",
        "text": "Nhà nước chi ngân sách cho giáo dục nghề nghiệp là không hợp lý.",
        "answer": false,
        "explanation": "Sai. Giáo dục nghề nghiệp là bộ phận của hệ thống giáo dục quốc dân, đáp ứng nhu cầu công nghiệp hóa, hiện đại hoá trong điều kiện kinh tế thị trường định hướng xã hội chủ nghĩa và hội nhập quốc tế."
      },
      {
        "key": "b",
        "text": "Ngân sách nhà nước góp phần đẩy nhanh quá trình hội nhập quốc tế.",
        "answer": true,
        "explanation": "Đúng. Vì thông qua việc đầu tư cho giáo dục, giúp chúng ta từng bước tiến kịp thế giới."
      },
      {
        "key": "c",
        "text": "Việc chi ngân sách cho giáo dục chiếm gần 25% tổng chi ngân sách là vi phạm Luật ngân sách nhà nước.",
        "answer": false,
        "explanation": "Sai. Việc chi ngân sách cho giáo dục vừa thế hiện tính ưu việt của chế độ, vừa thể hiện chính sách hành đầu đối với giáo dục của nhà nước ta."
      },
      {
        "key": "d",
        "text": "Việc chi phát triển giáo dục từ nguồn ngân sách nhà nước là biểu hiện của nguyên tắc không hoàn trả trực tiếp từ việc thu ngân sách của nhân dân.",
        "answer": true,
        "explanation": "Đúng. Vì qua hoạt động này góp phần phát triển giáo dục, tạo điều kiện để người dân vừa là chủ thể đóng góp vào ngân sách nhà nước vừa là đối tượng thụ hưởng ngân sách"
      }
    ]
  },
  {
    "id": 6,
    "topic": "cd3",
    "bai": "Bài 6",
    "context": "Đọc thông tin sau đây (Bài 6) và chọn Đúng hoặc Sai cho mỗi ý a, b, c, d:",
    "excerpt": "Thuế được xem là khoản thu quan trọng, ổn định lâu dài. Nguồn thu từ thuế vào ngân sách nhà nước chỉ được sử dụng để đáp ứng nhu cầu chi tiêu công của Nhà nước. Nguồn thu từ thuế một phần được sử dụng cho hoạt động của bộ máy nhà nước, phần lớn được đầu tư cho văn hoá, y tế, giáo dục, thể dục thể thao, tài trợ xã hội, nghiên cứu khoa học,…",
    "statements": [
      {
        "key": "a",
        "text": "Thuế là nguồn thu duy nhất của ngân sách nhà nước.",
        "answer": false,
        "explanation": "Sai. Đây chỉ là nguồn thu chủ yếu, ngoài thuế còn các nguồn thu khác."
      },
      {
        "key": "b",
        "text": "Hoạt động chi tiêu công của Nhà nước chính là hoạt động chi tiêu cho Bộ máy nhà nước.",
        "answer": false,
        "explanation": "Sai. Chi tiêu công gồm cả chi cho bộ máy nhà nước và chi cho đầu tư phát triển."
      },
      {
        "key": "c",
        "text": "Nguồn thu từ thuế phần lớn đầu tư cho văn hoá, y tế, giáo dục, là thể hiện vai trò của thuế.",
        "answer": true,
        "explanation": "Đúng. Thuế góp phần phân phối lại thu nhập"
      },
      {
        "key": "d",
        "text": "Hoạt động đầu tư cho xã hội từ nguồn ngân sách nhà nước trong đó có tiền thu thuế là thể hiện sự đầu tư gián tiếp trở lại cho chính người nộp thuế.",
        "answer": true,
        "explanation": "Đúng. Vì qua hoạt động đầu tư trở lại này giúp người nộp thuế có điều kiện được thụ hưởng các phúc lợi xã hội."
      }
    ]
  },
  {
    "id": 7,
    "topic": "cd4",
    "bai": "Bài 7",
    "context": "Đọc thông tin sau đây (Bài 7) và chọn Đúng hoặc Sai cho mỗi ý a, b, c, d:",
    "excerpt": "Công ti bánh kẹo DH do anh A làm chủ và chịu trách nhiệm bằng toàn bộ tải sản của mình về mọi hoạt động của doanh nghiệp. Là một doanh nghiệp đi đầu trong lĩnh vực sản xuất bánh kẹo. Với hệ thống dây chuyền máy móc, nhà xưởng cùng công nghệ hiện đại, lao động có tay nghề cao đã tạo ra nhiều sản phẩm có chất lượng, được nhiều người tiêu dùng yêu thích như bánh mì, bánh bông lan, bánh trung thu, kẹo sữa... Công ti còn là nguồn cung ứng nguyên vật liệu uy tín cho các đơn vị cùng ngành và tạo ra việc làm ổn định cho một lượng lớn người lao động, đóng góp cho sự tăng trưởng kinh tế địa phương?",
    "statements": [
      {
        "key": "a",
        "text": "Công ty bánh kẹo DH là mô hình doanh nghiệp tư nhân.",
        "answer": true,
        "explanation": "Đúng. Vì anh A làm chủ và chịu trách nhiệm bằng toàn bộ tải sản của mình về mọi hoạt động của doanh nghiệp."
      },
      {
        "key": "b",
        "text": "Tạo việc làm và đóng góp cho sự phát triển của địa phương là thể hiện vai trò của hoạt động sản xuất kinh doanh.",
        "answer": true,
        "explanation": "Đúng. Hoạt động này đã tạo ra việc làm, thu nhập cho người lao động."
      },
      {
        "key": "c",
        "text": "Công ty DH vừa là chủ thể sản xuất vừa là chủ thể trung gian trong nền kinh tế.",
        "answer": true,
        "explanation": "Đúng. Vì ngoài hoạt động sản xuất, công ty còn đảm nhiệm việc phân phối nguyên liệu cho các đơn vị kinh tế khác."
      },
      {
        "key": "d",
        "text": "Để mở rộng quy mô sản xuất kinh doanh công ty có thể phát hành trái phiếu doanh nghiệp để huy động vốn.",
        "answer": false,
        "explanation": "Sai. Vì doanh nghiệp tư nhân không có quyền phát hành trái phiếu"
      }
    ]
  },
  {
    "id": 8,
    "topic": "cd5",
    "bai": "Bài 8",
    "context": "Đọc thông tin sau đây (Bài 8) và chọn Đúng hoặc Sai cho mỗi ý a, b, c, d:",
    "excerpt": "Từ nhiều năm nay, chính sách trợ vốn ngân hàng của Chính phủ về tín dụng đối với học sinh, sinh viên đã giúp nhiều em có hoàn cảnh khó khăn thực hiện được ước mơ đến với giảng đường đại học. Nhờ được vay ưu đãi, các em có kinh phí để hoàn thành khoá học, có thêm cơ hội,tìm được việc làm và phát triển bản thân, có thu nhập để thực hiện nghĩa vụ hoàn trả vốn vay cho ngân hàng.",
    "statements": [
      {
        "key": "a",
        "text": "Nhiều sinh viên có hoàn cảnh khó khăn được tiếp tục học tập là thể hiện vai trò của tín dụng.",
        "answer": true,
        "explanation": "Đúng. Tín dụng đã thực hiện hỗ trợ kinh phí để các sinh viên có thể tiếp tục thực hiện việc học tập."
      },
      {
        "key": "b",
        "text": "Vì đây là nguồn vốn chính phủ, nên các sinh viên không phải hoàn trả lại số tiền gốc và lãi cho ngân hàng.",
        "answer": false,
        "explanation": "Sai. Đây là nguốn vốn tín dụng của nhà nước, sinh viên được vay ưu đãi vẫn phải có trách nhiệm hoàn trả cả gốc và lãi."
      },
      {
        "key": "c",
        "text": "Việc sinh viên được tiếp cận nguồn vốn vay của chính phủ là thể hiện vai trò của ngân sách nhà nước.",
        "answer": true,
        "explanation": "Đúng. Vì nguồn vốn này có được một phần từ sự hỗ trợ của ngân sách nhà nước."
      },
      {
        "key": "d",
        "text": "Quan hệ giữa ngân hàng với sinh viên vay vốn không phải là quan hệ tín dụng mà là sự hỗ trợ chi phí học tập.",
        "answer": false,
        "explanation": "Sai. Đây cũng là quan hệ tín dụng giữa người cho vay và đi vay, người đi vay cũng có trách nhiệm hoàn trả cả gốc và lãi đúng hạn theo thỏa thuận."
      }
    ]
  },
  {
    "id": 9,
    "topic": "cd5",
    "bai": "Bài 9",
    "context": "Đọc thông tin sau đây (Bài 9) và chọn Đúng hoặc Sai cho mỗi ý a, b, c, d:",
    "excerpt": "Gia đình bạn X dự định mua nhà mới nhưng còn thiếu 200 triệu đồng. Bố của X đã mang căn cước công dân, sổ hộ khẩu, giấy xác nhận lương hằng tháng đến ngân hàng để vay tiền số tiền trên. Nhân viên ngân hàng cho biết bố của X là công chức nhà nước, có thu nhập ổn định nên có thể vay không cần đảm bảo trong thời hạn 1 năm.",
    "statements": [
      {
        "key": "a",
        "text": "Bố bạn X đã sử dụng dịch vụ tín dụng là vay tín chấp.",
        "answer": true,
        "explanation": "Đúng. Vì ở đây việc ngân hàng cho bố bạn X vay hoàn toàn dựa vào uy tín và lịch sử tín dụng của người vay mà không cần tài sản đảm bảo."
      },
      {
        "key": "b",
        "text": "Mục đích vay để mua nhà nước nên đây là biểu hiện của tín dụng tiêu dùng.",
        "answer": false,
        "explanation": "Sai. Đây là hoạt động tín dụng ngân hàng, việc ngân hàng cho vay tiền hoàn toàn độc lập với việc sử dụng các hình thức vay khác."
      },
      {
        "key": "c",
        "text": "Trong trường hợp ngân hàng không giải ngân cho gia đình bạn X vay, bố bạn X có thể liên hệ với các dịch vụ cho vay trả góp của các công ty tài chính là phù hợp.",
        "answer": true,
        "explanation": "Đúng. Có 1 số công ty tài chính có thể cho người vay số tiền nhất định và thực hiện trả góp."
      },
      {
        "key": "d",
        "text": "Sau khi mua nhà, bố bạn X có thể sử dụng ngay giấy chứng nhận sở hữu ngôi nhà đã mua để chuyển sang hình thức vay thế chấp số tiền lớn hơn.",
        "answer": true,
        "explanation": "Đúng. Bố bạn X có quyền vay số tiền tương đương giá trị ngôi nhà thế chấp."
      }
    ]
  },
  {
    "id": 10,
    "topic": "cd6",
    "bai": "Bài 10",
    "context": "Đọc thông tin sau đây (Bài 10) và chọn Đúng hoặc Sai cho mỗi ý a, b, c, d:",
    "excerpt": "T luôn cẩn thận trong việc chi tiêu của mình. Hằng ngày, T đều ghi lại những khoản thu, chi tiền và luôn đặt ra mục tiêu tiết kiệm trong một tuần. Với số tiền tiết kiệm, T chia thành các khoản quỹ dự phòng, quỹ phát triển bản thân và quỹ đầu tư. Ngoài ra, T còn học cách sử dụng số tiền sẵn có để mở tài khoản tiết kiệm ở ngân hàng và hưởng lãi suất hằng năm. Nhờ việc luôn chủ động trong việc lập kế hoạch tài chính cá nhân, T kiểm soát tốt nguồn tiền của mình và sử dụng tiền có hiệu quả.",
    "statements": [
      {
        "key": "a",
        "text": "Bạn T đã biết lập kế hoạch tài chính cá nhân cho bản thân mình.",
        "answer": true,
        "explanation": "Đúng. Bạn T đã tuân thủ tốt các bước lập kế hoạch tài chính cá nhân."
      },
      {
        "key": "b",
        "text": "Bạn T đã vận dụng linh hoạt hình thức tín dụng ngân hàng.",
        "answer": true,
        "explanation": "Đúng. Bạn T học cách sử dụng số tiền sẵn có để mở tài khoản tiết kiệm ở ngân hàng và hưởng lãi suất hằng năm"
      },
      {
        "key": "c",
        "text": "Việc đặt ra mục tiêu tiết kiệm trong một tuần với học sinh là không cần thiết.",
        "answer": false,
        "explanation": "Sai. Tùy theo đối tượng đều có thể đặt ra cho mình mục tiêu tiết kiệm."
      },
      {
        "key": "d",
        "text": "Kế hoạch cá nhân của T còn thiếu nội dung chi tiêu cho các khoản thiết yếu.",
        "answer": false,
        "explanation": "Sai. T đã đưa nội dung chi tiêu các khoản thiết yếu là chính, sau đó mới đặt vấn đề tiết kiệm."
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
  const txt = ((q.question || '') + ' ' + (q.context || '') + ' ' + (q.excerpt || '')).toLowerCase();
  if (q.topic === 'cd1') {
    let row = 0;
    if (txt.includes('trung gian') || txt.includes('cầu nối') || txt.includes('đại lý') || txt.includes('môi giới')) row = 2;
    else if (txt.includes('nhà nước') || txt.includes('chính phủ') || txt.includes('vĩ mô') || txt.includes('pháp lý')) row = 3;
    else if (txt.includes('tiêu dùng') || txt.includes('mua hàng')) row = 1;
    return { table: QUICK_REF_TABLES.chuthe, highlightRow: row };
  }
  if (q.topic === 'cd2') {
    let row = 0;
    if (txt.includes('giá cả')) row = 3;
    else if (txt.includes('nhược điểm') || txt.includes('hạn chế') || txt.includes('mặt trái') || txt.includes('không lành mạnh') || txt.includes('khủng hoảng')) row = 2;
    else if (txt.includes('ưu điểm') || txt.includes('tích cực')) row = 1;
    return { table: QUICK_REF_TABLES.thitruong, highlightRow: row };
  }
  if (q.topic === 'cd3') {
    let row = 0;
    if (txt.includes('trực thu') || txt.includes('thu nhập cá nhân') || txt.includes('thu nhập doanh nghiệp')) row = 1;
    else if (txt.includes('gián thu') || txt.includes('giá trị gia tăng') || txt.includes('tiêu thụ đặc biệt') || txt.includes('xuất nhập khẩu')) row = 2;
    return { table: QUICK_REF_TABLES.thue, highlightRow: row };
  }
  if (q.topic === 'cd4') {
    let row = 5;
    if (txt.includes('hộ kinh doanh') || txt.includes('hộ gia đình')) row = 0;
    else if (txt.includes('hợp tác xã')) row = 1;
    else if (txt.includes('tư nhân')) row = 2;
    else if (txt.includes('hợp danh')) row = 3;
    else if (txt.includes('trách nhiệm hữu hạn') || txt.includes('tnhh')) row = 4;
    else if (txt.includes('cổ phần') || txt.includes('cổ đông')) row = 5;
    return { table: QUICK_REF_TABLES.mohinh, highlightRow: row };
  }
  if (q.topic === 'cd5') {
    let row = 0;
    if (txt.includes('ngân hàng') || txt.includes('tín chấp') || txt.includes('thế chấp')) row = 1;
    else if (txt.includes('thương mại') || txt.includes('mua bán chịu') || txt.includes('thương phiếu')) row = 2;
    else if (txt.includes('tiêu dùng') || txt.includes('thẻ tín dụng') || txt.includes('trả góp')) row = 3;
    else if (txt.includes('nhà nước') || txt.includes('trái phiếu chính phủ') || txt.includes('chính sách xã hội') || txt.includes('công trái')) row = 4;
    return { table: QUICK_REF_TABLES.tindung, highlightRow: row };
  }
  if (q.topic === 'cd6') {
    let row = 3;
    if (txt.includes('ngắn hạn') || txt.includes('dưới 3 tháng')) row = 0;
    else if (txt.includes('trung hạn') || txt.includes('3 đến 6') || txt.includes('3-6')) row = 1;
    else if (txt.includes('dài hạn') || txt.includes('6 tháng trở lên')) row = 2;
    return { table: QUICK_REF_TABLES.taichinh, highlightRow: row };
  }
  return null;
}
