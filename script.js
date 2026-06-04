const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let current = 0;

function showSlide(index){

    slides.forEach(slide =>
        slide.classList.remove("active")
    );

    dots.forEach(dot =>
        dot.classList.remove("active-dot")
    );

    slides[index].classList.add("active");
    dots[index].classList.add("active-dot");
}

function nextSlide(){
    current++;
    if(current >= slides.length){
        current = 0;
    }
    showSlide(current);
}

function prevSlide(){
    current--;
    if(current < 0){
        current = slides.length - 1;
    }
    showSlide(current);
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

dots.forEach((dot,index)=>{
    dot.addEventListener("click",()=>{
        current = index;
        showSlide(current);
    });
});

// Auto Slide Every 5 Seconds
setInterval(nextSlide,5000);

// Keyboard Accessibility
document.addEventListener("keydown",(e)=>{
    if(e.key === "ArrowRight"){
        nextSlide();
    }

    if(e.key === "ArrowLeft"){
        prevSlide();
    }
});