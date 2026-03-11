<script setup>

  import { RouterView } from 'vue-router'
  import { useRoute } from 'vue-router'
  import AppFooter from './components/AppFooter.vue'

  const route = useRoute()

</script>

<template>
  <RouterView></RouterView>
  <AppFooter v-if="!route.meta?.hideFooter" />
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
