# CLAUDE_MIRED_UPDATE.md
### Addendum a `CLAUDE.md` — Incorporación del rediseño MIERED (Entregable 2)
### Ubicar en la raíz del proyecto `red-evaluacion-web/`, junto a `CLAUDE.md`, `README.md` y `STATUS.md`

> Este archivo **no reemplaza** a `CLAUDE.md`. Lo extiende. Todas las reglas de `CLAUDE.md` (secciones 1 a 11) siguen vigentes salvo lo que este addendum modifique explícitamente. Ante cualquier duda, `CLAUDE.md` sigue mandando para todo lo ya construido; este documento manda para lo nuevo.

---

## 0. Qué cambia y qué NO cambia

**NO cambia:**
- El contenido ya construido a partir de `docs/Faise_Peñaloza_Entregable 1_Evaluacion.pdf` sigue siendo válido y **no debe reescribirse, resumirse de nuevo, ni "mejorarse"** en esta tarea. Cero cambios en texto, cifras, criterios o estructura de lo ya aprobado (ver `STATUS.md`, sección "Completado").
- La arquitectura técnica: sigue siendo HTML5 + CSS3 + JS vanilla, sin frameworks (`CLAUDE.md` §2). Los componentes ya existen en `css/components.css` y `js/{accordion,tabs,navigation,animations}.js` — **no crear componentes nuevos**, reutilizar los mismos patrones (acordeón, tabs ARIA, cards, badges, barras de puntuación, callouts).
- El flujo por etapas con aprobación (`CLAUDE.md` §4): esta tarea también se ejecuta por etapas, deteniéndose después de cada una hasta recibir aprobación. Ver §5 de este documento.
- `STATUS.md` sigue siendo el registro único de estado y debe actualizarse en cada etapa, no solo al final (`CLAUDE.md` §5.1).

**SÍ cambia (para esta tarea únicamente):**
- Hay una **fuente nueva**, adicional al PDF del Entregable 1: el documento Word `entregable-2-rediseno-mired.docx` (adjunto a este addendum, ya convertido a texto verbatim en la §7 de este mismo archivo). Contiene las secciones *"3) Rediseño"*, *"4) Aplicación de modelo de evaluación rediseñado"* y *"5) Referencias"* de un nuevo entregable, resaltadas en amarillo en el original.
- La **regla de fidelidad exclusiva a la fuente** (`CLAUDE.md` §2 y §5.0) sigue aplicando tal cual, pero ahora con dos fuentes segregadas por sección:
  - Contenido de `index.html`, `pages/recursos.html`, `pages/modelos.html` (6 modelos existentes), `pages/evaluacion.html` (CODA/LORI/BOEHM existentes), `pages/comparativo.html` (comparativo original), `pages/conclusiones.html` (conclusiones/referencias originales) → **sigue viniendo exclusivamente del PDF**, sin tocar.
  - Contenido nuevo sobre MIERED (7º modelo, su aplicación a Liveworksheets/Kahoot, el informe de análisis, la proyección futura, el enlace y capturas de la presentación) → **debe venir exclusiva y únicamente del §7 de este documento** (transcripción literal del `.docx`). Prohibido inventar, completar o suponer cifras, criterios, escalas o afirmaciones que no estén en esa transcripción — misma regla que `CLAUDE.md` §2, aplicada a la fuente nueva.
- Si al desarrollar falta algún dato para MIERED, se aplica la misma regla del PDF: **no se rellena**, se documenta en `STATUS.md` bajo "Pendientes de contenido" y se deja `[Pendiente: dato no disponible en el documento fuente de MIERED]` visible en el HTML.

---

## 1. Rol y misión (para esta tarea)

Mismo rol que en `CLAUDE.md` §1 (Arquitecto de Software + UX/UI Senior + Frontend Senior), aplicado ahora a una **tarea de extensión**, no de construcción desde cero: incorporar el modelo MIERED como cuarto modelo del sitio, complementando —sin reemplazar— CODA, LORI y BOEHM, en las páginas donde corresponda.

---

## 2. Preparar la fuente (antes de tocar cualquier página)

1. Copiar el documento original a `docs/entregable-2-rediseno-mired.docx` (adjunto a este mensaje), como fuente oficial auditable — mismo criterio que `docs/Faise_Peñaloza_Entregable 1_Evaluacion.pdf` para el Entregable 1.
2. Copiar las dos capturas de la presentación (ya extraídas del `.docx`, adjuntas) a:
   - `assets/images/captura-presentacion-mired-1.png`
   - `assets/images/captura-presentacion-mired-2.png`
   (mismo patrón de nombres que `assets/images/captura-liveworksheets.png` / `captura-kahoot.png` ya usado en el proyecto).
