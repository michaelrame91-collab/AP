<template>
    <div class="login">
        <h1>Identifiez-vous</h1>

        <form @submit.prevent="getLogin">
            <p>
                <label for="login">Login : </label>
                <input
                    id="login"
                    v-model="login"
                    type="text"
                    required
                />
            </p>
            <p>
                <label for="mdp">Mot de passe : </label>
                <input
                    id="mdp"
                    v-model="mdp"
                    type="password"
                    required
                />
            </p>
            <p>
                <button type="submit">Connexion</button>
            </p>
        </form>

        <p v-if="isVisible" :class="messageClass">
            {{ message }}
        </p>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()

const login = ref('')
const mdp = ref('')

const isVisible = ref(false)
const message = ref('')
const messageClass = ref('')

function getLogin() {
    if (login.value === 'aribiA' && mdp.value === 'aaaa') {
        message.value = 'Succès'
        messageClass.value = 'success'
        isVisible.value= true

        setTimeout(() => {
            router.push('/accueil')
        }, 1300)
    } else {
        message.value = 'Erreur'
        messageClass.value = 'error'
        isVisible.value= true
    }

    // --- ACTIONS (Requêtes API & Métier) ---

    // Authentification du visiteur
    const loginVisiteur = async (login, mdp) => {
        /** On va tenter de se connecter à l'API, et de récuperer
         *  les informations demandées
         */
        try {
            const data = await dataService.getVisiteur(login, mdp)
            utilisateur.value = data
            return data
            /** En cas de problème, on va lever une erreur, et afficher
             *  un message dans la console de développement
             */
        } catch (error) {
            console.error("Erreur de connexion", error)
            throw error
        }
    }

    /** Méthode qui va être appelée au clic sur le bouton */
    const getLogin = async () => {
        try {
            // 1. On appelle l'action du store
            const data = await storeToRefs.loginVisiteur(login.value, mdp.value);
            // À compléter
        } catch {
            // À compléter
        }
    }
}
</script>

<style scoped></style>