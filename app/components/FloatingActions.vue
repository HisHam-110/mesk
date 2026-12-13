<template>
  <div class="fixed bottom-6 start-6 z-40 flex flex-col items-center gap-3">
    <!-- Scroll to Top Button -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-4 scale-75"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 translate-y-4 scale-75"
    >
      <button
        v-if="showScrollTop"
        type="button"
        @click="scrollToTop"
        :aria-label="locale === 'ar' ? 'العودة للأعلى' : 'Scroll to top'"
        class="group w-12 h-12 rounded-full bg-white/95 backdrop-blur-md text-[#245A17] border border-[#58B242]/30 shadow-lg shadow-black/10 flex items-center justify-center cursor-pointer transition-all duration-300 hover:bg-[#58B242] hover:text-white hover:-translate-y-1 hover:shadow-xl active:scale-95"
      >
        <svg
          class="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </button>
    </Transition>

    <!-- Floating WhatsApp Button -->
    <a
      href="https://wa.me/966500000000"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="$t('whatsapp')"
      class="group relative w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/35 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl active:scale-95"
    >
      <span
        class="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping"
        style="animation-duration: 2.5s;"
        aria-hidden="true"
      ></span>
      <img
        :src="iconWhatsapp"
        class="relative w-7 h-7 object-contain transition-transform duration-300 group-hover:rotate-6"
        alt="WhatsApp"
      />
    </a>
  </div>
</template>

<script setup>
import iconWhatsapp from "~/assets/icons/whatsapp.svg";
import { ref, onMounted, onBeforeUnmount } from "vue";

const { locale } = useI18n();
const showScrollTop = ref(false);

const handleScroll = () => {
  showScrollTop.value = window.scrollY > 300;
};

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

onMounted(() => {
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>