3. Opcional, siguiendo el patrón de `docs/documento-original.md` mencionado en `CLAUDE.md` §3: guardar la transcripción de la §7 de este addendum como `docs/documento-original-mired.md` — referencia en texto plano, no reemplaza al `.docx`.
4. Actualizar `STATUS.md`:
   - Nueva línea en "Etapa actual": *"Iniciando incorporación del rediseño MIERED (Entregable 2) — ver `CLAUDE_MIRED_UPDATE.md`"*.
   - Nueva entrada en "Decisiones tomadas": que la fuente de MIERED es un documento distinto al PDF del Entregable 1, y que ambas fuentes conviven sin mezclarse (ver §0 de este addendum).

**Detenerse aquí y esperar aprobación antes de tocar cualquier página HTML.**

---

## 3. Mapa de cambios por archivo

Ningún archivo existente se reescribe por completo: en todos los casos se trata de **agregar** un bloque, pestaña, ítem de acordeón o sección, dentro de los patrones ya existentes.

| Archivo | Tipo de cambio | Qué se agrega |
|---|---|---|
| `index.html` | Editar (agregar) | Stat "6 → 7 modelos", párrafo en "Hallazgo principal", ítem nuevo en "Índice del sitio" (renumerando) |
| `pages/modelos.html` | Editar (agregar) | 7º ítem de acordeón "MIERED", mismas sub-tabs Descripción/Criterios/Escala/Metodología/Instrumento que ya usan los otros 6 |
| `pages/rediseno.html` | **Crear (archivo nuevo)** | Ficha completa del modelo MIERED (problemática, objetivos, criterios, tablas, metodología, instrumento) |
| `pages/evaluacion.html` | Editar (agregar) | 4ª sub-tab "MIERED" dentro de cada recurso (Liveworksheets y Kahoot), mismo patrón tabs→sub-tabs ya existente |
| `pages/comparativo.html` | Editar (agregar) | 4ª card en el comparativo (Ventajas/Desventajas/Análisis), bloque de decisión sobre MIERED, sección nueva "Informe de análisis" |
| `pages/conclusiones.html` | Editar (agregar) | Bloque de conclusiones del rediseño, "Proyección futura", enlace + capturas de la presentación, verificación de referencias |
| Nav global (6 páginas + footer) | Editar (agregar) | Enlace "Rediseño MIERED" → `pages/rediseno.html`, insertado entre "Evaluación" y "Comparativo" |
| `README.md` | Editar (agregar) | Fila nueva en el árbol de estructura para `pages/rediseno.html` |
| `CLAUDE.md` §3 (estructura de carpetas) | Editar (agregar) | Fila nueva `pages/rediseno.html` en el árbol — **no reescribir el resto del archivo** |
| `STATUS.md` | Editar en cada etapa | Ver §6 de este addendum |

---

## 4. Reglas no negociables específicas de esta tarea

- No modificar el texto, las cifras ni la estructura de las secciones existentes de CODA, LORI, BOEHM, McCall, Galvis o FURPS. MIERED se agrega como entidad nueva, no reemplaza ni "actualiza" a las anteriores.
- La selección de LORI como modelo más pertinente del Entregable 1 **se mantiene documentada tal cual está** en `pages/comparativo.html`. MIERED se presenta como un modelo *nuevo, propio, resultado de integrar los aprendizajes de CODA/LORI/BOEHM* — no se borra ni se reescribe la justificación original de LORI.
- Reutilizar exactamente los mismos componentes CSS/JS que ya existen (`accordion.js`, `tabs.js` con el patrón ARIA ya corregido para tabs anidados — ver el bug documentado en `STATUS.md` "Correcciones técnicas aplicadas" — y aplicar el mismo cuidado con `tab.closest('[role="tablist"]')` si se anidan tabs nuevos dentro de tabs existentes en `pages/evaluacion.html`).
- Las rúbricas de MIERED (escala 1–5) deben representarse igual que las de CODA/LORI/BOEHM: como barras de progreso o badges visuales, **no como tablas planas** (mismo criterio de `CLAUDE.md` §5).
- Responsive y accesibilidad (WCAG, navegación por teclado, texto alternativo en imágenes) aplican igual que al resto del sitio (`CLAUDE.md` §9).
- Ningún dato nuevo que no esté en la §7 de este documento. Si algo falta, placeholder + `STATUS.md`, nunca se inventa.

