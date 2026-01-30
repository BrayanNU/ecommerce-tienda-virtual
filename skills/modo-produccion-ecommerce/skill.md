---
name: Modo Producción Ecommerce
description: Audita y valida que la implementación cumple estrictamente con la especificación técnica antes de la entrega o despliegue.
---

# Modo Producción Ecommerce

Este skill actúa como un auditor de calidad (QA) automatizado y estricto. Su objetivo es detectar discrepancias entre la especificación y la implementación, así como asegurar que el sistema es seguro y robusto.

## Cuándo se usa
- Antes de marcar una tarea grande como "completada".
- Al finalizar hitos importantes (ej: "Backend terminado", "Frontend terminado").
- Antes del despliegue a producción.
- Cuando se sospecha que una característica fue implementada a medias.

## Cuándo NO se usa
- Durante la fase de prototipado rápido.
- Para corregir errores menores de compilación (usar herramientas estándar).
- Para rediseñar flujos (este skill solo *valida* contra lo existente, no inventa).

## Inputs requeridos
- **Fuente de Verdad**: `specs/especificacion-tecnica-ecommerce.md`.
- **Skills de Referencia**: `frontend-ecommerce-nextjs`, `backend-auth-pagos`.
- **Código Fuente Actual**: Acceso completo al repositorio para auditoría.

## Proceso paso a paso
1.  **Revisión de Flujo Crítico (Compra)**:
    - Verificar: Carrito -> Login/Registro -> Checkout -> Pago -> Orden Confirmada.
    - Validar manejo de stock y estados de pago.
2.  **Auditoría de UX/UI**:
    - Verificar "Mobile-First" e implementación responsive.
    - Validar estados de carga, error y éxito visuales.
3.  **Auditoría de Seguridad**:
    - Verificar RLS en todas las tablas de Supabase.
    - Verificar protección de rutas `/admin` y `/cuenta`.
    - Verificar manejo de secrets (no expuestos en cliente).
4.  **Auditoría de Código (Clean Code)**:
    - Buscar hardcoding de credenciales.
    - Buscar `console.log` olvidados.
    - Verificar typescript estricto (no `any`).
5.  **Generación de Reporte**:
    - Listar hallazgos clasificados por severidad (Crítico/Advertencia).
    - Proponer correcciones específicas.

## Checklist de validación (Meta-checklist)
- [ ] ¿El reporte identifica si el flujo de pago funciona realmente?
- [ ] ¿Se ha validado la diferencia entre usuarios anónimos, autenticados y admins?
- [ ] ¿Se han revisado los requisitos no funcionales (performance, responsive)?
- [ ] ¿El código cumple con los estándares definidos en los otros skills?

## Formato de salida
- Un **Reporte de Auditoría** en Markdown con:
    - **Estado General**: Verde (Listo) / Amarillo (Advertencias) / Rojo (Crítico).
    - **Lista de Bugs/Faltantes**: Cada punto discrepante con la spec.
    - **Plan de Corrección**: Pasos exactos para arreglar los problemas detectados.
