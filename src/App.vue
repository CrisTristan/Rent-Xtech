<script setup lang="ts">
/* Props, emits and composables can be added here */
// @ts-ignore: No type declaration for .vue files
import shoppingCart from '../components/shoppingCart.vue';
import navBar from '../components/navBar.vue';

</script>

<template>
  <div class="relative">
    <navBar/>
    <div class="absolute top-0 right-0 m-4">
      <shoppingCart/>
    </div>
    <h1 class="text-3xl font-bold text-blue-600">¡Hola Tailwind!</h1>
    <router-view />
  </div>
</template>

<style scoped>
</style>
