<template>
  <div class="bg-[#FFFDF6] min-h-screen">
    <!-- Hero Banner -->
    <section class="relative overflow-hidden bg-gradient-to-b from-[#4C9939] to-[#245A17] text-white">
      <div
        class="pointer-events-none absolute -top-24 -end-24 w-80 h-80 rounded-full bg-white/10 blur-3xl"
        aria-hidden="true"
      ></div>
      <div class="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20 text-center relative z-10 animate-fade-in-up">
        <div class="inline-flex items-center gap-2 text-xs sm:text-sm text-white/80 mb-4">
          <NuxtLink :to="localePath('/')" class="hover:text-white transition-colors">
            {{ $t("home") }}
          </NuxtLink>
          <span aria-hidden="true">/</span>
          <span class="text-white font-semibold">{{ title }}</span>
        </div>

        <h1 class="text-3xl sm:text-5xl font-extrabold mb-4">
          {{ title }}
        </h1>
        <p class="text-white/90 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed mb-4">
          {{ subtitle }}
        </p>
        <p class="text-xs sm:text-sm text-[#A7F3D0] font-medium">
          {{ updated }}
        </p>
      </div>

      <!-- Wave Divider -->
      <div class="relative z-10 w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          class="relative block w-full h-7 sm:h-10 text-[#FFFDF6]"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,32 C360,68 1080,-4 1440,32 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>

    <!-- Structured Legal Sections -->
    <section class="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
      <div class="flex flex-col gap-5">
        <article
          v-for="(sec, idx) in sections"
          :key="idx"
          class="bg-white rounded-2xl p-6 sm:p-8 border border-[#58B242]/15 shadow-xs transition-all duration-300 hover:shadow-md hover:border-[#58B242]/40 animate-fade-in-up"
          :style="{ animationDelay: `${idx * 70}ms` }"
        >
          <div class="flex items-start gap-4">
            <div
              class="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-[#58B242] to-[#245A17] text-white font-bold text-sm flex items-center justify-center shadow-sm shadow-[#58B242]/25"
            >
              {{ String(idx + 1).padStart(2, "0") }}
            </div>
            <div class="flex-1">
              <h2 class="text-lg sm:text-xl font-bold text-[#1F3E17] mb-2">
                {{ sec.title }}
              </h2>
              <p class="text-sm sm:text-base text-[#1F3E17]/80 leading-relaxed">
                {{ sec.body }}
              </p>
            </div>
          </div>
        </article>
      </div>

      <!-- Bottom Navigation Actions -->
      <div class="mt-10 flex flex-wrap items-center justify-center gap-4">
        <NuxtLink
          :to="localePath('/')"
          class="btn-shine h-12 px-7 rounded-xl bg-gradient-to-r from-[#58B242] to-[#3E8E2B] text-white font-bold text-sm sm:text-base flex items-center justify-center shadow-md shadow-[#58B242]/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
        >
          {{ $t("homePage") }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/') + '#register'"
          class="h-12 px-7 rounded-xl bg-white border border-[#58B242]/30 text-[#1F3E17] font-bold text-sm sm:text-base flex items-center justify-center transition-all duration-300 hover:border-[#58B242] hover:bg-[#58B242]/5"
        >
          {{ $t("contact") }}
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  updated: { type: String, required: true },
  sections: { type: Array, required: true },
});

const localePath = useLocalePath();
</script>
