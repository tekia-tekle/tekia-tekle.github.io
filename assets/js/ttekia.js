/*==================== MENU SHOW Y HIDDEN ====================*/
const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}

if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll(".nav__link");

function linkAction() {
  const navMenu = document.getElementById("nav-menu");
  navMenu.classList.remove("show-menu");
}
navLink.forEach((n) => n.addEventListener("click", linkAction));

/*==================== ACCORDION SKILLS ====================*/
const skillsContent = document.getElementsByClassName("skills__content"),
  skillsHeader = document.querySelectorAll(".skills__header");

function toggleSkills() {
  let itemClass = this.parentNode.className;

  for (let i = 0; i < skillsContent.length; i++) {
    skillsContent[i].className = "skills__content skills__close";
  }
  if (itemClass === "skills__content skills__close") {
    this.parentNode.className = "skills__content skills__open";
  }
}

skillsHeader.forEach((el) => {
  el.addEventListener("click", toggleSkills);
});

/*==================== QUALIFICATION TABS ====================*/
const tabs = document.querySelectorAll("[data-target]"),
  tabContents = document.querySelectorAll("[data-content]");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = document.querySelector(tab.dataset.target);

    // Remove active class from all tab contents
    tabContents.forEach((tabContent) => {
      tabContent.classList.remove("qualification__active");
    });

    // Add active class to target content
    if (target) {
      target.classList.add("qualification__active");
    }

    // Remove active class from all tabs
    tabs.forEach((t) => {
      t.classList.remove("qualification__active");
    });

    // Add active class to clicked tab
    tab.classList.add("qualification__active");
  });
});

/*==================== SERVICES MODAL ====================*/
const modalViews = document.querySelectorAll(".services__modal"),
  modalBtns = document.querySelectorAll(".services__button"),
  modalCloses = document.querySelectorAll(".services__modal-close");

let modal = function (modalClick) {
  modalViews[modalClick].classList.add("active-modal");
};

modalBtns.forEach((modalBtn, i) => {
  modalBtn.addEventListener("click", (e) => {
    e.preventDefault();
    modal(i);
  });
});

modalCloses.forEach((modalClose) => {
  modalClose.addEventListener("click", () => {
    modalViews.forEach((modalView) => {
      modalView.classList.remove("active-modal");
    });
  });
});

/*==================== CLOSE MODAL ON OUTSIDE CLICK ====================*/
window.addEventListener("click", (e) => {
  modalViews.forEach((modalView) => {
    if (e.target === modalView) {
      modalView.classList.remove("active-modal");
    }
  });
});

/*==================== CLOSE MODAL ON ESC KEY ====================*/
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modalViews.forEach((modalView) => {
      modalView.classList.remove("active-modal");
    });
  }
});

/*==================== PORTFOLIO SWIPER ====================*/
var swiper = new Swiper(".portfolio__container", {
  cssMode: true,
  loop: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  /* Keyboard control */
  keyboard: {
    enabled: true,
  },
  /* Grab cursor */
  grabCursor: true,
});

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll("section[id]");

function scrollActive() {
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 50;
    const sectionId = current.getAttribute("id");

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document
        .querySelector(".nav__menu a[href*=" + sectionId + "]")
        .classList.add("active-link");
    } else {
      document
        .querySelector(".nav__menu a[href*=" + sectionId + "]")
        .classList.remove("active-link");
    }
  });
}
window.addEventListener("scroll", scrollActive);

/*==================== CHANGE BACKGROUND HEADER ====================*/
function scrollHeader() {
  const nav = document.getElementById("header");
  if (this.scrollY >= 80) nav.classList.add("scroll-header");
  else nav.classList.remove("scroll-header");
}
window.addEventListener("scroll", scrollHeader);

/*==================== SHOW SCROLL UP ====================*/
function scrollUp() {
  const scrollUp = document.getElementById("scroll-up");
  if (this.scrollY >= 560) scrollUp.classList.add("show-scroll");
  else scrollUp.classList.remove("show-scroll");
}
window.addEventListener("scroll", scrollUp);

/*==================== DARK LIGHT THEME ====================*/
const themeButton = document.getElementById("theme-button");
const darkTheme = "dark-theme";
const iconTheme = "uil-sun";

const selectedTheme = localStorage.getItem("selected-theme");
const selectedIcon = localStorage.getItem("selected-icon");

const getCurrentTheme = () =>
  document.body.classList.contains(darkTheme) ? "dark" : "light";
const getCurrentIcon = () =>
  themeButton.classList.contains(iconTheme) ? "uil-moon" : "uil-sun";

if (selectedTheme) {
  document.body.classList[selectedTheme === "dark" ? "add" : "remove"](
    darkTheme
  );
  themeButton.classList[selectedIcon === "uil-moon" ? "add" : "remove"](
    iconTheme
  );
}

themeButton.addEventListener("click", () => {
  document.body.classList.toggle(darkTheme);
  themeButton.classList.toggle(iconTheme);
  localStorage.setItem("selected-theme", getCurrentTheme());
  localStorage.setItem("selected-icon", getCurrentIcon());
});

