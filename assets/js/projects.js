/* =====================================================================
   LULU Portfolio — Projects Loader, Filter, Search & Detail Modal
   Loads assets/data/projects.json (with embedded fallback for file://)
   ===================================================================== */

(function () {
  "use strict";

  const FALLBACK_PROJECTS = [
  {
    "id": "lulu-portfolio-site",
    "title": "موقع LULU التعريفي الرسمي",
    "category": "web",
    "categoryLabel": "تطوير مواقع",
    "status": "مكتمل",
    "badge": "مكتمل ★",
    "partner": true,
    "partnerName": "Fares Khames · FA5",
    "year": "2026",
    "summary": "موقع تعريفي عصري متعدد الصفحات باسم Laila Mohammed (Lulu) مع وضع داكن وفاتح واستيكرات أنمي مخصصة وتوافق كامل مع GitHub Pages.",
    "details": "بُني هذا الموقع بهيكل ملفات منظم بالكامل (HTML5, CSS3, JavaScript ES6+, JSON, SVG) مع نظام ألوان مستوحى مباشرة من لوجو LU (#cb6ce6) وصورة البروفايل الباستيل، بالإضافة إلى صفحة ذكاء اصطناعي (قريبًا) وصفحة مشاريع تفاعلية.",
    "tech": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "SVG Stickers",
      "JSON"
    ],
    "role": "فكرة وهوية Lulu · تطوير وتنظيم مشترك مع FA5",
    "url": "index.html",
    "urlLabel": "استعراض الرئيسية",
    "external": false,
    "cover": "assets/images/lulu-profile.jpg",
    "gradient": "linear-gradient(135deg, #cb6ce6 0%, #ff94cc 100%)"
  },
  {
    "id": "fa5-partner-portal",
    "title": "بوابة الشريك التقني FA5",
    "category": "collab",
    "categoryLabel": "مشاريع مشتركة",
    "status": "شريك",
    "badge": "شراكة FA5",
    "partner": true,
    "partnerName": "Fares Khames · FA5",
    "year": "2026",
    "summary": "المنصة الرسمية للشريك المبرمج Fares Khames صاحب شركة FA5، شريكنا الأساسي في البرمجة وتنفيذ الحلول التقنية للمشاريع المشتركة.",
    "details": "تجمع الشراكة بين لمسة Lulu في تصميم وتطوير صفحات الويب واستضافتها، وخبرة Fares Khames (FA5) البرمجية لتسليم مواقع وتطبيقات متكاملة وموثوقة.",
    "tech": [
      "Collaboration",
      "Web Engineering",
      "GitHub Pages"
    ],
    "role": "شراكة تقنية وربط مشاريع",
    "url": "https://fareskhamesfa5.github.io/FA5/",
    "urlLabel": "زيارة موقع FA5",
    "external": true,
    "sticker": "assets/images/stickers/sticker-laptop-code.svg",
    "gradient": "linear-gradient(135deg, #25133a 0%, #6b218a 55%, #378da8 100%)"
  },
  {
    "id": "lulu-ai-assistant",
    "title": "مساعد Lulu الذكي (Lulu AI)",
    "category": "ai",
    "categoryLabel": "ذكاء اصطناعي",
    "status": "قريبًا",
    "badge": "قريبًا ✨",
    "partner": true,
    "partnerName": "Fares Khames · FA5",
    "year": "2027",
    "summary": "مساعد ذكي مدمج داخل الموقع للرد الفوري على استفسارات العملاء حول تصميم المواقع والباقات والاستضافة ومواعيد التسليم.",
    "details": "حاليًا في مرحلة التطوير والتجربة ليكون جاهزًا للرد التفاعلي بالذكاء الاصطناعي باللغة العربية والإنجليزية داخل صفحة مخصصة بأسلوب لطيف وعصري.",
    "tech": [
      "AI Integration",
      "UI Chat",
      "Coming Soon"
    ],
    "role": "تصميم الواجهة وتجهيز البنية التفاعلية",
    "url": "ai-soon.html",
    "urlLabel": "معاينة صفحة AI",
    "external": false,
    "sticker": "assets/images/stickers/sticker-ai-bot.svg",
    "gradient": "linear-gradient(135deg, #9c3fc0 0%, #ff94cc 60%, #7ee4f7 100%)"
  },
  {
    "id": "template-landing-pastel",
    "title": "صفحة هبوط لعلامة تجارية (نموذج)",
    "category": "web",
    "categoryLabel": "تطوير مواقع",
    "status": "نموذج",
    "badge": "نموذج قابل للتعديل",
    "partner": false,
    "partnerName": "",
    "year": "2026",
    "summary": "مساحة عرض مخصصة لإضافة أحدث صفحات الهبوط (Landing Pages) المصممة للبراندات والمشاريع الصغيرة — عدّلي بياناتها من projects.json.",
    "details": "يمكنكِ استبدال هذا الكارت بأي صفحة هبوط حقيقية قمتِ بتطويرها عن طريق تعديل ملف assets/data/projects.json وإضافة رابط الموقع وصورته خلال دقيقتين فقط.",
    "tech": [
      "HTML5",
      "CSS3",
      "Responsive UI"
    ],
    "role": "قالب عرض في البورتفوليو",
    "url": "contact.html",
    "urlLabel": "اطلبي تصميمًا مماثلًا",
    "external": false,
    "sticker": "assets/images/stickers/sticker-bow.svg",
    "gradient": "linear-gradient(135deg, #ffb7dd 0%, #cb6ce6 100%)"
  },
  {
    "id": "template-hosting-setup",
    "title": "حزمة استضافة ونشر GitHub Pages",
    "category": "hosting",
    "categoryLabel": "استضافة ونشر",
    "status": "نموذج",
    "badge": "نموذج قابل للتعديل",
    "partner": true,
    "partnerName": "Fares Khames · FA5",
    "year": "2026",
    "summary": "مساحة عرض لأعمال تجهيز الاستضافة وربط النطاقات (Domains) وشهادات الأمان HTTPS ونشر المواقع الثابتة بسرعة عالية.",
    "details": "تشمل خدمة الاستضافة ترتيب الملفات، إضافة ملفات .nojekyll و404.html، تحسين سرعة تحميل الصور، وربط الموقع بـ GitHub Pages أو المنصات المجانية والمدفوعة.",
    "tech": [
      "GitHub Pages",
      "DNS / HTTPS",
      "SEO"
    ],
    "role": "تجهيز ونشر واستضافة",
    "url": "services.html",
    "urlLabel": "تفاصيل خدمات الاستضافة",
    "external": false,
    "sticker": "assets/images/stickers/sticker-cloud-host.svg",
    "gradient": "linear-gradient(135deg, #56c9e8 0%, #cb6ce6 100%)"
  },
  {
    "id": "template-gaming-anime-hub",
    "title": "موقع مجتمع ألعاب وأنمي (نموذج)",
    "category": "collab",
    "categoryLabel": "مشاريع مشتركة",
    "status": "نموذج",
    "badge": "نموذج قابل للتعديل",
    "partner": true,
    "partnerName": "Fares Khames · FA5",
    "year": "2026",
    "summary": "مساحة عرض للمشاريع الإبداعية بطابع الأنمي والألعاب والواجهات العصرية المتجاوبة — جاهزة لاستبدالها برابط مشروع حقيقي.",
    "details": "هذا الكارت نموذج عملي لطريقة تنظيم مشاريع الشراكة بين Lulu وFA5 داخل قسم المشاريع مع دعم الفلترة والبحث وعرض التفاصيل داخل نافذة منبثقة (Modal).",
    "tech": [
      "Anime UI",
      "JavaScript",
      "Dark / Light"
    ],
    "role": "قالب عرض في البورتفوليو",
    "url": "contact.html",
    "urlLabel": "ابدئي مشروعك معنا",
    "external": false,
    "sticker": "assets/images/stickers/sticker-gamepad.svg",
    "gradient": "linear-gradient(135deg, #ff94cc 0%, #9b59d0 65%, #4a236b 100%)"
  }
];

  let allProjects = [];
  let activeCategory = "all";
  let searchQuery = "";

  const gridEl = document.getElementById("projects-grid");
  const countEl = document.getElementById("projects-count");
  const searchInput = document.getElementById("project-search");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const modal = document.getElementById("project-modal");
  const modalContent = document.getElementById("modal-body");

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderProjects() {
    if (!gridEl) return;
    const q = searchQuery.trim().toLowerCase();
    const list = allProjects.filter((p) => {
      const matchCat = activeCategory === "all" ||
        (activeCategory === "partner" ? p.partner : p.category === activeCategory);
      const hay = [p.title, p.summary, p.categoryLabel, p.partnerName, ...(p.tech || [])].join(" ").toLowerCase();
      const matchQ = !q || hay.includes(q);
      return matchCat && matchQ;
    });

    if (countEl) countEl.textContent = list.length;

    if (!list.length) {
      gridEl.innerHTML = `
        <div class="card empty-state">
          <img src="assets/images/stickers/sticker-moon-stars.svg" alt="" style="width:76px;margin:0 auto 1rem;">
          <h3>لا توجد مشاريع مطابقة لبحثك</h3>
          <p>جرّب كلمة بحث أخرى أو اختر التصنيف "الكل".</p>
          <button type="button" class="btn btn-soft btn-sm" id="reset-filters-btn">إعادة ضبط الفلتر</button>
        </div>
      `;
      const rst = document.getElementById("reset-filters-btn");
      if (rst) rst.addEventListener("click", () => {
        activeCategory = "all";
        searchQuery = "";
        if (searchInput) searchInput.value = "";
        filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
        renderProjects();
      });
      return;
    }

    gridEl.innerHTML = list.map((p) => {
      const visual = p.cover
        ? `<img class="cover-img" src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy">`
        : `<img class="sticker-art" src="${esc(p.sticker || 'assets/images/stickers/sticker-laptop-code.svg')}" alt="" loading="lazy">`;
      const partnerTag = p.partner ? `<span class="tag cyan">🤝 FA5</span>` : "";
      const tagsHtml = (p.tech || []).slice(0, 3).map((t) => `<span class="tag">${esc(t)}</span>`).join("");
      const extAttr = p.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `
        <article class="card project-card">
          <div class="project-thumb" style="background:${esc(p.gradient)}">
            <span class="project-status-badge">${esc(p.badge || p.status)}</span>
            ${visual}
          </div>
          <div class="project-body">
            <div class="tags" style="margin-bottom:0.65rem;">
              <span class="tag pink">${esc(p.categoryLabel)}</span>
              ${partnerTag}
            </div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.summary)}</p>
            <div class="tags">${tagsHtml}</div>
            <div class="project-footer">
              <button type="button" class="btn btn-soft btn-sm" data-open-modal="${esc(p.id)}">التفاصيل</button>
              <a class="btn btn-primary btn-sm" href="${esc(p.url)}"${extAttr}>${esc(p.urlLabel || "فتح")}</a>
            </div>
          </div>
        </article>
      `;
    }).join("");

    gridEl.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.openModal));
    });
  }

  function openModal(id) {
    const p = allProjects.find((x) => x.id === id);
    if (!p || !modal || !modalContent) return;
    const extAttr = p.external ? ' target="_blank" rel="noopener noreferrer"' : "";
    const partnerRow = p.partner
      ? `<span class="tag cyan">شريك تقني: ${esc(p.partnerName || "Fares Khames · FA5")}</span>`
      : "";
    const techHtml = (p.tech || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("");
    const previewHtml = p.cover
      ? `<img src="${esc(p.cover)}" alt="${esc(p.title)}" style="width:100%;max-height:240px;object-fit:cover;border-radius:18px;margin-bottom:1.2rem;border:1px solid var(--border);">`
      : `<div style="height:150px;border-radius:18px;background:${esc(p.gradient)};display:flex;align-items:center;justify-content:center;margin-bottom:1.2rem;"><img src="${esc(p.sticker || 'assets/images/stickers/sticker-laptop-code.svg')}" alt="" style="width:92px;"></div>`;

    modalContent.innerHTML = `
      ${previewHtml}
      <div class="tags" style="margin-bottom:0.8rem;">
        <span class="tag pink">${esc(p.categoryLabel)}</span>
        <span class="tag mint">${esc(p.badge || p.status)}</span>
        <span class="tag">${esc(p.year)}</span>
        ${partnerRow}
      </div>
      <h2 style="font-size:1.6rem;">${esc(p.title)}</h2>
      <p style="font-size:1rem;">${esc(p.details || p.summary)}</p>
      <p style="font-size:0.9rem;color:var(--text-soft);"><strong>الدور:</strong> ${esc(p.role)}</p>
      <div class="tags" style="margin-bottom:1.5rem;">${techHtml}</div>
      <div class="btn-row">
        <a class="btn btn-primary" href="${esc(p.url)}"${extAttr}>${esc(p.urlLabel || "فتح المشروع")}</a>
        <a class="btn btn-outline" href="contact.html">اطلب مشروعًا مشابهًا</a>
      </div>
    `;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  // Events
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.filter || "all";
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderProjects();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      renderProjects();
    });
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest("[data-close-modal]")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  // Load JSON with safe fallback
  if (gridEl) {
    fetch("assets/data/projects.json")
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        allProjects = Array.isArray(data) ? data : FALLBACK_PROJECTS;
        renderProjects();
      })
      .catch(() => {
        allProjects = FALLBACK_PROJECTS;
        renderProjects();
      });
  }
})();
