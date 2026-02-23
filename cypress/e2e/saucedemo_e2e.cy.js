describe('Flujo de compra en SauceDemo', () => {

  it('Compra completa con dos productos', () => {

    cy.visit('https://www.saucedemo.com/');

    // Login
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    // Agregar dos productos
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // Ir al carrito
    cy.get('.shopping_cart_link').click();

    // Checkout
    cy.get('[data-test="checkout"]').click();

    // Formulario
    cy.get('[data-test="firstName"]').type('Cecilia');
    cy.get('[data-test="lastName"]').type('Galarza');
    cy.get('[data-test="postalCode"]').type('170902');
    cy.get('[data-test="continue"]').click();

    // Finalizar compra
    cy.get('[data-test="finish"]').click();

    // Validación final
    cy.contains('Thank you for your order!').should('be.visible');
    
  });

});