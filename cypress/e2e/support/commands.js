Cypress.Commands.add('login', (email, password) => {
    cy.visit('http://localhost:3000/') //acessar a pagina do teste
    cy.get('#email').type(email)
    cy.get('#password').type(password)
    cy.contains('button','Entrar').click()
    cy.contains('Acesso negado! Tente novamente.')
    cy.contains('Dashboard').should('be.visible')
})