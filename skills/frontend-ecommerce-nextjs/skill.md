---
name: Frontend Ecommerce Next.js
description: Guía de implementación del frontend público de la tienda virtual usando Next.js y Tailwind CSS.
---

# Frontend Ecommerce Next.js

Este skill proporciona la guía técnica y mejores prácticas para desarrollar el frontend público del e-commerce, asegurando una experiencia de usuario moderna, rápida y orientada a la conversión.

## Cuándo se usa
- Para implementar paginas públicas (Home, Catálogo, Producto).
- Para implementar el flujo de carrito de compras y checkout.
- Para implementar la autenticación y panel de usuario final.
- Al crear componentes visuales reutilizables.

## Cuándo NO se usa
- Para desarrollar el Panel Administrativo (Intranet) - Usar skill específico si existe.
- Para lógica de backend compleja (usar Edge Functions o Supabase directamente).
- Para modificaciones directas al esquema de base de datos.

## Inputs requeridos
- **Fuente de Verdad**: `specs/especificacion-tecnica-ecommerce.md`.
- **Arquitectura**: Referencia a la arquitectura definida en `skills/arquitectura-ecommerce`.
- **Diseño UI/UX**: (Si aplica) Referencias visuales o wireframes, si no, seguir guía de estilo "moderna y premium".

## Proceso paso a paso
1.  **Configuración del Proyecto**:
    - Inicializar Next.js con App Router.
    - Configurar Tailwind CSS con una paleta de colores premium (evitar colores por defecto planos).
    - Configurar fuentes (Google Fonts: Inter, Outfit).
2.  **Estructura de Componentes (Atomic Design simplificado)**:
    - `components/ui`: Átomos (Botones, Inputs, Badges).
    - `components/ecommerce`: Moléculas/Organismos (ProductCard, CartDrawer, HeroSection).
    - `components/layout`: Header, Footer.
3.  **Implementación de Páginas (App Router)**:
    - `/` (Home): Hero, destacados, categorías.
    - `/productos`: Catálogo con filtros.
    - `/productos/[slug]`: Detalle de producto.
    - `/carrito`: Vista detallada del carrito.
    - `/cuenta`: Panel de usuario (protegido).
4.  **Gestión de Estado**:
    - Usar `Zustand` o `Context API` para el carrito de compras (persistencia en localStorage + sincronización con DB si logueado).
5.  **Autenticación**:
    - Implementar componentes de Login/Register con Supabase Auth Helpers.
    - Proteger rutas privadas (`/cuenta`) con Middleware.
6.  **Integración de Pagos (Flow)**:
    - Crear flujo de checkout: Resumen -> POST a endpoint de pago -> Redirección a Flow.
    - Página de retorno (`/checkout/resultado`) para manejar éxito/error.

## Checklist de validación
- [ ] ¿El diseño es "Mobile-First" y totalmente responsive?
- [ ] ¿El carrito persiste al recargar la página?
- [ ] ¿Se puede navegar fluidamente entre catálogo y detalle?
- [ ] ¿El usuario puede registrarse, verificar email y loguearse?
- [ ] ¿La integración con Flow maneja correctamente los estados (pagado/rechazado)?

## Formato de salida
- Estructura de carpetas sugerida.
- Código de componentes clave.
- Definición de Hooks personalizados (ej: `useCart`, `useAuth`).
- Archivos de página (`page.tsx`) con SEO básico implementado.
