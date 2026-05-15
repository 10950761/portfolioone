// Typing Animation
var typed = new Typed(".typing", {
  strings: ["Network Engineer", "Web Developer", "IT Support Specialist", "Data Analyst", "3D Designer"],
  typeSpeed: 70,
  backSpeed: 50,
  loop: true
});

// Navigation and Section Management
const nav = document.querySelector(".nav");
const navList = nav.querySelectorAll("li");
const totalNavList = navList.length;
const allSection = document.querySelectorAll(".section");
const totalSection = allSection.length;

for (let i = 0; i < totalNavList; i++) {
  const a = navList[i].querySelector("a");
  a.addEventListener("click", function() {
    removeBackSection();
    
    for (let j = 0; j < totalNavList; j++) {
      if (navList[j].querySelector("a").classList.contains("active")) {
        addBackSection(j);
      }
      navList[j].querySelector("a").classList.remove("active");
    }
    
    this.classList.add("active");
    showSection(this);
    
    if (window.innerWidth < 1200) {
      asideSectionTogglerBtn();
    }
  });
}

function removeBackSection() {
  for (let i = 0; i < totalSection; i++) {
    allSection[i].classList.remove("back-section");
  }
}

function addBackSection(num) {
  allSection[num].classList.add("back-section");
}

function showSection(element) {
  for (let i = 0; i < totalSection; i++) {
    allSection[i].classList.remove("active");
  }
  const target = element.getAttribute("href").split("#")[1];
  document.querySelector("#" + target).classList.add("active");
}

function updateNav(element) {
  for (let i = 0; i < totalNavList; i++) {
    navList[i].querySelector("a").classList.remove("active");
    const target = element.getAttribute("href").split("#")[1];
    if (target === navList[i].querySelector("a").getAttribute("href").split("#")[1]) {
      navList[i].querySelector("a").classList.add("active");
    }
  }
}

// Hire Me Button
const hireMeBtn = document.querySelector(".hire-me");
if (hireMeBtn) {
  hireMeBtn.addEventListener("click", function() {
    const sectionIndex = this.getAttribute("data-section-index");
    if (sectionIndex) {
      showSection(this);
      updateNav(this);
      for (let i = 0; i < totalSection; i++) {
        allSection[i].classList.remove("back-section");
      }
      allSection[sectionIndex].classList.add("back-section");
    } else {
      // Find contact section
      for (let i = 0; i < totalSection; i++) {
        allSection[i].classList.remove("active");
      }
      document.querySelector("#contact").classList.add("active");
      
      for (let j = 0; j < totalNavList; j++) {
        navList[j].querySelector("a").classList.remove("active");
        if (navList[j].querySelector("a").getAttribute("href") === "#contact") {
          navList[j].querySelector("a").classList.add("active");
        }
      }
    }
  });
}

// Nav Toggler for Mobile
const navTogglerBtn = document.querySelector(".nav-toggler");
const aside = document.querySelector(".aside");

if (navTogglerBtn) {
  navTogglerBtn.addEventListener("click", () => {
    asideSectionTogglerBtn();
  });
}

function asideSectionTogglerBtn() {
  aside.classList.toggle("open");
  navTogglerBtn.classList.toggle("open");
  for (let i = 0; i < totalSection; i++) {
    allSection[i].classList.toggle("open");
  }
}

// Style Switcher Toggle
const styleSwitcherToggle = document.querySelector(".style-switcher-toggler");
if (styleSwitcherToggle) {
  styleSwitcherToggle.addEventListener("click", () => {
    document.querySelector(".style-switcher").classList.toggle("open");
  });
}

// Hide style switcher on scroll
window.addEventListener("scroll", () => {
  const styleSwitcher = document.querySelector(".style-switcher");
  if (styleSwitcher && styleSwitcher.classList.contains("open")) {
    styleSwitcher.classList.remove("open");
  }
});

// Theme Colors
const alternativeStyles = document.querySelectorAll(".alternate-style");

function setActiveStyle(color) {
  // Since we're not using separate CSS files for colors, we update CSS variable
  const root = document.documentElement;
  switch(color) {
    case 'color-1':
      root.style.setProperty('--skin-color', '#2563eb');
      break;
    case 'color-2':
      root.style.setProperty('--skin-color', '#10b981');
      break;
    case 'color-3':
      root.style.setProperty('--skin-color', '#06b6d4');
      break;
    case 'color-4':
      root.style.setProperty('--skin-color', '#ec489a');
      break;
    case 'color-5':
      root.style.setProperty('--skin-color', '#8b5cf6');
      break;
    default:
      root.style.setProperty('--skin-color', '#2563eb');
  }
}

// Light/Dark Mode Toggle
const dayNight = document.querySelector(".day-night");
if (dayNight) {
  dayNight.addEventListener("click", () => {
    const icon = dayNight.querySelector("i");
    icon.classList.toggle("fa-sun");
    icon.classList.toggle("fa-moon");
    document.body.classList.toggle("dark");
    
    // Save preference to localStorage
    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  });
}

// Load saved theme preference
window.addEventListener("load", () => {
  const savedTheme = localStorage.getItem("theme");
  const icon = dayNight ? dayNight.querySelector("i") : null;
  
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    if (icon) {
      icon.classList.add("fa-sun");
      icon.classList.remove("fa-moon");
    }
  } else {
    if (icon) {
      icon.classList.add("fa-moon");
      icon.classList.remove("fa-sun");
    }
  }
  
  // Set default active section
  const activeSection = localStorage.getItem("activeSection");
  if (activeSection) {
    const targetSection = document.querySelector(activeSection);
    if (targetSection) {
      for (let i = 0; i < totalSection; i++) {
        allSection[i].classList.remove("active");
      }
      targetSection.classList.add("active");
    }
  }
});

// Contact Form Handler
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you for your message! I will get back to you soon.");
    contactForm.reset();
  });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId !== "#" && targetId !== "") {
      const targetElement = document.querySelector(targetId);
      if (targetElement && targetElement.classList.contains('section')) {
        e.preventDefault();
        // Section switching is handled by the navigation logic
      }
    }
  });
});