window.addEventListener("scroll", function(){
    const header = document.querySelector("header");
    header.classList.toggle("sticky", window.scrollY > 0);
}); 

// Portofolio
const portofolioModals = document.querySelectorAll(".portofolio-model");
const imgCards = document.querySelectorAll(".img-card");
const portofolioCloseBtns = document.querySelectorAll(".portofolio-close-btn");

var portofolioModal = function (modalClick) {
    portofolioModals[modalClick].classList.add("active")
}

imgCards.forEach((imgCard, i) => {
    imgCard.addEventListener("click", () => {
        portofolioModal(i);
    });
});

portofolioCloseBtns.forEach((portofolioCloseBtn) => {
    portofolioCloseBtn.addEventListener("click", () => {
        portofolioModals.forEach((portofolioModalView) => {
            portofolioModalView.classList.remove("active")
        })
    });
});


// Dark/Light Mode Button ================================
const themeBtn = document.querySelector(".theme-btn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    themeBtn.classList.toggle("moon");

    localStorage.setItem("saved-theme", getCurrentTheme());
    localStorage.setItem("saved-icon", getCurrentIcon());    
});

const getCurrentTheme = () => document.body.classList.contains("dark-theme") ? "dark" : "light"
const getCurrentIcon = () => themeBtn.classList.contains("moon") ? "moon" : "sun"

const savedTheme = localStorage.getItem("saved-theme");
const savedIcon = localStorage.getItem("saved-icon");

if (savedTheme) {
    document.body.classList[savedTheme === "dark" ? "add" : "remove"]("dark-theme");
    themeBtn.classList[savedIcon === "sun" ? "add" : "remove"]("sun");
}
// =======================================================


// Scroll To Top Button
const scrollTopBtn = document.querySelector(".scrollToTop-btn"); 

window.addEventListener("scroll", function() {
    scrollTopBtn.classList.toggle("active", window.scrollY > 20)
})

scrollTopBtn.addEventListener("click", () => {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
})

// Responsive Navigation Menu
const menuBtn = document.querySelector(".nav-menu-btn");
const CloseBtn = document.querySelector(".nav-close-btn");
const navigation = document.querySelector(".navigation");
const navItems = document.querySelectorAll(".nav-items a");

menuBtn.addEventListener("click", () => {
    navigation.classList.add("active");
});

CloseBtn.addEventListener("click", () => {
    navigation.classList.remove("active");
});

navItems.forEach((navItem) => {
    navItem.addEventListener("click", () => {
        navigation.classList.remove("active");
    });
});