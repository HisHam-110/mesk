<template>
  <NuxtLink
    :to="localePath('/')"
    class="group inline-flex items-center gap-2.5 select-none focus:outline-none"
    @click="$emit('click')"
  >
    <!-- Mesk Brand Mark -->
    <div
      :class="[
        'relative flex items-center justify-center w-10 h-10 rounded-xl transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3',
        variant === 'white'
          ? 'bg-white/15 ring-1 ring-white/30 backdrop-blur-xs'
          : 'bg-gradient-to-br from-[#58B242] to-[#245A17] shadow-md shadow-[#58B242]/25',
      ]"
    >
      <svg
        class="w-6 h-6"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <!-- Shopping basket body -->
        <path
          d="M6.5 13.5H25.5L23.6 24.1C23.35 25.49 22.14 26.5 20.73 26.5H11.27C9.86 26.5 8.65 25.49 8.4 24.1L6.5 13.5Z"
          stroke="white"
          stroke-width="2.2"
          stroke-linejoin="round"
        />
        <!-- Basket handles -->
        <path
          d="M11 13.5L13.8 7.5M21 13.5L18.2 7.5"
          stroke="white"
          stroke-width="2.2"
          stroke-linecap="round"
        />
        <!-- Top rim -->
        <path
          d="M4.5 13.5H27.5"
          stroke="white"
          stroke-width="2.2"
          stroke-linecap="round"
        />
        <!-- Fresh leaf / smart check accent -->
        <path
          d="M12.5 20L15 22.3L19.8 17.5"
          stroke="white"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>

    <!-- Brand Wordmark & Tagline -->
    <div class="flex flex-col items-start leading-tight">
      <span
        :class="[
          'text-2xl font-extrabold tracking-tight transition-colors duration-300',
          variant === 'white'
            ? 'text-white'
            : 'text-[#58B242] group-hover:text-[#245A17]',
        ]"
      >
        {{ $t("logo") }}
      </span>
      <span
        :class="[
          'text-[11px] font-medium',
          variant === 'white' ? 'text-white/85' : 'text-[#8C8C8C]',
        ]"
      >
        {{ $t("enjoy") }}
      </span>
    </div>
  </NuxtLink>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: "default",
  },
});

defineEmits(["click"]);

const localePath = useLocalePath();
</script>
