<template>
  <Navbar />
  <main>
    <NuxtPage />
  </main>
  <Footer />
  <FloatingActions />
</template>
<script setup></script>
<style>
main {
  background-color: #ffffff;
  padding-top: 80px;
}
* {
  scroll-padding: 80px;
  scroll-behavior: smooth;
}
</style>