---

## 5. Flujo de trabajo por etapas (con aprobación entre cada una)

Igual que `CLAUDE.md` §4: nunca generar múltiples módulos a la vez sin aprobación del paso anterior.

1. **Etapa A** — Preparar fuente (§2 de este addendum). Detenerse.
2. **Etapa B** — Nav global (6 páginas + footer) + actualización de `index.html`. Detenerse.
3. **Etapa C** — `pages/modelos.html`: 7º ítem de acordeón MIERED. Detenerse.
4. **Etapa D** — `pages/rediseno.html`: página nueva completa. Detenerse.
5. **Etapa E** — `pages/evaluacion.html`: sub-tab MIERED en Liveworksheets y en Kahoot. Detenerse.
6. **Etapa F** — `pages/comparativo.html`: card MIERED + bloque de decisión + informe de análisis. Detenerse.
7. **Etapa G** — `pages/conclusiones.html`: conclusiones del rediseño + proyección futura + presentación/capturas + verificación de referencias. Detenerse.
8. **Etapa H** — Verificación estática (mismo criterio ya aplicado en el proyecto: servidor local 200 OK, IDs únicos, `aria-controls`/`aria-labelledby` consistentes, `node --check` en JS si se tocó algún módulo, `<div>` balanceados) + actualización final de `STATUS.md` y `README.md`.

Al terminar cada etapa: actualizar `STATUS.md` (ver §6) y esperar aprobación explícita antes de continuar a la siguiente.

---

## 6. Qué agregar a `STATUS.md` en cada etapa

No reemplazar las secciones existentes de `STATUS.md` — **agregar** ítems nuevos dentro de las mismas secciones que ya existen ("Completado", "Pendientes de contenido", "Decisiones tomadas", "Riesgos u observaciones"), con la fecha de esta tarea. Ejemplo de entradas esperadas al terminar todas las etapas:

```markdown
## Completado
- [ ] Fuente MIERED incorporada (`docs/entregable-2-rediseno-mired.docx`, capturas en `assets/images/`)
- [ ] `index.html` — stat de 7 modelos, hallazgo MIERED, índice renumerado
- [ ] `pages/modelos.html` — 7º ítem de acordeón MIERED
- [ ] `pages/rediseno.html` — página nueva
- [ ] `pages/evaluacion.html` — sub-tab MIERED en Liveworksheets y Kahoot
- [ ] `pages/comparativo.html` — card MIERED + decisión + informe de análisis
- [ ] `pages/conclusiones.html` — conclusiones del rediseño + proyección futura + presentación

## Decisiones tomadas
- MIERED se agrega como cuarto modelo/complemento, sin alterar el contenido del Entregable 1 (CODA/LORI/BOEHM/McCall/Galvis/FURPS) ni la selección original de LORI documentada en `pages/comparativo.html`.
- Fuente de MIERED: documento Word distinto al PDF del Entregable 1 (ver `CLAUDE_MIRED_UPDATE.md` §0 y §7), transcrito literalmente, sin mezclar contenido inventado.
```

Si durante el desarrollo falta algún dato de MIERED, agregar bajo "Pendientes de contenido" con el mismo formato que ya usa el archivo (ej. capturas/URLs pendientes del Entregable 1).

---

## 7. Fuente de contenido para MIERED (transcripción literal — única fuente válida para lo nuevo)

> Todo lo que sigue es transcripción fiel del `.docx` fuente (`docs/entregable-2-rediseno-mired.docx`), reorganizada solo para lectura, sin agregar ni quitar datos. Esta sección cumple, para el contenido de MIERED, el mismo rol que el PDF cumple para el resto del sitio (`CLAUDE.md` §5.0): es la única fuente permitida.

### 7.1 Problemática y justificación

**Fragmentación en la evaluación de RED**

La enseñanza del inglés con Recursos Educativos Digitales (RED) enfrenta la ausencia de un modelo de evaluación integral. Los instrumentos existentes —CODA, LORI y BOEHM— valoran dimensiones aisladas, lo que genera una visión fragmentada. Esto dificulta reconocer de manera completa fortalezas y debilidades de recursos como Liveworksheets y Kahoot. La consecuencia es una evaluación parcial que limita decisiones pedagógicas fundamentadas.

**Justificación del rediseño**

