---
name: Backend Auth y Pagos
description: Define la lógica de backend para autenticación, gestión de sesiones y procesamiento de pagos con Flow.
---

# Backend Auth y Pagos

Este skill detalla la implementación de los flujos críticos de negocio backend, centrándose en la seguridad de la autenticación y la robustez del procesamiento de pagos.

## Cuándo se usa
- Al implementar el registro e inicio de sesión de usuarios.
- Al configurar la protección de rutas y Middleware.
- Al desarrollar la integración server-side con la pasarela de pagos Flow.
- Al manejar webhooks o callbacks de estado de pago.
- Al gestionar la lógica de cierre de órdenes.

## Cuándo NO se usa
- Para componentes visuales del frontend (formularios de login UI).
- Para definiciones de base de datos puras (usar `modelo-datos-supabase`).
- Para lógica de visualización de productos.

## Inputs requeridos
- **Fuente de Verdad**: `specs/especificacion-tecnica-ecommerce.md`.
- **Credenciales (Referencia)**: Keys de Supabase y API Key de Flow (Solo referencia a variables de entorno, NUNCA hardcoded).
- **Modelo de Datos**: Estructura definida en `modelo-datos-supabase`.

## Proceso paso a paso
1.  **Configuración de Autenticación (Supabase)**:
    - Implementar Sign Up con email y password.
    - Configurar envío de email de confirmación (2FA en registro).
    - Implementar Auth Callback route para verificar emails.
    - Implementar gestión de sesión server-side (cookies).
2.  **Protección de Rutas (Middleware)**:
    - Crear middleware en Next.js para interceptar requests.
    - Definir rutas públicas (`/`, `/productos`, `/login`).
    - Definir rutas protegidas (`/cuenta`, `/checkout`).
    - Definir rutas de administrador (`/admin`).
    - Validar rol del usuario en cada request protegido.
3.  **Gestión de Carrito y Órdenes**:
    - Validar stock y precios en el backend antes de crear una orden.
    - Transición de estado: Carrito -> Orden Pendiente.
4.  **Integración con Flow (Pagos)**:
    - **Crear Pago**: Generar request firmado a la API de Flow con monto y orden_id.
    - **Redirección**: Recibir URL de pago y redirigir al usuario.
    - **Confirmación/Retorno**: Crear página/endpoint que reciba el POST de Flow al finalizar.
    - **Validación**: Verificar firma de respuesta de Flow para evitar fraudes.
    - **Actualización**: Cambiar estado de orden (Pagado/Rechazado) en base a respuesta válida.
5.  **Seguridad**:
    - Validar todos los inputs.
    - Asegurar que RLS se aplique correctamente mediante clientes Supabase autenticados.

## Checklist de seguridad
- [ ] ¿Se requiere verificación de email antes de permitir compras?
- [ ] ¿Las rutas administrativas rechazan usuarios normales?
- [ ] ¿Se validan los totales de compra en el backend (no confiar en el frontend)?
- [ ] ¿Se verifica la firma criptográfica en los callbacks de Flow?
- [ ] ¿Las variables de entorno (API Keys) no están expuestas al cliente?

## Formato de salida
- Explicación de flujos de datos.
- Snippets de código para:
    - Middleware de Next.js.
    - Route Handlers (API Routes) para AuthService y PaymentService.
    - Funciones de utilidad para firma y validación de Flow.
