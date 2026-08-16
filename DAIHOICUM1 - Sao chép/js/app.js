const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzbyn4r8o6rsFywPZH639E9On07nXYCMtqTTG6PvHLrk5s2vsc5B5L3avpsk9WEDemR/exec";

window.addEventListener("DOMContentLoaded", () => {
  const savedUser = localStorage.getItem("checkinUser");
  if (savedUser) {
    enterMainApp();
  }
});

function goToStep(stepName) {
  document.getElementById("step-welcome")?.classList.add("hidden");
  document.getElementById("step-form")?.classList.add("hidden");
  document.getElementById("step-success")?.classList.add("hidden");

  if (stepName === "form") document.getElementById("step-form")?.classList.remove("hidden");
  else if (stepName === "success") document.getElementById("step-success")?.classList.remove("hidden");
  else document.getElementById("step-welcome")?.classList.remove("hidden");
}

function openWelcomeLetter() {
  const savedUser = localStorage.getItem("checkinUser");
  let delegateType = "";
  let fullname = "";

  if (savedUser) {
    const user = JSON.parse(savedUser);
    delegateType = user.delegateType || "";
    fullname = user.fullname || "";
  }

  let messageContent = "";
  const typeLower = delegateType.toLowerCase();

  if (typeLower.includes("chinh-thuc") || typeLower.includes("chính thức")) {
    messageContent = `Nhiệt liệt chào mừng Đại biểu chính thức! <strong>${fullname}</strong>,<br><br>Sự có mặt của đồng chí là niềm tự hào, góp phần quan trọng vào thành công của Đại hội Chi đoàn Tổ dân phố số 3. Ban tổ chức trân trọng cảm ơn tinh thần trách nhiệm và nhiệt huyết tuổi trẻ của đồng chí. Chúc đồng chí sức khỏe và hoàn thành tốt nhiệm vụ đại biểu!`;
  } else {
    messageContent = `Kính thưa Quý vị Đại biểu, Quý khách quý! <strong>${fullname}</strong>,<br><br>Sự hiện diện của các đồng chí lãnh đạo và Quý khách quý là niềm vinh hạnh lớn lao, là nguồn cổ vũ tinh thần to lớn cho tuổi trẻ Chi đoàn Tổ dân phố số 3. Ban tổ chức xin trân trọng cảm ơn tình cảm quý báu của Quý vị. Kính chúc Quý đại biểu luôn dồi dào sức khỏe, hạnh phúc!`;
  }

  const letterContent = document.getElementById("letter-content");
  const letterClosed = document.getElementById("letter-closed");
  const letterOpened = document.getElementById("letter-opened");

  if (letterContent) letterContent.innerHTML = messageContent;
  if (letterClosed) letterClosed.style.display = "none";
  if (letterOpened) letterOpened.style.display = "block";
}

async function submitCheckin(event) {
  event.preventDefault();
  const fullname = document.getElementById("fullname").value.trim();
  const unit = document.getElementById("unit").value.trim();
  const position = document.getElementById("position").value.trim();
  const delegateType = document.getElementById("delegateType").value;

  if (!fullname || !unit || !delegateType) return;

  const userData = { fullname, unit, position, delegateType };

  localStorage.setItem("checkinUser", JSON.stringify(userData));

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "checkin", fullname, unit, position, delegateType })
    });
  } catch (error) { 
    console.error("Lỗi gửi dữ liệu Check-in:", error); 
  }

  const successName = document.getElementById("success-name");
  if (successName) {
    successName.innerHTML = `
      <strong style="color: var(--primary-blue); font-size: 1.1rem;">${fullname}</strong><br>
      <span style="font-size: 0.88rem; color: var(--text-muted); font-weight: normal;">${position ? position + ' - ' : ''}${unit}</span>
    `;
  }

  const letterClosed = document.getElementById("letter-closed");
  const letterOpened = document.getElementById("letter-opened");
  if (letterClosed) letterClosed.style.display = "block";
  if (letterOpened) letterOpened.style.display = "none";

  goToStep("success");
}

function enterMainApp() {
  document.getElementById("checkin-screen")?.classList.add("hidden");
  document.getElementById("main-screen")?.classList.remove("hidden");
  renderHome();
}

