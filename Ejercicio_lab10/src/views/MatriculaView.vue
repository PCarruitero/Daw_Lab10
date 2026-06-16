<template>
  <div>
    <h1>Matrícula de Laboratorio</h1>

    <button @click="irConstancia">
      Ver Constancia
    </button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
const cui = 20250100;

const irConstancia = () => {
  router.push(`/constancia/${cui}`);
}
</script>