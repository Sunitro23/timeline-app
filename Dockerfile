FROM node:22-alpine

WORKDIR /app

# On copie quand même package.json + lockfile (si présent)
COPY package*.json ./

# On utilise npm install au lieu de npm ci
# → ça marche même si package-lock.json n'existe pas encore
# → et ça reste rapide grâce au cache Docker
RUN npm install

# Le reste du code est monté via le volume, mais on copie quand même
# (utile si quelqu’un build sans docker-compose)
COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]