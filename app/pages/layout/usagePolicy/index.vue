<template>
  <section
    class="flex justify-center flex-col items-center w-full md:px-25 px-5 py-10 bg-white"
  >
    <div class="w-full text-center text-[#58B242] bg-[#EEF7EC] font-bold py-10">
      <h1 class="text-5xl font-bold">{{ $t("policy") }}</h1>
    </div>
    <div class="py-10 px-10">
      <ul class="list-disc text-[#1A1A1A] marker:text-[#58B242] marker:text-xl">
        <li class="py-2">
          <span class="text-2xl"> {{ $t("policyOne") }}</span>
        </li>
        <span class="font-light min-[768px]:-mr-5 text-base text-[#ada9a9] mt-3">{{
          $t("policyTwo")
        }}</span>
        <li class="py-2">
          <span class="text-2xl">{{ $t("policyOne") }}</span>
        </li>
        <span class="font-light min-[768px]:-mr-5 text-base text-[#ada9a9] mt-3">{{
          $t("policyTwo")
        }}</span>
        <li class="py-2">
          <span class="text-2xl">{{ $t("policyOne") }}</span>
        </li>
        <span class="font-light min-[768px]:-mr-5 text-base text-[#ada9a9] mt-3">{{
          $t("policyTwo")
        }}</span>
      </ul>
    </div>
  </section>
</template>
<script setup>
const { locale, setLocale } = useI18n();
</script>
