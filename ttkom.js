// =========================
// TEMA DEĞİŞTİRME
// =========================

const themeButton = document.createElement("button");

themeButton.id = "theme-button";
themeButton.type = "button";
themeButton.setAttribute("aria-label", "Tema değiştirme");

document.querySelector(".site-header").appendChild(themeButton);

// Daha önce kaydedilen temayı kontrol et

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    themeButton.textContent = "☀️";
} else {
    themeButton.textContent = "🌙";
}

// Tema değiştirme işlemi

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
        themeButton.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        themeButton.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }
});


// =========================
// SIKÇA SORULAN SORULAR
// =========================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {
    const question = item.querySelector("h3");

    function toggleAnswer() {
        item.classList.toggle("active");
    }

    question.addEventListener("click", toggleAnswer);

    // Klavyeden Enter veya boşluk ile açıp kapatma

    question.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleAnswer();
        }
    });
});


// =========================
// MOBİL MENÜ
// =========================

const menuButton = document.getElementById("menu-button");
const nav = document.querySelector(".site-header nav");

menuButton.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("active");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "✕" : "☰";
});

// Menü bağlantısına tıklanınca menüyü kapat

const navLinks = document.querySelectorAll(".site-header nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        nav.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
    });
});


// =========================
// PAKET BUTONLARI
// =========================

const packageButtons = document.querySelectorAll(".package-button");
const serviceSelect = document.getElementById("hizmet");

packageButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const selectedService = button.getAttribute("data-service");

        serviceSelect.value = selectedService;
    });
});


// =========================
// İLETİŞİM FORMU
// =========================

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("ad").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("hizmet").value;
    const message = document.getElementById("mesaj").value.trim();

    // Boş alan kontrolü

    if (
        name === "" ||
        email === "" ||
        service === "" ||
        message === ""
    ) {
        alert("Lütfen tüm alanları doldurunuz.");
        return;
    }

    // E-posta biçimini kontrol et

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Lütfen geçerli bir e-posta adresi giriniz.");
        return;
    }

    // Önceki başarı mesajını kaldır

    const oldMessage = contactForm.querySelector(".success-message");

    if (oldMessage) {
        oldMessage.remove();
    }

    // Başarı mesajını oluştur

    const successMessage = document.createElement("div");

    successMessage.className = "success-message";
    successMessage.setAttribute("role", "status");

    successMessage.textContent =
        "✓ Teşekkürler, " + name +
        "! Mesajınız örnek olarak başarıyla alındı.";

    contactForm.appendChild(successMessage);

    // Form alanlarını temizle

    contactForm.reset();
});