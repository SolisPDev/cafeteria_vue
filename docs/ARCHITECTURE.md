# Especificación de Arquitectura de Software: Cafeteria Vue (Frontend)
> **Origen:** Ingeniería Inversa de Código Fuente existente
> **Metodología de Continuidad:** Spec-Driven Development (SDD)

---

## 1. Stack Tecnológico Identificado

| Capa / Componente | Tecnología / Framework | Versión / Detalles |
| :--- | :--- | :--- |
| **Backend / Lógica** | *API RESTful (Ej. Laravel / PHP)* | *Servidor Local deducido (puerto 8000, endpoints `/api`)* |
| **Frontend / UI** | *Vue.js 3 / Vue CLI* | *Vue Router 4, Vue-Axios, Bootstrap 4.6, PrimeVue 3.4* |
| **Persistencia / BD** | *Relacional (Ej. MySQL / PostgreSQL)* | *Gestionada externamente por la API del Backend* |
| **Infraestructura** | *Servidor Local (XAMPP)* | *Frontend en directorio de proyecto local, API en `http://127.0.0.1:8000`* |

---

## 2. Componentes del Sistema y Flujo de Datos

### 2.1. Arquitectura de Componentes
El sistema es una Single Page Application (SPA) basada en Vue 3 y configurada con Vue CLI. La lógica de peticiones y consumos de red (API) está parcialmente extraída en un directorio `services/` (por ejemplo, `products.js`, `order.js`, `userAuth.js`), donde se centraliza la comunicación HTTP usando `axios`. La vista está construida con componentes `Vue` y aprovecha librerías de UI como Bootstrap y PrimeVue. El enrutamiento se maneja mediante `vue-router` e incluye protección a través de Navigation Guards (validando estados locales).

### 2.2. Diagrama de Bloques Conceptual
[ Capa de Presentación (Componentes Vue / Router) ] ---> [ Capa de Servicios (Axios HTTP) ] ---> [ API Backend (127.0.0.1:8000/api) ] ---> [ Persistencia / BD externa ]

---

## 3. Contratos de Datos y Endpoints Deducidos

### 3.1. Catálogo de Rutas / Endpoints Básicos
*Describe las rutas principales mapeadas en el sistema y deducidas de los archivos de servicios y componentes:*

* **Ruta:** `POST /api/login`
    * **Propósito:** Autenticación de usuario.
    * **Payload Esperado (JSON):**
        ```json
        {
          "email": "usuario@ejemplo.com",
          "password": "password"
        }
        ```

* **Ruta:** `POST /api/register`
    * **Propósito:** Registro de un nuevo usuario o administrador.
    * **Payload Esperado:** `multipart/form-data` (se intuye carga de archivo o imagen de perfil dada la definición de cabeceras).

* **Ruta:** `GET /api/product` / `GET /api/listAllProducts`
    * **Propósito:** Listar productos (con paginación).
    * **Requiere:** Cabecera `Authorization: Bearer {token}`.

* **Ruta:** `POST /api/product`
    * **Propósito:** Creación de un producto en el sistema.
    * **Requiere:** Cabecera `Authorization: Bearer {token}`.
    * **Payload Esperado:** `multipart/form-data` (con imágenes o adjuntos).

* **Ruta:** `PATCH /api/product/{id}`
    * **Propósito:** Actualización parcial o completa de los detalles de un producto existente.

* **Ruta:** `DELETE /api/product/{id}` / `DELETE /api/user/{id}`
    * **Propósito:** Eliminación de entidad en el backend según su ID.

* **Ruta:** `POST /api/order`
    * **Propósito:** Generación de una nueva orden en el sistema.
    * **Requiere:** Cabecera `Authorization: Bearer {token}` y un payload JSON conteniendo ítems y/o usuario.

---

## 4. Reglas de Negocio Extraídas y Estado de Deuda Técnica

### 4.1. Reglas Críticas del Sistema
* **Manejo de Sesión Local:** La aplicación maneja el estado de la sesión guardando y leyendo un string JSON del `localStorage` bajo la clave `"user"`.
* **Validación de Roles en Cliente:** Las rutas administrativas (`/home`, `/manualOrder`, `/admin`) cuentan con un bloqueador (`beforeEnter`) en el `vue-router` que verifica `JSON.parse(user)["isAdmin"] == 1`. Si no se cumple, el sistema redirige al usuario a la ruta `/userOrder`.
* **Token JWT / Bearer:** Para prácticamente todas las operaciones del CRUD (productos, órdenes, usuarios), se recupera el token del objeto de sesión del `localStorage` y se incrusta en los headers como `Authorization: Bearer {token}`.

### 4.2. Puntos Críticos para SDD
* **Rutas "Hardcodeadas":** Existen endpoints quemados directamente en componentes en lugar de depender del archivo unificado de servicios (ej. `http://127.0.0.1:8000/api/register` en `AddUserByAdmin.vue` y en `RegisterComponent.vue`). Esta deuda técnica debe resolverse abstrayendo estas llamadas al diseño de capa de servicio.
* **Vulnerabilidad de Roles en Interfaz:** Dado que el frontend valida los permisos leyendo `isAdmin` desde `localStorage`, los contratos y especificaciones de la API (backend) deberán auditarse estrictamente para asegurar que cada endpoint verifique la validez del token y el rol del usuario de manera independiente a lo que envíe el cliente.
* **Manejo Estándar de Carga de Archivos (Boundaries manuales):** En la capa de servicios se establecen headers forzados con `boundary=Math.random()` para el `multipart/form-data`. Este comportamiento es atípico para herramientas como Axios (que suele manejarlo automáticamente al inyectar un objeto `FormData`), lo que puede traer inconsistencias y problemas de mantenimiento.
