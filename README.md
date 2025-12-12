# 🎓 CreaTuCurso - Plataforma Educativa SPA con Vue 3

![Vue.js](https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vuedotjs&logoColor=4FC08D)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Pinia](https://img.shields.io/badge/Pinia-FFE46B?style=for-the-badge&logo=pinia&logoColor=black)

> **Memoria Técnica - Práctica de Interfaces de Usuario** > Facultad de Informática - Universidad de Murcia

**CreaTuCurso** es una Aplicación de Página Única (SPA) moderna diseñada para la gestión, creación y visualización de contenido educativo. Este proyecto representa la materialización técnica de un prototipo de alta fidelidad, transformando un diseño conceptual en software funcional utilizando el ecosistema más reciente de Vue.js.

---

## 🚀 Características Principales

* **⚡ Arquitectura SPA:** Navegación fluida sin recargas de página gracias a **Vue Router**.
* **📱 Diseño 100% Adaptativo:** * **Escritorio:** Barra lateral fija y elementos flotantes.
  * **Móvil:** Menú de navegación inferior ("Thumb-zone") y listas optimizadas.
* **🎨 UI/UX Moderna:** Maquetación con **Tailwind CSS**, priorizando la ergonomía y el feedback visual inmediato.
* **🧩 Estado Global:** Gestión centralizada de usuarios y cursos mediante **Pinia**.
* **🎮 Gamificación:** Reproductor de cursos interactivo con validación de respuestas en tiempo real y puntuación.
* **🛠 Creación de Contenido:** Interfaz maestro-detalle para crear cursos y preguntas dinámicamente.

---

## 🛠️ Stack Tecnológico

El proyecto ha sido desarrollado evitando tecnologías legadas (como Vue 2 o Webpack) para garantizar escalabilidad y rendimiento:

| Tecnología | Uso |
| :--- | :--- |
| **Vue 3** | Core del frontend utilizando **Composition API** y `<script setup>`. |
| **Vite** | Herramienta de construcción (Build tool) para un desarrollo instantáneo. |
| **Tailwind CSS** | Framework de utilidades para un diseño responsive y mantenible. |
| **Pinia** | Store oficial para la gestión del estado ("Single Source of Truth"). |
| **Vue Router** | Enrutamiento dinámico (ej: `/curso/:id`). |

---

## 📸 Capturas de Pantalla

### Escritorio vs. Móvil

| Dashboard (Escritorio) | Navegación Móvil |
|:---:|:---:|
| ![Dashboard Desktop](./screenshots/dashboard.png) | ![Mobile View](./screenshots/mobile.png) |
| *Layout con Sidebar y Grid* | *Menú inferior fijo y lista vertical* |

### Flujo de Estudiante

| Pop-up de Detalle | Resultados del Quiz |
|:---:|:---:|
| ![Course Popup](./screenshots/dashboard-popup.png) | ![Results](./screenshots/results.png) |
| *Información contextual con Teleport* | *Gamificación y Feedback* |

---

## 📦 Instalación y Despliegue

Sigue estos pasos para ejecutar el proyecto en tu entorno local:

### 1. Clonar el repositorio

```bash
git clone [https://github.com/TU_USUARIO/creatucurso-vue.git](https://github.com/TU_USUARIO/creatucurso-vue.git)
cd creatucurso-vue
```

### 2. Instalar dependencias

Asegúrate de tener Node.js instalado.

```bash
npm install
```

### 3. Ejecutar servidor de desarrollo

El proyecto se lanzará en http://localhost:5173 (por defecto).

```bash
npm run dev
```

## 📂 Estructura del Proyecto

```plaintext
src/
├── assets/          # Imágenes y CSS global (Tailwind)
├── components/      # Componentes reutilizables
├── router/          # Configuración de rutas (Vue Router)
├── stores/          # Lógica de negocio y estado (Pinia)
│   ├── courses.js   # Gestión de catálogo y lógica de quiz
│   └── user.js      # Gestión de sesión y perfil
├── views/           # Vistas principales (Pages)
│   ├── LoginView.vue
│   ├── DashboardView.vue
│   ├── CreateCourseView.vue
│   └── CoursePlayerView.vue
└── App.vue          # Componente raíz
```

## 👥 Autores

Francisco Jose Gil Gil - Desarrollo e Implementación - GitHub

Iván Bravo Cutillas - Desarrollo e Implementación
