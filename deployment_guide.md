# Guía de Despliegue - Consultorio Dental

Este proyecto consta de dos partes:
1. **Frontend**: React + Vite (Carpeta `client`)
2. **Backend**: Node.js + Express + SQLite (Carpeta `server`)

## Ejecución Local (Desarrollo)

Para ejecutar el proyecto en tu máquina local:

### 1. Iniciar el Backend
Abre una terminal y ejecuta:
```bash
cd server
npm install  # Si no lo has hecho
node index.js
```
El servidor iniciará en `http://localhost:3000`.

### 2. Iniciar el Frontend
Abre **otra** terminal y ejecuta:
```bash
cd client
npm install  # Si no lo has hecho
npm run dev
```
El frontend iniciará (usualmente en `http://localhost:5173`).

## Despliegue en Producción

### Backend
Puedes desplegar el backend en servicios como **Render**, **Railway** o **Heroku**.
- **Base de Datos**: Al usar SQLite, la base de datos es un archivo (`database.sqlite`). Nota que en servicios "serverless" o con sistema de archivos efímero (como la capa gratuita de Render), los datos se perderán al reiniciar. Para producción real, se recomienda cambiar a PostgreSQL (Sequelize lo soporta fácilmente cambiando el dialecto).

### Frontend
Puedes desplegar el frontend en **Vercel** o **Netlify**.
1. Sube tu código a GitHub.
2. Conecta tu repositorio a Vercel/Netlify.
3. Configura el directorio raíz (Root Directory) como `client`.
4. El comando de build es `npm run build`.
5. El directorio de salida es `dist`.

### Conexión
Asegúrate de actualizar la URL del fetch en el frontend (`client/src/components/Services.jsx` y `AppointmentForm.jsx`) para que apunte a la URL de tu backend en producción, en lugar de `http://localhost:3000`.
Se recomienda usar variables de entorno (`import.meta.env.VITE_API_URL`) para esto.
