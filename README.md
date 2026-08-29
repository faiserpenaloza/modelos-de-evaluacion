# Modelos de Evaluación de Recursos Educativos Digitales

Sitio web educativo institucional que presenta el entregable académico **"Modelos de Evaluación de Recursos Educativos Digitales"** (Universidad de Santander, 2026), aplicado a los recursos Liveworksheets y Kahoot mediante los modelos CODA, LORI y BOEHM. Incluye además el rediseño propio del modelo **MIERED** (Entregable 2), con su propia aplicación a ambos RED.

Construido en HTML5, CSS3 y JavaScript Vanilla, sin frameworks ni librerías externas. Pensado para publicarse en GitHub Pages y embeberse posteriormente en Google Sites.

## Estructura

```
red-evaluacion-web/
├── index.html              Portada: hero, introducción, objetivos, autores, índice
├── pages/
│   ├── recursos.html       Fichas técnicas de los RED (Liveworksheets, Kahoot)
│   ├── modelos.html        Fichas técnicas de los 6 modelos de evaluación
│   ├── evaluacion.html     Aplicación de CODA/LORI/BOEHM a cada RED (Entregable 1)
│   ├── rediseno.html       Ficha completa del modelo MIERED (Entregable 2)
│   ├── aplicacion-mired.html  Aplicación de MIERED a cada RED (Entregable 2)
│   ├── comparativo.html    Comparativo de modelos y selección de LORI
│   └── conclusiones.html   Conclusiones y referencias
├── css/                    Hojas de estilo (variables, reset, layout, componentes, páginas)
├── js/                     Módulos JS vanilla (navegación, acordeones, tabs, animaciones)
├── assets/                 Imágenes, íconos y logotipos
└── docs/                   Documentos fuente (PDF del Entregable 1, .docx del Entregable 2) — única fuente de contenido académico
```

## Fuente de contenido

El contenido académico del Entregable 1 proviene exclusivamente de `docs/Faise_Peñaloza_Entregable 1_Evaluacion.pdf`. El contenido del modelo MIERED (Entregable 2) proviene exclusivamente de `docs/entregable-2-rediseno-mired.docx`, transcrito en `CLAUDE_MIRED_UPDATE.md`. Ver `CLAUDE.md` y `CLAUDE_MIRED_UPDATE.md` para las reglas completas de fidelidad a cada documento, y `STATUS.md` para el estado actual del proyecto.

## Créditos

**Integrantes:** Niño Mogollón Reinel, Peñaloza Miranda Faiser, Vega García Denise
**Profesor:** Jorge Eliecer Zabala Vargas
**Curso:** Evaluación de Recursos Educativos Digitales — Universidad de Santander, 2026
