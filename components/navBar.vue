<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { computed } from 'vue'

const router = useRouter()
const route = useRoute()

function goTo(path: string) {
    router.push(path)
}

const isActive = (path: string) => {
    // return a boolean comparing current route path with the target
    // use startsWith for nested routes like /catalogo/123
    return route.path === path || route.path.startsWith(path + '/')
}
</script>

<template>
    <nav class="nav-bar" role="navigation" aria-label="Main navigation">
        <button type="button" class="nav-link" :class="{ active: isActive('/') }" @click="goTo('/')">Inicio</button>
        <button type="button" class="nav-link" :class="{ active: isActive('/catalogo') }" @click="goTo('/catalogo')">Catálogo</button>
    </nav>
</template>

<style scoped>
.nav-bar {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}
.nav-link {
    background: transparent;
    border: none;
    color: #0f172a;
    padding: 6px 10px;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
}
.nav-link:hover {
    background: rgba(99,102,241,0.08);
}
.nav-link.active {
    color: #4f46e5;
    background: rgba(79,70,229,0.08);
    box-shadow: inset 0 -2px 0 0 #4f46e5;
}
</style>