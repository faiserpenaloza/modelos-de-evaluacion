# STATUS.md — Estado del proyecto

## Última actualización
2026-07-28

## Etapa actual
Etapa 6 completada (desarrollo de todos los módulos/páginas). Pendiente etapa 7 (optimización), 8 (pruebas), 9 (publicación en GitHub Pages) y 10 (integración en Google Sites) — ver CLAUDE.md sección 4.

## Completado
- [x] Análisis del contenido fuente (PDF `docs/Faise_Peñaloza_Entregable 1_Evaluacion.pdf`, 42 páginas leídas en su totalidad)
- [x] Esqueleto de carpetas y archivos (`pages/`, `css/`, `js/`, `assets/`, `README.md`)
- [x] Identidad visual (`css/variables.css`, `reset.css`, `layout.css`, `components.css`, `pages.css`) — paleta institucional azul/teal, tipografía de sistema, radios y sombras suaves
- [x] Módulos JS vanilla: `navigation.js` (menú sticky + resaltado de enlace activo + scroll spy), `accordion.js`, `tabs.js` (patrón ARIA con navegación por teclado), `animations.js` (revelado al scroll + botón volver arriba)
- [x] `index.html` — hero, introducción, objetivos, autores/créditos, índice navegable
- [x] `pages/recursos.html` — fichas de Liveworksheets y Kahoot con tabs (características, limitaciones, estándares, captura)
- [x] `pages/modelos.html` — acordeón de los 6 modelos (CODA, LORI, McCall, Galvis, FURPS, BOEHM) con sub-tabs Descripción/Criterios/Escala/Metodología/Instrumento
- [x] `pages/evaluacion.html` — tabs por RED → sub-tabs por modelo (CODA/LORI/BOEHM), rúbricas como barras de puntuación con notas y puntuación final
- [x] `pages/comparativo.html` — cuadro comparativo (Tabla 15) en cards + callout de selección del modelo LORI
- [x] `pages/conclusiones.html` — conclusiones en 4 bloques temáticos + referencias APA con acordeón "Ver todas las referencias"
- [x] Verificación estática: servidor local (200 OK en todos los archivos), IDs únicos y referencias `aria-controls`/`aria-labelledby` consistentes en las 6 páginas, sintaxis JS válida (`node --check`), etiquetas `<div>` balanceadas

## Pendientes de contenido (datos que NO están en el PDF o no se pudieron extraer)
- [ ] **Capturas de pantalla de los RED**: el PDF contiene capturas embebidas como imágenes rasterizadas dentro de las Tablas 1 y 2, pero el entorno de desarrollo no cuenta con la herramienta `pdftoppm`/poppler necesaria para extraer imágenes del PDF. Se dejó un placeholder visible (`[Pendiente: captura de pantalla no disponible...]`) en la pestaña "Captura de pantalla" de cada RED en `pages/recursos.html`. **Acción recomendada:** exportar manualmente esas dos capturas desde el PDF (o recortar pantallazos nuevos de los RED) y colocarlas en `assets/images/`, luego reemplazar los placeholders.
- [ ] Ningún otro dato falta: las URLs de los RED (Liveworksheets y Kahoot) y sus repositorios sí aparecen completas y reales en el PDF (a diferencia de lo que suponía una versión anterior de este documento, que asumía placeholders `XXXX`).

## Pendientes técnicos
- [ ] Optimización de imágenes (aplica una vez se incorporen las capturas reales de los RED)
- [ ] Minificación/empaquetado opcional de CSS y JS antes de publicar (actualmente sin build step, por diseño — HTML/CSS/JS vanilla)
- [ ] Pruebas manuales en navegador real (Chrome/Firefox/Safari/Edge) y en dispositivos móviles/tablet: no fue posible ejecutar una verificación visual en navegador dentro de este entorno de desarrollo (no hay `chromium-cli` ni Playwright instalado, y no se instaló para no introducir dependencias no solicitadas). Se verificó en su lugar, de forma estática: todos los archivos responden 200 vía servidor local, IDs y referencias ARIA consistentes, JS sin errores de sintaxis, y `<div>` balanceados en las 6 páginas.
- [ ] Auditoría de accesibilidad con lector de pantalla real (NVDA/VoiceOver) y navegación 100% por teclado en un navegador real
- [ ] Publicación en GitHub Pages
- [ ] Integración del sitio publicado en Google Sites (iframe/URL)

