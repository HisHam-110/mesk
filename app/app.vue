<template>
  <header>
    <nav
      class="fixed top-0 w-full z-10 flex justify-between items-center px-5 min-[768px]:px-24 min-[768px]:py-4 py-5 bg-[#FFFCF6]"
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
          :to="localePath('/')"
          class="w-28 min-[768px]:w-35 py-2 px-4 text-xs h-12 flex items-center justify-center text-white cursor-pointer rounded-lg bg-gradient-to-r from-[#4C9939] to-[#245A17]"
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
            :to="localePath('/')"
            @click="isOpen = false"
            class="w-28 min-[768px]:w-35 py-2 px-4 text-xs h-12 flex items-center justify-center text-white cursor-pointer rounded-lg bg-gradient-to-br from-[#015B5B] via-[#015B5B] to-[#009A9A]"
          >
            {{ $t("contact") }}
          </NuxtLink>
        </div>
      </div>
    </nav>
  </header>
  <main>
    <NuxtPage />
  </main>
  <footer class="bg-gradient-to-r from-[#4C9939] to-[#245A17]">
    <div class="min-[786px]:w-full justify-center flex flex-col items-center">
      <div
        class="flex flex-col items-center justify-center border-b border-b-white min-[786px]:w-10/12 py-10 text-center"
      >
        <h1 class="text-white text-2xl font-bold mb-4">
          {{ $t("downloadApp") }}
        </h1>
        <div class="flex justify-center min-[390px]:gap-4 gap-2 mb-4">
          <button
            class="w-44 flex justify-center gap-2.5 max-[390px]:w-38 h-14 py-2 px-4 cursor-pointer text-sm text-[#015B5B] rounded-lg bg-[#F5F5F5]"
          >
            <img
              :src="iconGooglePlay"
              class="w-8 h-8 mt-1"
              alt="goolgle play icon"
            />
            <p class="text-[10px] text-[#58B242] text-start">
              {{ $t("getApp") }}<br />
              <span class="text-base max-[390px]:text-[12px] font-bold"
                >Google Play</span
              >
            </p>
          </button>
          <button
            class="w-44 flex justify-center gap-2 max-[390px]:w-38 h-14 py-2 text-sm cursor-pointer text-[#015B5B] rounded-lg bg-[#F5F5F5]"
          >
            <img :src="iconAppstore" class="w-9 h-9" alt="App store icon" />
            <p class="text-[10px] text-[#58B242] text-start">
              {{ $t("getApp") }}<br />
              <span class="text-base max-[390px]:text-[12px] font-bold"
                >App Store</span
              >
            </p>
          </button>
        </div>
        <p class="text-white text-lg font-bold">
          {{ $t("developedBy") }}
          <a
            href="https://tharadtech.com/"
            target="_blank"
            class="text-[#F5F5F5] font-medium underline"
          >
            {{ $t("tharad") }}</a
          >
        </p>
        <div
          class="py-2 font-medium text-white min-[768px]:hidden flex items-center justify-center"
        >
          <span class="mx-1 max-[390px]:text-sm"
            ><NuxtLink
              @click="isOpen = false"
              :to="localePath('/layout/usagePolicy')"
              >{{ $t("policy") }}</NuxtLink
            ></span
          >
          <span class="mx-1 max-[390px]:text-sm"
            ><NuxtLink
              @click="isOpen = false"
              :to="localePath('/layout/termsConditions')"
              >{{ $t("terms") }}</NuxtLink
            ></span
          >
        </div>
      </div>
      <div class="flex justify-around items-center w-full pt-4 pb-10">
        <div class="flex flex-col items-center">
          <NuxtLink :to="localePath('/')">
            <h1 class="text-3xl text-white font-extrabold">
              {{ $t("logo") }}
            </h1>
          </NuxtLink>
          <p class="text-xs text-white font-medium">{{ $t("enjoy") }}</p>
        </div>
        <ul
          :class="[
            'text-base font-medium text-white min-[768px]:flex min-[768px]:items-center min-[768px]:justify-center gap-3 hidden',
            locale === 'ar' ? 'pr-6' : 'pl-6',
          ]"
        >
          <li>
            <NuxtLink :to="localePath('/layout/usagePolicy')">{{
              $t("policy")
            }}</NuxtLink>
          </li>
          <li>
            <NuxtLink :to="localePath('/layout/termsConditions')">{{
              $t("terms")
            }}</NuxtLink>
          </li>
        </ul>
        <ul class="flex gap-2">
          <li
            class="cursor-pointer w-10 h-10 flex items-center justify-center border rounded-full border-white"
          >
            <NuxtLink :to="localePath('/')">
              <img :src="iconWhatsapp" alt="icon whatsapp" />
            </NuxtLink>
          </li>
          <li
            class="cursor-pointer w-10 h-10 flex items-center justify-center border rounded-full border-white"
          >
            <NuxtLink :to="localePath('/')">
              <img :src="iconFacebook" alt="icon facebook" />
            </NuxtLink>
          </li>
          <li
            class="cursor-pointer w-10 h-10 flex items-center justify-center border rounded-full border-white"
          >
            <NuxtLink :to="localePath('/')">
              <img :src="iconInstagram" alt="icon instagram" />
            </NuxtLink>
          </li>
          <li
            class="cursor-pointer w-10 h-10 flex items-center justify-center border rounded-full border-white"
          >
            <NuxtLink :to="localePath('/')">
              <img :src="iconX" alt="icon x" />
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>
<script setup>
import toggle from "~/assets/icons/toggle.svg";
import saudiFlag from "~/assets/icons/saudiflag.svg";
import englishFlag from "~/assets/icons/usa.svg";
import iconGooglePlay from "~/assets/icons/googleplay.svg";
import iconAppstore from "~/assets/icons/appstore.svg";
import iconWhatsapp from "~/assets/icons/whatsapp.svg";
import iconFacebook from "~/assets/icons/facebook.svg";
import iconInstagram from "~/assets/icons/instagram.svg";
import iconX from "~/assets/icons/x.svg";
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
main {
  background-color: #fffcf6;
  padding-top: 80px;
}
* {
  scroll-padding: 80px;
  scroll-behavior: smooth;
}
.fontgreen {
  color: #58b242;
}
.fontgray {
  color: #b9b9b9;
}
</style>