/*==================== CONTACT FORM HANDLING ====================*/
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get form data
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Basic validation
    if (!name || !email || !message) {
      showFormNotification("Please fill in all fields", "error");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showFormNotification("Please enter a valid email address", "error");
      return;
    }

    // Create mailto link with form data
    const subject = `Portfolio Contact from ${name}`;
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
    window.location.href = `mailto:tekia.tekle.atsbeha@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Show success message
    showFormNotification("Message sent successfully!", "success");

    // Reset form
    contactForm.reset();
  });
}

/*==================== FORM NOTIFICATION ====================*/
function showFormNotification(message, type) {
  // Remove existing notification
  const existingNotification = document.querySelector(".form-notification");
  if (existingNotification) {
    existingNotification.remove();
  }

  // Create notification element
  const notification = document.createElement("div");
  notification.className = `form-notification form-notification--${type}`;
  notification.textContent = message;

  // Style the notification
  notification.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    padding: 1rem 2rem;
    border-radius: 8px;
    color: #fff;
    font-weight: 500;
    z-index: 1000;
    animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    ${
      type === "success"
        ? "background-color: #4CAF50;"
        : "background-color: #f44336;"
    }
  `;

  // Add to body
  document.body.appendChild(notification);

  // Remove after 3 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.remove();
    }
  }, 3000);
}

/*==================== ADD ANIMATION STYLES DYNAMICALLY ====================*/
const animationStyles = document.createElement("style");
animationStyles.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes fadeOut {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }
`;
document.head.appendChild(animationStyles);

/*==================== SCROLL REVEAL ANIMATION ====================*/
function scrollReveal() {
  const revealElements = document.querySelectorAll(
    ".about__data, .skills__content, .qualification__data, .portfolio__content, .contact__information, .contact__form, .home__data, .home__img"
  );

  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100) {
      element.classList.add("reveal-active");
    }
  });
}

// Add reveal styles
const revealStyles = document.createElement("style");
revealStyles.textContent = `
  .about__data,
  .skills__content,
  .qualification__data,
  .portfolio__content,
  .contact__information,
  .contact__form,
  .home__data,
  .home__img {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  
  .reveal-active {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(revealStyles);

window.addEventListener("scroll", scrollReveal);
// Initial check on load
window.addEventListener("load", scrollReveal);

/*==================== SMOOTH SCROLL FOR ANCHOR LINKS ====================*/
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");

    // Skip if it's just "#"
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      e.preventDefault();

      const headerHeight = document.getElementById("header").offsetHeight;
      const targetPosition =
        targetElement.getBoundingClientRect().top +
        window.pageYOffset -
        headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

/*==================== TYPING EFFECT FOR HOME TITLE (Optional) ====================*/
// Uncomment below to enable typing effect on the home title
/*
const homeTitle = document.querySelector('.home__title');
if (homeTitle) {
  const originalText = homeTitle.textContent;
  homeTitle.textContent = '';
  
  let charIndex = 0;
  function typeWriter() {
    if (charIndex < originalText.length) {
      homeTitle.textContent += originalText.charAt(charIndex);
      charIndex++;
      setTimeout(typeWriter, 80);
    }
  }
  
  // Start typing effect when page loads
  window.addEventListener('load', () => {
    setTimeout(typeWriter, 500);
  });
}
*/

/*==================== ACTIVE LINK ON PAGE LOAD ====================*/
window.addEventListener("load", () => {
  scrollActive();
});

/*==================== PERFORMANCE OPTIMIZATION: DEBOUNCE SCROLL ====================*/
function debounce(func, wait = 10) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Apply debounce to scroll events
window.addEventListener("scroll", debounce(scrollActive));
window.addEventListener("scroll", debounce(scrollHeader));
window.addEventListener("scroll", debounce(scrollUp));
window.addEventListener("scroll", debounce(scrollReveal));

/*==================== PRELOADER (Optional) ====================*/
// Uncomment below to add a preloader
/*
window.addEventListener('load', () => {
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    preloader.classList.add('preloader--hide');
    setTimeout(() => {
      preloader.remove();
    }, 500);
  }
});
*/

/*==================== CURRENT YEAR IN FOOTER ====================*/
const footerCopy = document.querySelector(".footer__copy");
if (footerCopy) {
  const currentYear = new Date().getFullYear();
  footerCopy.innerHTML = footerCopy.innerHTML.replace(
    /\d{4}/,
    currentYear
  );
}

/*==================== CERTIFICATIONS & VOLUNTEERING SECTION ENHANCEMENT ====================*/
// Make certification and volunteering modals work the same as qualification modals
const allModalBtns = document.querySelectorAll(
  "#certifications .services__button, #volunteering .services__button"
);

// Re-index modal buttons to include all sections
const allModals = document.querySelectorAll(".services__modal");
const allModalButtons = document.querySelectorAll(".services__button");
const allModalCloses = document.querySelectorAll(".services__modal-close");

// Update modal button click handlers
allModalButtons.forEach((btn, index) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    if (allModals[index]) {
      allModals[index].classList.add("active-modal");
    }
  });
});

// Update modal close handlers
allModalCloses.forEach((closeBtn) => {
  closeBtn.addEventListener("click", () => {
    allModals.forEach((modal) => {
      modal.classList.remove("active-modal");
    });
  });
});

console.log("✅ Portfolio JS loaded successfully!");
console.log("📱 Navigation: Ready");
console.log("🎨 Skills Accordion: Ready");
console.log("📚 Qualification Tabs: Ready");
console.log("💼 Portfolio Swiper: Ready");
console.log("📝 Contact Form: Ready");
console.log("🌙 Dark/Light Theme: Ready");
console.log("✨ Scroll Animations: Ready");