## Decisiones tomadas
- Se desarrolló todo el sitio en HTML5/CSS3/JS vanilla, sin frameworks, con un único conjunto de componentes reutilizables (cards, acordeón, tabs, callouts, badges, barras de puntuación, timeline) definidos en `css/components.css`.
- Paleta institucional azul (`--color-primary-*`) con acento teal (`--color-accent-*`), tipografía de sistema (sin dependencias externas de fuentes) para mantener el sitio 100% autocontenido.
- El texto de introducción/objetivos en `index.html` es una reorganización en bloques cortos y en formato de lista del mismo contenido de la Introducción del PDF (ninguna cifra, criterio o afirmación nueva fue añadida).
- Las rúbricas (1–5) de `pages/evaluacion.html` se representaron como barras de progreso con el puntaje textual junto a cada nota, en vez de tablas planas, según lo pedido en CLAUDE.md sección 5.
- **Referencias duplicadas (revisado, 2026-07-28):** se quitaron del HTML público las etiquetas "Entrada repetida en el documento fuente" (eran una nota de control de calidad interna, no contenido para el usuario final — mismo criterio aplicado a las notas de fidelidad de `evaluacion.html`). Boehm (1978) y McCall et al. (1977) aparecían dos veces en el PDF con autor/año/título idénticos (variación mínima de nombre de editorial); al no aportar información nueva, se eliminó la segunda ocurrencia de cada una y el listado de "Referencias" quedó en 12 en vez de 14. Galvis (2000) también aparece dos veces, pero con **títulos distintos** ("Diseño de ambientes de aprendizaje apoyados en TIC..." vs "Modelos de evaluación de recursos educativos digitales"), por lo que podrían ser dos obras reales del mismo autor y año — se conservaron ambas entradas sin fusionarlas ni marcarlas, como dos referencias más de la lista.

## Correcciones técnicas aplicadas
- **Bug de tabs anidados (corregido, 2026-07-28):** en `pages/evaluacion.html` el tablist "Recurso" (Liveworksheets/Kahoot) envuelve, dentro de cada panel, un segundo tablist anidado ("Modelo aplicado": CODA/LORI/BOEHM). `js/tabs.js` buscaba `[role="tab"]` en todos los descendientes, por lo que el tablist externo también capturaba los botones internos y, al hacer clic en LORI o BOEHM, ocultaba el panel completo del recurso (síntoma reportado: "al hacer clic no muestra nada"). CODA no mostraba el problema por ser la pestaña seleccionada por defecto. Se corrigió `initGroup()` en `js/tabs.js` para que cada grupo de tabs solo tome los botones cuyo tablist ancestro más cercano sea el propio grupo (`tab.closest('[role="tablist"]') === group`).

## Riesgos u observaciones (fidelidad al PDF a validar por el docente/usuario)
- **Inconsistencia de grado/área en Kahoot — abierta, pendiente de confirmación:** la Tabla 13 (aplicación del modelo LORI, pág. 30) registra el recurso Kahoot como aplicable "desde primaria hasta la educación superior" en un área "multidisciplinar", mientras que las Tablas 12 (CODA, pág. 27) y 14 (BOEHM, pág. 33) lo registran como "séptimo grado — inglés". Esta discrepancia existe en el documento fuente. **Se decidió NO exponer esta nota en el HTML público** (una nota de control de calidad interna no corresponde a contenido de cara al usuario final del sitio); el seguimiento se lleva únicamente aquí, en STATUS.md. Mientras se confirma, `pages/evaluacion.html` muestra "Séptimo grado — Inglés" (la versión que coincide en 2 de las 3 tablas) como dato de identificación del recurso Kahoot. **Pendiente de que el dueño del documento confirme cuál dato es el correcto**, para entonces sí ajustar la ficha si corresponde.
- **Puntuaciones finales — corregidas por el dueño del documento (2026-07-28):** al verificar contra el PDF original, se confirmó que la Tabla 12 (CODA-Kahoot) tiene su "Puntuación final" impresa correcta (44/50, sin cambios). En las demás tablas, la puntuación final impresa en el PDF no coincidía con la suma real de los criterios individuales (que sí son correctos) y se corrigió en el sitio:
  - Tabla 9 (CODA-Liveworksheets): los 10 criterios individuales son correctos tal como están (suman 41); la puntuación final correcta es **41/50**, no 42/50 como aparecía impreso en el PDF (ya corregido en `pages/evaluacion.html`).
  - Tabla 11 (BOEHM-Liveworksheets): la puntuación final correcta es **33/40** (el sitio mostraba 31/40 por error de transcripción; ya corregido en `pages/evaluacion.html`).
  - Tabla 13 (LORI-Kahoot): la puntuación final correcta es **34/45**, no 44/45 como aparecía impreso en el PDF original y como mostraba el sitio (ya corregido en `pages/evaluacion.html`).
- **Puntuaciones individuales (1–5) de cada criterio — riesgo residual:** los puntajes por criterio en las Tablas 10, 12 y 14 (no verificadas aún por el dueño del documento) se transcribieron visualmente de una cuadrícula de checkmarks embebida como imagen en el PDF y podrían contener algún error puntual de lectura, aunque sus totales ya coinciden con lo impreso (Tabla 10: 39/45 impreso vs. 39 sumado; Tabla 12: 44/50 impreso vs. 42 sumado — ver nota siguiente; Tabla 14: 36/40 impreso vs. 36 sumado). **Pendiente:** la Tabla 12 (CODA-Kahoot) tiene el total confirmado en 44/50 por el dueño del documento, pero la suma de los 10 criterios individuales mostrados en el sitio da 42 — es decir, igual que ocurrió en la Tabla 9, probablemente uno de los criterios individuales de la Tabla 12 está subestimado en 2 puntos. Falta que el dueño del documento confirme cuál(es).
- **Verificación visual en navegador:** no fue posible abrir el sitio en un navegador real dentro de este entorno (sin `chromium-cli`/Playwright disponibles). Se realizó en su lugar una verificación estática exhaustiva (ver sección "Completado"). Se recomienda una revisión visual manual antes de publicar.
