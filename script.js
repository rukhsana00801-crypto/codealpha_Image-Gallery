const images = document.querySelectorAll(".img");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const closeButton = document.querySelector(".close");
const prevButton = document.querySelector(".prev");
const nextButton = document.querySelector(".next");
let currentIndex = 0;

function showImage() {
    lightboxImage.style.opacity = "0";
    setTimeout(function () {
        lightboxImage.src = images[currentIndex].src;
        lightboxImage.style.opacity = "1";
    }, 200);
}

function closeLightbox() {
    lightbox.style.display = "none";
}

document.addEventListener("keydown", function (event) {
    if (lightbox.style.display !== "flex") return;
    if (event.key === "Escape") {
        closeLightbox();
    }
    if (event.key === "ArrowLeft") {
        prevButton.click();
    }
    if (event.key === "ArrowRight") {
        nextButton.click();
    }
});

images.forEach(function (img, index) {
    img.addEventListener("click", function () {
        currentIndex = index;
        lightbox.style.display = "flex";
        lightboxImage.style.opacity = "1";
        lightboxImage.src = img.src;
    });
});

closeButton.addEventListener("click", function () {
    closeLightbox();
});

prevButton.addEventListener("click", function () {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    showImage();
});

nextButton.addEventListener("click", function () {
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    showImage();
});

lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});