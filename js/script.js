"use strict"
const imgEl=document.querySelectorAll(".imgBanner > img");
const nextBannerBtn = document.querySelector(".rightBanner");
const prevBannerBtn = document.querySelector(".leftBanner");
let currentIndexBanner = 0;
console.log("hi");

console.log(currentIndexBanner);

nextBannerBtn.addEventListener("click", () => {
  imgEl[currentIndexBanner].classList.remove("opacity-100", "visible");
  imgEl[currentIndexBanner].classList.add("opacity-0", "invisible");
  currentIndexBanner++;
  if (currentIndexBanner == imgEl.length) {
    currentIndexBanner = 0;
  }
  imgEl[currentIndexBanner].classList.remove("opacity-0", "invisible");
  imgEl[currentIndexBanner].classList.add("opacity-100", "visible");
  console.log(currentIndexBanner);
});
prevBannerBtn.addEventListener("click", () => {
  imgEl[currentIndexBanner].classList.remove("opacity-100", "visible");
  imgEl[currentIndexBanner].classList.add("opacity-0", "invisible");
  currentIndexBanner--;
  if (currentIndexBanner < 0) {
    currentIndexBanner = imgEl.length - 1;
  }
  imgEl[currentIndexBanner].classList.remove("opacity-0", "invisible");
  imgEl[currentIndexBanner].classList.add("opacity-100", "visible");
});