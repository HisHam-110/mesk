<template>
  <footer class="bg-gradient-to-b from-[#4C9939] to-[#245A17] text-white">
    <div class="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <!-- Top Download CTA Block -->
      <div class="flex flex-col items-center justify-center border-b border-white/20 py-12 text-center gap-6">
        <h2 class="text-white text-2xl sm:text-3xl font-bold">
          {{ $t("downloadApp") }}
        </h2>

        <div class="flex flex-wrap justify-center gap-4">
          <button
            class="btn-shine min-w-[175px] h-14 px-5 py-2.5 flex items-center justify-center gap-3 cursor-pointer text-[#1F3E17] rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-95"
          >
            <img
              :src="iconGooglePlay"
              class="w-7 h-7 object-contain shrink-0"
              alt="Google Play icon"
            />
            <div class="text-start leading-tight">
              <span class="block text-[10px] text-[#4C9939] font-medium">
                {{ $t("getApp") }}
              </span>
              <span class="block text-base font-bold text-[#1F3E17]">
                Google Play
              </span>
            </div>
          </button>

          <button
            class="btn-shine min-w-[175px] h-14 px-5 py-2.5 flex items-center justify-center gap-3 cursor-pointer text-[#1F3E17] rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-95"
          >
            <img
              :src="iconAppstoreblack"
              class="w-7 h-7 object-contain shrink-0"
              alt="App Store icon"
            />
            <div class="text-start leading-tight">
              <span class="block text-[10px] text-[#4C9939] font-medium">
                {{ $t("getApp") }}
              </span>
              <span class="block text-base font-bold text-[#1F3E17]">
                App Store
              </span>
            </div>
          </button>
        </div>

        <p class="text-white/90 text-sm sm:text-base font-medium">
          {{ $t("developedBy") }}
          <a
            href="https://tharadtech.com/"
            target="_blank"
            rel="noopener noreferrer"
            class="text-white font-bold underline underline-offset-4 hover:text-white/80 transition-colors"
          >
            {{ $t("tharad") }}
          </a>
        </p>
      </div>

      <!-- Bottom Bar -->
      <div class="flex flex-col md:flex-row justify-between items-center gap-6 py-8">
        <MeskLogo variant="white" />

        <ul class="flex flex-wrap items-center justify-center gap-6 text-sm sm:text-base font-medium text-white/90">
          <li>
            <NuxtLink
              :to="localePath('/layout/usagePolicy')"
              class="hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              {{ $t("policy") }}
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              :to="localePath('/layout/termsConditions')"
              class="hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              {{ $t("terms") }}
            </NuxtLink>
          </li>
        </ul>

        <ul class="flex items-center gap-3">
          <li>
            <NuxtLink
              :to="localePath('/')"
              aria-label="WhatsApp"
              class="w-10 h-10 flex items-center justify-center rounded-full border border-white/40 bg-white/5 transition-all duration-300 hover:scale-110 hover:bg-white/20 hover:border-white"
            >
              <img :src="iconWhatsapp" class="w-4 h-4 object-contain" alt="icon whatsapp" />
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              :to="localePath('/')"
              aria-label="Facebook"
              class="w-10 h-10 flex items-center justify-center rounded-full border border-white/40 bg-white/5 transition-all duration-300 hover:scale-110 hover:bg-white/20 hover:border-white"
            >
              <img :src="iconFacebook" class="w-4 h-4 object-contain" alt="icon facebook" />
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              :to="localePath('/')"
              aria-label="Instagram"
              class="w-10 h-10 flex items-center justify-center rounded-full border border-white/40 bg-white/5 transition-all duration-300 hover:scale-110 hover:bg-white/20 hover:border-white"
            >
              <img :src="iconInstagram" class="w-4 h-4 object-contain" alt="icon instagram" />
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              :to="localePath('/')"
              aria-label="X"
              class="w-10 h-10 flex items-center justify-center rounded-full border border-white/40 bg-white/5 transition-all duration-300 hover:scale-110 hover:bg-white/20 hover:border-white"
            >
              <img :src="iconX" class="w-4 h-4 object-contain" alt="icon x" />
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
import { useLocalePath } from "#i18n";

const localePath = useLocalePath();
</script>
