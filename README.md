# Proyecto de QA Automation & Testing - Automation Exercise

Repositorio para el diseño, ejecución y automatización de pruebas sobre la plataforma **Automation Exercise**, realizado en el marco del Voluntariado Profesional de QA (Teclab).

---

## Estructura del Repositorio

- `01-documentation/`: Informe final (`.docx` / `.pdf`), Historias de Usuario (`US-001` a `US-004`), matriz de casos de prueba (`TC-001` a `TC-006`), registro de bugs (`BUG-01` a `BUG-04`) y evidencias.
- `02-api-testing/`: Colección de pruebas de API en Postman (`AutomationExercise_API.postman_collection.json`) con las validaciones de endpoints y autenticación.
- `03-database-sql/`: Consultas de validación en base de datos (`database_queries.sql`) para trazabilidad de usuarios y registros.
- `tests/` y `playwright.config`: Automatización web con Playwright (`tests/login.spec.js` para `CP-AUTO-01` – `TC-005 / BUG-01`), con navegadores configurados en Chromium, Firefox y Microsoft Edge.
---


## Tecnologías y Herramientas

- **Gestión y Pruebas Manuales:** Trello (Kanban), Excel / Google Sheets, Word / PDF.
- **Pruebas de Backend (API):** Postman.
- **Base de Datos:** Consultas SQL.
- **Automatización Web:** Playwright, JavaScript, Node.js (navegadores configurados: Chromium, Firefox y Microsoft Edge).

---

## Cómo ejecutar la automatización (Playwright)

1. Clonar o descargar el repositorio:

```bash
git clone https://github.com/simonettilopez-maker/qa-portfolio-automation-exercise.git

```

2. Instalar dependencias de Node y navegadores de Playwright:

```bash
npm install
npx playwright install

```

3. Ejecutar las pruebas automatizadas:
```bash
npx playwright test

```

Autoría: Simonetti Josefina López Piña — Prácticas Profesionalizantes / Voluntariado QA (Teclab).