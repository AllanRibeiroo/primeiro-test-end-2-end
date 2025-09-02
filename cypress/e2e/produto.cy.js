describe("Produto", () => {
    beforeEach(() => {
        cy.visit("http://127.0.0.1:5500/produto.html")
    })

    it("Adicionar produto ao carrinho", () => {
        cy.get("#nome").type("Xbox Series X")
        cy.get("#descricao").type("O console mais pica atualmente")
        cy.get("#categoria").type("VideoGame")

        cy.get("button").click()
        cy.get("#mensagem").should("contain", "Produto cadastrado com sucesso")
    })
});