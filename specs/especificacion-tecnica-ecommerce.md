# Especificación técnica completa — Tienda Virtual

## Stack tecnológico elegido

### Desarrollo full-stack (automatizado por IA)
Antigravity como responsable del desarrollo completo: Frontend, Backend, Integraciones, Seguridad, Flujos de negocio, Infraestructura

### Supabase:
- Supabase Auth
- PostgreSQL (modelado automático)
- Row Level Security (RLS)
- Storage (imágenes de productos)
- Edge Functions (si es necesario)

### Framework Frontend
- Next.js (React)
- Tailwind CSS
- Enfoque mobile-first y diseño responsive

### Pagos
- Flow como pasarela de pago

## 🌐 Tienda virtual — Frontend (Usuarios)

### Funcionalidades públicas
- Página principal del e-commerce
- Catálogo de productos:
  - Listado por categorías
  - Vista de detalle del producto
- Interfaz profesional, moderna y orientada a conversión
- Diseño 100% responsive

### Carrito de compras
- Carrito dinámico y persistente
- Estado vacío o con productos según actividad del usuario
- Actualización en tiempo real de:
  - Cantidades
  - Precios
  - Total de compra

### Autenticación y registro
- Registro de usuarios mediante correo electrónico
- Inicio de sesión con correo y contraseña
- Proceso de verificación de cuenta:
  - Envío de código de verificación por email
  - Email enviado desde el correo oficial de la tienda
  - Verificación obligatoria para activar la cuenta (2FA en registro)
- Gestión de sesiones mediante Supabase Auth

### Cuenta del usuario
- Panel de cuenta personal:
  - Visualización y edición de datos del usuario
  - Historial de compras
  - Estado del carrito visible
  - Cierre de sesión

### Checkout y pagos
- Flujo de compra completo:
  - Confirmación de productos
  - Redirección a Flow
  - Recepción del estado del pago
- Manejo de estados:
  - Pendiente
  - Aprobado
  - Rechazado
  - Confirmación visual posterior al pago

## 🔐 Intranet — Panel Administrativo

### Acceso
- Panel administrativo independiente del frontend público
- Acceso exclusivo para administradores
- Protección por roles mediante Supabase Auth + RLS

### Dashboard administrativo
- Visualización de métricas clave:
  - Ventas totales
  - Ventas por período
  - Órdenes recientes
  - Productos más vendidos

### Gestión de productos
- CRUD completo de productos:
  - Crear
  - Editar
  - Eliminar
- Gestión de categorías
- Control de visibilidad y stock (si aplica)

### Gestión de pedidos
- Listado y detalle de órdenes
- Visualización del estado del pago
- Filtros por fecha y estado

## 🔒 Seguridad y buenas prácticas
- Autenticación centralizada con Supabase
- Roles definidos: usuario / administrador
- Implementación de Row Level Security (RLS)
- Protección de rutas públicas y privadas
- Validación de acciones administrativas

## 📱 Requisitos no funcionales
- Aplicación totalmente responsive
- Buen rendimiento y escalabilidad
- Código limpio y mantenible
- Preparada para crecimiento futuro

## 🤖 Responsabilidades de Antigravity
Antigravity será responsable de todo el desarrollo del proyecto, incluyendo:
- Desarrollo completo del frontend
- Desarrollo completo del backend
- Modelado de la base de datos en Supabase
- Implementación de autenticación y roles
- Integración con Flow
- Implementación de seguridad (RLS)
- Creación de la intranet administrativa
- Conexión y despliegue del sistema completo
