<template>
  <Navbar />
  <div class="bg-white pb-[80px] min-h-screen flex flex-col items-center justify-center gap-[16px]">
    <img :src="errorImg" class="max-w-xs sm:max-w-sm w-full h-auto object-contain animate-float-slow" alt="404 error illustration" />
    <p>{{ $t("error") }}</p>
    <NuxtLink to="/">
      <button
        class="min-[768px]:w-[478px] min-[768px]:h-[48px] w-40 h-14 min-[768px]:pt-4 pt-3 min-[768px]:pr-4 pr-3 min-[768px]:pb-4 pb-3 min-[768px]:pl-8 pl-[25px] cursor-pointer text-sm text-white rounded-lg bg-[#58B242] transition-all duration-300 hover:bg-[#4C9939] hover:shadow-md active:scale-95"
      >{{ $t("homePage") }}</button>
    </NuxtLink>
  </div>
  <Footer />
</template>
<script setup>
import errorImg from "~/assets/img/error.svg";
</script>