El modelo MIERED se propone como respuesta a estas limitaciones, integrando criterios pedagógicos, técnicos y comunicacionales en una rúbrica cuantitativa. Su aplicación permite valorar pertinencia curricular, accesibilidad, motivación y sostenibilidad técnica de los RED en inglés. Al alinearse con estándares internacionales como la Norma UNE 71362, asegura coherencia y calidad reconocida. Este enfoque fortalece la práctica docente y promueve experiencias inclusivas. Así, se garantiza que los recursos digitales contribuyan efectivamente al desarrollo de competencias comunicativas.

**Referentes:**
- CODA: coherencia didáctica, calidad de contenidos y accesibilidad.
- LORI: motivación, usabilidad y reusabilidad.
- BOEHM: fiabilidad, eficiencia y mantenibilidad.
- Norma UNE 71362: estándares de calidad para materiales digitales (AENOR, 2020).

### 7.2 Objetivos

**Objetivo general**
> Rediseñar un modelo integral de evaluación de Recursos Educativos Digitales aplicados a la enseñanza del inglés, mediante la integración de criterios pedagógicos, técnicos y comunicacionales en una rúbrica cuantitativa, con el propósito de favorecer la pertinencia curricular, la accesibilidad y la sostenibilidad de los recursos en la práctica docente.

**Objetivos específicos**
1. Analizar los aportes de los modelos CODA, LORI y BOEHM, a través de la revisión de sus características y limitaciones, para fundamentar la construcción de un modelo integral y contextualizado al área de inglés.
2. Elaborar una rúbrica cuantitativa con indicadores claros, organizados en dimensiones pedagógicas, técnicas y comunicacionales, con el fin de disponer de un instrumento de evaluación de la calidad de los RED.
3. Aplicar el modelo MIERED a recursos digitales como Liveworksheets y Kahoot, mediante la asignación de puntajes en la escala Likert y el análisis comparativo de resultados, valorando su pertinencia y utilidad en el fortalecimiento de competencias lingüísticas y comunicativas.
4. Contrastar los resultados obtenidos con los estándares de la Norma UNE 71362, a través de la comparación de criterios y métricas de calidad, analizando la coherencia del modelo con referentes internacionales de evaluación.
5. Orientar la toma de decisiones docentes en la selección y uso de RED, mediante la interpretación de los resultados de la rúbrica y la identificación de las fortalezas y limitaciones de cada recurso, con el propósito de contribuir a la mejora de la práctica pedagógica en la enseñanza del inglés.

### 7.3 Criterios de evaluación (6 dimensiones)

1. **Pertinencia pedagógica** — Evalúa la correspondencia del recurso con los objetivos de aprendizaje, su adecuación al contexto curricular y su capacidad para favorecer el desarrollo de competencias comunicativas en inglés.
2. **Coherencia didáctica** — Analiza la relación entre contenidos, actividades y metodología, asegurando que el recurso promueva un aprendizaje activo, estructurado y alineado con la secuencia didáctica.
3. **Usabilidad y accesibilidad** — Examina la facilidad de navegación, claridad visual y cumplimiento de estándares de accesibilidad, garantizando el uso efectivo por parte de todos los estudiantes en distintos dispositivos.
4. **Motivación y participación** — Valora el potencial del recurso para generar interés, interacción y compromiso del estudiante, estimulando la participación activa y el aprendizaje colaborativo.
5. **Fiabilidad técnica y mantenibilidad** — Revisa la estabilidad del recurso, su compatibilidad con diferentes plataformas y la posibilidad de actualizarlo o adaptarlo sin afectar su funcionamiento.
6. **Reusabilidad y escalabilidad** — Determina la capacidad del recurso para ser utilizado en diversos contextos educativos y su potencial para ampliarse o adaptarse a grupos más grandes o nuevas necesidades pedagógicas.

### 7.4 Tabla 1 — Escala de valoración Likert

| Valor | Nivel de valoración | Interpretación |
|---|---|---|
| 1 | Deficiente | El criterio no se cumple o presenta fallas significativas. |
| 2 | Bajo | El criterio se cumple de manera limitada y requiere mejoras importantes. |
| 3 | Medio | El criterio se cumple parcialmente, con aspectos por mejorar. |
| 4 | Alto | El criterio se cumple de manera adecuada y responde a las necesidades del contexto. |
| 5 | Excelente | El criterio se cumple plenamente y aporta significativamente a la calidad del RED. |
| N/A | No aplica | El criterio no es pertinente para el recurso evaluado o no puede ser valorado en este contexto. |

