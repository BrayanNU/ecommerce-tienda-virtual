---
name: Creador de Skills
description: Skill maestro para generar nuevos skills estandarizados basados en la especificación técnica del proyecto.
---

# Creador de Skills

Este skill define el proceso estándar para crear nuevos skills operativos dentro del proyecto "ecommerce-tienda-virtual".

## Cuándo se usa
- Cuando se necesita definir un nuevo proceso repetible o complejo (ej: "Crear componentes UI", "Implementar endpoint api", "Configurar RLS").
- Cuando el usuario solicita explícitamente "crea un skill para X".
- Para estandarizar la forma en que la IA aborda tareas recurrentes en el proyecto.

## Cuándo NO se usa
- Para tareas simples de un solo paso o correcciones menores.
- Para escribir código de la aplicación directamente (este skill genera *instrucciones* para procesos, no código final del producto).
- Si no existe una especificación técnica clara para el skill solicitado.

## Inputs requeridos
- **Propósito del Skill**: Qué debe lograr el nuevo skill (ej: "Crear un componente de React").
- **Referencia**: `specs/especificacion-tecnica-ecommerce.md` (Lectura obligatoria para asegurar alineación tecnológica).
- **Nombre sugerido**: (Opcional) Nombre preferido para la carpeta del skill.

## Proceso paso a paso
1.  **Analizar el requerimiento**: Entender qué problema resuelve el nuevo skill.
2.  **Consultar la Fuente de Verdad**: Leer `specs/especificacion-tecnica-ecommerce.md` para identificar tecnologías, convenciones y reglas de negocio aplicables.
3.  **Redactar el Skill**: Crear el contenido del archivo `skill.md` asegurando que cumpla con la **Estructura Obligatoria**.
4.  **Ubicación**: Definir el nombre del directorio en formato kebab-case (ej: `crear-componente-ui`).
5.  **Creación**: Generar el archivo en `/skills/[nombre-del-skill]/skill.md`.

## Checklist de validación
- [ ] ¿El nuevo skill sigue la **Estructura Obligatoria** de 7 puntos?
- [ ] ¿El contenido respeta el stack tecnológico (Next.js, Supabase, Tailwind, Flow)?
- [ ] ¿Se ha referenciado la especificación técnica?
- [ ] ¿El archivo tiene el frontmatter YAML correcto (name, description)?

## Estructura Obligatoria de los Skills Generados
Cualquier skill creado por este proceso DEBE tener estas secciones exactas:
1.  **Descripción**: Resumen conciso.
2.  **Cuándo se usa**: Contextos positivos.
3.  **Cuándo NO se usa**: Contextos negativos.
4.  **Inputs requeridos**: Qué necesita la IA para empezar.
5.  **Proceso paso a paso**: Instrucciones secuenciales y claras.
6.  **Checklist de validación**: Criterios de éxito.
7.  **Formato de salida**: Entregables esperados.

## Formato de salida
- Un nuevo archivo `skill.md` ubicado en su propia carpeta dentro de `/skills/`.
