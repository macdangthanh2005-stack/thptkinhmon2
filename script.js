const state = {
  page: "home",
  homeSlide: 1,
  selectedEvent: null,
  feedbackMessage: ""
};

const eventsData = {
  "20-11": {
    title: "Tổ chức ngày lễ 20/11",
    image: "assets/event-20-11.jpg",
    paragraphs: [
      "Ngày 20/11 – Ngày Nhà giáo Việt Nam là dịp lễ quan trọng nhằm tôn vinh những người làm công tác giáo dục, đặc biệt là các thầy giáo, cô giáo đã và đang cống hiến cho sự nghiệp trồng người.Ngày lễ 20/11 mang nhiều ý nghĩa sâu sắc:",
      "1. Tôn vinh nghề giáo và những người thầy, người cô: Đây là dịp để toàn xã hội ghi nhận, trân trọng những đóng góp thầm lặng của các thầy cô trong sự nghiệp giáo dục và đào tạo thế hệ trẻ. Thầy cô không chỉ truyền đạt kiến thức mà còn dạy dỗ học sinh về đạo đức, nhân cách và cách làm người",
      "2. Thể hiện truyền thống tôn sư trọng đạo: Ngày 20/11 góp phần gìn giữ và phát huy truyền thống tốt đẹp của dân tộc Việt Nam: Tôn sư trọng đạo – Uống nước nhớ nguồn. Đây là dịp để các thế hệ học sinh bày tỏ lòng biết ơn, sự kính trọng đối với những người đã dìu dắt mình trên con đường học tập và trưởng thành.",
      "3. Khơi dậy tinh thần trách nhiệm của người làm nghề giáo: Ngày Nhà giáo Việt Nam cũng là dịp để mỗi thầy cô nhìn lại quá trình công tác, tiếp tục trau dồi kiến thức, đổi mới phương pháp giảng dạy và nâng cao chất lượng giáo dục.",
      "4. Gắn kết tình cảm thầy trò và nhà trường: Các hoạt động chào mừng ngày 20/11 như văn nghệ, thể thao, thi đua học tập, tri ân thầy cô góp phần tạo nên không khí vui tươi, đoàn kết và tăng cường sự gắn bó giữa thầy cô, học sinh và nhà trường."
    ],
    video: null
  },
  award: {
    title: "Trao thưởng cho học sinh có thành tích xuất sắc",
    image: "assets/event-award.jpg",
    paragraphs: [
      "Hoạt động trao thưởng cho học sinh xuất sắc là một trong những hoạt động ý nghĩa, góp phần tạo nên không khí vui tươi và phấn khởi trong nhà trường. Đây là dịp để ghi nhận, biểu dương những học sinh có thành tích nổi bật trong học tập và rèn luyện, đồng thời khích lệ tinh thần thi đua, nỗ lực vươn lên của toàn thể học sinh. Những phần thưởng tuy không chỉ mang giá trị vật chất mà còn là sự động viên tinh thần, thể hiện sự quan tâm và ghi nhận của nhà trường đối với những cố gắng của các em. Qua đó, hoạt động góp phần lan tỏa tinh thần hiếu học, tạo động lực để học sinh tiếp tục phấn đấu và đạt được nhiều thành tích tốt hơn trong tương lai."
    ],
    video: "assets/award-video.mp4"
  }
};

const contactsData = [
  [1, "Nguyễn Ngọc Tuấn", "Hiệu trưởng", "0983473633"],
  [2, "Nguyễn Văn Thuần", "Phó hiệu trưởng", "0904028669"],
  [3, "Nguyễn Thị Thanh Chung", "Tổ trưởng CM", "0778243183"],
  [4, "Phạm Quang Ngọc", "Bí thư ĐTN", "0902123683"],
  [5, "Phạm Thị Lan", "Tổ trưởng CM", "0978281199"],
  [6, "Nguyễn Văn Công", "Tổ trưởng CM", "0397777283"],
  [7, "Lê Thị Nhữ", "Tổ trưởng CM", "0389115337"],
  [8, "Phạm Văn Tứ", "Tổ trưởng CM", "0386404910"],
  [9, "Vũ Thị Thử", "Tổ trưởng CM", "0977630163"],
  [10, "Nguyễn Thị Hà", "Tổ trưởng VP", "0961679836"]
];

const appEl = document.getElementById("app");
const navButtons = document.querySelectorAll(".nav-link");

function setActiveNav(pageName) {
  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === pageName);
  });
}

