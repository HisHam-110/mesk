<template>
      <footer class="bg-gradient-to-b from-[#4C9939] to-[#245A17]">
    <div class="min-[786px]:w-full justify-center flex flex-col items-center">
      <div
        class="flex flex-col items-center justify-center border-b border-b-white min-[786px]:w-10/12 py-10 text-center"
      >
        <h1 class="text-white text-2xl font-bold mb-4">
          {{ $t("downloadApp") }}
        </h1>
        <div class="flex justify-center min-[390px]:gap-4 gap-2 mb-4">
          <button
            class="w-44 flex justify-center gap-2.5 max-[390px]:w-38 h-14 py-2 px-4 cursor-pointer text-sm text-[#1F3E17] rounded-lg bg-white"
          >
            <img
              :src="iconGooglePlay"
              class="w-8 h-8 mt-1"
              alt="goolgle play icon"
            />
            <p class="text-[10px] text-start">
              {{ $t("getApp") }}<br />
              <span class="text-base max-[390px]:text-[12px] font-bold"
                >Google Play</span
              >
            </p>
          </button>
          <button
            class="w-44 flex justify-center gap-2 max-[390px]:w-38 h-14 py-2 text-sm cursor-pointer text-[#1F3E17] rounded-lg bg-white"
          >
            <img :src="iconAppstoreblack" class="w-8 h-8" alt="App store icon" />
            <p class="text-[10px] text-start">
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
import iconGooglePlay from "~/assets/icons/googleplay.svg";
import iconAppstoreblack from "~/assets/icons/appstoreblack.png";

import iconWhatsapp from "~/assets/icons/whatsapp.svg";
import iconFacebook from "~/assets/icons/facebook.svg";
import iconInstagram from "~/assets/icons/instagram.svg";
import iconX from "~/assets/icons/x.svg";
import { useI18n } from "vue-i18n";
import { ref } from "vue";
import { useLocalePath } from "#i18n";
import { useRoute } from "vue-router";
const isOpen = ref(false);
const localePath = useLocalePath();
const { locale, setLocale } = useI18n();
</script>
<style>
</style>