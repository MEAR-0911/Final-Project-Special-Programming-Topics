# 📝 UCAB Tasks API - Gestor de Notas

![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![Swagger](https://img.shields.io/badge/-Swagger-%23Clojure?style=for-the-badge&logo=swagger&logoColor=white)

## 📖 Descripción del Proyecto

Este proyecto es una **API REST** desarrollada como parte de la asignatura **Tópicos Especiales de la Programación** para ser presentado al profesor **Luis Fuentes** ([@LuisFuentes54](https://github.com/LuisRFuentes54)) en la **UCAB**. Su objetivo principal es la gestión eficiente de notas y tareas, implementando una arquitectura modular y escalable.

El sistema permite realizar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) sobre notas, conectándose a una base de datos no relacional (MongoDB) y aplicando patrones de diseño profesionales como **Repository Pattern** y **DTOs**.

### ✨ Funcionalidades Principales

* ✅ **Creación de Notas:** Validación de datos (título y contenido) mediante DTOs.
* ✅ **Listado Optimizado:** Obtención de todas las notas excluyendo el contenido pesado (optimización de carga).
* ✅ **Detalle de Nota:** Búsqueda específica por ID que incluye todo el contenido.
* ✅ **Actualización Parcial:** Posibilidad de editar solo el título, solo el contenido, o ambos.
* ✅ **Eliminación Flexible:** Capacidad para eliminar una o múltiples notas en una sola petición.
* ✅ **Auditoría Automática:** Registro automático de fechas de creación (`createdAt`) y modificación (`updatedAt`).
* ✅ **Documentación Viva:** Interfaz interactiva con Swagger para probar los endpoints.

---

## 🛠️ Requisitos Previos

Para ejecutar este proyecto en tu entorno local, asegúrate de tener instalado lo siguiente:

* **Node.js**: Versión 16.0.0 o superior (Recomendado v18 LTS).
    * *Verificar con:*
     ```bash
     node -v
     ```
* **NPM**: (Viene instalado con Node) Gestor de paquetes.
* **Base de Datos**: 
    * Opción A: Una instancia local de **MongoDB Community Server**.
    * Opción B: Una cadena de conexión a **MongoDB Atlas** (Nube).
* **Git**: Para clonar el repositorio.

---

## 🚀 Instalación y Ejecución (Paso a Paso)

Sigue estos pasos para levantar el prototipo en tu máquina:

  ### 1. Clonar el repositorio
  Descarga el código fuente a tu computadora:
  ```bash
  git clone https://github.com/lammpillo/Topicos-Proyecto.git
  ```
  ### 2. Instalar dependencias
  Instala todas las librerías necesarias (NestJS, Mongoose, Swagger, etc.) con el comando:
  ```bash
  npm install
  ```
  ### 3. Configurar Variables de Entorno
  El proyecto necesita conectarse a una base de datos. Para ello:
  
  **A.** Crea un archivo llamado .env en la raíz del proyecto (al mismo nivel que package.json).
  
  **B.** Copia el siguiente contenido y ajusta la URL de conexión según tu caso:
  ```bash
  # Configuración del puerto del servidor (Opcional, por defecto 3000)
  PORT=3000
  
  # Cadena de conexión a MongoDB
  # Opción A: Si usas MongoDB local en tu computadora:
  MONGODB_URI=mongodb://localhost:27017/ucab-notes
  # Opción B: Si usas MongoDB Atlas (Nube):
  # MONGODB_URI=mongodb+srv://<usuario>:<password>@cluster.mongodb.net/test
  ```
  ### 4. Ejecutar el Servidor
  Inicia la aplicación en modo desarrollo para ver los logs en tiempo real:
  ```bash
  npm run start:dev
  ```
  **Éxito:** Si todo funciona, verás en la consola: ```[Nest] ... Application is running on: http://localhost:3000/api```

---

## 📚 Documentación Interactiva (Swagger)
Este proyecto incluye una interfaz gráfica para probar la API sin necesidad de código extra.
**1.** Asegúrate de que el servidor esté encendido.
**2.** Abre tu navegador y ve a:
```bash
http://localhost:3000/api
```
Desde allí podrás probar todos los endpoints (GET, POST, PATCH, DELETE) directamente contra la base de datos y ver los esquemas de datos requeridos.

---

## 👥 Equipo de Desarrollo

| Nombre | Rol / Responsabilidad | GitHub |
| :--- | :--- | :--- |
| **Manuel Antias** | Actualización Parcial y Detalle de Nota | [@leunam-123](https://github.com/leunam-123) |
| **Luis Morales** | Eliminación Flexible | [@lammpillo](https://github.com/lammpillo) |
| **Sofia Moreno** | Creación de Notas y Listado Optimizado | [@Sofi-Moreno](https://github.com/Sofi-Moreno) |
