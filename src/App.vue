<script setup lang="ts">
import {ref, onUnmounted} from "vue";
import miComponente from "../components/miComponente.vue";


const count = ref(0);

const seen = ref(true);

function toggleSeen(){
  seen.value = !seen.value;
}

</script>

<template>
  <button @click="count++">Count is : {{count}}</button>
  <button @click="toggleSeen">{{seen ? 'Mostrando': 'Escondido'}}</button>
  <div v-bind:id="String(count)">
    <h1>Hola Mundo desde Vue.js</h1>
    <div v-if="seen">
      <miComponente/>
    </div>    
  </div>
</template>

<style scoped>
  button{
    padding: 10px;
    background-color: aqua;
  }
</style>
