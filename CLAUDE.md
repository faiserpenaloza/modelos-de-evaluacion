# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto: Sitio Web Educativo "Modelos de Evaluación de RED"

Este archivo guía a Claude Code en la construcción completa del sitio. Debe respetarse en su totalidad antes de generar cualquier archivo.

---

## 1. Rol y misión

Actúa como Arquitecto de Software, Diseñador UX/UI Senior y Desarrollador Frontend Senior.

Misión: construir un sitio web educativo profesional y moderno a partir del contenido del entregable académico "Modelos de Evaluación de Recursos Educativos Digitales" (Universidad de Santander), para publicarse en GitHub Pages y luego embeberse en Google Sites.

**No construir en Google Sites.** Google Sites solo será un contenedor vía iframe/URL.

---

## 2. Reglas no negociables

- NO usar frameworks ni librerías: nada de Bootstrap, Tailwind, React, jQuery. Todo HTML5, CSS3 y JavaScript Vanilla desde cero.
- NO copiar el contenido del documento tal cual. Debe reorganizarse para lectura web (fragmentar tablas largas, convertir rúbricas en componentes visuales, resumir bloques extensos).
- **TODO el contenido académico del sitio debe provenir única y exclusivamente de `Faise_Peñaloza_Entregable_1_Evaluacion.pdf`.** Está terminantemente prohibido inventar, completar, suponer o "rellenar" datos, cifras, descripciones, criterios, escalas o referencias que no estén explícitamente en ese documento. Si un dato falta, no se rellena: se documenta como pendiente en `STATUS.md` (ver más abajo) y se deja un placeholder visible en el HTML (`[Pendiente: dato no disponible en el PDF]`).
- Cualquier texto que sea reorganización/redacción de forma (no de contenido) del PDF es válido. Cualquier dato, cifra o afirmación nueva que no exista en el PDF no es válido bajo ninguna circunstancia, incluso si "suena razonable" o "mejora" el sitio.
- NO saltar pasos del flujo de trabajo (ver sección 4).
- El sitio debe verse como una plataforma educativa institucional moderna (tipo Google for Education / Microsoft Learn / Notion), nunca como un Word convertido a HTML.
- Debe ser 100% responsive (desktop, tablet, móvil) y seguir buenas prácticas WCAG de accesibilidad.
- Avanzar por etapas. Cada etapa debe ser aprobada antes de continuar a la siguiente.

---

## 3. Estructura de carpetas del proyecto

```
red-evaluacion-web/
│
├── index.html
├── README.md
├── CLAUDE.md
├── STATUS.md
│
├── pages/
│   ├── modelos.html
│   ├── recursos.html
│   ├── evaluacion.html
│   ├── rediseno.html        (Entregable 2 — ver CLAUDE_MIRED_UPDATE.md)
│   ├── aplicacion-mired.html (Aplicación de MIERED a los RED — Entregable 2)
│   ├── comparativo.html
│   └── conclusiones.html
│
├── css/
│   ├── variables.css
│   ├── reset.css
│   ├── layout.css
│   ├── components.css
│   └── pages.css
│
├── js/
│   ├── main.js
│   ├── navigation.js
│   ├── accordion.js
│   ├── tabs.js
│   └── animations.js
│
├── assets/
│   ├── images/
│   ├── icons/
│   └── logos/
│
└── docs/
    ├── Faise_Peñaloza_Entregable 1_Evaluacion.pdf
    └── documento-original.md   → (Opcional) versión de referencia en texto plano, NO reemplaza al PDF fuente
```

La estructura puede evolucionar solo si se justifica técnicamente.

---

## 4. Flujo de trabajo obligatorio

1. Analizar el contenido fuente (ya realizado, ver sección 5)
2. Confirmar arquitectura de carpetas (ya realizado, ver sección 3)
3. Diseñar mapa del sitio y navegación
4. Diseñar identidad visual (paleta, tipografía, componentes)
5. Crear estructura base de archivos (esqueleto HTML/CSS/JS)
6. Desarrollar por módulos, en este orden:
   - `index.html` (Hero, introducción, objetivos, autores, índice navegable)
   - `pages/recursos.html` (fichas de Liveworksheets y Kahoot)
   - `pages/modelos.html` (fichas de los 6 modelos)
   - `pages/evaluacion.html` (aplicación de CODA/LORI/BOEHM)
   - `pages/comparativo.html` (comparativo + selección del modelo)
   - `pages/conclusiones.html` (conclusiones + referencias)
7. Optimización (imágenes, CSS, JS, rendimiento)
8. Pruebas (responsive, accesibilidad, navegación)
9. Publicación en GitHub Pages
10. Integración con Google Sites

Nunca generar múltiples módulos a la vez sin aprobación del paso anterior.

---

## 5. Contenido fuente (resumen de mapeo)

