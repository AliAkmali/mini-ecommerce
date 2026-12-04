"use strict";
const imgEl = document.querySelectorAll(".imgBanner > img");
const nextBannerBtn = document.querySelector(".rightBanner");
const prevBannerBtn = document.querySelector(".leftBanner");
const sectionEl = document.querySelector(".product");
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
(async () => {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    if (!res.ok) {
      throw new Error("Failed to Fetch");
    }
    const data = await res.json();
    console.log(data);

    data?.map((pr) => {
      sectionEl.innerHTML += `
    <div class="bg-[#ffffff] rounded-2xl overflow-hidden shadow-md border border-[#e5e5eb] hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
      <div class="bg-[#f5f5fa] p-5">
        <img 
          class="w-full h-[200px] object-contain"
          src="${pr?.image}"
          alt="${pr?.title}"
        >
      </div>
      <div class="p-5">
        <h3 class="text-[#171a2e] font-bold text-base line-clamp-2 h-12">
          ${pr?.title}
        </h3>
        <div class="flex items-center justify-between mt-5">
          <span class="text-[#8b83ff] font-bold text-xl">
            $${pr?.price}
          </span>
          <button class="bg-[#171a2e] text-white px-4 py-2 rounded-lg hover:bg-[#8b83ff] transition-all duration-300">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;
    });
  } catch (error) {
    console.log(error);
  }
})();
