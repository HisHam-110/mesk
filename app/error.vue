<template>
  <Navbar />
  <div class="bg-white  pb-[80px] min-h-screen flex flex-col items-center justify-center gap-[16px]">
    <img src="assets/img/error.svg" alt="error image" />
    <p>{{ $t("error") }}</p>
    <NuxtLink to="/">
      <button
        class="min-[768px]:w-[478px] min-[768px]:h-[48px] w-40 h-14 min-[768px]:pt-4 pt-3 min-[768px]:pr-4 pr-3 min-[768px]:pb-4 pb-3 min-[768px]:pl-8 pl-[25px] cursor-pointer text-sm text-white rounded-lg bg-[#58B242]"
      >{{ $t("homePage") }}</button>
    </NuxtLink>
  </div>
  <Footer />
</template>