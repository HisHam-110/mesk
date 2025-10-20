<template>
      <header>
    <nav
      class="fixed top-0 w-full z-10 flex justify-between items-center px-5 min-[768px]:px-24 min-[768px]:py-4 py-5 bg-white"
    >
      <button
        class="block min-[768px]:hidden order-1 lg:order-2 transition-transform duration-300"
        :class="locale === 'ar' ? 'rotate-0' : 'rotate-180'"
        @click="isOpen = !isOpen"
      >
        <img :src="toggle" alt="toggle menu" />
      </button>
      <div
        class="flex items-end min-[768px]:items-start min-[768px]:w-1/3 order-2 min-[768px]:order-1 justify-end min-[768px]:justify-start"
      >
        <div class="flex flex-col items-center">
          <NuxtLink :to="localePath('/')" @click="isOpen = false">
            <h1 class="text-3xl text-[#58B242] font-extrabold">
              {{ $t("logo") }}
            </h1>
          </NuxtLink>
          <p class="text-xs text-[#B9B9B9] font-medium">{{ $t("enjoy") }}</p>
        </div>
      </div>
      <ul
        class="hidden min-[768px]:flex text-base font-bold gap-4 min-[768px]:w-1/3 order-3"
      >
        <li :class="route.hash === '' ? 'fontgreen' : 'fontgray'">
          <NuxtLink :to="localePath('/')">{{ $t("home") }}</NuxtLink>
        </li>
        <li :class="route.hash === '#categories' ? 'fontgreen' : 'fontgray'">
          <NuxtLink :to="localePath('/') + '#categories'">{{
            $t("categories")
          }}</NuxtLink>
        </li>
        <li :class="route.hash === '#aboutus' ? 'fontgreen' : 'fontgray'">
          <NuxtLink :to="localePath('/') + '#aboutus'">{{
            $t("about")
          }}</NuxtLink>
        </li>
        <li :class="route.hash === '#register' ? 'fontgreen' : 'fontgray'">
          <NuxtLink :to="localePath('/') + '#register'">{{
            $t("register")
          }}</NuxtLink>
        </li>
      </ul>
      <div
        class="hidden min-[768px]:w-1/3 min-[768px]:flex min-[768px]:gap-3 min-[768px]:justify-end order-4"
      >
        <button
          @click="toggleLocale"
          class="flex items-center cursor-pointer flex-row-reverse focus:outline-none"
        >
          <img
            :src="locale === 'ar' ? englishFlag : saudiFlag"
            class="p-2"
            alt="language flag"
          />
        </button>
        <NuxtLink
          :to="localePath('/') + '#register'" 
          class="w-28 min-[768px]:w-35 py-2 px-4 text-sm h-12 flex items-center justify-center text-white cursor-pointer rounded-lg bg-gradient-to-r from-[#4C9939] to-[#245A17]"
        >
          {{ $t("contact") }}
        </NuxtLink>
      </div>
      <div
        v-if="isOpen"
        class="absolute top-full left-0 w-full bg-[#FFFCF6] shadow-lg flex flex-col items-center gap-4 py-6 lg:hidden z-50"
      >
        <ul class="flex flex-col gap-4 text-base font-bold">
          <li :class="route.hash === '' ? 'fontgreen' : 'fontgray'">
            <NuxtLink :to="localePath('/')" @click="isOpen = false"
              >{{ $t("home") }}
            </NuxtLink>
          </li>
          <li :class="route.hash === '#categories' ? 'fontgreen' : 'fontgray'">
            <NuxtLink
              :to="localePath('/') + '#categories'"
              @click="isOpen = false"
              >{{ $t("categories") }}
            </NuxtLink>
          </li>
          <li :class="route.hash === '#aboutus' ? 'fontgreen' : 'fontgray'">
            <NuxtLink :to="localePath('/') + '#aboutus'" @click="isOpen = false"
              >{{ $t("about") }}
            </NuxtLink>
          </li>
          <li :class="route.hash === '#register' ? 'fontgreen' : 'fontgray'">
            <NuxtLink
              :to="localePath('/') + '#register'"
              @click="isOpen = false"
            >
              {{ $t("register") }}</NuxtLink
            >
          </li>
        </ul>
        <div class="flex flex-col items-center gap-4 mt-4">
          <button
            @click="toggleLocale"
            class="flex items-center cursor-pointer focus:outline-none"
          >
            <img
              :src="locale === 'ar' ? englishFlag : saudiFlag"
              class="p-2"
              alt="language flag"
            />
          </button>
          <NuxtLink
            :to="localePath('/') + '#register'"
            @click="isOpen = false"
            class="w-28 min-[768px]:w-35 py-2 px-4 text-sm h-12 flex items-center justify-center text-white cursor-pointer rounded-lg bg-gradient-to-r from-[#4C9939] to-[#245A17]"
          >
            {{ $t("contact") }}
          </NuxtLink>
        </div>
      </div>
    </nav>
  </header>
</template>
<script setup>
import toggle from "~/assets/icons/toggle.svg";
import saudiFlag from "~/assets/icons/saudiflag.svg";
import englishFlag from "~/assets/icons/usa.svg";
import { useI18n } from "vue-i18n";
import { ref } from "vue";
import { useLocalePath } from "#i18n";
import { useRoute } from "vue-router";
const isOpen = ref(false);
const route = useRoute();
const localePath = useLocalePath();
const { locale, setLocale } = useI18n();
const toggleLocale = () => {
  setLocale(locale.value === "en" ? "ar" : "en");
};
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
<style>

.fontgreen {
  color: #58b242;
}
.fontgray {
  color: #b9b9b9;
}
</style>