# Tutor IO — Investigación de Operaciones

App web para estudiar los temas de tu examen con un tutor de IA.

## Cómo usar

1. **Abre `index.html`** en tu navegador (doble clic)
2. **Guarda tu API Key** en el panel lateral izquierdo
   - Obtén una gratis en: https://console.anthropic.com
   - Pégala en el campo y presiona "Guardar"
3. **Selecciona un tema** del menú lateral
4. **Elige un modo:**
   - ✏️ Ejercicio — Resuelve problemas y recibe retroalimentación
   - 📖 Explícame — El tutor explica el tema con ejemplos
   - 🃏 Flashcard — Tarjetas de concepto + fórmula
   - 🧮 Formulario — Consulta las fórmulas mientras practicas
5. Presiona **Generar** (o Ctrl+Enter)

## Temas incluidos

- 📦 Inventarios (EOQ, escasez, producción, probabilístico)
- 📊 Análisis de Sensibilidad
- ∂ Programación No Lineal
- ⏱ Líneas de Espera (M/M/1, M/M/k, análisis económico)
- 🔄 Procesos de Markov
- 📐 Administración de Proyectos (PERT/CPM)

## Atajos

- `Ctrl + Enter` — Generar ejercicio / Revisar respuesta

## Archivos

- `index.html` — Estructura de la página
- `style.css` — Estilos y diseño
- `app.js` — Toda la lógica y llamadas a la IA

## Nota sobre la API Key

La API Key se guarda en tu navegador (localStorage).
No se comparte con nadie, solo se usa para llamar a Anthropic directamente desde tu navegador.
