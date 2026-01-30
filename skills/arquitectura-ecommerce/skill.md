---
name: Arquitectura Ecommerce
description: Genera la documentación de arquitectura técnica completa para el proyecto e-commerce basada en la especificación técnica.
---

# Arquitectura Ecommerce

Este skill tiene como objetivo traducir la especificación técnica de alto nivel en una arquitectura de software detallada y accionable.

## Cuándo se usa
- Al inicio de la fase de desarrollo para establecer los cimientos técnicos.
- Cuando hay cambios significativos en `specs/especificacion-tecnica-ecommerce.md`.
- Para documentar la estructura del proyecto y decisiones de diseño.

## Cuándo NO se usa
- Para generar código fuente (componentes, api routes).
- Para diseños visuales (UI/UX) o wireframes.
- Para tareas de mantenimiento pequeñas.

## Inputs requeridos
- **Fuente de Verdad**: `specs/especificacion-tecnica-ecommerce.md` (Lectura obligatoria).

## Proceso paso a paso
1.  **Lectura Profunda**: Analizar `specs/especificacion-tecnica-ecommerce.md` para extraer todos los requisitos funcionales y no funcionales.
2.  **Diseño de Datos (Supabase)**:
    - Definir tablas necesarias (ej: users, products, orders, cart_items).
    - Definir relaciones entre tablas.
    - Definir políticas RLS (Row Level Security) para cada tabla (quién puede leer/escribir).
3.  **Arquitectura Frontend (Next.js)**:
    - Estructura de rutas (App Router).
    - Layouts principales (Public vs Admin).
    - Estrategia de gestión de estado (Carrito, Sesión).
4.  **Integraciones**:
    - Detallar el flujo de integración con Flow (Pasarela de pagos).
    - Detallar flujo de emails transaccionales (Auth).
5.  **Seguridad**:
    - Roles y permisos (Admin vs User).
    - Protección de rutas (Middleware).
6.  **Generación de Documento**: Crear el archivo de arquitectura con toda la información anterior estructurada.

## Checklist de validación
- [ ] ¿El documento generado cubre Frontend, Backend (Supabase), Autenticación y Pagos?
- [ ] ¿Se respetan fielmente las tecnologías definidas en los specs (Next.js, Tailwind, Supabase, Flow)?
- [ ] ¿Se define claramente el modelo de datos y las reglas de seguridad (RLS)?
- [ ] ¿Se distingue claramente entre la zona pública y la intranet administrativa?

## Formato de salida
- Un archivo Markdown detallado, idealmente ubicado en `/specs/arquitectura.md` o similar, que sirva como guía para la implementación.
