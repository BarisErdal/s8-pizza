describe('Pizza Order Form', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.contains('ACIKTIM').click();
  });

  it('İsim alanına metin girilebiliyor mu?', () => {
    cy.get('[data-cy="name-input"]').type('Ali');
    cy.get('[data-cy="name-input"]').should('have.value', 'Ali');
  });

  it('Birden fazla malzeme secebiliyor mu?', () => {
    cy.get('[data-cy^="topping-"]').eq(0).check();
    cy.get('[data-cy^="topping-"]').eq(1).check();
    cy.get('[data-cy^="topping-"]').eq(2).check();
    cy.get('[data-cy^="topping-"]').eq(3).check();

    cy.get('[data-cy^="topping-"]:checked').should('have.length', 4);
  });

  it('Form reqres.in sitesine gönderilebiliyor mu?', () => {
    cy.intercept('POST', 'https://reqres.in/api/pizza', {
      statusCode: 201,
      body: {
        id: 'mock-order-id',
        createdAt: '2026-02-27T12:00:00.000Z',
      },
    }).as('createOrder');

    cy.get('[data-cy="name-input"]').type('Ali Veli');
    cy.get('[data-cy="size-orta"]').check();
    cy.get('[data-cy="hamur-select"]').select('Normal');

    cy.get('[data-cy^="topping-"]').eq(0).check();
    cy.get('[data-cy^="topping-"]').eq(1).check();
    cy.get('[data-cy^="topping-"]').eq(2).check();
    cy.get('[data-cy^="topping-"]').eq(3).check();

    cy.get('[data-cy="note-textarea"]').type('Az pismis olsun');
    cy.get('[data-cy="submit-order"]').should('not.be.disabled').click();

    cy.wait('@createOrder').its('request.body').should('include', {
      isim: 'Ali Veli',
      boyut: 'orta',
      hamur: 'Normal',
      ozel: 'Az pismis olsun',
    });

    cy.url().should('include', '/ordered');
  });
});
