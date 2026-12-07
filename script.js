/* =========================================================
1. CẤU HÌNH NHANH CHO BAN TRUYỀN THÔNG SC TDTU
   (Chỉ cần sửa link và ngày sự kiện tại đây)
   ========================================================= */
const CONFIG = {
  // Dán link Google Form đăng ký sự kiện / tuyển thành viên vào đây:
  googleFormUrl: "https://forms.gle/your-sc-tdtu-form-link",

  // Thời gian diễn ra sự kiện Sinh nhật 10 năm SC TDTU (19/12/2026 lúc 18:00):
  eventDate: "2026-12-19T18:00:00+07:00"
};

/* =========================================================
2. DỮ LIỆU HOẠT ĐỘNG & DỰ ÁN
   (Thêm/sửa bài viết mới trực tiếp trong mảng này)
   ========================================================= */
const ACTIVITIES_DATA = [
  {
    id: 1,
    category: "internal",
    categoryLabel: "Gắn kết nội bộ",
    icon: "🎂",
    date: "19/12/2026",
    title: "Lễ Kỷ Niệm Sinh Nhật 10 Năm SC TDTU",
    summary: "Đêm hội ngộ đặc biệt của Ban Chủ nhiệm, cựu thành viên qua các thời kỳ và các tân binh Gen 10 trong không khí ấm áp cuối năm.",
    detail: "Sự kiện đánh dấu cột mốc một thập kỷ hình thành và phát triển của CLB Khởi nghiệp SC TDTU. Chương trình gồm phần nhìn lại hành trình 10 năm, tri ân thầy cố vấn, giao lưu cùng cựu BCN và kết nối các thế hệ thành viên."
  },
  {
    id: 2,
    category: "competition",
    categoryLabel: "Cuộc thi Khởi nghiệp",
    icon: "🚀",
    date: "Thường niên",
    title: "Sân chơi Ý tưởng Khởi nghiệp Sinh viên TDTU",
    summary: "Cuộc thi giúp sinh viên hiện thực hóa ý tưởng kinh doanh, xây dựng Business Model Canvas và gọi vốn thử nghiệm trước hội đồng mentor.",
    detail: "Các đội thi được hướng dẫn từ bước hình thành ý tưởng, nghiên cứu thị trường, tính toán tài chính cơ bản đến kỹ năng thuyết trình (pitching) trực tiếp trước các doanh nhân và giảng viên chuyên môn."
  },
  {
    id: 3,
    category: "workshop",
    categoryLabel: "Workshop & Talkshow",
    icon: "💡",
    date: "Học kỳ I & II",
    title: "Chuỗi Talkshow Tư duy Khởi nghiệp Thực chiến",
    summary: "Gặp gỡ các founder trẻ, diễn giả doanh nghiệp để lắng nghe bài học thực tế về xây dựng sản phẩm và quản trị đội ngũ.",
    detail: "Chuỗi chuyên đề được thiết kế sát với nhu cầu sinh viên TDTU: từ cách tìm kiếm ý tưởng giải quyết vấn đề xã hội đến kỹ năng truyền thông thương hiệu và quản lý dự án từ con số 0."
  },
  {
    id: 4,
    category: "internal",
    categoryLabel: "Gắn kết nội bộ",
    icon: "🌟",
    date: "Tháng 11/2026",
    title: "Chào đón Tân thành viên Gen 10",
    summary: "Hành trình tuyển chọn và đào tạo thế hệ Gen 10 gia nhập 5 ban chuyên môn: Truyền thông, Phát triển dự án, Công nghệ thông tin, Đối ngoại và Nhân sự.",
    detail: "Các tân binh Gen 10 được tham gia buổi định hướng văn hóa CLB, làm quen với quy trình vận hành sự kiện thực tế tại TDTU và đồng hành cùng Ban Chủ nhiệm nhiệm kỳ 2026–2027."
  },
  {
    id: 5,
    category: "workshop",
    categoryLabel: "Workshop & Talkshow",
    icon: "📊",
    date: "Định kỳ",
    title: "Workshop Kỹ năng Pitching & Lập kế hoạch dự án",
    summary: "Rèn luyện tư duy trình bày súc tích, thiết kế slide gọi vốn và phản biện sắc bén cho sinh viên tham gia các cuộc thi học thuật.",
    detail: "Thành viên và sinh viên tham dự được thực hành chia nhóm giải case study, nhận góp ý trực tiếp từ Ban Chủ nhiệm và các anh chị có kinh nghiệm đạt giải cao tại các sân chơi khởi nghiệp."
  },
  {
    id: 6,
    category: "competition",
    categoryLabel: "Cuộc thi Khởi nghiệp",
    icon: "🏆",
    date: "Hằng năm",
    title: "Đồng hành Dự án Sinh viên Vươn tầm",
    summary: "Kết nối các nhóm dự án tiềm năng của TDTU tham gia các cuộc thi khởi nghiệp cấp Thành phố và Quốc gia.",
    detail: "SC TDTU đóng vai trò cầu nối thông tin, hỗ trợ truyền thông, tìm kiếm cố vấn chuyên môn và đồng hành cùng các đội thi trong suốt quá trình hoàn thiện sản phẩm mẫu."
  }
];