| Sección del documento | Página/sección web destino | Transformación requerida |
|---|---|---|
| Portada, integrantes, profesor | `index.html` (Hero + Autores) | Rediseñar como sección institucional con cards |
| Introducción | `index.html` (Presentación) | Resumir en bloques cortos, no párrafo único |
| Fichas técnicas RED (Tablas 1-2) | `pages/recursos.html` | Cards por RED, con tabs o accordion para "características/limitaciones" |
| Fichas técnicas modelos (Tablas 3-8: CODA, LORI, McCall, Galvis, FURPS, BOEHM) | `pages/modelos.html` | Acordeón por modelo, con sub-tabs (Descripción / Criterios / Escala / Metodología / Instrumento) |
| Aplicación de modelos (Tablas 9-14) | `pages/evaluacion.html` | Tabs por RED (Liveworksheets/Kahoot) → sub-tabs por modelo (CODA/LORI/BOEHM). Rúbricas 1-5 como barras de progreso o badges visuales, no tablas planas |
| Comparativo (Tabla 15) | `pages/comparativo.html` | Tabla comparativa moderna o cards lado a lado (Ventajas/Desventajas/Aplicación) |
| Selección del modelo | `pages/comparativo.html` | Callout destacado con la justificación de LORI |
| Conclusiones | `pages/conclusiones.html` | Texto reorganizado en bloques temáticos |
| Referencias | `pages/conclusiones.html` | Lista con formato APA, acordeón opcional "Ver todas las referencias" |

**Pendiente de contenido real:** las URLs de los RED (Liveworksheets/Kahoot) y las capturas de pantalla aparecen como placeholder (`XXXXXXXXXXXXXXXXXXXXXXXX`) en el documento original. Usar placeholders visuales claros (`[Pendiente: URL del recurso]`) hasta recibir el contenido real.

---

## 5.0 Fuente única de verdad (obligatorio leer primero)

El documento fuente está ubicado en:

```
docs/Faise_Peñaloza_Entregable 1_Evaluacion.pdf
```

Antes de generar cualquier página o componente con contenido académico, Claude Code debe **leer este PDF directamente** desde esa ruta. Ningún dato, tabla, criterio, escala, cifra o referencia puede generarse sin haber sido extraído de este archivo. Si el PDF no está disponible en esa ruta, Claude Code debe detenerse y pedirlo antes de continuar, nunca continuar con contenido supuesto.

## 5.1 Archivo STATUS.md (obligatorio)

Debe crearse y mantenerse actualizado un archivo `STATUS.md` en la raíz del proyecto. Es el registro único de estado del proyecto y debe actualizarse en cada etapa del flujo de trabajo (sección 4), no solo al final.

Debe incluir siempre estas secciones:

```markdown
# STATUS.md — Estado del proyecto

## Última actualización
[fecha]

## Etapa actual
[según sección 4 de CLAUDE.md]

## Completado
- [ ] Lista de lo ya construido/aprobado

## Pendientes de contenido (datos que NO están en el PDF)
- [ ] Ej: URLs reales de Liveworksheets y Kahoot
- [ ] Ej: Capturas de pantalla de los recursos
- [ ] Cualquier otro dato faltante detectado durante el desarrollo

## Pendientes técnicos
- [ ] Ej: optimización de imágenes, pruebas responsive, despliegue en GitHub Pages, integración en Google Sites

## Decisiones tomadas
- Registro breve de decisiones de diseño/arquitectura relevantes

## Riesgos u observaciones
- Cualquier duda sobre fidelidad al PDF que deba validar el docente/usuario
```

Regla clave: si durante el desarrollo Claude Code detecta que necesita un dato que no está en el PDF, **no lo inventa bajo ninguna excusa**: lo agrega a "Pendientes de contenido" en `STATUS.md` y usa un placeholder visible en el HTML.

---

## 6. Componentes esperados

Hero principal · Índice navegable · Cards · Acordeones · Tabs · Timeline · Tablas comparativas modernas · Callouts/alertas · Badges de puntuación · Galerías de capturas · Breadcrumb · Botón volver arriba · Footer institucional.

---

## 7. Navegación

Menú sticky (o sidebar fija) siempre visible en todas las páginas, con enlace activo resaltado según la página/sección actual (scroll spy en `index.html`).

---

## 8. Identidad visual (lineamientos, a definir en detalle en el Paso de diseño visual)

- Estilo: elegante, minimalista, institucional, gran jerarquía visual.
- Inspiración (nunca copiar): Material Design, Google for Education, Microsoft Learn, GitHub Docs, Notion.
- Espacios en blanco generosos, tipografía moderna, colores suaves, sombras suaves, bordes redondeados, transiciones y microinteracciones discretas.
- Paleta y tipografía específicas se definirán y documentarán en `css/variables.css` antes de codificar componentes.

---

## 9. Accesibilidad y rendimiento

- Etiquetas semánticas HTML5, buen contraste, navegación completa por teclado, texto alternativo en todas las imágenes.
- Optimizar imágenes, CSS y JS para carga rápida. SEO básico (meta tags, títulos descriptivos por página).

---

## 10. Créditos del proyecto

**Integrantes:** Niño Mogollón Reinel, Peñaloza Miranda Faiser, Vega García Denise
**Profesor:** Jorge Eliecer Zabala Vargas
**Curso:** Evaluación de Recursos Educativos Digitales — Universidad de Santander, 2026

---

## 11. Siguiente paso para Claude Code

Al recibir este archivo, Claude Code debe:
1. Localizar y leer el PDF fuente en `docs/Faise_Peñaloza_Entregable 1_Evaluacion.pdf` (sección 5.0). Si no existe en esa ruta, detenerse y solicitarlo.
2. Confirmar comprensión del flujo de trabajo (sección 4) y de la regla de fidelidad exclusiva al PDF (sección 2 y 5).
3. Generar el esqueleto de carpetas y archivos vacíos/base (sección 3), incluyendo `STATUS.md` con su formato inicial (sección 5.1).
4. Detenerse y esperar aprobación antes de empezar a codificar `index.html`.
