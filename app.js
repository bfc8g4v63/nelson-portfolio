const projectDetails = {
  pms: { title: 'PMS', subtitle: '生產管理平台', description: '把生產現場常用的管理流程收斂為單一桌面工具，支援 SOP、帳號權限及資料報表的日常操作。', tags: ['Python', 'Tkinter', 'JSON', 'Workflow'] },
  enum: { title: 'EnumGuardian', subtitle: 'USB 裝置管理工具', description: '以桌面應用程式協助管理 USB / ENUM 裝置狀態，結合 Registry 操作與自動化排程，減少重複的人工作業。', tags: ['Python', 'Tkinter', 'Windows Registry', 'Automation'] },
  network: { title: 'Automatic Internet', subtitle: '網路診斷工具', description: '將 Ping、Traceroute 與網路狀態檢查集中成可重複執行的 CLI 流程，協助快速輸出檢測結果。', tags: ['Python', 'CLI', 'Networking', 'Diagnostics'] },
  label: { title: 'Label Generator', subtitle: '標籤產生工具', description: '讓標籤格式、資料匯入與批次列印形成完整流程，降低人工製作與轉檔時的錯誤率。', tags: ['Python', 'PyQt6', 'Excel', 'CSV'] },
  ttl: { title: 'TTL_PASS', subtitle: 'Wi-Fi 不計量工具', description: '針對 Wi-Fi 網路使用場景整理 TTL 與封包處理機制，提供流量優化與連線監控的操作入口。', tags: ['Python', 'CLI', 'Wi-Fi', 'Packet Handling'] },
  cr: { title: 'CR 報價系統', subtitle: '會員管理系統', description: '以 Web 服務整合報價、會員帳號與資料查詢，讓管理端能更清楚掌握報價內容與歷程。', tags: ['Python', 'Flask', 'Web App', 'Reporting'] },
  tbh: { title: 'TBH 偏好眠', subtitle: '遊戲自動化工具', description: '結合圖像辨識與桌面控制，實驗性地將重複操作流程自動化，並提供可追蹤的腳本執行方式。', tags: ['Python', 'PyQt6', 'OpenCV', 'OCR'] },
  family: { title: 'Family Event', subtitle: '家族活動網站', description: '為家族活動建立資訊統一入口，包含公告、報名、成員與活動照片等能被共同使用的功能。', tags: ['HTML', 'CSS', 'JavaScript', 'Responsive'] },
  iem: { title: 'IEM Platform', subtitle: '營運資料整合平台', description: '持續開發中的企業資料平台，聚焦 NS 資料整合、ETL 管線、儀表板與安全權限，讓資料真正能支援營運決策。', tags: ['Python', 'PyQt6', 'PostgreSQL', 'ETL', 'Dashboard'] }
};

const dialog = document.querySelector('#project-dialog');
const closeDialog = document.querySelector('.dialog-close');
const openProject = (key) => {
  const project = projectDetails[key];
  if (!project) return;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-subtitle').textContent = project.subtitle;
  document.querySelector('#dialog-description').textContent = project.description;
  document.querySelector('#dialog-tags').innerHTML = project.tags.map((tag) => `<span>${tag}</span>`).join('');
  dialog.showModal();
};

document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('click', (event) => {
    if (event.target.closest('button') || event.currentTarget === card) openProject(card.dataset.project);
  });
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openProject(card.dataset.project); }
  });
});
closeDialog.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

const projectTrack = document.querySelector('.project-track');
const scrollProjects = (direction) => {
  projectTrack.scrollBy({ left: direction * Math.max(projectTrack.clientWidth * .72, 420), behavior: 'smooth' });
};
document.querySelectorAll('.project-nav').forEach((button) => {
  button.addEventListener('click', () => scrollProjects(Number(button.dataset.direction)));
});
projectTrack.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    scrollProjects(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
projectTrack.addEventListener('wheel', (event) => {
  if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
    event.preventDefault();
    projectTrack.scrollLeft += event.deltaY;
  }
}, { passive: false });
let dragStartX = 0;
let dragStartScroll = 0;
let dragged = false;
projectTrack.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  dragStartX = event.clientX;
  dragStartScroll = projectTrack.scrollLeft;
  dragged = false;
  projectTrack.setPointerCapture(event.pointerId);
  projectTrack.classList.add('is-dragging');
});
projectTrack.addEventListener('pointermove', (event) => {
  if (!projectTrack.classList.contains('is-dragging')) return;
  const distance = event.clientX - dragStartX;
  if (Math.abs(distance) > 4) dragged = true;
  projectTrack.scrollLeft = dragStartScroll - distance;
});
const stopDragging = () => projectTrack.classList.remove('is-dragging');
projectTrack.addEventListener('pointerup', stopDragging);
projectTrack.addEventListener('pointercancel', stopDragging);
projectTrack.addEventListener('click', (event) => {
  if (!dragged) return;
  event.preventDefault();
  event.stopPropagation();
  dragged = false;
}, true);

const dotData = {
  'python-dots': [[45,250],[110,232],[175,190],[240,125],[305,75],[370,52],[435,40],[500,33],[565,29],[630,25],[695,23]],
  'gui-dots': [[45,252],[110,240],[175,210],[240,165],[305,125],[370,100],[435,82],[500,69],[565,61],[630,56],[695,52]],
  'data-dots': [[45,255],[110,251],[175,232],[240,195],[305,158],[370,130],[435,109],[500,91],[565,81],[630,74],[695,68]],
  'etl-dots': [[45,260],[110,258],[175,246],[240,218],[305,188],[370,160],[435,137],[500,118],[565,99],[630,84],[695,76]],
  'api-dots': [[45,265],[110,260],[175,252],[240,232],[305,205],[370,175],[435,151],[500,129],[565,110],[630,96],[695,87]],
  'arch-dots': [[45,275],[110,270],[175,265],[240,255],[305,240],[370,220],[435,198],[500,177],[565,160],[630,142],[695,126]]
};
Object.entries(dotData).forEach(([className, points]) => {
  const group = document.querySelector(`.${className}`);
  if (group) group.innerHTML = points.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="3.8"/>`).join('');
});

const formatCount = (value, suffix) => `${Number(value).toLocaleString('en-US')}${suffix}`;
const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const node = entry.target;
    const end = Number(node.dataset.count);
    const suffix = node.dataset.suffix ?? '';
    const startedAt = performance.now();
    const duration = 800;
    const tick = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      node.textContent = formatCount(Math.round(end * (1 - Math.pow(1 - progress, 3))), suffix);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    observer.unobserve(node);
  });
}, { threshold: .5 });
document.querySelectorAll('[data-count]').forEach((node) => counterObserver.observe(node));
document.querySelector('#year').textContent = new Date().getFullYear();
