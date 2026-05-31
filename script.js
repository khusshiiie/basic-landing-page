const shopBtn = document.querySelector(".shop-btn");

if (shopBtn) {
    shopBtn.addEventListener("click", function () {
        document.querySelector("#categories").scrollIntoView({
            behavior: "smooth"
        });
    });
}
const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const emailInput = document.querySelector('input[type="email"]');

        if (emailInput.value.trim() === "") {
            alert("Please enter your email");
        } else {
            alert("Thanks for subscribing to StyleHub!");
            emailInput.value = "";
        }
    });
}
const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});