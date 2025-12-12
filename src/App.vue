<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <RouterView />
</template>

<style>
/* Aquí puedes poner estilos globales si los necesitas, 
   pero con Tailwind es mejor usar las clases en cada componente. */
   
html, body {
  font-family: Arial, Helvetica, sans-serif; /* Fuente legible como pide el diseño */
  margin: 0;
  padding: 0;
  height: 100%;
  background-color: #f9fafb; /* Un gris muy suave de fondo base (gray-50) */
}
</style>