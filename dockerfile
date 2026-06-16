# 1. Usamos una imagen oficial de Node.js como base
FROM node:20-alpine

# 2. Creamos y definimos el directorio de trabajo dentro del contenedor
WORKDIR /app

# 3. Copiamos los archivos de dependencias
COPY package*.json ./

# 4. Instalamos las dependencias
RUN npm install

# 5. Copiamos el resto del código de la aplicación
COPY . .

# 6. Exponemos el puerto en el que corre la app
EXPOSE 3000

# 7. Comando para arrancar la aplicación
CMD ["npm", "start"]