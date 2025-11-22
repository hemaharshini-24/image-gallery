const images = document.querySelectorAll('.gallery img');
const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let index = 0;

// Open Lightbox
images.forEach((img, i) => {
    img.addEventListener('click', () => {
        index = i;
        showImage();
        lightbox.style.display = "flex";
    });
});

// Close Lightbox
closeBtn.addEventListener('click', () => {
    lightbox.style.display = "none";
});

// show selected image
function showImage() {
    lightboxImg.src = images[index].src;
}

// prev
prevBtn.addEventListener('click', () => {
    index = (index - 1 + images.length) % images.length;
    showImage();
});

// next
nextBtn.addEventListener('click', () => {
    index = (index + 1) % images.length;
    showImage();
});
