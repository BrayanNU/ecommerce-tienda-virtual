---
name: Modelo Datos Supabase
description: Diseña el esquema de base de datos PostgreSQL, relaciones y políticas de seguridad (RLS) para Supabase.
---

# Modelo Datos Supabase

Este skill define el proceso para traducir la arquitectura y requerimientos en un modelo de datos robusto y seguro en Supabase (PostgreSQL).

## Cuándo se usa
- Después de definir la arquitectura general (`arquitectura-ecommerce`).
- Cuando se requiere implementar o modificar la estructura de la base de datos.
- Para definir reglas de seguridad a nivel de fila (RLS) y roles.

## Cuándo NO se usa
- Para escribir consultas SQL ad-hoc o scripts de migración simples.
- Para lógica de negocio que debe residir en el backend/edge functions (no en base de datos).
- Para diseño de interfaz de usuario.

## Inputs requeridos
- **Fuente de Verdad**: `specs/especificacion-tecnica-ecommerce.md`.
- **Arquitectura**: Documento de arquitectura generado por el skill `arquitectura-ecommerce` (si existe).

## Proceso paso a paso
1.  **Análisis de Entidades**: Identificar entidades principales basándose en la especificación (Usuarios, Productos, Pedidos, etc.).
2.  **Definición de Tablas**:
    - Nombrar tablas en minúsculas y plural (ej: `products`, `orders`).
    - Definir columnas con tipos de datos apropiados (TEXT, UUID, TIMESTAMPTZ, etc.).
    - Establecer claves primarias (generalmente UUID).
3.  **Relaciones**: Definir claves foráneas (Foreign Keys) para vincular tablas (ej: `orders.user_id` -> `auth.users`).
4.  **Roles y Permisos**:
    - Identificar roles: `public` (anon), `authenticated` (user), y roles personalizados como `admin`.
    - Mapear permisos de CRUD (Create, Read, Update, Delete) por rol para cada tabla.
5.  **Seguridad RLS (Row Level Security)**:
    - Redactar políticas específicas. Ejemplo: "Los usuarios solo pueden ver sus propios pedidos".
    - Definir políticas para admins (acceso total o restringido según corresponda).
6.  **Storage**: Diseñar "Buckets" para almacenamiento de archivos (ej: `product-images`) y sus políticas de acceso.
7.  **Generación de Entregables**: Crear el esquema lógico y scripts/pseudocódigo SQL explicativo.

## Checklist de validación
- [ ] ¿Están definidas todas las tablas críticas mencionadas en los specs?
- [ ] ¿El modelo soporta las relaciones necesarias (ej: un pedido tiene muchos items)?
- [ ] ¿Se han definido políticas RLS para TODAS las tablas públicas?
- [ ] ¿Se especifica cómo se maneja la diferencia entre usuario normal y administrador?
- [ ] ¿Se incluye el diseño de Storage para imágenes?

## Formato de salida
- Documento Markdown con:
    - Diagrama entidad-relación (Mermaid o descripción textual).
    - Lista de tablas y columnas claves.
    - Explicación detallada de políticas RLS.
    - Snippets de SQL para creación de tablas y políticas (opcional pero recomendado).
