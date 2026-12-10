<template>
  <div class="accueil">
    <h1>Bienvenue alibiA</h1>
    <p>Vous êtes connecté.</p>

    <button @click="retourConnexion">
      Déconnexion
    </button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';

const router = useRouter()

function retourConnexion() {
  router.push('/')
}
</script>

<style scoped></style>