function renderHome() {
  if (state.homeSlide === 1) {
    appEl.innerHTML = `
      <h1 class="page-title">Thông tin chung về nhà trường</h1>
      <p class="body-text">(Theo Điều 4 Thông tư số 09/2024/TT-BGDĐT ngày 03/6/2024 của Bộ Giáo dục và Đào tạo)</p>
      <p class="body-text">I. Thông tin nhận diện nhà trường</p>
      <p class="body-text">Tên trường: Trường Trung học phổ thông Kinh Môn II</p>
      <p class="body-text">Địa chỉ: Phường Phạm Sư Mạnh, thành phố Hải Phòng</p>
      <p class="body-text">Điện thoại: 0220.3600.688</p>
      <p class="body-text">Email: thpt-kinhmon2@haiphong.edu.vn</p>
      <p class="body-text">Loại hình cơ sở giáo dục: Trường trung học phổ thông công lập</p>
      <p class="body-text">Cơ quan quản lý trực tiếp: Sở Giáo dục và Đào tạo Hải Phòng</p>
      <p class="body-text">II. Sứ mạng – Tầm nhìn – Mục tiêu phát triển</p>
      <p class="body-text">Sứ mạng:</p>
      <p class="body-text">Trường THPT Kinh Môn II có sứ mạng giáo dục, đào tạo học sinh phát triển toàn diện về đạo đức, trí tuệ, thể chất, thẩm mỹ và kỹ năng sống; trang bị kiến thức phổ thông vững chắc, định hướng nghề nghiệp đúng đắn, đáp ứng yêu cầu học tập tiếp tục và tham gia lao động, xây dựng quê hương, đất nước.</p>
      <p class="body-text">Tầm nhìn:</p>
      <p class="body-text">Xây dựng Trường THPT Kinh Môn II trở thành cơ sở giáo dục có môi trường học tập an toàn, kỷ cương, thân thiện; chất lượng giáo dục ngày càng được nâng cao, từng bước đáp ứng yêu cầu đổi mới căn bản, toàn diện Giáo dục và Đào tạo.</p>
      <p class="body-text">Mục tiêu phát triển:</p>
      <p class="body-text">Không ngừng nâng cao chất lượng giáo dục toàn diện; phát triển đội ngũ cán bộ, giáo viên, nhân viên đáp ứng yêu cầu chương trình giáo dục phổ thông mới; tăng cường cơ sở vật chất, ứng dụng công nghệ thông tin và nâng cao hiệu quả công tác quản lý, giáo dục học sinh.</p>
      ${renderPagination()}
    `;
  } else {
    appEl.innerHTML = `
      <h1 class="page-title">Thông tin chung về nhà trường</h1>
      <p class="body-text">III. Quá trình hình thành và phát triển</p>
      <p class="body-text">Trường THPT Kinh Môn II được thành lập theo Quyết định số 339/2003/QĐ-UB ngày 23/01/2003 của Ủy ban nhân dân tỉnh Hải Dương, với tên gọi ban đầu là Trường THPT Bán công Kinh Môn. Năm 2008, trường được đổi tên thành Trường THPT Kinh Môn II theo Quyết định số 4263/QĐ-UBND ngày 20/11/2008. Năm 2013, nhà trường chuyển đổi loại hình từ bán công sang công lập theo Quyết định số 1808/QĐ-UBND ngày 16/8/2013 của Ủy ban nhân dân tỉnh Hải Dương. Trong nhiều năm được công nhận đạt chuẩn quốc gia theo Quyết định số 3171/QĐ-UBND ngày 08/12/2015. Năm 2025 trường được công nhận đạt chuẩn quốc gia Mức độ 1 theo Quyết định số 568/QĐ-SGDĐT, ngày 25/3/2025.</p>
      <p class="body-text">Hiện nay, trường có 30 lớp với 1.230 học sinh; hằng năm có nhiều học sinh trúng tuyển vào các trường đại học, cao đẳng. Trong nhiều năm liền, học sinh nhà trường đạt nhiều giải cao trong các kỳ thi học sinh giỏi, năng khiếu, thể thao cấp tỉnh; tỷ lệ học sinh trúng tuyển sau THPT đạt từ 60% trở lên, góp phần khẳng định chất lượng giáo dục và uy tín của nhà trường.</p>
      <p class="body-text">IV. Người đại diện pháp luật / Người phát ngôn</p>
      <p class="body-text">Họ và tên: Nguyễn Ngọc Tuấn</p>
      <p class="body-text">Chức vụ: Hiệu trưởng</p>
      <p class="body-text">Địa chỉ nơi làm việc: Trường THPT Kinh Môn II</p>
      <p class="body-text">Điện thoại: 0983473633, Email:tuanlyphalai@gmail.com</p>
      <p class="body-text">V. Tổ chức bộ máy nhà trường</p>
      <ul class="indent-list">
        <li>– Quyết định thành lập trường số: 339/2003/QĐ-UB ngày 23/01/2003 của Ủy ban nhân dân tỉnh Hải Dương</li>
        <li>– Quyết định bổ nhiệm Hiệu trưởng: Số 93/QĐ-SGDĐT ngày 09/3/2021 của Sở Giáo dục và Đào tạo Hải Dương.</li>
        <li>- Quyết định bổ nhiệm Phó Hiệu trưởng: Số 564/QĐ-SGDĐT ngày 29/5/2017 của Sở Giáo dục và Đào tạo Hải Dương.</li>
        <li>– Quy chế tổ chức và hoạt động của nhà trường: ban hành theo quy định hiện hành</li>
        <li>– Chức năng, nhiệm vụ các tổ và bộ phận trong nhà trường: Tổ chuyên môn, Tổ Văn phòng và các tổ chức đoàn thể thực hiện theo quy định tại Thông tư số 32/2020/TT-BGDĐT ngày 15/9/2020 của Bộ Giáo dục và Đào tạo.</li>
      </ul>
      ${renderPagination()}
    `;
  }

  appEl.querySelectorAll(".page-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.homeSlide = Number(btn.dataset.slide);
      render();
      appEl.scrollIntoView({ behavior: "smooth" });
    });
  });
}

