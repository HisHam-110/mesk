<template>
  <!-- Hero Section -->
  <section class="relative overflow-hidden bg-gradient-to-b from-[#4C9939] to-[#245A17]">
    <!-- Decorative background glow -->
    <div
      class="pointer-events-none absolute -top-24 -start-24 w-96 h-96 rounded-full bg-white/10 blur-3xl animate-pulse-glow"
      aria-hidden="true"
    ></div>
    <div
      class="pointer-events-none absolute -bottom-32 -end-24 w-[28rem] h-[28rem] rounded-full bg-[#58B242]/25 blur-3xl animate-pulse-glow"
      style="animation-delay: 2s;"
      aria-hidden="true"
    ></div>

    <div
      class="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10"
    >
      <div class="lg:col-span-6 flex flex-col items-start gap-5 animate-fade-in-up">
        <p class="text-[#A7F3D0] text-sm sm:text-base font-semibold tracking-wide">
          {{ $t("enjoy") }}
        </p>

        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.35]">
          <span class="relative inline-block text-[#FDE68A] font-extrabold">
            {{ $t("logo") }}
            <svg
              class="absolute -bottom-1.5 inset-x-0 w-full h-2.5 text-[#FDE68A]/80"
              viewBox="0 0 120 12"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 9C32 3 88 3 118 9"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
              />
            </svg>
          </span>
          <span class="text-white/75 mx-2">—</span>
          <span>{{ $t("heroTagline") }}</span>
        </h1>

        <p class="text-white/90 text-base sm:text-lg leading-8 max-w-lg font-normal">
          {{ $t("sectionparagraph") }}
        </p>

        <div class="flex flex-wrap items-center gap-4 pt-2 animate-fade-in-up animate-delay-200">
          <button
            class="btn-shine min-w-[175px] h-14 px-5 py-2.5 flex items-center justify-center gap-3 cursor-pointer rounded-xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-95"
          >
            <img :src="iconGooglePlay" class="w-7 h-7 object-contain shrink-0" alt="Google Play icon" />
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
            class="btn-shine min-w-[175px] h-14 px-5 py-2.5 flex items-center justify-center gap-3 cursor-pointer rounded-xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-95"
          >
            <img :src="iconAppstoreblack" class="w-7 h-7 object-contain shrink-0" alt="App Store icon" />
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

        <!-- Clean 5-Star Social Proof -->
        <div class="flex items-center gap-3 pt-2 text-white/90 animate-fade-in-up animate-delay-300">
          <div class="flex items-center gap-0.5 text-[#FBBF24]" aria-hidden="true">
            <svg v-for="n in 5" :key="n" class="w-4 h-4 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 00-1.175 0l-3.367 2.447c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
            </svg>
          </div>
          <span class="text-xs sm:text-sm font-medium">{{ $t("ratingSummary") }}</span>
        </div>
      </div>

      <div class="lg:col-span-6 flex justify-center items-center relative animate-fade-in-up animate-delay-100">
        <div
          class="pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-white/15 blur-3xl animate-pulse-glow"
          aria-hidden="true"
        ></div>
        <HeroPhoneCarousel class="relative z-10" />
      </div>
    </div>

    <!-- Smooth Wave Transition -->
    <div class="relative z-10 w-full overflow-hidden leading-none" aria-hidden="true">
      <svg
        class="relative block w-full h-8 sm:h-12 text-[#FFFDF6]"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0,32 C360,68 1080,-4 1440,32 L1440,60 L0,60 Z" />
      </svg>
    </div>
  </section>

  <!-- Infinite Seamless Marquee Strip -->
  <div dir="ltr" class="bg-[#1F3E17] text-white py-4 overflow-hidden border-y border-white/10 marquee-container">
    <div class="marquee-mask overflow-hidden">
      <div class="marquee-track">
        <div
          v-for="repeat in 2"
          :key="repeat"
          class="flex items-center shrink-0"
        >
          <div
            v-for="(item, idx) in marqueeItems"
            :key="`${repeat}-${idx}`"
            class="flex items-center gap-6 px-5 text-sm sm:text-base font-semibold tracking-wide text-white/90 whitespace-nowrap"
          >
            <span>{{ item }}</span>
            <span class="text-[#86EFAC] text-lg leading-none" aria-hidden="true">✦</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Categories Section -->
  <section id="categories" class="reveal-item bg-[#FFFDF6] py-16 lg:py-24 scroll-mt-20">
    <div class="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <div class="lg:col-span-7 flex flex-col gap-8">
        <div class="relative inline-block w-fit px-5 py-3">
          <h2 class="text-lg sm:text-xl md:text-2xl font-bold text-[#1F3E17] leading-relaxed">
            {{ $t("sectiontwo") }}
          </h2>
          <span class="absolute top-0 left-0 w-1/3 border-t-2 border-[#4F9E8C]"></span>
          <span class="absolute top-0 left-0 h-full border-l-2 border-[#4F9E8C]"></span>
          <span class="absolute bottom-0 right-0 h-full border-r-2 border-[#4F9E8C]"></span>
          <span class="absolute bottom-0 right-0 w-1/3 border-b-2 border-[#4F9E8C]"></span>
        </div>

        <!-- Symmetrical 3x3 Category Icons Grid -->
        <div class="grid grid-cols-3 gap-4 sm:gap-5">
          <div
            v-for="(cat, idx) in categoryIcons"
            :key="cat.alt"
            class="reveal-stagger group flex items-center justify-center p-4 sm:p-5 rounded-2xl bg-white border border-[#58B242]/10 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md hover:border-[#58B242]/40"
            :style="{ transitionDelay: `${idx * 60}ms` }"
          >
            <img
              :src="cat.src"
              :alt="cat.alt"
              class="w-16 h-16 sm:w-20 sm:h-20 object-contain animate-float-gentle transition-transform duration-300 group-hover:scale-110"
              :style="{ animationDelay: `${idx * 0.25}s` }"
            />
          </div>
        </div>
      </div>

      <div class="lg:col-span-5 flex justify-center items-center relative">
        <div
          class="pointer-events-none absolute w-64 h-64 rounded-full bg-[#58B242]/15 blur-3xl"
          aria-hidden="true"
        ></div>
        <img
          :src="phone2"
          decoding="async"
          alt="Mesk categories screen"
          class="relative w-full max-w-[290px] h-auto object-contain transform-gpu drop-shadow-xl animate-float-slow"
        />
      </div>
    </div>
  </section>

  <!-- About Us Section -->
  <section id="aboutus" class="reveal-item bg-white py-16 lg:py-24 scroll-mt-20">
    <div class="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <div class="lg:col-span-6 flex flex-col items-start gap-6">
        <h3 class="text-[#1F3E17] text-2xl sm:text-3xl font-bold">
          {{ $t("sectiontheetitle") }}
        </h3>
        <div class="text-[#1F3E17]/90 text-base sm:text-lg leading-relaxed space-y-2">
          <p>{{ $t("sectionthreeparagraph1") }}</p>
          <p>{{ $t("sectionthreeparagraph2") }}</p>
          <p>{{ $t("sectionthreeparagraph3") }}</p>
        </div>
        <div class="flex flex-wrap items-center gap-4 pt-2">
          <button
            class="btn-shine min-w-[175px] h-14 px-5 py-2.5 flex items-center justify-center gap-3 cursor-pointer text-white rounded-xl bg-gradient-to-r from-[#58B242] to-[#3E8E2B] shadow-md shadow-[#58B242]/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-95"
          >
            <img :src="iconGooglePlay" class="w-7 h-7 object-contain shrink-0" alt="Google Play icon" />
            <div class="text-start leading-tight">
              <span class="block text-[10px] text-white/90 font-medium">
                {{ $t("getApp") }}
              </span>
              <span class="block text-base font-bold text-white">
                Google Play
              </span>
            </div>
          </button>

          <button
            class="btn-shine min-w-[175px] h-14 px-5 py-2.5 flex items-center justify-center gap-3 cursor-pointer text-white rounded-xl bg-gradient-to-r from-[#58B242] to-[#3E8E2B] shadow-md shadow-[#58B242]/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-95"
          >
            <img :src="iconAppstore" class="w-7 h-7 object-contain shrink-0" alt="App Store icon" />
            <div class="text-start leading-tight">
              <span class="block text-[10px] text-white/90 font-medium">
                {{ $t("getApp") }}
              </span>
              <span class="block text-base font-bold text-white">
                App Store
              </span>
            </div>
          </button>
        </div>
      </div>

      <div class="lg:col-span-6 flex justify-center items-center">
        <img
          :src="employee2"
          decoding="async"
          class="w-full max-w-[440px] h-auto object-contain transform-gpu rounded-2xl transition-transform duration-500 hover:scale-[1.03]"
          alt="Mesk smart shopping illustration"
        />
      </div>
    </div>
  </section>

  <!-- How It Works Section -->
  <section class="reveal-item bg-[#FFFDF6] py-16 lg:py-20 border-y border-[#58B242]/10">
    <div class="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <h2 class="text-2xl sm:text-3xl font-extrabold text-[#1F3E17] mb-3">
          {{ $t("howItWorks.title") }}
        </h2>
        <p class="text-sm sm:text-base text-[#1F3E17]/75">
          {{ $t("howItWorks.subtitle") }}
        </p>
      </div>

      <div class="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        <!-- Connecting line on desktop -->
        <div
          class="hidden md:block absolute top-11 inset-x-16 h-0.5 border-t-2 border-dashed border-[#58B242]/30 pointer-events-none"
          aria-hidden="true"
        ></div>

        <div
          v-for="(step, idx) in howItWorksSteps"
          :key="step.num"
          class="reveal-stagger relative bg-white rounded-2xl p-6 sm:p-8 border border-[#58B242]/15 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:border-[#58B242]/40"
          :style="{ transitionDelay: `${idx * 100}ms` }"
        >
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#58B242] to-[#245A17] text-white font-extrabold text-lg flex items-center justify-center shadow-md shadow-[#58B242]/25 mb-5 relative z-10">
            {{ step.num }}
          </div>
          <h3 class="text-lg sm:text-xl font-bold text-[#1F3E17] mb-2">
            {{ $t(step.titleKey) }}
          </h3>
          <p class="text-sm sm:text-base text-[#1F3E17]/75 leading-relaxed">
            {{ $t(step.descKey) }}
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- Features / Why Tired Section -->
  <section class="reveal-item bg-white py-16 lg:py-24">
    <div class="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <div class="lg:col-span-5 order-2 lg:order-1 flex justify-center items-center">
        <img
          :src="section4"
          decoding="async"
          class="w-full max-w-[420px] h-auto object-contain transform-gpu transition-transform duration-500 hover:scale-[1.03]"
          alt="Mesk features illustration"
        />
      </div>

      <div class="lg:col-span-7 order-1 lg:order-2 text-[#1F3E17] flex flex-col gap-6">
        <h2 class="text-2xl sm:text-3xl font-bold leading-snug">
          {{ $t("whytired") }}
        </h2>
        <p class="text-sm sm:text-base text-[#1F3E17]/85 max-w-xl leading-relaxed">
          {{ $t("whytiredparagraph") }}
        </p>

        <ul class="grid grid-cols-1 gap-3 pt-1">
          <li
            v-for="(featureKey, idx) in ['whytired1', 'whytired2', 'whytired3', 'whytired4']"
            :key="featureKey"
            class="reveal-stagger flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#58B242]/10 shadow-xs transition-all duration-300 hover:border-[#58B242]/40 hover:shadow-sm hover:-translate-y-0.5"
            :style="{ transitionDelay: `${idx * 80}ms` }"
          >
            <img :src="iconRight" class="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0" alt="check mark" />
            <span class="text-sm sm:text-base font-medium">{{ $t(featureKey) }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>

  <!-- Stats & Contact Section -->
  <section class="bg-white py-16 lg:py-24">
    <div class="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <!-- Stats Grid -->
      <div
        ref="statsSectionRef"
        class="reveal-item grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pb-16"
      >
        <div
          v-for="(stat, idx) in statsList"
          :key="stat.labelKey"
          class="reveal-stagger flex flex-col items-center text-center p-6 rounded-2xl bg-[#FFFDF6] border border-[#58B242]/15 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md hover:border-[#58B242]/40"
          :style="{ transitionDelay: `${idx * 90}ms` }"
        >
          <div class="w-14 h-14 rounded-2xl bg-[#58B242]/15 flex items-center justify-center mb-4">
            <img :src="stat.icon" class="w-7 h-7 object-contain" :alt="stat.alt" />
          </div>
          <p class="text-2xl sm:text-3xl font-extrabold text-[#1F3E17] tabular-nums mb-1">
            {{ animatedStatValue.toLocaleString() }}+
          </p>
          <p class="text-sm sm:text-base font-semibold text-[#4C9939]">
            {{ $t(stat.labelKey) }}
          </p>
        </div>
      </div>

      <!-- Contact Heading -->
      <div id="register" class="reveal-item text-center mb-10 scroll-mt-24">
        <h2 class="inline-block text-3xl sm:text-4xl font-bold text-[#1F3E17] pb-3 border-b-4 border-[#58B242]">
          {{ $t("contactwithus") }}
        </h2>
      </div>

      <!-- Contact Card -->
      <div
        class="reveal-item w-full rounded-2xl bg-white border border-gray-100 shadow-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
      >
        <!-- Contact Details & Map -->
        <div class="lg:col-span-5 flex flex-col justify-between gap-6">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div
              v-for="item in items"
              :key="item.id"
              class="flex items-center gap-4 p-3 rounded-xl bg-[#FFFDF6] border border-gray-100 transition-colors hover:border-[#58B242]/30"
            >
              <div class="w-12 h-12 shrink-0 bg-[#58B242]/10 flex items-center justify-center rounded-xl">
                <img :src="item.icon" class="w-6 h-6 object-contain" :alt="item.title" />
              </div>
              <div class="flex flex-col items-start min-w-0">
                <p class="text-[#949494] text-xs mb-0.5">{{ item.title }}</p>
                <p class="text-[#071310] text-sm font-semibold truncate max-w-full">{{ item.subTitle }}</p>
              </div>
            </div>
          </div>

          <ClientOnly>
            <div class="w-full h-48 sm:h-56 rounded-2xl overflow-hidden shadow-md border border-gray-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d463879.64363676764!2d46.522139253354865!3d24.72483007281949!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03890d489399%3A0xba974d1c98e79fd5!2sRiyadh%20Saudi%20Arabia!5e0!3m2!1sen!2seg!4v1777901378827!5m2!1sen!2seg"
                width="100%"
                height="100%"
                style="border:0;"
                allowfullscreen=""
                loading="lazy"
                title="Mesk location map"
              ></iframe>
            </div>
          </ClientOnly>
        </div>

        <!-- Contact Form -->
        <div class="lg:col-span-7 flex flex-col justify-center">
          <form @submit.prevent="validateForm" class="flex flex-col w-full gap-4">
            <div class="relative w-full">
              <input
                id="contact-name"
                name="name"
                autocomplete="name"
                v-model="name"
                type="text"
                :placeholder="$t('fullName')"
                :class="[
                  'w-full px-11 py-3 h-12 rounded-xl border outline-none transition-colors focus:border-[#58B242] focus:ring-2 focus:ring-[#58B242]/15',
                  locale === 'ar' ? 'text-right' : 'text-left',
                  errors.name ? 'border-red-500' : 'border-gray-200',
                ]"
              />
              <img
                :src="iconprofile"
                :class="[
                  'absolute top-1/2 -translate-y-1/2 w-5 h-5 object-contain pointer-events-none',
                  locale === 'ar' ? 'right-3.5' : 'left-3.5',
                ]"
                alt="user icon"
              />
            </div>
            <p
              v-if="errors.name"
              class="text-red-500 text-xs sm:text-sm w-full"
              :class="locale === 'ar' ? 'text-right' : 'text-left'"
            >
              {{ errors.name }}
            </p>

            <div class="relative w-full">
              <input
                id="contact-email"
                name="email"
                autocomplete="email"
                v-model="email"
                type="email"
                :placeholder="$t('email')"
                :class="[
                  'w-full px-11 py-3 h-12 border rounded-xl outline-none transition-colors focus:border-[#58B242] focus:ring-2 focus:ring-[#58B242]/15',
                  errors.email ? 'border-red-500' : 'border-gray-200',
                  locale === 'ar' ? 'text-right' : 'text-left',
                ]"
              />
              <img
                :src="iconsms"
                :class="[
                  'absolute top-1/2 -translate-y-1/2 w-5 h-5 object-contain pointer-events-none',
                  locale === 'ar' ? 'right-3.5' : 'left-3.5',
                ]"
                alt="email icon"
              />
            </div>
            <p
              v-if="errors.email"
              class="text-red-500 text-xs sm:text-sm w-full"
              :class="locale === 'ar' ? 'text-right' : 'text-left'"
            >
              {{ errors.email }}
            </p>

            <div class="relative w-full">
              <textarea
                id="contact-inquiry"
                name="inquiry"
                v-model="inquiry"
                rows="5"
                :placeholder="$t('inquiry')"
                class="w-full px-11 py-3 h-44 border rounded-xl resize-none outline-none transition-colors focus:border-[#58B242] focus:ring-2 focus:ring-[#58B242]/15"
                :class="[
                  locale === 'ar' ? 'text-right' : 'text-left',
                  errors.inquiry ? 'border-red-500' : 'border-gray-200',
                ]"
              ></textarea>
              <img
                :src="iconmessage"
                :class="[
                  'absolute top-3.5 w-5 h-5 object-contain pointer-events-none',
                  locale === 'ar' ? 'right-3.5' : 'left-3.5',
                ]"
                alt="inquiry icon"
              />
            </div>
            <p
              v-if="errors.inquiry"
              class="text-red-500 text-xs sm:text-sm w-full"
              :class="locale === 'ar' ? 'text-right' : 'text-left'"
            >
              {{ errors.inquiry }}
            </p>

            <div class="pt-2 flex justify-start">
              <button
                class="btn-shine w-full sm:w-auto min-w-[200px] h-12 px-8 flex justify-center items-center text-base font-bold text-white cursor-pointer rounded-xl bg-gradient-to-r from-[#58B242] to-[#3E8E2B] shadow-md shadow-[#58B242]/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
                type="submit"
              >
                {{ $t("send") }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import phone2 from "~/assets/img/section 2.svg";
import iconGooglePlay from "~/assets/icons/googleplay.svg";
import iconAppstore from "~/assets/icons/appstore.svg";
import iconAppstoreblack from "~/assets/icons/appstoreblack.png";
import iconicecream from "~/assets/icons/icecream.svg";
import iconbroccoli from "~/assets/icons/broccoli.svg";
import iconmeat from "~/assets/icons/meat.svg";
import iconwater from "~/assets/icons/water.svg";
import icondonats from "~/assets/icons/donats.svg";
import iconwhiteDonats from "~/assets/icons/whiteDonats.svg";
import iconchees from "~/assets/icons/chees.svg";
import iconchocolate from "~/assets/icons/Chocolate.svg";
import iconapple from "~/assets/icons/apple.svg";
import employee2 from "~/assets/img/employee 3.svg";
import section4 from "~/assets/img/section4.svg";
import iconRight from "~/assets/icons/rhight icon.svg";
import icondownload from "~/assets/icons/download.svg";
import iconusers from "~/assets/icons/users.svg";
import iconhospital from "~/assets/icons/shop.svg";
import iconstar from "~/assets/icons/star.svg";
import iconprofile from "~/assets/icons/profile.svg";
import iconsms from "~/assets/icons/sms.svg";
import iconmessage from "~/assets/icons/message text.svg";

import { ref, computed, onMounted, onBeforeUnmount } from "vue";

const { locale, t, tm, rt } = useI18n();

const marqueeItems = computed(() => {
  const list = tm("marquee");
  return Array.isArray(list) ? list.map((item) => rt(item)) : [];
});

const howItWorksSteps = [
  { num: "01", titleKey: "howItWorks.step1Title", descKey: "howItWorks.step1Desc" },
  { num: "02", titleKey: "howItWorks.step2Title", descKey: "howItWorks.step2Desc" },
  { num: "03", titleKey: "howItWorks.step3Title", descKey: "howItWorks.step3Desc" },
];

const categoryIcons = [
  { src: iconicecream, alt: "Ice cream category" },
  { src: iconmeat, alt: "Meat category" },
  { src: iconbroccoli, alt: "Vegetables category" },
  { src: iconwater, alt: "Beverages category" },
  { src: icondonats, alt: "Pastries category" },
  { src: iconwhiteDonats, alt: "Bakery category" },
  { src: iconchees, alt: "Dairy category" },
  { src: iconchocolate, alt: "Sweets category" },
  { src: iconapple, alt: "Fruits category" },
];

const statsList = [
  { icon: icondownload, labelKey: "apps", alt: "Downloads icon" },
  { icon: iconusers, labelKey: "users", alt: "Users icon" },
  { icon: iconhospital, labelKey: "services", alt: "Sellers icon" },
  { icon: iconstar, labelKey: "ratingNum", alt: "Rating icon" },
];

const name = ref("");
const email = ref("");
const inquiry = ref("");
const errors = ref({});

const validateForm = () => {
  errors.value = {};
  if (!name.value.trim()) {
    errors.value.name = t("validation.nameRequired");
  }
  if (!email.value.trim()) {
    errors.value.email = t("validation.emailRequired");
  } else if (!/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email.value)) {
    errors.value.email = t("validation.emailInvalid");
  }
  if (!inquiry.value.trim()) {
    errors.value.inquiry = t("validation.inquiryRequired");
  }
  if (Object.keys(errors.value).length === 0) {
    alert(t("validation.formSuccess"));
    name.value = "";
    email.value = "";
    inquiry.value = "";
  }
};

