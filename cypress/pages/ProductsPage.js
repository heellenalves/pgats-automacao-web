class ProductsPage {
    goToProducts() {
        cy.get('a[href="/products"]').click()
        cy.url().should('include', '/products')
        cy.get('h2.title.text-center').should('have.text', 'All Products')
    }

    searchProduct(productName) {
        cy.get('input#search_product').type(productName)
        cy.get('#submit_search').click()
        cy.get('h2.title.text-center').should('have.text', 'Searched Products')
    }

    viewProductDetails(id) {
        cy.get(`a[href="/product_details/${id}"]`).click()
        cy.url().should('include', '/product_details')
        cy.get('.product-information h2').should('be.visible')
    }

    addToCart(productId) {
        cy.get(`[data-product-id="${productId}"]`).first().click()
        cy.get('p.text-center').contains('Your product has been added to cart.')
        cy.get('.modal-content a[href="/view_cart"]:visible').click()
    }

    proceedToCheckout() {
        cy.get('.btn.btn-default.check_out').click()
    }
}

export default new ProductsPage()