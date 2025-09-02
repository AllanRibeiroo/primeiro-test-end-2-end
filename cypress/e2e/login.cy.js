describe('tela de login', function () {
 
    this.beforeEach(function () {
        cy.visit('http://127.0.0.1:5500')
    })
 
 
    it('login com sucesso', function () {
 
        cy.get('#username').type('admin')
        cy.get('#password').type('admin123')
        cy.get('button').click()
        cy.get('#message').should('contain', 'Login bem-sucedido!')
 
    })
 
it('login com falha', function () {
 
        cy.get('#username').type('admin')
        cy.get('#password').type('senha_errada')
        cy.get('button').click()
        cy.get('#message').should('contain', 'Nome de usuário ou senha incorretos.')
 
    })
})