function renderPagination() {
  return `
    <div class="pagination">
      <button type="button" class="page-btn ${state.homeSlide === 1 ? "active" : ""}" data-slide="1">1</button>
      <button type="button" class="page-btn ${state.homeSlide === 2 ? "active" : ""}" data-slide="2">2</button>
    </div>
  `;
}

function renderEvents() {
  appEl.innerHTML = `
    <h1 class="page-title">Tin tức và sự kiện chính</h1>
    <div class="events-grid">
      <button type="button" class="event-item" data-event="20-11">
        <img src="assets/event-20-11.jpg" alt="Tổ chức ngày lễ 20/11" class="event-thumb" />
        <p class="event-caption">Tổ chức ngày lễ 20/11</p>
      </button>
      <button type="button" class="event-item" data-event="award">
        <img src="assets/event-award.jpg" alt="Trao thưởng cho học sinh có thành tích xuất sắc" class="event-thumb" />
        <p class="event-caption">Trao thưởng cho học sinh có thành tích xuất sắc</p>
      </button>
    </div>
  `;

  appEl.querySelectorAll(".event-item").forEach((item) => {
    item.addEventListener("click", () => {
      state.selectedEvent = item.dataset.event;
      state.page = "event-detail";
      render();
    });
  });
}

function renderEventDetail() {
  const item = eventsData[state.selectedEvent] || eventsData["20-11"];
  appEl.innerHTML = `
    <h1 class="breadcrumb">
      <button type="button" class="breadcrumb-link" id="back-to-events">Tin tức và sự kiện chính</button>
      &gt; ${item.title}
    </h1>
    <img src="${item.image}" alt="${item.title}" class="detail-hero-img" />
    ${item.paragraphs.map((p) => `<p class="body-text">${p}</p>`).join("")}
    ${
      item.video
        ? `<video class="detail-video" src="${item.video}" controls preload="metadata"></video>`
        : ""
    }
  `;

  document.getElementById("back-to-events").addEventListener("click", () => {
    state.page = "events";
    render();
  });
}

function renderFeedback() {
  appEl.innerHTML = `
    <h1 class="page-title">Góp ý</h1>
    <p class="feedback-desc">Hãy để những lời góp ý của các bạn góp phần xây dựng một hệ thống giáo dục tốt hơn!</p>
    <form id="feedback-form">
      <textarea id="feedback-input" class="feedback-textarea" aria-label="Nội dung góp ý"></textarea>
      <div class="feedback-actions">
        <button type="submit" class="submit-btn">Gửi</button>
      </div>
    </form>
    ${state.feedbackMessage ? `<p class="feedback-status">${state.feedbackMessage}</p>` : ""}
  `;

  document.getElementById("feedback-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = document.getElementById("feedback-input").value.trim();
    if (!val) {
      state.feedbackMessage = "Vui lòng nhập nội dung góp ý trước khi gửi.";
    } else {
      state.feedbackMessage = "Đã ghi nhận lời góp ý của bạn. Cảm ơn bạn đã đóng góp!";
      document.getElementById("feedback-input").value = "";
    }
    renderFeedback();
  });
}

