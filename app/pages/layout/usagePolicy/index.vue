<template>
  <LegalPageLayout
    :title="$t('policy')"
    :subtitle="$t('policyPage.subtitle')"
    :updated="$t('policyPage.updated')"
    :sections="sections"
  />
</template>

<script setup>
import { computed } from "vue";

const { tm, rt } = useI18n();

const sections = computed(() => {
  const list = tm("policyPage.sections");
  if (!Array.isArray(list)) return [];
  return list.map((sec) => ({
    title: rt(sec.title),
    body: rt(sec.body),
  }));
});
</script>
