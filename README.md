<div align="center">
  <h1>🏨 Reservation Project ─ Gestor de Reservas</h1>
  <img width="677" height="369" alt="Image" src="https://github.com/user-attachments/assets/2cc01dea-f1fb-4e57-802b-2f254b89d48c" />
  
  <p><strong>ESTRUCTURADO! ESCALABLE!</strong></p>
  
  <p>
    <img src="https://img.shields.io/badge/build-passing-brightgreen?style=for-the-badge" alt="Build Status" />
    <img src="https://img.shields.io/badge/release-v1.0.0-blue?style=for-the-badge" alt="Release" />
    <img src="https://img.shields.io/badge/Angular-21-DD0031?style=for-the-badge&logo=angular&logoColor=white" alt="Angular" />
    <img src="https://img.shields.io/badge/Spring_Boot-4-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white" alt="Spring Boot" />
  </p>
</div>

Este repositorio contiene el código fuente del sistema de reservas, dividido en un frontend moderno con Angular y un backend robusto con Spring Boot.

## 🏗️ Arquitectura y Tecnologías

### Frontend (`reservation-frontend`)
- **Framework:** Angular 21
- **Estilos:** Tailwind CSS 4
- **Testing:** Vitest

### Backend (`reservation-backend`)
- **Framework:** Spring Boot 4 (Java 25)
- **Base de Datos:** PostgreSQL
- **ORM:** JPA/Hibernate

## 🚀 Cómo Iniciar el Proyecto

### Requisitos Previos
- Node.js y npm (para el Frontend)
- Java 25 y Maven (para el Backend)
- PostgreSQL corriendo localmente en el puerto `5432`.

### 1. Configuración de Base de Datos
Crea una base de datos en PostgreSQL llamada `g1-reservation`.

### 2. Levantar el Backend
1. Abre una terminal y navega al directorio del backend:
   ```bash
   cd reservation-backend/reservation-backend
   ```
2. Configura tus credenciales de base de datos como variables de entorno (por seguridad, no se suben al repositorio):
   - `DB_USERNAME` (por defecto es postgres)
   - `DB_PASSWORD` (tu contraseña segura)
3. Ejecuta la aplicación:
   ```bash
   mvn spring-boot:run
   ```
   *El backend estará disponible en `http://localhost:8091/api`.*

### 3. Levantar el Frontend
1. Abre una nueva terminal y navega al directorio del frontend:
   ```bash
   cd reservation-frontend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   ng serve
   ```


<img width="750" height="746" alt="Image" src="https://github.com/user-attachments/assets/29d67798-2ba2-4e91-a41a-419839d46eca" />


   > **💡 Nota (Usuarios de Windows):** Si la terminal informa que los scripts están deshabilitados, ejecuta el siguiente comando en PowerShell para otorgar los permisos necesarios:
   > ```powershell
   > Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
   > ```

   *El frontend estará disponible en `http://localhost:4200`.*

## 🔒 Seguridad y Buenas Prácticas Aplicadas

- **Manejo de Entornos:** El frontend de Angular utiliza `environment.ts` para desarrollo local y `environment.prod.ts` para producción, asegurando que las URLs de la API se enruten correctamente.
- **Arquitectura Limpia:** El backend utiliza la estructura estándar de Spring Boot (MVC), favoreciendo capas desacopladas (Controllers, Services, Repositories).