*Nota: Elaboración propia con apoyo de ChatGPT (OpenAI, 2026) en la organización y redacción de la tabla. La definición de los niveles de valoración, la construcción de sus descriptores y la aplicación del instrumento responden exclusivamente a las decisiones adoptadas por los autores durante el proceso de rediseño.*

La justificación de esta métrica se fundamenta en tres aspectos:
1. **Objetividad y precisión**: al asignar valores numéricos, se reduce la ambigüedad en la interpretación de los resultados y se facilita la comparación entre diferentes recursos digitales.
2. **Facilidad de aplicación**: la escala Likert es ampliamente utilizada en investigaciones educativas y permite que docentes y evaluadores expresen su valoración de manera sencilla y estructurada.
3. **Interpretación estadística**: los puntajes obtenidos pueden transformarse en promedios, porcentajes o gráficos comparativos, lo que favorece el análisis de tendencias y la identificación de fortalezas y debilidades en los recursos evaluados.

### 7.5 Tabla 2 — Interpretación del resultado final (%)

| Resultado final (%) | Nivel de calidad | Correspondencia con la escala Likert |
|---|---|---|
| 0–19,9 % | Deficiente | Predominio de valor 1 |
| 20–39,9 % | Bajo | Predominio de valor 2 |
| 40–59,9 % | Medio | Predominio de valor 3 |
| 60–79,9 % | Alto | Predominio de valor 4 |
| 80–100 % | Excelente | Predominio de valor 5 |

Párrafos de interpretación (usar completos en `pages/rediseno.html`):

> Los rangos establecidos permiten complementar la puntuación numérica con una interpretación cualitativa del nivel de calidad alcanzado por el Recurso Educativo Digital (RED). De esta manera, el resultado final obtenido a partir de la aplicación de la rúbrica cuantitativa del modelo MIERED puede clasificarse desde deficiente hasta excelente, facilitando la comprensión global de la calidad del recurso y apoyando la toma de decisiones sobre su selección, uso o mejoramiento en la enseñanza del inglés.

> La propuesta articula información cuantitativa: los valores obtenidos mediante la escala Likert permiten establecer un resultado comparable entre distintos recursos, mientras que las observaciones del evaluador aportan información contextual para comprender dicho resultado. Esta integración asegura que la evaluación sea más cercana a las condiciones reales de la práctica docente y fortalezca la pertinencia pedagógica, técnica y comunicacional de los RED aplicados al aprendizaje del inglés.

### 7.6 Metodología

- **Articulación de criterios**: integra dimensiones pedagógicas, técnicas y comunicacionales en un instrumento único de evaluación.
- **Referentes integrados**: retoma aportes de CODA (coherencia didáctica), LORI (motivación, usabilidad, reusabilidad) y BOEHM (fiabilidad técnica, mantenibilidad).
- **Rúbrica cuantitativa**: organiza seis criterios de evaluación y aplica una escala Likert de 1 a 5 para asignar puntajes objetivos.
- **Proceso en fases**:
  1. Identificación del recurso.
  2. Aplicación de la rúbrica.
  3. Análisis comparativo entre recursos.
  4. Validación con la Norma UNE 71362.
- **Resultados objetivos**: genera porcentajes y niveles de calidad replicables, garantizando coherencia internacional y fortaleciendo la práctica docente en inglés.

### 7.7 Tabla 3 — Rúbrica MIERED (20 indicadores en 5 dimensiones)