function renderFaq() {
  appEl.innerHTML = `
    <h1 class="page-title">Hỏi đáp</h1>

    <h2 class="faq-group-title">1. Giới thiệu về nhà trường</h2>
    <p class="faq-q">Câu 1: Trường THPT Kinh Môn II được thành lập khi nào?</p>
    <p class="faq-a">Trả lời: Trường THPT Kinh Môn II được thành lập ngày 23/01/2003, với mục tiêu đáp ứng nhu cầu học tập của học sinh trên địa bàn và các khu vực lân cận.</p>

    <p class="faq-q">Câu 2: Trường THPT Kinh Môn II nằm ở đâu?</p>
    <p class="faq-a">Trả lời: Nhà trường nằm tại khu vực Hiệp Sơn, thành phố Hải Phòng (trước đây thuộc thị xã Kinh Môn, tỉnh Hải Dương).</p>

    <p class="faq-q">Câu 3: Trường có những hoạt động ngoại khóa nào?</p>
    <p class="faq-a">Trả lời: Nhà trường tổ chức nhiều hoạt động ngoại khóa như văn nghệ, thể thao, các cuộc thi tìm hiểu kiến thức, hoạt động tình nguyện và trải nghiệm thực tế.</p>

    <h2 class="faq-group-title">2. Tuyển sinh và học tập.</h2>
    <p class="faq-q">Câu 4: Học sinh muốn đăng ký xét tuyển vào trường cần làm gì?</p>
    <p class="faq-a">Trả lời: Học sinh cần theo dõi thông báo tuyển sinh chính thức của nhà trường và Sở Giáo dục và Đào tạo để nắm rõ điều kiện, hồ sơ và thời gian đăng ký.</p>

    <p class="faq-q">Câu 5: Nhà trường có tổ chức các kỳ thi học sinh giỏi không?</p>
    <p class="faq-a">Trả lời: Có. Học sinh được tạo điều kiện tham gia các kỳ thi học sinh giỏi và các sân chơi học thuật nhằm phát triển năng lực, kiến thức.</p>

    <p class="faq-q">Câu 6: Học sinh có thể tham gia các hoạt động thể thao tại trường không?</p>
    <p class="faq-a">Trả lời: Có. Học sinh có thể tham gia các hoạt động thể thao, rèn luyện sức khỏe và giao lưu thông qua những phong trào do nhà trường tổ chức.</p>

    <h2 class="faq-group-title">3. Hoạt động và truyền thống</h2>
    <p class="faq-q">Câu 7: Ngày 20/11 có ý nghĩa gì đối với nhà trường?</p>
    <p class="faq-a">Trả lời: Đây là dịp để học sinh bày tỏ lòng biết ơn, tri ân các thầy cô giáo và tôn vinh những đóng góp của thầy cô trong sự nghiệp giáo dục.</p>
  `;
}

function renderContact() {
  const rowsHtml = contactsData
    .map(
      ([stt, name, role, phone]) => `
      <tr>
        <td>${stt}</td>
        <td>${name}</td>
        <td>${role}</td>
        <td>${phone}</td>
      </tr>
    `
    )
    .join("");

  appEl.innerHTML = `
    <h1 class="page-title">Liên hệ</h1>
    <p class="body-text">Danh sách lãnh đạo nhà trường, tổ trưởng chuyên môn: ghi rõ họ tên, chức vụ, nhiệm vụ được giao và thông tin liên hệ.</p>
    <table class="contact-table">
      <thead>
        <tr>
          <th>STT</th>
          <th>Họ và tên</th>
          <th>Chức vụ</th>
          <th>SĐT</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>
  `;
}

function render() {
  const navKey = state.page === "event-detail" ? "events" : state.page;
  setActiveNav(navKey);

  switch (state.page) {
    case "home":
      renderHome();
      break;
    case "events":
      renderEvents();
      break;
    case "event-detail":
      renderEventDetail();
      break;
    case "feedback":
      renderFeedback();
      break;
    case "faq":
      renderFaq();
      break;
    case "contact":
      renderContact();
      break;
    default:
      renderHome();
  }
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.page = btn.dataset.page;
    state.selectedEvent = null;
    render();
  });
});

render();
