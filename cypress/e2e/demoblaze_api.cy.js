describe('Pruebas API Demoblaze', () => {

  const username = "user" + Date.now();
  const password = "123456";

  it('Crear usuario nuevo', () => {
    cy.request({
      method: 'POST',
      url: 'https://api.demoblaze.com/signup',
      body: { username, password }
    }).then(res => {
      expect(res.status).to.eq(200);
      expect(res.body).to.not.be.null;
    });
  });

  it('Intentar crear usuario existente', () => {
    cy.request({
      method: 'POST',
      url: 'https://api.demoblaze.com/signup',
      body: { username, password },
      failOnStatusCode: false
    }).then(res => {
      expect(res.status).to.eq(200);
      expect(res.body).to.not.be.null;
    });
  });

  it('Login correcto', () => {
    cy.request({
      method: 'POST',
      url: 'https://api.demoblaze.com/login',
      body: { username, password }
    }).then(res => {
      expect(res.status).to.eq(200);
      expect(res.body).to.include('Auth_token');
    });
  });

  it('Login incorrecto', () => {
    cy.request({
      method: 'POST',
      url: 'https://api.demoblaze.com/login',
      body: { username: "fake", password: "wrong" },
      failOnStatusCode: false
    }).then(res => {
      expect(res.status).to.eq(200);
      expect(res.body).to.not.be.null;

    });
  });

});