| Dimensión | # | Indicador | Descripción del criterio |
|---|---|---|---|
| **Pertinencia pedagógica** | 1 | Alineación curricular | El recurso se ajusta a los objetivos y competencias del área. |
| | 2 | Coherencia didáctica | Las actividades siguen una secuencia lógica y progresiva. |
| | 3 | Relevancia disciplinar | Los contenidos son pertinentes y actualizados en relación con la asignatura. |
| | 4 | Adaptabilidad pedagógica | El recurso permite ajustes según niveles y estilos de aprendizaje. |
| **Usabilidad y accesibilidad** | 5 | Facilidad de navegación | La interfaz es clara, intuitiva y consistente. |
| | 6 | Compatibilidad tecnológica | Funciona en distintos dispositivos, navegadores y sistemas operativos. |
| | 7 | Accesibilidad inclusiva | Cumple estándares de accesibilidad (ej. WCAG) para estudiantes con necesidades especiales. |
| | 8 | Carga y rendimiento | El recurso se ejecuta sin interrupciones ni tiempos excesivos de espera. |
| **Motivación y participación** | 9 | Interactividad | El recurso promueve la participación activa del estudiante. |
| | 10 | Gamificación | Incorpora dinámicas lúdicas que estimulan la motivación. |
| | 11 | Retroalimentación inmediata | Ofrece respuestas claras y oportunas al desempeño del estudiante. |
| | 12 | Colaboración | Favorece el trabajo en equipo y la construcción colectiva del conocimiento. |
| **Fiabilidad técnica y mantenibilidad** | 13 | Estabilidad del sistema | El recurso funciona sin errores críticos ni fallos recurrentes. |
| | 14 | Seguridad de datos | Protege la información del usuario y cumple normas de privacidad. |
| | 15 | Actualización y soporte | Cuenta con mantenimiento regular y asistencia técnica disponible. |
| | 16 | Escalabilidad técnica | Puede ampliarse o integrarse en plataformas más complejas (ej. LMS). |
| **Reusabilidad y escalabilidad pedagógica** | 17 | Flexibilidad de uso | El recurso puede adaptarse a diferentes contextos educativos. |
| | 18 | Reusabilidad de materiales | Los contenidos pueden ser reutilizados en otros cursos o niveles. |
| | 19 | Transferibilidad | El recurso puede integrarse en repositorios o plataformas externas. |
| | 20 | Innovación pedagógica | Introduce elementos novedosos que enriquecen la práctica docente. |

Cada indicador se valora en escala Likert 1–5 (Tabla 1, §7.4).

### 7.8 Instrumento de evaluación rediseñado

> El Modelo Integral de Evaluación de Recursos Educativos Digitales (MIERED) se materializa en un instrumento estructurado bajo la forma de una rúbrica cuantitativa, diseñada para valorar de manera objetiva los recursos digitales aplicados a la enseñanza del inglés, específicamente a los estudiantes de séptimo grado de la Institución Educativa Nuestra Señora del Rosario, ubicada en el municipio de Villa Caro, Norte de Santander. Este instrumento organiza los criterios en cinco dimensiones fundamentales, cada una de ellas con indicadores específicos que permiten medir aspectos pedagógicos, técnicos y comunicacionales.

### 7.9 Aplicación del modelo — resultados por dimensión

*Tabla comparativa con los resultados por dimensión en Liveworksheets y Kahoot:*

| Dimensión | Liveworksheets (1–5) | Kahoot (1–5) |
|---|---|---|
| Pertinencia pedagógica | 4.5 | 4.0 |
| Usabilidad y accesibilidad | 4.0 | 4.2 |
| Motivación y participación | 3.8 | 4.7 |
| Fiabilidad técnica y mantenibilidad | 4.0 | 4.5 |
| Reusabilidad y escalabilidad | 4.2 | 3.8 |

**Puntaje global:**
- **Liveworksheets:** 20,5/25 → 82 % → Excelente
- **Kahoot:** 21,2/25 → 84,8 % → Excelente

*Tabla 4 — Resultados del MIERED en Liveworksheets y Kahoot:*

| Recurso | Puntaje total (1–5) | Nivel de valoración | Fortalezas | Limitaciones |
|---|---|---|---|---|
| Liveworksheets | 4.0 | Nivel Alto | ✔ Pertinencia pedagógica y coherencia didáctica. ✔ Retroalimentación inmediata. ✔ Reusabilidad de fichas. | ❌ Limitada accesibilidad. ❌ Baja interoperabilidad con LMS. ❌ Dependencia de conexión. |
| Kahoot | 4.2 | Nivel Alto | ✔ Alta motivación. ✔ Usabilidad intuitiva. ✔ Estabilidad técnica. | ❌ Más competencia que colaboración. ❌ Limitaciones en producción escrita. ❌ Accesibilidad reducida. |

**Nota aclaratoria** (incluir tal cual, es del documento fuente): *El "Nivel Alto" corresponde a la valoración directa en la escala Likert (4.0 y 4.2). Al convertir estos puntajes en porcentajes según la tabla de interpretación del modelo MIERED, ambos recursos se ubican en el rango 80–100 % = Excelente. Esta doble lectura asegura coherencia entre la escala numérica y la interpretación porcentual, fortaleciendo la validez del análisis.*

