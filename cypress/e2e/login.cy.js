describe('login', () => {
    it('login invalido', () => {
        cy.visit('http://localhost:3000/') //acessar a pagina do teste
        cy.get('#email').type('email@email.com')
        cy.get('#password').type('4DM')
        cy.contains('button','Entrar').click()
        cy.contains('Acesso negado! Tente novamente.')
    })

    it('login valido', () => {
        cy.visit('http://localhost:3000/') //acessar a pagina do teste
        cy.get('#email').type('4DM@gmail.com')
        cy.get('#password').type('4DM')
        cy.contains('button','Entrar').click()
        //cy.contains('Acesso negado! Tente novamente.')
    })

    it('blank', () => {
        cy.visit('http://localhost:3000/') //acessar a pagina do teste
        cy.get('#email')
        //cy.contains('Ei, não esqueça de digitar seu email!')
        cy.get('#password')
        //cy.contains('Você precisa de uma senha para entrar! 🔒')
        cy.contains('button','Entrar').click()
    })

})
