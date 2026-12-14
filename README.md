# 🚗 Driving School SaaS

Aplicación SaaS para la gestión interna de una autoescuela. Su objetivo es facilitar la organización del trabajo diario mediante la gestión de tareas, la asignación de responsabilidades y el seguimiento de las actividades de los empleados.

El proyecto está desarrollado con **React, Node.js, Express y Supabase**, siguiendo una arquitectura frontend/backend separada y una organización modular en el servidor.

> **Estado:** proyecto en desarrollo. La funcionalidad principal está centrada en la gestión de tareas, usuarios y categorías.

## ✨ Funcionalidades

### 🔐 Autenticación y usuarios

- Inicio de sesión mediante Supabase Auth.
- Identificación del usuario autenticado.
- Perfiles de usuario asociados a la identidad.
- Roles diferenciados:
  - **Administrador**
  - **Empleado (worker)**
- Consulta de usuarios restringida al administrador.

### 📋 Gestión de tareas

- Crear tareas.
- Consultar el listado de tareas.
- Consultar tareas individuales.
- Modificar tareas existentes.
- Eliminar tareas individuales.
- Eliminar varias tareas.
- Asignar tareas a empleados.
- Establecer prioridades del 1 al 5.
- Gestionar los siguientes estados:
  - Pendiente.
  - En progreso.
  - En revisión.
  - Bloqueada.
  - Completada.
- Clasificar tareas mediante categorías.
- Añadir descripciones y notas.
- Consultar resultados paginados.
- Diferenciar las tareas consultadas según el rol del usuario.

### 👥 Gestión de empleados

- Consultar los perfiles de los empleados.
- Obtener los usuarios disponibles para asignar tareas.
- Utilizar los identificadores de perfil en las asignaciones.
- Restringir la consulta de usuarios según los permisos del administrador.

### 🗂️ Gestión de categorías

- Consultar las categorías disponibles.
- Utilizar categorías predefinidas para clasificar tareas.

Las categorías son datos de referencia. No se crean ni modifican desde la aplicación.

## 🏗️ Arquitectura

El proyecto utiliza una arquitectura frontend/backend separada. El backend sigue una organización modular por funcionalidades y una separación de responsabilidades mediante capas.

### Flujo de una petición

```text
              HTTP Request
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
             Supabase / DB
                   │
                   ▼
              HTTP Response
```

### Responsabilidades de cada capa

- **Router:** define los endpoints y conecta las rutas con sus controladores.
- **Middleware:** gestiona aspectos transversales como autenticación y validación.
- **Controller:** recibe las peticiones HTTP, coordina la llamada al servicio y construye la respuesta.
- **Service:** contiene las reglas de negocio y las decisiones de autorización.
- **Repository:** encapsula las operaciones de acceso y persistencia de datos.

Esta separación permite mantener las reglas de negocio independientes de los detalles de comunicación HTTP y de persistencia.

### Estructura del backend

```text
backend/
├── src/
│   ├── errors/
│   │   └── httpErrorHandler.js
│   │
│   ├── infra/
│   │   ├── database/
│   │   │   └── supabaseClients.js
│   │   └── env.js
│   │
│   ├── middlewares/
│   │   └── authMiddleware.js
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── authController.js
│   │   │   ├── authRepository.js
│   │   │   ├── authRoutes.js
│   │   │   └── authService.js
│   │   │
│   │   ├── categories/
│   │   │   ├── categoriesController.js
│   │   │   ├── categoriesRepository.js
│   │   │   ├── categoriesRoutes.js
│   │   │   └── categoriesService.js
│   │   │
│   │   ├── tasks/
│   │   │   ├── events/
│   │   │   ├── middlewares/
│   │   │   ├── taskController.js
│   │   │   ├── taskRepository.js
│   │   │   ├── taskRoutes.js
│   │   │   └── taskService.js
│   │   │
│   │   └── users/
│   │       ├── userController.js
│   │       ├── userRepository.js
│   │       ├── userRoutes.js
│   │       └── userService.js
│   │
│   └── schemas/
         ├── createTaskSchema.js
         ├── deleteTasksSchema.js
         ├── loginSchema.js
         ├── querySchema.js
│
├── app.js
├── server.js
├── package.json
└── pnpm-lock.yaml
```

Cada módulo agrupa los componentes relacionados con una funcionalidad concreta, evitando que toda la lógica de la aplicación termine concentrada en un único lugar.

### Estructura del frontend

El frontend está desarrollado con React y Vite. Se organiza separando páginas, componentes reutilizables, servicios, hooks y gestión del estado.

```text
frontend/
├── src/
├── package.json
└── ...
```

## 🔐 Autenticación y autorización

El sistema diferencia tres conceptos:

**Autenticación**

> ¿Quién eres?

**Autorización**

> ¿Qué puedes hacer?

**Reglas de negocio**

> ¿Qué puedes modificar concretamente?

La autenticación se realiza mediante Supabase Auth. El backend valida el token recibido y obtiene el perfil asociado al usuario.

Las decisiones de autorización se realizan en el servidor, evitando depender exclusivamente de las restricciones visuales del frontend.

