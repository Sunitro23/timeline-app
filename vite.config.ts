
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Permet d'accéder au serveur depuis l'extérieur du conteneur
    port: 3000, // Port standard pour le développement web
    // Active le polling si le hot-reload ne fonctionne pas correctement dans votre environnement
    watch: {
      usePolling: true,
    },
  },
});
