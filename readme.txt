Proyecto de Automatización con Cypress
--------------------------------------

Este proyecto contiene dos tipos de pruebas automatizadas:

1. Prueba End-to-End (E2E) en la página SauceDemo
2. Pruebas API en el servicio Demoblaze

Estructura del proyecto:
- cypress/e2e/saucedemo_e2e.cy.js
- cypress/e2e/demoblaze_api.cy.js
- cypress/fixtures
- cypress/support
- cypress.config.js

Requisitos:
- Node.js instalado
- Cypress instalado localmente en el proyecto

Instalación:
1. Clonar el repositorio o descargar el ZIP
2. Ejecutar:
   npm install

Ejecución de pruebas:
1. Abrir Cypress:
   npx cypress open
2. Seleccionar E2E Testing
3. Elegir navegador
4. Ejecutar:
   - saucedemo_e2e.cy.js
   - demoblaze_api.cy.js

Descripción de pruebas:

1. Prueba E2E (SauceDemo)
   - Login
   - Agregar productos al carrito
   - Checkout
   - Finalización de compra
   - Validación del mensaje final

2. Pruebas API (Demoblaze)
   - Crear usuario nuevo
   - Intentar crear usuario existente
   - Login correcto
   - Login incorrecto

Notas:
- La API de Demoblaze responde con código 200 incluso en errores.
- Las validaciones se adaptaron para ser compatibles con la respuesta real del servicio.