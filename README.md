# 🚗 Driving School SaaS

SaaS para la gestión interna de una autoescuela, desarrollado como proyecto de portfolio y orientado a resolver necesidades reales de organización y gestión del trabajo.

La aplicación permite a los administradores organizar las tareas internas de la autoescuela, asignarlas a empleados, establecer prioridades y realizar un seguimiento de su estado.

El proyecto está desarrollado con React, Node.js y Express, siguiendo una arquitectura modular y por capas.

## ✨ Funcionalidades

### 🔐 Autenticación y usuarios
- Inicio de sesión.
- Gestión de perfiles de usuario.
- Roles diferenciados: administrador y empleado.
- Identificación del usuario autenticado.
- Autorización de operaciones según el rol y el usuario.

### 📋 Gestión de tareas
- Crear, consultar, modificar y eliminar tareas.
- Eliminación múltiple.
- Asignación de tareas a empleados.
- Prioridades del 1 al 5.
- Estados: pendiente, en progreso, en revisión, bloqueada y completada.
- Clasificación mediante categorías.
- Descripciones y notas.
- Filtrado y paginación.

### 👥 Gestión de empleados
- Consulta de empleados.
- Gestión de perfiles.
- Asignación de tareas.
- Restricción de operaciones según permisos.

### 🗂️ Categorías
- Consulta de categorías predefinidas.
- Clasificación de tareas mediante categorías estáticas.

### ⚙️ Backend
- API REST con Express.
- Arquitectura modular.
- Separación Controller / Service / Repository.
- Validación mediante Zod.
- Middleware de autenticación.
- Gestión centralizada de errores.
- Comunicación interna mediante EventEmitter.

## 🏗️ Arquitectura

El backend utiliza una arquitectura por capas:

```text
Request
   │
   ▼
Router
   │
   ▼
Middleware
   │
   ▼
Controller
   │
   ▼
Service
   │
   ▼
Repository
   │
   ▼
Database
```

Cada capa tiene responsabilidades diferenciadas:

- **Router:** define los endpoints.
- **Middleware:** gestiona autenticación y validación.
- **Controller:** gestiona las peticiones y respuestas HTTP.
- **Service:** contiene la lógica de negocio.
- **Repository:** encapsula el acceso a datos.

Esta separación permite evolucionar la infraestructura de persistencia sin tener que reescribir la lógica de negocio de la aplicación.

## 🧰 Stack tecnológico

### Frontend
- React
- Vite
- Tailwind CSS
- JavaScript

### Backend
- Node.js
- Express
- JavaScript / ES Modules
- Zod
- EventEmitter

### Persistencia y autenticación
- Supabase Auth
- PostgreSQL
- Row Level Security (RLS)

### Herramientas
- Git
- GitHub
- pnpm
- Nodemon

## ☁️ Implementación académica en AWS

Como parte del proyecto de despliegue de aplicaciones Node.js de la UNED, se está desarrollando una segunda implementación de Driving School SaaS utilizando una arquitectura serverless sobre AWS.

Esta implementación permite estudiar y demostrar la integración de diferentes servicios cloud:

| Servicio | Responsabilidad |
|---|---|
| Amazon Cognito | Autenticación y gestión de identidades |
| AWS Lambda | Ejecución del backend |
| API Gateway | Exposición de la API REST |
| Amazon DynamoDB | Persistencia de datos |
| Amazon S3 | Alojamiento del frontend |

Esta adaptación tiene carácter académico y permite comparar dos enfoques de infraestructura diferentes para una misma aplicación.

La versión principal del proyecto seguirá utilizando Supabase y PostgreSQL.

## 📦 Instalación

Clona el repositorio:

```bash
git clone https://github.com/amamedev/driving-school-saas.git
cd driving-school-saas
```

### Backend

```bash
cd backend
pnpm install
```

Configura las variables de entorno de Supabase:

```env
PORT=5000
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Inicia el servidor:

```bash
pnpm dev
```

### Frontend

```bash
cd frontend
pnpm install
pnpm dev
```

Las credenciales y variables de entorno deben configurarse localmente y nunca publicarse en el repositorio.

## 🌐 API REST

Prefijo:

```text
/saas-api/v1
```

### Autenticación

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/auth/login` | Iniciar sesión |
| GET | `/auth/me` | Obtener usuario autenticado |

### Tareas

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/tasks` | Consultar tareas |
| GET | `/tasks/:id` | Consultar una tarea |
| POST | `/tasks` | Crear una tarea |
| PATCH | `/tasks/:id` | Modificar una tarea |
| DELETE | `/tasks/:id` | Eliminar una tarea |
| DELETE | `/tasks` | Eliminar varias tareas |
| POST | `/tasks/delete` | Eliminación múltiple |

### Usuarios

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/users` | Consultar usuarios |

### Categorías

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/categories` | Consultar categorías |

Las rutas protegidas requieren un token de autenticación mediante:

```http
Authorization: Bearer <token>
```

## 🧪 Testing

La incorporación de pruebas automatizadas forma parte de la evolución del proyecto.

Se priorizarán:
- Reglas de negocio.
- Validación de datos.
- Autorización.
- Operaciones de persistencia.
- Gestión de errores.

## 🚀 Roadmap

- [x] Arquitectura modular del backend.
- [x] Separación Controller / Service / Repository.
- [x] Autenticación y autorización mediante roles.
- [x] CRUD de tareas.
- [x] Asignación de tareas.
- [x] Validación con Zod.
- [x] Gestión centralizada de errores.
- [x] Gestión de categorías.
- [ ] Completar implementación serverless en AWS para la UNED.
- [ ] Incorporar pruebas automatizadas.
- [ ] Documentar las decisiones arquitectónicas y el despliegue.

## 🎯 Objetivo del proyecto

Driving School SaaS busca aplicar buenas prácticas de desarrollo backend en una aplicación funcional, trabajando especialmente:

- Diseño de APIs REST.
- Arquitectura modular y por capas.
- Separación de responsabilidades.
- Autenticación y autorización.
- Validación de datos.
- Seguridad.
- Gestión de errores.
- Persistencia.
- Comunicación mediante eventos.
- Testing.
- Integración de servicios cloud.

El proyecto también permite explorar distintas soluciones de infraestructura, manteniendo separadas la aplicación principal y sus implementaciones académicas.

---

**Autor:** Alejandro Marín Melero
