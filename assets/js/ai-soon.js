/* =====================================================================
   LULU AI Coming Soon Page
   Live Countdown + Demo Preview Chat + Local Waitlist Form
   ===================================================================== */

(function () {
  "use strict";

  const WORK_EMAIL = "lulu.lailamo@gmail.com";
  const WAITLIST_KEY = "lulu-ai-waitlist";

  // 1) Countdown Timer (Target: Feb 1, 2027 18:00 EET — auto-adjusts if past)
  const targetDate = new Date("2027-02-01T18:00:00+02:00").getTime();
  const dEl = document.getElementById("cd-days");
  const hEl = document.getElementById("cd-hours");
  const mEl = document.getElementById("cd-mins");
  const sEl = document.getElementById("cd-secs");

  function pad(n) { return String(Math.max(0, n)).padStart(2, "0"); }

  function updateCountdown() {
    if (!dEl) return;
    let diff = targetDate - Date.now();
    if (diff < 0) diff = 0;
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    dEl.textContent = pad(days);
    hEl.textContent = pad(hours);
    mEl.textContent = pad(mins);
    sEl.textContent = pad(secs);
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 2) Interactive Demo Chat Preview (Clearly marked as preview until live AI launches)
  const chatBody = document.getElementById("demo-chat-body");
  const chatForm = document.getElementById("demo-chat-form");
  const chatInput = document.getElementById("demo-chat-input");

  const cannedReplies = [
    {
      match: ["خدم", "بتعملي", "اسعار", "سعر", "باقات", "تطوير", "مواقع"],
      reply: "✨ (معاينة تجريبية) أقدّم تطوير صفحات هبوط ومواقع كاملة متعددة الصفحات متجاوبة، بالإضافة لخدمة استضافة المواقع على GitHub Pages وربط الدومينات! عند إطلاق الذكاء الاصطناعي الكامل سأقدر أقدّم لك عرض سعر فوري."
    },
    {
      match: ["فارس", "fares", "fa5", "شريك"],
      reply: "🤝 (معاينة تجريبية) شريكنا التقني هو المبرمج Fares Khames صاحب شركة FA5 — يساعدنا في البرمجة والحلول المتقدمة للمشاريع المشتركة! زوري صفحته من هنا: https://fareskhamesfa5.github.io/FA5/"
    },
    {
      match: ["تواصل", "ايميل", "جيميل", "بريد", "gmail", "email"],
      reply: "💌 (معاينة تجريبية) يمكنك التواصل مع Laila Mohammed (Lulu) للعمل عبر جيميل: lulu.lailamo@gmail.com أو عبر صفحة تواصل معنا."
    },
    {
      match: ["استضاف", "hosting", "github", "نشر", "رفع"],
      reply: "☁️ (معاينة تجريبية) نجهز الموقع بملفات منظمة جدًا جاهزة للرفع على GitHub Pages أو الاستضافات السحابية مع HTTPS وسرعة تحميل ممتازة."
    },
    {
      match: ["اهلا", "مرحبا", "هاي", "سلام", "hi", "hello"],
      reply: "أهلًا بك يا قمر 💜 أنا نسخة المعاينة من مساعد Lulu AI! الذكاء الاصطناعي الحقيقي ما زال قيد التطوير وسيرد عليكِ تلقائيًا قريبًا جدًا ✨"
    }
  ];

  function appendMessage(text, role) {
    if (!chatBody) return;
    const div = document.createElement("div");
    div.className = "msg " + role;
    div.textContent = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function getDemoReply(msg) {
    const lower = msg.toLowerCase();
    for (const item of cannedReplies) {
      if (item.match.some((k) => lower.includes(k))) return item.reply;
    }
    return "🤖 (معاينة تجريبية — قريبًا!) شكرًا لرسالتك 💜 حاليًا محرك الذكاء الاصطناعي الكامل قيد التجهيز بالتعاون مع FA5 ليرد عليك بذكاء وبشكل مباشر. يمكنكِ الآن مراسلة Lulu عبر lulu.lailamo@gmail.com ✨";
  }

  function handleSend(text) {
    const clean = text.trim();
    if (!clean) return;
    appendMessage(clean, "user");
    setTimeout(() => appendMessage(getDemoReply(clean), "bot"), 420);
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleSend(chatInput.value);
      chatInput.value = "";
    });
  }

  document.querySelectorAll("[data-quick-prompt]").forEach((btn) => {
    btn.addEventListener("click", () => handleSend(btn.dataset.quickPrompt));
  });

  // 3) Waitlist Email Notification Form
  const waitForm = document.getElementById("waitlist-form");
  const waitInput = document.getElementById("waitlist-email");
  const waitMsg = document.getElementById("waitlist-feedback");

  if (waitForm && waitInput) {
    waitForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = waitInput.value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (waitMsg) waitMsg.textContent = "من فضلك أدخل بريدًا إلكترونيًا صحيحًا.";
        return;
      }
      try {
        const list = JSON.parse(localStorage.getItem(WAITLIST_KEY) || "[]");
        if (!list.includes(email)) list.push(email);
        localStorage.setItem(WAITLIST_KEY, JSON.stringify(list));
      } catch (_) {}

      const subject = encodeURIComponent("تنبيه إطلاق مساعد Lulu AI");
      const body = encodeURIComponent(`مرحبًا Lulu، أرجو إشعاري فور إطلاق مساعد الذكاء الاصطناعي عبر بريدي: ${email}`);
      if (waitMsg) {
        waitMsg.innerHTML = `تم تسجيل بريدك محليًا في المتصفح بنجاح 💜 لإرسال التنبيه مباشرة إلى Lulu: <a href="mailto:${WORK_EMAIL}?subject=${subject}&body=${body}" style="color:var(--purple);font-weight:700;text-decoration:underline;">اضغط هنا لإرساله عبر Gmail</a>`;
      }
      waitInput.value = "";
      if (window.luluToast) window.luluToast("تم حفظ بريدك في قائمة الانتظار ✨");
    });
  }
})();
