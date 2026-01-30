# Arquitectura Técnica — Tienda Virtual Ecommerce

Documento generado por el skill `arquitectura-ecommerce` basado en `specs/especificacion-tecnica-ecommerce.md`.

## 1. Visión General
El sistema se construirá sobre una arquitectura **JAMstack** potenciada, utilizando **Next.js** para el frontend y **Supabase** como Backend-as-a-Service (BaaS). La integración de pagos se realizará mediante **Flow**.

## 2. Diagrama de Arquitectura de Alto Nivel
```mermaid
graph TD
    User[Usuario Final] -->|HTTPS| Frontend[Next.js App (Vercel)]
    Admin[Administrador] -->|HTTPS| Frontend
    
    subgraph "Frontend Layer"
        PublicRoutes[Rutas Públicas]
        ProtectedRoutes[Rutas Protegidas /cuenta]
        AdminRoutes[Rutas Admin /admin]
        Middleware[Next.js Middleware]
    end
    
    Frontend --> Middleware
    Middleware --> PublicRoutes
    Middleware --> ProtectedRoutes
    Middleware --> AdminRoutes
    
    subgraph "Backend Layer (Supabase)"
        Auth[Supabase Auth]
        DB[(PostgreSQL)]
        Storage[Supabase Storage]
        RLS[Row Level Security]
    end
    
    Frontend -->|Supabase SDK| Auth
    Frontend -->|Supabase SDK| DB
    Frontend -->|Supabase SDK| Storage
    
    DB --- RLS
    
    subgraph "External Services"
        FlowAPI[Flow Pagos API]
    end
    
    Frontend -->|Checkout Redirect| FlowAPI
    FlowAPI -->|Webhook/Callback| Frontend
```

## 3. Arquitectura de Datos (Supabase PostgreSQL)

### 3.1 Entidades Principales
Las tablas utilizarán `UUID` como claves primarias y `TIMESTAMPTZ` para fechas.

*   **`users`**: Extensión de la tabla `auth.users` de Supabase.
    *   `id` (FK -> auth.users), `full_name`, `avatar_url`, `created_at`, `role` (enum: 'customer', 'admin').
*   **`products`**: Catálogo de productos.
    *   `id` (PK), `name`, `description`, `price`, `stock`, `image_url`, `category_id`, `active` (boolean).
*   **`categories`**: Categorización de productos.
    *   `id` (PK), `name`, `slug`, `active`.
*   **`orders`**: Cabecera de pedidos.
    *   `id` (PK), `user_id` (FK), `status` (enum: 'pending', 'paid', 'rejected'), `total_amount`, `flow_order_id`, `created_at`.
*   **`order_items`**: Detalle de pedidos.
    *   `id` (PK), `order_id` (FK), `product_id` (FK), `quantity`, `unit_price`, `subtotal`.
*   **`cart`**: Carrito activo (simplificado para persistencia).
    *   El carrito se gestionará principalmente en local (Zustand) y se sincronizará con DB solo para usuarios logueados si se requiere persistencia entre dispositivos, o se creará la orden directamente desde el estado local al iniciar checkout. **Decisión: Persistencia Híbrida**.

### 3.2 Seguridad (RLS - Row Level Security)
Se aplicará el principio de mínimo privilegio.

*   **Public (Anon)**:
    *   `products`, `categories`: `SELECT` (solo items activos).
    *   `users`: Sin acceso directo.
*   **Authenticated (Customer)**:
    *   `orders`: `SELECT` (solo propias). `INSERT` (crear orden propia).
    *   `users`: `SELECT`, `UPDATE` (solo su propio registro).
*   **Admin (Role = 'admin')**:
    *   `ALL` permissions en todas las tablas.

### 3.3 Almacenamiento (Supabase Storage)
*   Bucket `products`: Público para lectura. Escritura solo Admins.
*   Bucket `avatars`: Público para lectura. Escritura Authenticated (solo propios).

## 4. Arquitectura Frontend (Next.js App Router)

### 4.1 Estructura de Rutas
*   `(public)`: Layout público general (Navbar, Footer).
    *   `/`: Landing page.
    *   `/productos`: Catálogo filtrable.
    *   `/productos/[slug]`: Detalle (SSR/ISR).
    *   `/carrito`: Vista de carrito.
    *   `/login`, `/registro`: Auth pages.
*   `(checkout)`: Layout minimalista para proceso de pago.
    *   `/checkout`: Resumen y botón de pago.
    *   `/checkout/resultado`: Landing de retorno desde Flow.
*   `(dashboard)`: Layout para usuario logueado.
    *   `/cuenta`: Datos perfil, historial.
*   `(admin)`: Layout administrativo independiente.
    *   `/admin`: Dashboard métricas.
    *   `/admin/productos`: CRUD productos.
    *   `/admin/ordenes`: Gestión órdenes.

### 4.2 Gestión de Estado
*   **Global Client State**: `Zustand` para:
    *   Carrito de compras (con persistencia en `localStorage`).
    *   UI State (Modales, Drawers).
*   **Server State**: `React Query` (o `SWR`) sobre Supabase Client.
*   **Auth State**: `Supabase Auth Helpers` (Contexto de sesión).

## 5. Integración de Pagos (Flow)

### 5.1 Flujo de Transacción
1.  **Checkout Init**: Usuario confirma carrito -> API Route `/api/pay/create`.
2.  **Backend validation**: `/api/pay/create` valida stock y precios reales desde DB (no confiar en cliente).
3.  **Flow Request**: Backend firma parámetros y solicita URL de pago a Flow.
4.  **Redirect**: Backend responde con URL. Frontend redirige a `www.flow.cl`.
5.  **User Action**: Usuario paga en Flow.
6.  **Return**: Flow redirige a `/checkout/resultado` con `token`.
7.  **Validation**: Página resultado llama a `/api/pay/status`. Backend consulta a Flow estado real y actualiza `orders`.

## 6. Seguridad & Middleware

### 6.1 Next.js Middleware (`middleware.ts`)
Interpreta la cookie de sesión de Supabase en cada request.
*   Si ruta inicia con `/admin` -> Verifica que `user.role === 'admin'`. Si no -> Redirect `/`.
*   Si ruta inicia con `/cuenta` -> Verifica sesión activa. Si no -> Redirect `/login`.

### 6.2 Validaciones
*   **Zod**: Para validación de esquemas en API Routes y Formularios.

## 7. Requisitos No Funcionales
*   **Performance**: Imágenes optimizadas con `next/image`. Edge caching en Vercel.
*   **SEO**: Metadata dinámica en todas las páginas públicas. Sitemap.xml generado.
*   **Mobile-First**: Clases Tailwind diseñadas base mobile (`w-full`) y extendidas (`md:w-1/2`).