function navigateTo(page) {
  document.querySelectorAll(".nav-links a").forEach(el => el.classList.remove("active"));
  const activeNav = document.getElementById(`nav-${page}`);
  if (activeNav) activeNav.classList.add("active");

  const navLinks = document.getElementById("navLinks");
  if (navLinks) navLinks.classList.remove("show");

  switch (page) {
    case "home": renderHome(); break;
    case "chuongtrinh": renderChuongTrinh(); break;
    case "vankien": renderVankien(); break;
    case "gioithieu": renderGioithieu(); break;
    case "events": renderEvents(); break;
    default: renderHome();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleMenu() {
  document.getElementById("navLinks")?.classList.toggle("show");
}

function renderHome() {
  const root = document.getElementById("app-root");
  if (!root) return;

  // Lấy tối đa 3 sự kiện nổi bật hiển thị ở trang chủ
  const featuredEvents = (appData.cumEvents || []).slice(0, 3);

  const featuredEventsHTML = featuredEvents.map(item => `
    <div class="featured-card" onclick="openEventModal(${item.id})">
      <img src="${item.image}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/90x80'">
      <div class="featured-info">
        <div class="featured-title">${item.title}</div>
        <span class="featured-date">📅 ${item.date}</span>
      </div>
    </div>
  `).join('');

  root.innerHTML = `
    <!-- 1. TRUY CẬP NHANH -->
    <section class="section-block">
      <h3 class="block-title">TRUY CẬP NHANH</h3>
      <div class="quick-access-grid">
        <div onclick="navigateTo('vankien')" class="qa-item">
          <div class="qa-icon">📄</div>
          <span>Văn kiện Đại hội</span>
        </div>
        <div onclick="navigateTo('gioithieu')" class="qa-item">
          <div class="qa-icon">👥</div>
          <span>Giới thiệu chi đoàn</span>
        </div>
        <div onclick="navigateTo('chuongtrinh')" class="qa-item">
          <div class="qa-icon">📅</div>
          <span>Chương trình đại hội</span>
        </div>
        <div onclick="navigateTo('events')" class="qa-item">
          <div class="qa-icon">🖼️</div>
          <span>Album hoạt động</span>
        </div>
      </div>
    </section>

    <!-- 2. VIDEO ĐẠI HỘI & SỰ KIỆN NỔI BẬT -->
    <div class="home-grid-row">
      <div class="timeline-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
          <h3 class="block-title" style="margin:0;">VIDEO ĐẠI HỘI</h3>
        </div>
        <div class="video-container">
          <video controls style="width: 100%; height: auto; border-radius: 8px;">
            <source src="${appData.video}" type="video/mp4">
            Trình duyệt không hỗ trợ phát video.
          </video>
        </div>
      </div>

      <div class="info-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
          <h3 class="block-title" style="margin:0;">SỰ KIỆN NỔI BẬT</h3>
          <span style="font-size:0.85rem; color:var(--primary-blue); font-weight:700; cursor:pointer;" onclick="navigateTo('events')">Xem tất cả →</span>
        </div>
        <div class="featured-events-grid">
          ${featuredEventsHTML}
        </div>
      </div>
    </div>
  `;
}

function renderChuongTrinh() {
  const root = document.getElementById("app-root");
  if (!root) return;

  const timelineHTML = appData.timeline.map(item => {
    // Kiểm tra nếu mục chứa nội dung đón tiếp/check-in
    const labelLower = item.label.toLowerCase();
    const isCheckin = labelLower.includes("check-in") || labelLower.includes("đón tiếp");

    // Chỉ lấy mốc thời gian bắt đầu (Ví dụ: "07:30 - 08:00" -> "07:30")
    const startTime = item.time ? item.time.split('-')[0].trim() : '';

    return `
      <div class="v-timeline-item">
        <div class="v-timeline-node">${item.icon}</div>
        <div class="v-timeline-content">
          ${isCheckin && startTime ? `<div class="v-timeline-time">${startTime}</div>` : ''}
          <div class="v-timeline-label">${item.label}</div>
        </div>
      </div>
    `;
  }).join('');

  root.innerHTML = `
    <div class="home-grid-row">
      <div class="info-card">
        <h3 class="block-title">THÔNG TIN ĐẠI HỘI</h3>
        <div class="info-item">
          <span style="font-size: 1.3rem;">📅</span>
          <div>
            <strong style="font-size:0.8rem; color:#64748b;">Thời gian</strong>
            <p style="margin:0; font-weight:700;">16/08/2026</p>
          </div>
        </div>
        <div class="info-item">
          <span style="font-size: 1.3rem;">📍</span>
          <div>
            <strong style="font-size:0.8rem; color:#64748b;">Địa điểm</strong>
            <p style="margin:0; font-weight:700;">53/62 Trần Quý Cáp</p>
          </div>
        </div>
        <div class="info-item">
          <span style="font-size: 1.3rem;">🚩</span>
          <div>
            <strong style="font-size:0.8rem; color:#64748b;">Nhiệm kỳ</strong>
            <p style="margin:0; font-weight:700;">2026 - 2027</p>
          </div>
        </div>
      </div>

      <div class="timeline-card">
        <h3 class="block-title">TIMELINE CHƯƠNG TRÌNH ĐẠI HỘI</h3>
        <div class="vertical-timeline">
          ${timelineHTML}
        </div>
      </div>
    </div>
  `;
}

function renderVankien() {
  const root = document.getElementById("app-root");
  if (!root) return;

  root.innerHTML = `
    <section class="section-block">
      <h3 class="block-title">📄 VĂN KIỆN ĐẠI HỘI</h3>
      <div class="doc-list">
        ${appData.documents.map(d => `
          <div class="doc-item">
            <div>
              <strong>${d.title}</strong>
            </div>
            <a href="${d.src}" target="_blank" class="btn-doc-action btn-view">Xem</a>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function renderGioithieu() {
  const root = document.getElementById("app-root");
  if (!root) return;
  root.innerHTML = `<section class="section-block"><h3 class="block-title">👥 GIỚI THIỆU CHI ĐOÀN</h3><img src="images/Chidoan3.jpg" style="width:100%; border-radius:8px;" onerror="this.src='https://via.placeholder.com/1200x400'"></section>`;
}

function renderEvents() {
  const root = document.getElementById("app-root");
  if (!root) return;
  root.innerHTML = `
    <section class="section-block">
      <h3 class="block-title">🖼️ HOẠT ĐỘNG & SỰ KIỆN</h3>
      <div class="featured-events-grid" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));">
        ${appData.cumEvents.map(e => `
          <div class="featured-card" onclick="openEventModal(${e.id})">
            <img src="${e.image}" onerror="this.src='https://via.placeholder.com/90'">
            <div>
              <strong>${e.title}</strong>
              <p style="font-size:0.8rem; color:var(--text-muted); margin-top: 4px;">${e.summary || ''}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function renderModalContainer(innerContentHTML) {
  return `
    <div style="width: 100%; max-width: 600px; max-height: 80vh; overflow-y: auto; padding-right: 4px; box-sizing: border-box;">
      ${innerContentHTML}
    </div>
  `;
}

function openBchModal(id) {
  const m = appData.bchMembers.find(item => item.id === id);
  if (!m) return;
  
  const partyInfo = m.isPartyMember || m.PartyMember;
  const partyHTML = partyInfo ? `<p style="margin: 4px 0;"><strong>Đảng viên:</strong> ${partyInfo}</p>` : '';

  const modalBody = document.getElementById("modal-body");
  if (modalBody) {
    const innerHTML = `
      <div style="display: flex; align-items: center; gap: 20px; flex-wrap: wrap;">
        <div style="flex-shrink: 0; text-align: center;">
          <img src="${m.avatar}" alt="${m.name}" style="width: 110px; height: 110px; border-radius: 50%; object-fit: cover; border: 3px solid var(--primary-blue);" onerror="this.src='https://via.placeholder.com/110'">
        </div>
        <div style="flex: 1; min-width: 180px;">
          <h3 style="margin-top: 0; margin-bottom: 10px; color: var(--primary-blue);">${m.name}</h3>
          <p style="margin: 4px 0;"><strong>Đơn vị:</strong> ${m.unit || 'Chưa cập nhật'}</p>
          <p style="margin: 4px 0;"><strong>Ngày sinh:</strong> ${m.dob || 'Chưa cập nhật'}</p>
          <p style="margin: 4px 0;"><strong>Trình độ:</strong> ${m.degree || 'Chưa cập nhật'}</p>
          <p style="margin: 4px 0;"><strong>Lý luận chính trị:</strong> ${m.llct || 'Chưa cập nhật'}</p>
          ${partyHTML}
        </div>
      </div>
    `;
    modalBody.innerHTML = renderModalContainer(innerHTML);
  }

  document.getElementById("bch-modal")?.classList.remove("hidden");
}

function openEventModal(id) {
  const e = appData.cumEvents.find(item => item.id === id);
  if (!e) return;

  const modalBody = document.getElementById("modal-body");
  if (modalBody) {
    const innerHTML = `
      <div class="event-detail-container">
        <h3 style="color: var(--primary-blue); margin-top: 0; margin-bottom: 12px; font-size: 1.25rem; line-height: 1.4; padding-right: 20px;">${e.title}</h3>
        
        <div style="font-size: 0.88rem; color: #64748b; margin-bottom: 15px; display: flex; align-items: center; gap: 6px;">
          <span>📅</span> <strong>Thời gian:</strong> ${e.date || 'Chưa cập nhật'}
        </div>

        <div style="text-align: center; margin-bottom: 15px;">
          <img src="${e.image}" alt="${e.title}" style="width: 100%; max-height: 280px; object-fit: cover; border-radius: 8px;" onerror="this.src='https://via.placeholder.com/400x200'">
        </div>

        ${e.summary ? `<div style="background-color: #f8fafc; padding: 10px 12px; border-left: 4px solid var(--primary-blue); margin-bottom: 15px; font-style: italic; color: #475569; border-radius: 0 6px 6px 0;">${e.summary}</div>` : ''}

        <div style="line-height: 1.6; color: #334155; font-size: 0.95rem; text-align: justify; white-space: pre-line;">
          ${e.content || 'Nội dung chi tiết đang được cập nhật...'}
        </div>
      </div>
    `;
    modalBody.innerHTML = renderModalContainer(innerHTML);
  }

  document.getElementById("bch-modal")?.classList.remove("hidden");
}

function closeBchModal() { 
  document.getElementById("bch-modal")?.classList.add("hidden"); 
}