const items = computed(() => [
  {
    id: 1,
    title: t("email"),
    subTitle: t("email_address"),
    icon: "/icons/sms.svg",
  },
  {
    id: 2,
    title: t("phone"),
    subTitle: t("phone_number"),
    icon: "/icons/call.svg",
  },
  {
    id: 3,
    title: t("whatsapp"),
    subTitle: t("whatsapp_number"),
    icon: "/icons/whatsapp.svg",
  },
  {
    id: 4,
    title: t("location"),
    subTitle: t("address"),
    icon: "/icons/location.svg",
  },
]);

const statsSectionRef = ref(null);
const animatedStatValue = ref(0);
let hasAnimatedStats = false;
let revealObserver = null;
let counterRafId = null;

const animateStatsCount = () => {
  if (hasAnimatedStats) return;
  hasAnimatedStats = true;
  const target = 20000;
  const duration = 1400;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    animatedStatValue.value = Math.round(eased * target);
    if (progress < 1) {
      counterRafId = requestAnimationFrame(step);
    }
  };
  counterRafId = requestAnimationFrame(step);
};

onMounted(() => {
  // Always start at the first section on page load / refresh
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  window.scrollTo({ top: 0, behavior: "instant" });

  const elements = document.querySelectorAll(".reveal-item");
  if ("IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target === statsSectionRef.value) {
              animateStatsCount();
            }
            revealObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((el) => revealObserver.observe(el));
  } else {
    elements.forEach((el) => el.classList.add("is-visible"));
    animatedStatValue.value = 20000;
  }
});

onBeforeUnmount(() => {
  revealObserver?.disconnect();
  if (counterRafId) cancelAnimationFrame(counterRafId);
});
</script>