/* =========================================================
3. KHỞI TẠO KHI TRANG TẢI XONG
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  applyGoogleFormLinks();
  initMobileMenu();
  initCountdown();
  renderActivities("all");
  initFilterButtons();
  initModal();
});

// Gắn tự động link Google Form cho tất cả các nút đăng ký
function applyGoogleFormLinks() {
  const formLinks = document.querySelectorAll(".js-form-link");
  formLinks.forEach((link) => {
    link.href = CONFIG.googleFormUrl;
  });
}

// Menu mobile
function initMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!menuToggle || !navMenu) return;

  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
    });
  });
}

// Đồng hồ đếm ngược thời gian thực
function initCountdown() {
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const statusEl = document.getElementById("countdownStatus");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const targetTime = new Date(CONFIG.eventDate).getTime();

  function updateTimer() {
    const now = Date.now();
    const distance = targetTime - now;

    if (distance <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      if (statusEl) {
        statusEl.textContent = "🎉 Sự kiện Sinh nhật 10 năm SC TDTU đang diễn ra hoặc đã hoàn thành!";
      }
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / 1000 / 60) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// Hiển thị danh sách hoạt động theo danh mục
function renderActivities(filterCategory) {
  const grid = document.getElementById("activitiesGrid");
  if (!grid) return;

  const filtered =
    filterCategory === "all"
      ? ACTIVITIES_DATA
      : ACTIVITIES_DATA.filter((item) => item.category === filterCategory);

  grid.innerHTML = filtered
    .map(
      (item) => `
      <article class="activity-card">
        <div class="activity-thumb">
          <span class="activity-tag">${item.categoryLabel}</span>
          <span class="activity-thumb-icon">${item.icon}</span>
        </div>
        <div class="activity-body">
          <span class="activity-date">📅 ${item.date}</span>
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
          <button class="card-detail-btn" data-id="${item.id}">
            Xem chi tiết →
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

// Xử lý nút lọc
function initFilterButtons() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const category = btn.getAttribute("data-filter");
      renderActivities(category);
    });
  });
}

// Xử lý Modal xem chi tiết hoạt động
function initModal() {
  const modal = document.getElementById("activityModal");
  const modalClose = document.getElementById("modalClose");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const grid = document.getElementById("activitiesGrid");

  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDate = document.getElementById("modalDate");
  const modalDesc = document.getElementById("modalDesc");

  if (!modal || !grid) return;

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".card-detail-btn");
    if (!btn) return;

    const id = Number(btn.getAttribute("data-id"));
    const item = ACTIVITIES_DATA.find((act) => act.id === id);
    if (!item) return;

    if (modalCategory) modalCategory.textContent = item.categoryLabel;
    if (modalTitle) modalTitle.textContent = item.title;
    if (modalDate) modalDate.textContent = `📅 Thời gian: ${item.date}`;
    if (modalDesc) modalDesc.textContent = item.detail;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}