**Resultados aplicados:**
- Liveworksheets: 20,5/25 = 82 % — Excelente.
- Kahoot: 21,2/25 = 84,8 % — Excelente.

### 7.10 Informe: Análisis del modelo rediseñado MIERED

**1. ¿De qué manera el modelo rediseñado permite realizar una adecuada evaluación de un RED?**

> El Modelo Integral de Evaluación de Recursos Educativos Digitales (MIERED) posibilita una evaluación adecuada de los RED al integrar en una sola rúbrica criterios pedagógicos, técnicos y comunicacionales. Esta integración evita la fragmentación de modelos previos y permite una valoración más completa y objetiva. La rúbrica cuantitativa diseñada bajo el MIERED considera dimensiones como la pertinencia curricular, la accesibilidad, la motivación, la fiabilidad técnica y la reusabilidad. Al asignar puntajes mediante una escala Likert de 1 a 5, se logra una medición precisa y comparable entre diferentes recursos. Esto favorece la toma de decisiones docentes fundamentadas, ya que los resultados permiten identificar fortalezas y debilidades de cada recurso y orientar su selección en función de los objetivos de aprendizaje. En el área de inglés, esta metodología asegura que los recursos digitales no solo cumplan con estándares técnicos, sino que también contribuyan al desarrollo de competencias comunicativas, fortaleciendo la práctica pedagógica en entornos mediados por TIC.

**2. ¿Qué ventajas tiene el modelo rediseñado frente a otros modelos existentes en el mercado?**

> El MIERED presenta ventajas claras frente a modelos tradicionales:
> - Más integral que CODA y LORI, al no limitarse únicamente a la coherencia didáctica o la motivación, sino al integrar criterios pedagógicos, técnicos y comunicacionales.
> - Más simple y aplicable que BOEHM, ya que ofrece una rúbrica práctica y contextualizada, evitando la complejidad excesiva de modelos centrados exclusivamente en lo técnico.
> - Contextualizado a la práctica docente real, pues se diseñó específicamente para responder a las necesidades de la enseñanza del inglés, considerando recursos ampliamente utilizados como Liveworksheets y Kahoot.
>
> Estas ventajas convierten al MIERED en un modelo más pertinente y adaptable, capaz de responder a los retos actuales de la educación digital y de alinearse con estándares internacionales como la Norma UNE 71362.

**3. ¿Qué elementos técnicos, pedagógicos y comunicacionales deben ser mejorados en el modelo rediseñado?**

> Si bien el MIERED constituye un avance significativo, existen aspectos que requieren fortalecimiento:
> - **Elementos técnicos:** accesibilidad universal (compatibilidad con lectores de pantalla y dispositivos móviles); interoperabilidad, que permita integrar los recursos evaluados en plataformas LMS y repositorios institucionales.
> - **Elementos pedagógicos:** promoción de aprendizajes significativos, más allá de la memorización mecánica; inclusión de criterios de reflexión crítica, que fomenten la producción escrita y el pensamiento analítico en inglés.
> - **Elementos comunicacionales:** generación de reportes gráficos y automatizados, que faciliten la interpretación de resultados y su socialización en contextos académicos; mejora en la visualización de datos comparativos, para fortalecer la toma de decisiones docentes.
>
> En síntesis, la aplicación del modelo MIERED permitió evidenciar que tanto Liveworksheets como Kahoot alcanzan un nivel de calidad alto, con porcentajes que los ubican en la categoría Excelente. Estos resultados confirman la validez del modelo rediseñado y orientan la toma de decisiones docentes hacia un uso más consciente, inclusivo y sostenible de los recursos digitales.

### 7.11 Enlace y capturas de la presentación

