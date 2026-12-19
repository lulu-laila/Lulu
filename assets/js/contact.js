/* =====================================================================
   LULU Contact Form — Validation + Mailto / Gmail Composer Helper
   Works 100% statically on GitHub Pages (zero backend required!)
   ===================================================================== */

(function () {
  "use strict";

  const WORK_EMAIL = "lulu.lailamo@gmail.com";
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("contact-status");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (document.getElementById("c-name")?.value || "").trim();
    const email = (document.getElementById("c-email")?.value || "").trim();
    const service = (document.getElementById("c-service")?.value || "").trim();
    const partner = document.getElementById("c-fa5")?.checked ? "نعم (أرغب بدعم شريك البرمجة FA5)" : "لا";
    const msg = (document.getElementById("c-message")?.value || "").trim();

    if (!name || !email || !msg) {
      if (statusEl) {
        statusEl.textContent = "من فضلك املأ الاسم والبريد وتفاصيل المشروع أولًا.";
        statusEl.style.color = "var(--pink-dark)";
      }
      return;
    }

    const subject = encodeURIComponent(`طلب مشروع جديد من ${name} — ${service}`);
    const bodyText =
      `مرحبًا Laila (Lulu) ✨\n\n` +
      `الاسم: ${name}\n` +
      `البريد للرد: ${email}\n` +
      `نوع الخدمة: ${service}\n` +
      `مشاركة الشريك التقني FA5: ${partner}\n\n` +
      `تفاصيل المشروع:\n${msg}\n\n` +
      `---\nتم الإرسال عبر نموذج موقع Lulu الرسمي`;

    const mailtoUrl = `mailto:${WORK_EMAIL}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
    const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(WORK_EMAIL)}&su=${subject}&body=${encodeURIComponent(bodyText)}`;

    if (statusEl) {
      statusEl.style.color = "var(--text)";
      statusEl.innerHTML =
        `تم تجهيز رسالتك بنجاح! 💜 اختر طريقة الإرسال:<br>` +
        `<div class="btn-row" style="margin-top:0.75rem;">` +
        `<a class="btn btn-primary btn-sm" href="${mailtoUrl}">فتح تطبيق البريد</a>` +
        `<a class="btn btn-outline btn-sm" href="${gmailWebUrl}" target="_blank" rel="noopener noreferrer">فتح Gmail على الويب</a>` +
        `</div>`;
    }

    if (window.luluToast) window.luluToast("تم تجهيز رسالتك لـ Lulu ✨");
  });
})();
