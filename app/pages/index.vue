<template>
  <section>
    <div
      class="min-[768px]:p-15 p-5 flex items-center justify-between min-[768px]:flex-row flex-col-reverse gap-20 bg-gradient-to-b from-[#4C9939] to-[#245A17]">
      <div class="flex min-[768px]:w-1/2 px-8 py-5 items-start flex-col gap-8 justify-between">
        <h1 class="text-3xl text-white text-center font-regular">
          "{{ $t("logo") }}"
        </h1>
        <p class="text-white text-justify">
          {{ $t("sectionparagraph") }}
        </p>
        <div class="flex gap-4">
          <button
            class="w-44 flex justify-center gap-2.5 max-[390px]:w-38 h-14 py-2 px-4 cursor-pointer text-sm text-[#015B5B] rounded-lg bg-[#F5F5F5]">
            <img :src="iconGooglePlay" class="w-8 h-8 mt-1" alt="goolgle play icon" />
            <p class="text-[10px] text-[#1F3E17] text-start">
              {{ $t("getApp") }}<br />
              <span class="text-base max-[390px]:text-[12px] font-bold">Google Play</span>
            </p>
          </button>
          <button
            class="w-44 flex justify-center gap-2 max-[390px]:w-38 h-14 py-2 text-sm cursor-pointer text-[#015B5B] rounded-lg bg-[#F5F5F5]">
            <img :src="iconAppstoreblack" class="w-8 h-8" alt="App store icon" />
            <p class="text-[10px] text-[#1F3E17] text-start">
              {{ $t("getApp") }}<br />
              <span class="text-base max-[390px]:text-[12px] font-bold">App Store</span>
            </p>
          </button>
        </div>
      </div>
      <div class="min-[768px]:w-1/2">
        <img :src="phone" class="w-full h-full" alt="" />
      </div>
    </div>
  </section>
  <section>
    <div id="categories"
      class="py-15 min-[768px]:px-15 px-5 grid min-[768px]:grid-cols-10 grid-cols-1 min-[768px]:gap-1 gap-2 bg-[#FFFDF6] items-center relative">
      <div class="col-span-8 relative w-full h-[400px]">
        <div class="relative inline-block px-4 py-2">
          <h2 class="text-base sm:text-lg md:text-xl font-bold text-right leading-relaxed">
            {{ $t("sectiontwo") }}
          </h2>

          <!-- الخط من فوق على الشمال -->
          <span class="absolute top-0 left-0 w-2/6 sm:w-1/3 border-t-2 border-[#4F9E8C]"></span>
          <span class="absolute top-0 left-0 h-4/5 sm:h-full border-l-2 border-[#4F9E8C]"></span>

          <!-- الخط من فوق على اليمين -->
          <span class="absolute bottom-0 right-0 h-4/5 sm:h-full border-r-2 border-[#4F9E8C]"></span>

          <!-- الخط من تحت على اليمين (قصير) -->
          <span class="absolute bottom-0 right-0 w-2/6 sm:w-1/3 border-b-2 border-[#4F9E8C]"></span>
        </div>
        <div class="max-[768px]:grid grid-cols-4 pt-5 gap-y-13">
          <img :src="iconicecream"
            class="min-[768px]:absolute min-[768px]:top-[25%] min-[768px]:right-[5%] min-[768px]:w-30 min-[768px]:h-30"
            alt="icon icecream" />
          <img :src="iconmeat"
            class="min-[768px]:absolute min-[768px]:top-[13%] min-[768px]:right-[22%] min-[768px]:w-35 min-[768px]:h-35"
            alt="icon meat" />
          <img :src="iconbroccoli"
            class="min-[768px]:absolute min-[768px]:-bottom-[5%] min-[768px]:right-[3%] min-[768px]:w-50 min-[768px]:h-50"
            alt="icon broccoli" />
          <img :src="iconwater"
            class="min-[768px]:absolute min-[768px]:bottom-[15%] min-[768px]:right-[35%] min-[768px]:w-35 min-[768px]:h-35"
            alt="icon water" />
          <img :src="icondonats"
            class="min-[768px]:absolute min-[768px]:-bottom-[15%] min-[768px]:right-[22%] min-[768px]:w-30 min-[768px]:h-30"
            alt="icon donats" />
          <img :src="iconwhiteDonats"
            class="min-[768px]:absolute max-[768px]:hidden min-[768px]:top-[15%] min-[768px]:left-[10%] min-[768px]:w-35 min-[768px]:h-35"
            alt="icon white donats" />
          <img :src="iconchees"
            class="min-[768px]:absolute min-[768px]:bottom-[10%] min-[768px]:left-[15%] min-[768px]:w-30 min-[768px]:h-30"
            alt="icon chees" />
          <img :src="iconchocolate"
            class="min-[768px]:absolute min-[768px]:top-[20%] min-[768px]:left-[35%] min-[768px]:w-35 min-[768px]:h-35"
            alt="icon chocolate" />
          <img :src="iconapple"
            class="min-[768px]:absolute min-[768px]:bottom-[3%] min-[768px]:left-[35%] min-[768px]:w-30 min-[768px]:h-30"
            alt="icon apple" />
        </div>
      </div>
      <div :class="[
        'col-span-2 flex justify-center',
        locale === 'ar' ? 'pr-10' : 'pl-10',
      ]">
        <img :src="phone2" alt="phone" class="w-full" />
      </div>
    </div>
  </section>
  <section>
    <div id="aboutus"
      class="w-full min-[768px]:px-20 px-5 py-10 flex flex-col min-[768px]:flex-row justify-between items-center gap-5">
      <div class="flex flex-col gap-5 items-start ">
        <h3 class=" text-[#1F3E17] text-2xl font-bold">
          {{ $t("sectiontheetitle") }}
        </h3>
        <p class="text-[#1F3E17] text-[20px] min-[768px]:mb-5">
          {{ $t("sectionthreeparagraph1") }}<br />
          {{ $t("sectionthreeparagraph2") }}<br />
          {{ $t("sectionthreeparagraph3") }}
        </p>
        <div class="flex gap-4">
          <button
            class="w-44 flex justify-center gap-2.5 max-[390px]:w-38 h-14 py-2 px-4 cursor-pointer text-sm text-white rounded-lg bg-[#58B242]">
            <img :src="iconGooglePlay" class="w-8 h-8 mt-1" alt="goolgle play icon" />
            <p class="text-[10px] text-start">
              {{ $t("getApp") }}<br />
              <span class="text-base max-[390px]:text-[12px] font-bold">Google Play</span>
            </p>
          </button>
          <button
            class="w-44 flex justify-center gap-2 max-[390px]:w-38 h-14 py-2 text-sm cursor-pointer text-white rounded-lg bg-[#58B242]">
            <img :src="iconAppstore" class="w-9 h-9" alt="App store icon" />
            <p class="text-[10px] text-start">
              {{ $t("getApp") }}<br />
              <span class="text-base max-[390px]:text-[12px] font-bold">App Store</span>
            </p>
          </button>
        </div>
      </div>
      <div class="">
        <img :src="employee2" alt="" />
      </div>
    </div>
  </section>
  <section
    class="flex justify-center min-[768px]:flex-row gap-8 scroll-mt-10 flex-col-reverse items-center w-full min-[768px]:px-25 px-5 min-[768px]:py-10 py-10 bg-white">
    <div class="min-[768px]:w-2/5">
      <img :src="section4" class="pl-3" alt="hero image" />
    </div>
    <div class="min-[768px]:w-3/5 text-[#1F3E17]">
      <div class="">
        <h1 class="min-[768px]:text-3xl text-2xl font-bold mb-6">
          {{ $t("whytired") }}
        </h1>
        <p class="min-[768px]:text-base min-[768px]:w-118 text-[10px] mb-8">
          {{ $t("whytiredparagraph") }}
        </p>
      </div>
      <div class="w-full">
        <ul class="list-disc list-inside min-[768px]:text-base text-xs flex flex-col gap-2">
          <li class="flex items-center gap-2">
            <img :src="iconRight" class="min-[768px]:size-10 size-6" alt="mark for lists" />
            {{ $t("whytired1") }}
          </li>
          <li class="flex items-center gap-2">
            <img :src="iconRight" class="min-[768px]:size-10 size-6" alt="mark for lists" />
            {{ $t("whytired2") }}
          </li>
          <li class="flex items-center gap-2">
            <img :src="iconRight" class="min-[768px]:size-10 size-6" alt="mark for lists" />
            {{ $t("whytired3") }}
          </li>
          <li class="flex items-center gap-2">
            <img :src="iconRight" class="min-[768px]:size-10 size-6" alt="mark for lists" />
            {{ $t("whytired4") }}
          </li>
        </ul>
      </div>
    </div>
  </section>
  <section class="px-6 min-[768px]:px-25 py-10 scroll-mt-10 bg-white">
    <div
      class="mx-auto text-xl font-medium py-10 w-full grid gap-x-4 gap-y-6 min-[768px]:grid-cols-4 [grid-template-areas:'four three two one'] grid-cols-2 [grid-template-areas:'two four''three one'] text-center">
      <div class="font-normal flex flex-col items-center">
        <img :src="icondownload" class="w-10 h-10 mb-2" alt="" />
        <p class="my-1">20000</p>
        <p>{{ $t("apps") }}</p>
      </div>
      <div class="font-normal flex flex-col items-center">
        <img :src="iconusers" class="w-10 h-10 mb-2" alt="" />
        <p class="my-1">20000</p>
        <p>{{ $t("users") }}</p>
      </div>
      <div class="font-normal flex flex-col items-center">
        <img :src="iconhospital" class="w-10 h-10 mb-2" alt="" />
        <p class="my-1">20000</p>
        <p>{{ $t("services") }}</p>
      </div>
      <div class="font-normal flex flex-col items-center">
        <img :src="iconstar" class="w-10 h-10 mb-2" alt="" />
        <p class="my-1">20000</p>
        <p>{{ $t("ratingNum") }}</p>
      </div>
    </div>
    <div id="register" class="text-center py-1 pt-15 border-b-4 border-b-[#58B242] mb-5 w-fit mx-auto">
      <h1 class="text-4xl relative font-bold mb-2">
        {{ $t("contactwithus") }}
      </h1>
    </div>
    <div
      class=" w-full mx-auto h-fit py-10 px-6 rounded-lg bg-white flex min-[768px]:flex-row flex-col-reverse justify-center items-start gap-6 shadow-lg">
      <div class="flex items-start flex-col md:w-1/2 w-full  gap-6">
        <div v-for="item in items" :key="item.id" class="bg-transparent flex items-center gap-4">
          <div class="bg-[#E9ECEC] flex items-center justify-center p-3 rounded-lg text-[#273E3F]">
            <img :src="item.icon" class="size-6 md:size-8" />
          </div>
          <div class="flex flex-col items-start">
            <p class="text-[#949494] text-xs md:text-sm mb-1">
              {{ item.title }}
            </p>
            <p class="text-[#071310] text-sm md:text-base">
              {{ item.subTitle }}
            </p>
          </div>
        </div>
        <ClientOnly>
          <div class="w-full h-[150px] md:h-[200px] rounded-2xl overflow-hidden shadow-lg border-2 border-white/10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d463879.64363676764!2d46.522139253354865!3d24.72483007281949!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03890d489399%3A0xba974d1c98e79fd5!2sRiyadh%20Saudi%20Arabia!5e0!3m2!1sen!2seg!4v1777901378827!5m2!1sen!2seg"
              width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
          </div>
        </ClientOnly>
      </div>
      <div class="w-full mmd:w-1/2 flex flex-col justify-between">
        <form @submit.prevent="validateForm" :class="locale === 'ar'
          ? 'flex flex-col  w-full space-y-3'
          : 'flex flex-col items-end w-full space-y-3'
          ">
          <div class="relative w-full">
            <input v-model="name" type="text" :placeholder="$t('fullName')" :class="[
              'w-full px-10 py-2 h-12 rounded-lg border outline-none',
              locale === 'ar' ? 'text-right' : 'text-left',
              errors.name ? 'border-red-500' : 'border-gray-300',
            ]" />
            <img :src="iconprofile" :class="[
              'absolute top-1/2 -translate-y-1/2 w-5 h-5',
              locale === 'ar' ? 'right-3' : 'left-3',
            ]" alt="user icon" />
          </div>
          <p v-if="errors.name" class="text-red-500 text-sm w-full"
            :class="locale === 'ar' ? 'text-right' : 'text-left'">
            {{ errors.name }}
          </p>
          <div class="relative w-full">
            <input v-model="email" type="email" :placeholder="$t('email')" :class="[
              'w-full px-10 py-3    h-12 border rounded-lg outline-none',
              errors.email ? 'border-red-500' : 'border-gray-300',
              locale === 'ar' ? 'text-right' : 'text-left',
            ]" />
            <img :src="iconsms" :class="[
              'absolute top-1/2 -translate-y-1/2 w-5 h-5',
              locale === 'ar' ? 'right-3' : 'left-3',
            ]" alt="email icon" />
          </div>
          <p v-if="errors.email" class="text-red-500 text-sm w-full"
            :class="locale === 'ar' ? 'text-right' : 'text-left'">
            {{ errors.email }}
          </p>
          <div class="relative w-full">
            <textarea v-model="inquiry" rows="3" :placeholder="$t('inquiry')"
              class="w-full px-10 py-2 h-[180px] border rounded-lg resize-none outline-none"
              :class="errors.inquiry ? 'border-red-500' : 'border-gray-300'"></textarea>
            <img :src="iconmessage" :class="[
              'absolute top-3 right-3 w-5 h-5',
              locale === 'ar' ? 'right-3' : 'left-3',
            ]" alt="inquiry icon" />
          </div>
          <p v-if="errors.inquiry" class="text-red-500 text-sm w-full"
            :class="locale === 'ar' ? 'text-right' : 'text-left'">
            {{ errors.inquiry }}
          </p>
          <button
            class="mt-4 w-50 py-3 px-6 flex justify-center items-center text-base font-bold text-white cursor-pointer rounded-lg bg-[#58B242]"
            type="submit">
            {{ $t("send") }}
          </button>
        </form>
      </div>
    </div>
  </section>
</template>
<script setup>
import phone from "~/assets/img/section 1.svg";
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
import section5 from "~/assets/img/section 5.jpg";
import iconprofile from "~/assets/icons/profile.svg";
import iconsms from "~/assets/icons/sms.svg";
import iconmessage from "~/assets/icons/message text.svg";

import { ref } from "vue";
const localePath = useLocalePath();
const { locale, setLocale, t } = useI18n();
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
  }
  name.value = "";
  email.value = "";
  inquiry.value = "";
};

const items = computed(() => {
  return [
    {
      id: 1,
      title: t('email'),
      subTitle: t('email_address'),
      icon: '/icons/sms.svg',
    },
    {
      id: 2,
      title: t('phone'),
      subTitle: t('phone_number'),
      icon: '/icons/call.svg',
    },
    {
      id: 3,
      title: t('whatsapp'),
      subTitle: t('whatsapp_number'),
      icon: '/icons/whatsapp.svg',
    },
    {
      id: 4,
      title: t('location'),
      subTitle: t('address'),
      icon: '/icons/location.svg',
    },
  ]
})
</script>