- **Enlace presentación:** [https://canva.link/42bb2vq3kbn1mg4](https://canva.link/42bb2vq3kbn1mg4)
- **Figura 1:** `assets/images/captura-presentacion-mired-1.png` — pie de foto: *"Figura 1: Captura de pantalla presentación. Vega, D; Peñaloza, F; Niño, R. (2026)"*
- **Figura 2:** `assets/images/captura-presentacion-mired-2.png` — pie de foto: *"Figura 2: Captura de pantalla presentación. Vega, D; Peñaloza, F; Niño, R. (2026)"*

### 7.12 Conclusiones (rediseño MIERED)

> El rediseño del Modelo Integral de Evaluación de Recursos Educativos Digitales (MIERED) constituye un aporte significativo para la práctica docente en el área de inglés, al integrar en un solo instrumento criterios pedagógicos, técnicos y comunicacionales. A diferencia de modelos previos como CODA, LORI y BOEHM, que privilegian dimensiones aisladas, el MIERED ofrece una visión más completa y equilibrada, permitiendo valorar la calidad de los recursos digitales desde múltiples perspectivas.
>
> La aplicación del modelo a herramientas como Liveworksheets y Kahoot confirma que ambos recursos alcanzan un nivel alto de calidad educativa digital, aunque con áreas de mejora específicas. Liveworksheets sobresale por su pertinencia pedagógica y la retroalimentación inmediata, pero requiere avances en accesibilidad e interoperabilidad con plataformas LMS. Kahoot, por su parte, destaca en motivación y usabilidad, aunque debe fortalecer la colaboración y la inclusión pedagógica para equilibrar su enfoque competitivo.
>
> El MIERED demuestra ser un instrumento útil para orientar la toma de decisiones docentes fundamentadas, al proporcionar resultados cuantitativos claros que permiten identificar fortalezas y debilidades de los recursos. Esta objetividad fortalece la selección de materiales digitales pertinentes y contribuye a la construcción de experiencias de aprendizaje más inclusivas, motivadoras y sostenibles.
>
> Además, el modelo se alinea con estándares internacionales como la Norma UNE 71362, lo que asegura coherencia con criterios de calidad reconocidos y otorga validez académica a la propuesta. Su carácter integral y contextualizado lo convierte en una herramienta adaptable a diferentes áreas del conocimiento, aunque en el caso del inglés resulta especialmente relevante para el desarrollo de competencias comunicativas en entornos mediados por TIC.
>
> En conclusión, el MIERED se consolida como un modelo de evaluación más integral, objetivo y aplicable que sus referentes, capaz de fortalecer el proceso de enseñanza del inglés mediante la valoración sistemática de los recursos digitales. Su implementación no solo mejora la calidad de los materiales utilizados, sino que también promueve prácticas pedagógicas más conscientes, innovadoras y orientadas al aprendizaje significativo.

### 7.13 Proyección futura

> Si bien el MIERED se diseñó para la enseñanza del inglés, su estructura integral lo hace adaptable a otros contextos educativos. En educación básica, podría fortalecer la evaluación de recursos de alfabetización digital; en la universidad, permitiría valorar repositorios institucionales bajo criterios de pertinencia, accesibilidad y sostenibilidad. Esta versatilidad asegura que el modelo trascienda el área de idiomas y se consolide como un referente en la evaluación de RED, alineado con estándares internacionales y capaz de responder a los retos de la educación digital contemporánea.

### 7.14 Referencias

Las 12 referencias citadas en el documento fuente de MIERED coinciden con las ya presentes en `pages/conclusiones.html` del Entregable 1 (AENOR 2020, Boehm 1978, Chinchilla 2016, Fernández-Pampillón et al. 2012, Galvis 2000, Hewlett-Packard 1992, López & García 2017, Molano-Puentes et al. 2018, Nesbit et al. 2009, OpenAI 2026, Pérez & Ramírez 2015, Universidad de Santander s.f.). **No se requieren referencias nuevas.** Verificar únicamente que **OpenAI (2026)** y **Molano-Puentes et al. (2018)** estén presentes en el acordeón "Ver todas las referencias" — son las más propensas a haber quedado fuera por ser las más recientes/específicas.

---

## 8. Checklist final (Etapa H)

- [ ] `docs/entregable-2-rediseno-mired.docx` y capturas en `assets/images/`
- [ ] Nav global (6 páginas + footer) con "Rediseño MIERED"
- [ ] `index.html`: stats, hallazgo principal, índice renumerado
- [ ] `pages/modelos.html`: 7º ítem de acordeón
- [ ] `pages/rediseno.html`: página nueva
- [ ] `pages/evaluacion.html`: sub-tab MIERED en ambos recursos
- [ ] `pages/comparativo.html`: card + decisión + informe de análisis
- [ ] `pages/conclusiones.html`: conclusiones + proyección + presentación + referencias verificadas
- [ ] `README.md` y `CLAUDE.md` §3: fila nueva para `pages/rediseno.html`
- [ ] Verificación estática (servidor local, IDs/ARIA, `node --check`, `<div>` balanceados)
- [ ] `STATUS.md` actualizado en cada etapa, no solo al final
- [ ] Contenido de CODA/LORI/BOEHM/McCall/Galvis/FURPS y la selección de LORI **intactos**, sin ninguna edición
