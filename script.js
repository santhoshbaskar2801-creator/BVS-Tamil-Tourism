const menuBtn = document.getElementById("menu-btn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("active");
});
/* image slider javascript code*/ 
const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;

function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");
}

function nextSlide() {
    index = (index + 1) % slides.length;
    showSlide(index);
}

function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

// Auto slide every 4 seconds
setInterval(nextSlide, 4000);

/* link image script*/
const destSlides = document.querySelectorAll(".dest-slide");
const destNextBtn = document.querySelector(".dest-next");
const destPrevBtn = document.querySelector(".dest-prev");

let destIndex = 0;

function showDestSlide(i) {
    destSlides.forEach(slide => slide.classList.remove("active-dest"));
    destSlides[i].classList.add("active-dest");
}

function nextDest() {
    destIndex = (destIndex + 1) % destSlides.length;
    showDestSlide(destIndex);
}

function prevDest() {
    destIndex = (destIndex - 1 + destSlides.length) % destSlides.length;
    showDestSlide(destIndex);
}

destNextBtn.addEventListener("click", nextDest);
destPrevBtn.addEventListener("click", prevDest);

setInterval(nextDest, 4000);
