<script setup lang="ts">
import { useRouter } from 'vue-router'

// Define props (uncomment and adapt as needed)
const props = defineProps({
  id: { type: [String, Number], required: false },
  name: { type: String, default: '' },
  price: { type: Number, default: 0 },
  info: { type: String, default: '' },
  image: { type: String, default: '' }
})

// Define emits (uncomment and adapt as needed)
const emit = defineEmits<{
  (e: 'addToCart', id: number): void
}>()

const router = useRouter()

function handleAddProductToCart(){
    emit('addToCart', Number(props.id))
}

function handleViewMore(info: string){
    // Logic for viewing more details about the product
    router.push({ name: 'productDetails', params: { productId: props.id, productInfo: info, productImage: props.image } })
}

</script>

<template>
    <div class="w-45 flex-none bg-gray-200 p-3">
        <!-- Product card content -->
         <img :src="image" :alt="name" />
         <h1>{{name}}</h1>
         <p>Precio: {{price}}</p>
         <div class="flex justify-center m-3">
            <button class="bg-green-500 p-1 rounded-full px-3" @click="handleViewMore(info)">Ver Más</button>
         </div>
         <div class="flex justify-center m-3">
            <button @click="handleAddProductToCart" class="bg-blue-500 p-2 rounded">Añadir al Carrito</button>
         </div> 
    </div>
</template>

<style scoped>
</style>