Entre las reglas implementadas se encuentran:

- Los administradores pueden consultar el conjunto de tareas.
- Los empleados consultan las tareas que tienen asignadas.
- La actualización de tareas comprueba el rol y la asignación del usuario.
- La consulta de usuarios está restringida al administrador.

La persistencia utiliza PostgreSQL a través de Supabase. Las operaciones de acceso a datos se encapsulan en los repositorios.

## ⚙️ Backend y procesamiento

El backend está desarrollado con Node.js y Express y expone una API REST.

Entre los aspectos técnicos implementados destacan:

- Arquitectura modular por funcionalidades.
- Separación Controller / Service / Repository.
- Validación de datos mediante Zod.
- Middleware de autenticación.
- Gestión centralizada de errores.
- Operaciones asíncronas con `async/await`.
- Comunicación interna mediante eventos con `EventEmitter`.

### Eventos internos

El módulo de tareas utiliza `EventEmitter` para emitir el evento `createdTask` después de crear una tarea.

Un listener independiente escucha el evento y registra la notificación correspondiente.

Es una demostración sencilla de comunicación desacoplada entre componentes dentro del proceso de Node.js.

## 🧰 Stack tecnológico

| Área | Tecnologías |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Lenguaje | JavaScript, ES Modules |
| Backend | Node.js, Express |
| API | REST |
| Validación | Zod |
| Autenticación | Supabase Auth |
| Base de datos | PostgreSQL |
| Persistencia | Supabase |
| Eventos | EventEmitter |
| Gestor de paquetes | pnpm |
| Control de versiones | Git y GitHub |

## 📡 API REST

La API utiliza el prefijo:

```text
/saas-api/v1
```

### Autenticación

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/auth/login` | Iniciar sesión |
| GET | `/auth/me` | Obtener el usuario autenticado |

### Tareas

Las rutas de tareas requieren autenticación.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/tasks` | Consultar tareas paginadas |
| GET | `/tasks/:id` | Consultar una tarea |
| POST | `/tasks` | Crear una tarea |
| PATCH | `/tasks/:id` | Modificar una tarea |
| DELETE | `/tasks/:id` | Eliminar una tarea |
| DELETE | `/tasks` | Eliminar varias tareas |
| POST | `/tasks/delete` | Endpoint alternativo de eliminación múltiple |

### Usuarios

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/users` | Consultar los usuarios disponibles |

La consulta está restringida al administrador.

### Categorías

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/categories` | Consultar las categorías disponibles |

Las rutas protegidas requieren un token de autenticación mediante la cabecera:

```http
Authorization: Bearer <token>
```

## 📦 Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/amamedev/driving-school-saas.git
cd driving-school-saas
```

### 2. Backend

```bash
cd backend
pnpm install
```

Crear un archivo `.env` con las variables de entorno necesarias:

```env
PORT=5000
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Iniciar el servidor:

```bash
pnpm dev
```

El backend utiliza Express y queda disponible en el puerto configurado.

### 3. Frontend

En otra terminal:

```bash
cd frontend
pnpm install
pnpm dev
```

Configurar las variables de entorno necesarias para la conexión con los servicios externos, según la configuración del frontend.

Las credenciales reales no deben incluirse en el repositorio.

## 🧪 Testing

La incorporación de pruebas automatizadas forma parte de la evolución del proyecto.

Se priorizarán especialmente:

- Reglas de negocio de los servicios.
- Validación de datos.
- Autenticación y autorización.
- Operaciones de persistencia.
- Casos de error y consistencia de datos.

El objetivo es comprobar el comportamiento de las partes críticas de la aplicación y evitar regresiones a medida que evolucione.

## 🚀 Roadmap

- [x] Arquitectura modular del backend.
- [x] Separación Controller / Service / Repository.
- [x] Autenticación mediante Supabase Auth.
- [x] Autorización basada en roles.
- [x] CRUD de tareas.
- [x] Asignación de tareas a empleados.
- [x] Validación de datos con Zod.
- [x] Gestión centralizada de errores.
- [x] Gestión de categorías predefinidas.
- [x] Paginación de resultados.
- [ ] Completar y revisar las reglas de autorización de todas las operaciones.
- [ ] Incorporar pruebas automatizadas.
- [ ] Mejorar la documentación técnica.
- [ ] Completar la experiencia de gestión de usuarios.
- [ ] Despliegue de la aplicación.

Las nuevas funcionalidades se incorporarán priorizando necesidades reales de negocio y evitando complejidad innecesaria.

## 🎯 Objetivo del proyecto

Driving School SaaS es un proyecto práctico orientado a construir una aplicación funcional y aplicar conceptos de desarrollo backend en un contexto cercano a un producto real.

El foco está especialmente puesto en:

- Diseño de APIs REST.
- Arquitectura modular y por capas.
- Separación de responsabilidades.
- Autenticación y autorización.
- Validación de datos.
- Gestión de errores.
- Persistencia de datos.
- Operaciones asíncronas.
- Comunicación mediante eventos.
- Testing y mantenibilidad.

---

**Autor:** Alejandro Marín Melero
