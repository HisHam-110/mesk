<template>
  <header>
    <nav
      :class="[
        'fixed top-0 inset-x-0 z-30 transition-all duration-300',
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-md py-3'
          : 'bg-white/95 backdrop-blur-sm shadow-xs py-3.5',
      ]"
    >
      <!-- Top Scroll Progress Bar -->
      <div
        class="absolute top-0 inset-x-0 h-[3px] bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          class="h-full bg-gradient-to-r from-[#58B242] via-[#86EFAC] to-[#245A17] transition-[width] duration-150 ease-out"
          :style="{ width: `${scrollProgress}%` }"
        ></div>
      </div>
      <div
        class="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4"
      >
        <!-- Mobile Menu Toggle -->
        <button
          class="flex min-[768px]:hidden items-center justify-center w-10 h-10 rounded-xl border border-gray-200 hover:border-[#58B242] transition-all duration-300 cursor-pointer"
          :class="locale === 'ar' ? 'rotate-0' : 'rotate-180'"
          aria-label="Toggle navigation menu"
          @click="isOpen = !isOpen"
        >
          <img :src="toggle" class="w-5 h-5 object-contain" alt="toggle menu" />
        </button>

        <!-- Logo -->
        <div class="flex items-center">
          <MeskLogo @click="isOpen = false" />
        </div>

        <!-- Desktop Navigation Links -->
        <ul class="hidden min-[768px]:flex items-center gap-2 lg:gap-4 text-sm lg:text-base font-bold">
          <li>
            <NuxtLink
              :to="localePath('/')"
              :class="[
                'px-3.5 py-2 rounded-full transition-all duration-200',
                route.hash === ''
                  ? 'text-[#58B242] bg-[#58B242]/10'
                  : 'text-[#6B7280] hover:text-[#58B242] hover:bg-[#58B242]/5',
              ]"
            >
              {{ $t("home") }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              :to="localePath('/') + '#categories'"
              :class="[
                'px-3.5 py-2 rounded-full transition-all duration-200',
                route.hash === '#categories'
                  ? 'text-[#58B242] bg-[#58B242]/10'
                  : 'text-[#6B7280] hover:text-[#58B242] hover:bg-[#58B242]/5',
              ]"
            >
              {{ $t("categories") }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              :to="localePath('/') + '#aboutus'"
              :class="[
                'px-3.5 py-2 rounded-full transition-all duration-200',
                route.hash === '#aboutus'
                  ? 'text-[#58B242] bg-[#58B242]/10'
                  : 'text-[#6B7280] hover:text-[#58B242] hover:bg-[#58B242]/5',
              ]"
            >
              {{ $t("about") }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              :to="localePath('/') + '#register'"
              :class="[
                'px-3.5 py-2 rounded-full transition-all duration-200',
                route.hash === '#register'
                  ? 'text-[#58B242] bg-[#58B242]/10'
                  : 'text-[#6B7280] hover:text-[#58B242] hover:bg-[#58B242]/5',
              ]"
            >
              {{ $t("register") }}
            </NuxtLink>
          </li>
        </ul>

        <!-- Desktop Actions -->
        <div class="hidden min-[768px]:flex items-center gap-3">
          <button
            @click="toggleLocale"
            class="inline-flex items-center gap-2 h-11 px-3.5 rounded-xl border border-gray-200 bg-gray-50/70 hover:bg-white hover:border-[#58B242]/50 text-xs font-bold text-[#1F3E17] cursor-pointer transition-all duration-200 focus:outline-none"
            :aria-label="locale === 'ar' ? 'Switch to English' : 'التبديل للعربية'"
          >
            <img
              :src="locale === 'ar' ? englishFlag : saudiFlag"
              class="w-5 h-5 rounded-full object-cover"
              alt="language flag"
            />
            <span>{{ locale === 'ar' ? 'EN' : 'عربي' }}</span>
          </button>
          <NuxtLink
            :to="localePath('/') + '#register'"
            class="btn-shine h-11 px-6 text-sm font-bold flex items-center justify-center text-white cursor-pointer rounded-xl bg-gradient-to-r from-[#4C9939] to-[#245A17] shadow-sm shadow-[#4C9939]/25 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 active:scale-95"
          >
            {{ $t("contact") }}
          </NuxtLink>
        </div>
      </div>

      <!-- Mobile Dropdown Menu -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div
          v-if="isOpen"
          class="absolute top-full inset-x-0 bg-[#FFFCF6] border-t border-gray-100 shadow-xl flex flex-col items-center gap-4 py-6 min-[768px]:hidden z-50"
        >
          <ul class="flex flex-col items-center gap-2 text-base font-bold w-full px-6">
            <li class="w-full text-center">
              <NuxtLink
                :to="localePath('/')"
                @click="isOpen = false"
                :class="[
                  'block py-2.5 rounded-xl transition-colors',
                  route.hash === '' ? 'text-[#58B242] bg-[#58B242]/10' : 'text-[#6B7280]',
                ]"
              >
                {{ $t("home") }}
              </NuxtLink>
            </li>
            <li class="w-full text-center">
              <NuxtLink
                :to="localePath('/') + '#categories'"
                @click="isOpen = false"
                :class="[
                  'block py-2.5 rounded-xl transition-colors',
                  route.hash === '#categories' ? 'text-[#58B242] bg-[#58B242]/10' : 'text-[#6B7280]',
                ]"
              >
                {{ $t("categories") }}
              </NuxtLink>
            </li>
            <li class="w-full text-center">
              <NuxtLink
                :to="localePath('/') + '#aboutus'"
                @click="isOpen = false"
                :class="[
                  'block py-2.5 rounded-xl transition-colors',
                  route.hash === '#aboutus' ? 'text-[#58B242] bg-[#58B242]/10' : 'text-[#6B7280]',
                ]"
              >
                {{ $t("about") }}
              </NuxtLink>
            </li>
            <li class="w-full text-center">
              <NuxtLink
                :to="localePath('/') + '#register'"
                @click="isOpen = false"
                :class="[
                  'block py-2.5 rounded-xl transition-colors',
                  route.hash === '#register' ? 'text-[#58B242] bg-[#58B242]/10' : 'text-[#6B7280]',
                ]"
              >
                {{ $t("register") }}
              </NuxtLink>
            </li>
          </ul>
          <div class="flex items-center gap-3 mt-2">
            <button
              @click="toggleLocale"
              class="inline-flex items-center gap-2 h-11 px-4 rounded-xl border border-gray-200 bg-white text-xs font-bold text-[#1F3E17] cursor-pointer focus:outline-none"
            >
              <img
                :src="locale === 'ar' ? englishFlag : saudiFlag"
                class="w-5 h-5 rounded-full object-cover"
                alt="language flag"
              />
              <span>{{ locale === 'ar' ? 'EN' : 'عربي' }}</span>
            </button>
            <NuxtLink
              :to="localePath('/') + '#register'"
              @click="isOpen = false"
              class="btn-shine h-11 px-6 text-sm font-bold flex items-center justify-center text-white cursor-pointer rounded-xl bg-gradient-to-r from-[#4C9939] to-[#245A17]"
            >
              {{ $t("contact") }}
            </NuxtLink>
          </div>
        </div>
      </Transition>
    </nav>
  </header>
</template>

<script setup>
import toggle from "~/assets/icons/toggle.svg";
import saudiFlag from "~/assets/icons/saudiflag.svg";
import englishFlag from "~/assets/icons/usa.svg";
import { useI18n } from "vue-i18n";
import { ref, onMounted, onBeforeUnmount, watch } from "vue";
import { useLocalePath } from "#i18n";
import { useRoute } from "vue-router";

const isOpen = ref(false);
const isScrolled = ref(false);
const scrollProgress = ref(0);
const route = useRoute();
const localePath = useLocalePath();
const { locale, setLocale } = useI18n();

const toggleLocale = () => {
  setLocale(locale.value === "en" ? "ar" : "en");
};

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.value = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
};

onMounted(() => {
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
});

watch(locale, (newLocale) => {
  useHead({
    htmlAttrs: {
      lang: newLocale,
      dir: newLocale === "ar" ? "rtl" : "ltr",
    },
  });
});

useHead({
  htmlAttrs: {
    lang: locale.value,
    dir: locale.value === "ar" ? "rtl" : "ltr",
  },
});
</script>
