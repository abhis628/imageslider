

const slider=document.getElementById("slider");
const slides=document.querySelectorAll(".slide");
const prevBtn=document.getElementById("prev");
const nextBtn=document.getElementById("next");
const dotsContainer=document.getElementById("dots");

let currentIndex=0;
let slideInterval;


slides.forEach((_,index)=>{
    const dot=document.createElement("div");
    dot.classList.add("dot");
    if(index===0) dot.classList.add("active");

    dot.addEventListener("click",()=>{
        currentIndex=index;
        updateSlider();
        resetAutoPlay();
    });
    dotsContainer.appendChild(dot);
});

const dots =document.querySelectorAll(".dot");

function updateSlider(){
    slider.style.transform=`translateX(-${currentIndex * 100}%)`;

    dots.forEach(dot=>dot.classList.remove("active"));
    dots[currentIndex].classList.add("active");
}

function nextSlide(){
    currentIndex=(currentIndex +1)%slides.length;
    updateSlider();
}

function prevSlide(){
    currentIndex=(currentIndex-1+slides.length)%slides.length;
    updateSlider();
}

nextBtn.addEventListener("click",()=>{
    nextSlide();
    resetAutoPlay();
});

prevBtn.addEventListener("click",()=>{
    prevSlide();
    resetAutoPlay();

});

function startAutoPlay(){
    slideInterval=setInterval(nextSlide,3000);
}
function resetAutoPlay(){
    clearInterval(slideInterval);
    startAutoPlay();
}

document.querySelector(".slide-container")
.addEventListener("mouseenter",()=>clearInterval(slideInterval));

document.querySelector(".slider-container")
  .addEventListener("mouseleave",startAutoPlay);

  startAutoPlay();