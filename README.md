# 📝 Todo Nx Monorepo Project (Bhupinder Singh Rana)

## 📦 Project Overview

A modern Todo app built using the **Nx Monorepo** structure and the **latest Angular version**, leveraging advanced frontend architecture best practices.

---

## 🌟 Key Highlights

- **🧠 State Management:**

  - Utilizes `signals` for local reactive state control.
  - State persistence with `localStorage` integration.

- **📋 Form Handling:**

  - Built with **Reactive Forms** using `FormBuilder`.
  - Custom synchronous validators like `customTodoValidator()` to filter forbidden words.

- **🧪 Custom Validation:**

  - Example: Prevents words like `test`, `demo` in the Todo title.

- **🔌 HTTP Interceptor:**

  - Central logging via a custom `LoggerInterceptor`.
  - Captures all outgoing requests and incoming responses for debugging.

- **📂 Folder Structure:**

  - Clean and scalable folder hierarchy (feature-based).
  - Example layout:
    ```bash
    todo-nx-demo/
    ├── apps/
    │   └── todo/
    │       ├── src/
    │       │   ├── app/
    │       │   │   ├── features/
    │       │   │   ├── services/
    │       │   │   ├── validators/
    │       │   │   └── signals/
    ├── libs/  # (prepared for shared modules/components)
    ```

- **📡 Routing:**

  - Defined in a central `app.routes.ts` file using `provideRouter()`.

- **🌐 Global Configs:**

  - `app.config.ts` uses `ApplicationConfig` to bootstrap error handling, zone coalescing, and routing.

---

## 🚀 Setup & Serve

1. Create workspace:

   ```bash
   npx create-nx-workspace@latest todo-nx-demo
   nx serve todo