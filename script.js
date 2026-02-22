// Smooth UX helpers
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile nav toggle
const menuBtn = document.querySelector(".menuBtn");
const mobileNav = document.querySelector(".mobileNav");

if (menuBtn && mobileNav) {
  menuBtn.addEventListener("click", () => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!expanded));
    mobileNav.hidden = expanded;

    // label toggle
    menuBtn.setAttribute("aria-label", expanded ? "메뉴 열기" : "메뉴 닫기");
  });

  // Close mobile menu when clicking a link
  mobileNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "메뉴 열기");
      mobileNav.hidden = true;
    });
  });
}

// Copy current page link
const copyBtn = document.getElementById("copyLinkBtn");
const copyHint = document.getElementById("copyHint");

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    // fallback
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const ok = await copyToClipboard(location.href);
    if (copyHint) {
      copyHint.textContent = ok ? "링크를 복사했습니다." : "복사에 실패했습니다. 주소를 직접 복사해 주세요.";
      setTimeout(() => (copyHint.textContent = ""), 2400);
    }
  });
}