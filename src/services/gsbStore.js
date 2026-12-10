import { defineStore } from 'pinia'
import { ref } from 'vue'
import { DataService } from '@/services/DataService'

/** Import de notre DataService, pour consommer l'API */
const dataService = new DataService()

export const useGsbStore = defineStore('gsb', () => {
    // --- STATE (Données globales & Affichage) ---
    const utilisateur = ref({})

    
})