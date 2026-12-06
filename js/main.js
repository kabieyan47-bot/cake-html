/**
 * 巷弄菓子室 Alley Patisserie — 全站互動與 GA4 / GTM 事件追蹤
 */

// 確保 dataLayer 在任何事件觸發前已初始化
window.dataLayer = window.dataLayer || [];

document.addEventListener("DOMContentLoaded", function () {
  initMobileNav();
  initProductFilters();
  initWhatsAppTracking();
});

/**
 * 手機版導覽列開關
 */
function initMobileNav() {
  var toggleBtn = document.querySelector(".nav-toggle");
  var navMenu = document.querySelector(".nav-menu");

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener("click", function () {
    var isOpen = navMenu.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // 點擊選單連結後自動收起
  navMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });

  // 按 ESC 收起選單
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      navMenu.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });
}

/**
 * 產品頁分類篩選（products.html）
 */
function initProductFilters() {
  var filterButtons = document.querySelectorAll(".filter-btn");
  var productCards = document.querySelectorAll(".product-card[data-category]");

  if (!filterButtons.length || !productCards.length) return;

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var selected = btn.getAttribute("data-filter") || "all";

      filterButtons.forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");

      productCards.forEach(function (card) {
        var categories = (card.getAttribute("data-category") || "").split(" ");
        if (selected === "all" || categories.indexOf(selected) !== -1) {
          card.classList.remove("is-hidden");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });
}

/**
 * WhatsApp 點擊追蹤：推送 whatsapp_click 事件至 GTM dataLayer（供 GA4 接收）
 */
function initWhatsAppTracking() {
  var waLinks = document.querySelectorAll('a[href*="wa.me"]');

  waLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      var buttonLocation = link.getAttribute("data-wa-location") || "unknown";
      var productName = link.getAttribute("data-wa-product") || "general_inquiry";

      window.dataLayer.push({
        event: "whatsapp_click",
        button_location: buttonLocation,
        product_name: productName,
        page_title: document.title,
        page_path: window.location.pathname
      });
    });
  });
}
