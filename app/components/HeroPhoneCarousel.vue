<template>
  <div
    dir="ltr"
    class="relative w-full max-w-[490px] mx-auto flex flex-col items-center select-none"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
  >
    <!-- 3D Coverflow Stage -->
    <div
      class="relative w-full h-[380px] sm:h-[440px] flex items-center justify-center"
      style="perspective: 1200px;"
    >
      <button
        v-for="(slide, idx) in slides"
        :key="slide.id"
        type="button"
        :aria-label="slide.alt"
        @click="selectSlide(idx)"
        :class="[
          'absolute top-1/2 left-1/2 cursor-pointer focus:outline-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] transform-gpu',
          getSlidePositionClass(idx),
        ]"
      >
        <img
          :src="slide.src"
          :alt="slide.alt"
          decoding="async"
          :class="[
            'w-[200px] sm:w-[235px] h-auto object-contain drop-shadow-2xl transition-all duration-700',
            idx === activeIndex ? 'animate-float-slow' : '',
          ]"
        />
      </button>
    </div>

    <!-- Carousel Indicator Dots -->
    <div class="flex items-center justify-center gap-2 mt-2 z-20">
      <button
        v-for="(slide, idx) in slides"
        :key="`dot-${slide.id}`"
        type="button"
        :aria-label="`Slide ${idx + 1}`"
        @click="selectSlide(idx)"
        :class="[
          'h-2 rounded-full transition-all duration-300 cursor-pointer',
          idx === activeIndex
            ? 'w-7 bg-white shadow-sm'
            : 'w-2 bg-white/40 hover:bg-white/70',
        ]"
      ></button>
    </div>
  </div>
</template>

<script setup>
import phone1 from "~/assets/img/hero-phone-1.svg";
import phone2 from "~/assets/img/hero-phone-2.svg";
import phone3 from "~/assets/img/hero-phone-3.svg";
import { ref, onMounted, onBeforeUnmount } from "vue";

const slides = [
  { id: 1, src: phone1, alt: "Mesk smart shopping screen" },
  { id: 2, src: phone2, alt: "Mesk offers and categories screen" },
  { id: 3, src: phone3, alt: "Mesk product comparison screen" },
];

// Start with center phone (index 1) in front
const activeIndex = ref(1);
const isPaused = ref(false);
let timerId = null;

const selectSlide = (idx) => {
  activeIndex.value = idx;
};

const getSlidePositionClass = (idx) => {
  const total = slides.length;
  const rel = (idx - activeIndex.value + total) % total;

  if (rel === 0) {
    // Center foreground
    return "-translate-x-1/2 -translate-y-1/2 scale-100 z-30 opacity-100";
  }
  if (rel === 1) {
    // Right background
    return "translate-x-[5%] sm:translate-x-[12%] -translate-y-[48%] scale-[0.8] z-10 opacity-90 hover:opacity-100 hover:scale-[0.84]";
  }
  // Left background (rel === 2)
  return "-translate-x-[105%] sm:-translate-x-[112%] -translate-y-[48%] scale-[0.8] z-10 opacity-90 hover:opacity-100 hover:scale-[0.84]";
};

onMounted(() => {
  timerId = setInterval(() => {
    if (!isPaused.value) {
      activeIndex.value = (activeIndex.value + 1) % slides.length;
    }
  }, 3200);
});

onBeforeUnmount(() => {
  if (timerId) clearInterval(timerId);
});
</script>
