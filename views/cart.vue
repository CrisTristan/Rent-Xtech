<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'

type Product = {
    id: number,
    name: string,
    price: number,
    category?: string,
    brand?: string,
    info?: string,
    image?: string
}

type CartItem = {
    product: Product,
    quantity: number
}

const cart = ref<CartItem[]>([])

function loadCart() {
    try {
        const raw = localStorage.getItem('cart')
        if (!raw) return
        const parsed = JSON.parse(raw)
        // basic validation: ensure items have product and quantity
        if (Array.isArray(parsed)) {
            cart.value = parsed.filter((it: any) => it && it.product && typeof it.quantity === 'number')
        }
    } catch (e) {
        console.warn('No se pudo cargar el carrito desde localStorage', e)
    }
}

const totalItems = computed(() => cart.value.reduce((s, it) => s + it.quantity, 0))
const totalPrice = computed(() => cart.value.reduce((s, it) => s + (it.product.price || 0) * it.quantity, 0))

onMounted(() => loadCart())

function goToPayment() {
    // placeholder: navegar a página de pago o abrir modal
    // por ahora solo mostramos en consola
    console.log('Ir a pagar - carrito:', cart.value)
}

function saveCart() {
    try {
        localStorage.setItem('cart', JSON.stringify(cart.value))
    } catch (e) {
        console.warn('No se pudo guardar el carrito en localStorage', e)
    }
}

function increaseQuantity(item: CartItem) {
    const idx = cart.value.findIndex(i => i.product.id === item.product.id)
    if (idx === -1) return
    cart.value[idx].quantity += 1
    saveCart()
}

function decreaseQuantity(item: CartItem) {
    const idx = cart.value.findIndex(i => i.product.id === item.product.id)
    if (idx === -1) return
    cart.value[idx].quantity -= 1
    if (cart.value[idx].quantity <= 0) {
        cart.value.splice(idx, 1)
    }
    saveCart()
}
</script>

<template>
    <div class="cart-view">
        <h1 class="text-2xl font-bold mb-4">Resumen de compra</h1>

        <div v-if="cart.length === 0" class="text-gray-600">El carrito está vacío.</div>

        <ul v-else class="space-y-4">
            <li v-for="(item, idx) in cart" :key="item.product.id + '-' + idx" class="p-4 border rounded flex flex-col gap-4">
                <div class="flex items-center gap-4">
                    <img v-if="item.product.image" :src="item.product.image" :alt="item.product.name" class="w-20 h-20 object-cover rounded" />
                    <div class="flex-1">
                        <h2 class="font-semibold">{{ item.product.name }}</h2>
                        <p class="text-sm text-gray-600">{{ item.product.info }}</p>
                    </div>
                    <div class="text-right">
                        <div class="font-medium">${{ item.product.price }}</div>
                        <div class="text-sm text-gray-600">Cantidad: {{ item.quantity }}</div>
                    </div>
                </div>
                <div class="quantity-controls flex items-center gap-3">
                    <button @click="decreaseQuantity(item)" class="px-3 py-1 bg-red-500 text-white rounded">-</button>
                    <div class="px-3">{{ item.quantity }}</div>
                    <button @click="increaseQuantity(item)" class="px-3 py-1 bg-green-500 text-white rounded">+</button>
                </div>
            </li>
        </ul>

        <div v-if="cart.length > 0" class="mt-6 border-t pt-4">
            <div class="flex justify-between mb-4">
                <div class="font-medium">Total items:</div>
                <div>{{ totalItems }}</div>
            </div>
            <div class="flex justify-between mb-4">
                <div class="font-medium">Total:</div>
                <div class="font-bold">${{ totalPrice }}</div>
            </div>
            <div class="flex justify-end">
                <button @click="goToPayment" class="bg-green-600 text-white px-4 py-2 rounded">ir a pagar</button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.cart-view {
    padding: 1rem;
}
.object-cover { object-fit: cover; }
</style>