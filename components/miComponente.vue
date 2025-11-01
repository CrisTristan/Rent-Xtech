<script setup lang="ts">
    import {ref, onUnmounted} from "vue"

    onUnmounted(()=>{
        console.log("componente desmontado")
    })
</script>

<template>
    <div class="mi-componente">
       <h1>Esto es un Componente</h1>
    </div>
</template>

<style scoped>

</style>