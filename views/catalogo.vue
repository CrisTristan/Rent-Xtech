<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import filters from "../components/filters.vue";
// @ts-ignore: No declaration file for .vue modules
import productCard from "../components/productCard.vue";

const products = ref([
    { id: 1, name: "Laptop Hp", price: 1200, category: "portatiles", brand: "HP", info: "16GB RAM 512GB SSD CPU Intel i7", image: "https://tse3.mm.bing.net/th/id/OIP.4SyeQHbgt2isSbZIurLnSAHaF7?rs=1&pid=ImgDetMain&o=7&rm=3"},
    { id: 2, name: 'Laptop Dell', price: 1500, category: "portatiles", brand: "Dell", info: "16GB RAM 1TB SSD CPU Intel i7", image: "https://tse3.mm.bing.net/th/id/OIP.4SyeQHbgt2isSbZIurLnSAHaF7?rs=1&pid=ImgDetMain&o=7&rm=3"},
    { id: 3, name: 'Monitor Samsung', price: 300, category: "monitores", brand: "Samsung", info: "27 pulgadas 4K UHD", image: "https://tse3.mm.bing.net/th/id/OIP.4SyeQHbgt2isSbZIurLnSAHaF7?rs=1&pid=ImgDetMain&o=7&rm=3"},
    { id: 4, name: 'Mouse Logitech', price: 50, category: "escritorio", brand: "Logitech", info: "Mouse Inalámbrico", image: "https://tse3.mm.bing.net/th/id/OIP.4SyeQHbgt2isSbZIurLnSAHaF7?rs=1&pid=ImgDetMain&o=7&rm=3"},
    { id: 5, name: 'Mouse Logitech', price: 50, category: "accesorios", brand: "Logitech", info: "Mouse Inalámbrico", image: "https://tse3.mm.bing.net/th/id/OIP.4SyeQHbgt2isSbZIurLnSAHaF7?rs=1&pid=ImgDetMain&o=7&rm=3"},
    { id: 6, name: 'Mouse Logitech', price: 50, category: "accesorios", brand: "Logitech", info: "Mouse Inalámbrico", image: "https://tse3.mm.bing.net/th/id/OIP.4SyeQHbgt2isSbZIurLnSAHaF7?rs=1&pid=ImgDetMain&o=7&rm=3"},
    { id: 7, name: 'Mouse Logitech', price: 50, category: "accesorios", brand: "Logitech", info: "Mouse Inalámbrico", image: "https://tse3.mm.bing.net/th/id/OIP.4SyeQHbgt2isSbZIurLnSAHaF7?rs=1&pid=ImgDetMain&o=7&rm=3"},
    { id: 8, name: 'Mouse Logitech', price: 50, category: "accesorios", brand: "Logitech", info: "Mouse Inalámbrico", image: "https://tse3.mm.bing.net/th/id/OIP.4SyeQHbgt2isSbZIurLnSAHaF7?rs=1&pid=ImgDetMain&o=7&rm=3"},
])

const itemsPerPage = 6
const currentPage = ref(1)
const showFilters = ref(false)

const totalPages = computed(() => Math.ceil(products.value.length / itemsPerPage))

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return products.value.slice(start, start + itemsPerPage)
})

function nextPage() {
  if (currentPage.value < totalPages.value) currentPage.value++
}

function prevPage() {
  if (currentPage.value > 1) currentPage.value--
}





type Product = {
    id: number,
    name: string,
    price: number,
    category: string,
    brand: string,
    info: string,
    image: string
}

type CartItem = {
    product: Product,
    quantity: number
}

const cart = ref<CartItem[]>([])

function saveCart() {
    try {
        localStorage.setItem('cart', JSON.stringify(cart.value))
    } catch (e) {
        console.warn('No se pudo guardar el carrito en localStorage', e)
    }
}

function loadCart() {
    try {
        const raw = localStorage.getItem('cart')
        if (raw) cart.value = JSON.parse(raw)
    } catch (e) {
        console.warn('No se pudo leer el carrito desde localStorage', e)
    }
}

onMounted(() => loadCart())

function handleAddCart(event: number) {
        console.log("Producto Añadido al carrito con ID", event)
        const id = Number(event)

        if (Number.isNaN(id)) return

        const product = products.value.find(item => item.id === id)
        if (!product) {
            console.warn('Producto no encontrado con id', id)
            return
        }

        const existing = cart.value.find(item => item.product.id === id)
        if (existing) {
            existing.quantity += 1
        } else {
            cart.value.push({ product: { ...product }, quantity: 1 })
        }

        saveCart()
}

</script>

<template>
    <h1 class="font-bold ">Catalogo</h1>
    <div class="flex flex-col lg:flex-row gap-2">
        <div class="lg:w-1/4">
            <!-- Mobile: toggle button -->
            <div class="block lg:hidden mb-2">
                <button @click="showFilters = !showFilters" class="px-3 py-2 bg-indigo-500 text-white rounded">Filtrar por</button>
            </div>

            <!-- Desktop: always visible -->
            <div class="hidden lg:block">
                <filters v-model="products"/>
            </div>

            <!-- Mobile: show when toggled -->
            <div v-if="showFilters" class="block lg:hidden">
                <filters v-model="products"/>
            </div>
        </div>
        <div class="products-section lg:flex-col">
        <div class="grid grid-cols-2 gap-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:w-3/4">
            <productCard v-for="product in paginatedProducts" :key="product.id" :id="product.id" :name="product.name"
                :price="product.price" :info="product.info" :image="product.image" @addToCart="handleAddCart" />
        </div>
        <div class="flex justify-center gap-5 m-5">
            <button @click="prevPage" class="text-xl">⬅️</button>
            <button class="p-2 bg-indigo-200">1</button>
            <button class="p-2 bg-indigo-200">2</button>
            <button @click="nextPage" class="text-xl">➡️</button>
        </div>
        </div>
    </div>
</template>

<style scoped></style>
