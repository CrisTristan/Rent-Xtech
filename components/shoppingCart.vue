<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function goToCart() {
    router.push('/cart')
}

</script>

<template>
    <div>
    <button @click="goToCart" aria-label="Ir al carrito" title="Ir al carrito" class="bg-blue-200 text-white px-4 py-2 rounded text-2xl">🛒</button>
    </div>
</template>

<style scoped>

</style>