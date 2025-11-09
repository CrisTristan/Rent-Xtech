<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const productImage = computed<string | undefined>(() => {
  const p = route.params.productImage as string | string[] | undefined
  if (!p) return undefined
  return Array.isArray(p) ? p[0] : p
})

function goBack() {
    window.history.back();
}

</script>

<template>
    <div class="p-6">
        <button class="bg-blue-300 p-2 rounded" @click="goBack">Volver</button>
        <h1 class="text-2xl font-bold mb-4">Detalles del Producto Producto {{ $route.params.productId }}</h1>
        <div class="flex flex-col gap-5 justify-center items-center">
            <img :src="productImage" alt="Product Image" class="mt-4 w-64 h-64 object-cover"/>
        <div class="bg-cyan-200 p-5">
            <h2>Información Adicional</h2>
        <p>{{ $route.params.productInfo }}</p>
        </div>
        
        </div> 
    </div>
</template>

<style scoped>
</style>