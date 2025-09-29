
<template>
  <section
    class="flex justify-center flex-col items-center w-full md:px-25 px-5 py-10 bg-white"
  >
    <div class="w-full text-center text-[#58B242] bg-[#EEF7EC] font-bold py-10">
      <h1 class="text-5xl font-bold">{{ $t("terms") }}</h1>
    </div>
    <div class="py-10 px-10">
      <ul
        class="list-disc marker:text-[#58B242] text-[#1A1A1A] marker:text-4xl mb-4 rtl"
      >
        <li>
          <span class="text-2xl">{{$t("termsOne")}}</span><br />
        </li>
      </ul>
      <span class="font-light text-xl text-[#ada9a9] mt-3"
        >{{ $t("termsTwo") }}</span
      >
    </div>
  </section>
</template>
<script setup>
const { locale,setLocale } = useI18n();
</script>