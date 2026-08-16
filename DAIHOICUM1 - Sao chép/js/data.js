const appData = {
  // Video Đại hội (Link YouTube)
  video: "video/daihoi.mp4",

  // Danh sách Timeline Đại hội đầy đủ theo ảnh
  timeline: [
    { time: "09:00", label: "Đón tiếp đại biểu và check-in", icon: "📋" },
    { label: "Văn nghệ chào mừng", icon: "🎵" },
    { label: "Khai mạc Đại hội", icon: "🏛️" },
    { label: "Báo cáo kết quả nhiệm kỳ", icon: "📊" },
    { label: "Thảo luận và tham luận", icon: "📄" },
    { label: "Bầu BCH khóa mới", icon: "🗳️" },
    { label: "Bế mạc Đại hội", icon: "🔔" }
  ],

  documents: [
    { 
      id: 1, 
      title: "ĐỀ ÁN BAN CHẤP HÀNH CHI ĐOÀN TDP SỐ 3 , NHIỆM KỲ 2026 - 2027", 
      format: "PDF", 
      src: "File/deanbchchidoan.pdf" 
    },
    { 
      id: 2, 
      title: "BÁO CÁO CHÍNH TRỊ CỦA BAN CHẤP HÀNH CHI ĐOÀN TỔ DÂN PHỐ SỐ 3 NHIỆM KỲ 2025 - 2026", 
      format: "PDF", 
      src: "File/baocaochinhtri.pdf" 
    },
    { 
      id: 3, 
      title: "BÁO CÁO KIỂM ĐIỂM CỦA BAN CHẤP HÀNH CHI ĐOÀN TỔ DÂN PHỐ SỐ 3 NHIỆM KỲ 2025 - 2026", 
      format: "PDF", 
      src: "File/baocaokiemdiem.pdf" 
    },
    { 
      id: 4, 
      title: "QUY CHẾ LÀM VIỆC ĐẠI HỘI CHI ĐOÀN THANH NIÊN TỔ DÂN PHỐ SỐ 3 NHIỆM KỲ 2026 - 2027", 
      format: "PDF", 
      src: "File/quychelamviec.pdf" 
    },
  ],

  bchMembers: [
  { 
    id: 1, 
    name: "Đỗ Thùy Dương",
    unit: "Chi đoàn Tổ Dân Phố Số 3", 
    dob: "15/08/1993", 
    degree: "Đại học", 
    llct: "Sơ cấp",
    PartyMember: "Đảng viên Đảng cộng sản Việt Nam",
    avatar: "images/BiThu.jpg" 
  },
  { 
    id: 2, 
    name: "Tạ Hương Giang", 
    unit: "Chi đoàn Tổ Dân Phố Số 3", 
    dob: "20/11/2006", 
    degree: "Đại học", 
    llct: "Sơ cấp",
    avatar: "images/PhoBiThu.jpg" 
  },
  { 
    id: 3, 
    name: "Lê Thị Quỳnh Anh", 
    unit: "Chi đoàn Tổ Dân Phố Số 3", 
    dob: "15/08/2008", 
    degree: "Đại học", 
    llct: "Sơ cấp",
    avatar: "images/UyVien.jpg" 
  }
],

  cumEvents: [
  {
    id: 1,
    title: "ĐỘI HÌNH THANH NIÊN XUNG KÍCH PHỤC VỤ NHÂN DÂN THAM GIA BẦU CỬ QUỐC HỘI KHÓA XVI VÀ HĐND CÁC CẤP",
    date: "15/03/2026",
    image: "images/sukien1.jpg",
    featured: true,
    
    // 1. Tóm tắt ngắn (hiển thị ở thẻ xem trước bên ngoài)
    summary: "Lễ ra quân và triển khai các hoạt động thanh niên phục vụ công tác bầu cử năm 2026.",
    
    // 2. Nội dung chi tiết (hiển thị đầy đủ khi bấm vào xem)
    content: `Sáng ngày 15/3/2026, các đội hình thanh niên tình nguyện của Chi đoàn đã có mặt từ sớm tại điểm bỏ phiếu số 31 để tham gia hỗ trợ phục vụ cử tri trong công tác bầu cử đại biểu Quốc hội khóa XVI và đại biểu HĐND các cấp nhiệm kỳ 2026 - 2031.

    Với tinh thần xung kích, trách nhiệm của tuổi trẻ, đoàn viên, thanh niên tham gia hướng dẫn cử tri, hỗ trợ công tác tuyên truyền, giữ gìn trật tự và góp phần tạo nên không khí trang trọng, phấn khởi trong ngày hội toàn dân.

    Sự có mặt và tham gia tích cực của đội hình thanh niên không chỉ góp phần giúp công tác bầu cử diễn ra thuận lợi, an toàn mà còn thể hiện vai trò, trách nhiệm và tinh thần tình nguyện của tuổi trẻ phường Văn Miếu – Quốc Tử Giám trong các sự kiện chính trị quan trọng của đất nước. `
  },
  {
    id: 2,
    title: "KẾT NẠP THANH NIÊN ƯU TÚ VÀO ĐOÀN TNCS HỒ CHÍ MINH",
    date: "01/02/2026",
    image: "images/sukien2.jpg",
    featured: true,
    
    // 1. Tóm tắt ngắn (hiển thị ở thẻ xem trước bên ngoài)
    summary: "Chi đoàn tổ chức Lễ kết nạp đoàn viên mới cho thanh niên ưu tú Tạ Đình Gia Bảo",
    
    // 2. Nội dung chi tiết (hiển thị đầy đủ khi bấm vào xem)
    content: `Thực hiện sự chỉ đạo của Ban Chấp hành Đoàn phường, ngày 1/2/2026 Chi đoàn 5 đã trang trọng tổ chức Lễ kết nạp đoàn viên mới cho thanh niên ưu tú đồng chí Tạ Đình Gia Bảo. Buổi lễ được tổ chức đảm bảo đúng Điều lệ Đoàn, diễn ra nghiêm túc, trang trọng. Đây là hoạt động có ý nghĩa thiết thực, góp phần chào mừng thành công Đại hội đại biểu toàn quốc lần thứ XIV của Đảng, kỷ niệm 96 năm Ngày thành lập Đảng Cộng sản Việt Nam và hướng tới 95 năm Ngày thành lập Đoàn TNCS Hồ Chí Minh. Thông qua hoạt động, tiếp tục khẳng định vai trò của các chi đoàn cơ sở trong công tác bồi dưỡng, phát triển đoàn viên, góp phần xây dựng tổ chức Đoàn ngày càng vững mạnh.`
  },
  {
    id: 3,
    title: "💙HỘI NGHỊ GIAO BAN QUÝ IV - TỔNG KẾT CÔNG TÁC ĐOÀN VÀ PHONG TRÀO THANH THIẾU NHI PHƯỜNG VĂN MIẾU - QUỐC TỬ GIÁM NĂM 2025💙 ",
    date: "25/12/2025",
    image: "images/sukien3.jpg",
    featured: true,
    
    // 1. Tóm tắt ngắn (hiển thị ở thẻ xem trước bên ngoài)
    summary: "Hội nghị đánh giá kết quả hoạt động năm 2025, tuyên dương các tập thể, cá nhân xuất sắc và đề ra phương hướng nhiệm vụ năm 2026.",
    
    // 2. Nội dung chi tiết (hiển thị đầy đủ khi bấm vào xem)
    content: `Ngày 25 tháng 12 năm 2025, Đoàn Thanh niên phường Văn Miếu - Quốc Tử Giám đã tổ chức Hội nghị giao ban đánh giá hoạt động quý IV và tổng kết công tác Đoàn, phong trào Thanh thiếu nhi năm 2025. Hội nghị được tổ chức nhằm tổng kết kết quả hoạt động trong năm, nhìn nhận những mặt đạt được, tồn tại, đồng thời đề ra phương hướng, nhiệm vụ trọng tâm cho năm 2026. 

    Trong năm 2025, công tác Đoàn và phong trào Thanh thiếu niên phường tiếp tục duy trì ổn định và đạt nhiều dấu ấn nổi bật trên các lĩnh vực: công tác giáo dục chính trị tư tưởng; các chương trình tình nguyện vì cộng đồng; phong trào thanh niên lập nghiệp - khởi nghiệp; hỗ trợ, chăm lo đời sống tinh thần cho thanh thiếu nhi; xây dựng tổ chức cơ sở Đoàn vững mạnh,…  

    Tại hội nghị, Ban Chấp hành Đoàn phường trao bằng khen của Thành đoàn cho 03 cá nhân có thành tích tiêu biểu trong A80, cùng với đó khen thưởng 19 tập thể và 28 cá nhân đã có thành tích xuất sắc trong công tác Đoàn và phong trào Thanh thiếu niên phường Văn Miếu - Quốc Tử Giám năm 2025. Đây là những tấm gương sáng trong lao động, học tập và hoạt động phong trào, góp phần tích cực vào sự phát triển chung của địa phương. 
    
    Ngoài ra, hội nghị cũng trao tặng Giấy khen cho 31 tập thể và 41 cá nhân vì đã có thành tích tốt trong triển khai hoạt động Đoàn và phong trào Thanh thiếu niên trong năm 2025. Hội nghị kết thúc trong không khí phấn khởi và quyết tâm, là tiền đề quan trọng để công tác Đoàn và phong trào Thanh thiếu niên phường tiếp tục đổi mới, sáng tạo và đạt nhiều kết quả tích cực hơn nữa trong năm 2026.`
  },
  {
    id: 4,
    title: "🌸CHI ĐOÀN CÙNG ĐOÀN PHƯỜNG THAM GIA CHƯƠNG TRÌNH “ĐÔNG ẤM CHO EM - XUÂN TÌNH NGUYỆN - TẾT SẺ CHIA” TẠI TỈNH PHÚ THỌ 🌸 ",
    date: "24 - 25/1/2026",
    image: "images/sukien4.jpg",
    featured: true,
    
    // 1. Tóm tắt ngắn (hiển thị ở thẻ xem trước bên ngoài)
    summary: "Chương trình thiện nguyện và hành trình về nguồn đầy ý nghĩa của Đoàn Thanh niên 03 phường Văn Miếu - Quốc Tử Giám, Thanh Liệt và Đống Đa.",
    
    // 2. Nội dung chi tiết (hiển thị đầy đủ khi bấm vào xem)
    content: `Thiết thực chào mừng thành công Đại hội Đảng các cấp, hướng tới Đại hội đại biểu toàn quốc lần thứ XIV của Đảng; kỷ niệm 96 năm Ngày thành lập Đảng Cộng sản Việt Nam (03/02/1930 - 03/02/2026) và hướng tới 95 năm Ngày thành lập Đoàn TNCS Hồ Chí Minh (26/03/1931 - 26/03/2026), phát huy tinh thần xung kích, tình nguyện và truyền thống “Tương thân tương ái”, vừa qua, Đoàn Thanh niên 03 phường Văn Miếu - Quốc Tử Giám, Thanh Liệt và Đống Đa đã phối hợp tổ chức hành trình thiện nguyện đầy ý nghĩa “Đông ấm cho em - Xuân tình nguyện - Tết sẻ chia” tại xã Thung Nai, tỉnh Phú Thọ.  

    Trong không khí những ngày giáp Tết Nguyên đán 2026, đoàn công tác đã mang theo tình cảm, sự sẻ chia và hơi ấm của tuổi trẻ Thủ đô đến với bà con nhân dân và các em nhỏ vùng cao còn nhiều khó khăn. 

    Trong khuôn khổ chương trình, đoàn công tác còn tổ chức hành trình về nguồn, dâng hương tại Đài tưởng niệm Anh hùng Cù Chính Lan. Hoạt động mang ý nghĩa sâu sắc trong việc giáo dục truyền thống yêu nước, khơi dậy niềm tự hào dân tộc, bồi đắp lý tưởng cách mạng cho đoàn viên, thanh niên; qua đó gắn kết hành trình tình nguyện với hành trình tri ân, thể hiện đạo lý “Uống nước nhớ nguồn” của tuổi trẻ hôm nay.
    
    Những món quà được trao đi không chỉ mang giá trị vật chất, mà còn là sự sẻ chia chân thành, là tình cảm và trách nhiệm của đoàn viên, thanh niên 03 phường gửi tới đồng bào vùng sâu, vùng xa. Hành trình đã tiếp tục khẳng định vai trò, trách nhiệm của tuổi trẻ trong việc chung tay xây dựng cộng đồng, lan tỏa những giá trị nhân văn tốt đẹp.`
  },
  {
    id: 5,
    title: "CHI ĐOÀN THAM GIA CHƯƠNG TRÌNH SINH HOẠT LIÊN CHI ĐOÀN THÁNG 8 – THANH NIÊN THỦ ĐÔ VÀ DẤU ẤN HÀ NỘI NGÀN NĂM CỦA CỤM ĐOÀN 1",
    date: "14/08/2026",
    image: "images/sukien5.jpg",
    featured: true,
    
    // 1. Tóm tắt ngắn (hiển thị ở thẻ xem trước bên ngoài)
    summary: "Buổi sinh hoạt chuyên đề ý nghĩa, kết hợp giữa giáo dục truyền thống lịch sử và hình thức học tập hiện đại.",
    
    // 2. Nội dung chi tiết (hiển thị đầy đủ khi bấm vào xem)
    content: `Cụm đoàn 1 - Đoàn phường Văn Miếu - Quốc Tử Giám tổ chức chương trình sinh hoạt Liên Chi đoàn với nhiều nội dung thiết thực, bổ ích dành cho đoàn viên, thanh niên.  

    Tại chương trình, các bạn đoàn viên được tìm hiểu về cuộc đời, sự nghiệp và những dấu ấn của Chủ tịch Tôn Đức Thắng, Đại tướng Võ Nguyên Giáp và Trưởng ban Liên lạc Đoàn Thanh niên Cứu quốc Hoàng Diệu, qua đó thêm hiểu về truyền thống cách mạng, lịch sử đấu tranh của dân tộc và những đóng góp của các thế hệ đi trước.  

    Đặc biệt, chương trình còn mang đến không khí sôi nổi với trò chơi tương tác trên nền tảng Kahoot với chủ đề “Thanh niên Thủ đô và dấu ấn Hà Nội ngàn năm”. Những câu hỏi về lịch sử, văn hóa và con người Hà Nội đã giúp các bạn đoàn viên vừa học hỏi thêm kiến thức, vừa có những phút giây giao lưu, kết nối đầy hào hứng. 
    
    Qua buổi sinh hoạt, mỗi đoàn viên có thêm cơ hội tìm hiểu về lịch sử, bồi đắp niềm tự hào về Thủ đô nghìn năm văn hiến và nâng cao ý thức trách nhiệm của tuổi trẻ trong việc gìn giữ, phát huy những giá trị truyền thống tốt đẹp của quê hương, đất nước.`
  },
]
};