class CheckoutPage {
    fillComment(comment) {
        cy.get('textarea.form-control').type(comment)
    }

    goToPayment() {
        cy.get('a[href="/payment"]').click()
    }

    fillPaymentDetails({ name, number, cvc, month, year }) {
        cy.get('[data-qa="name-on-card"]').type(name)
        cy.get('[data-qa="card-number"]').type(number)
        cy.get('[data-qa="cvc"]').type(cvc)
        cy.get('[data-qa="expiry-month"]').type(month)
        cy.get('[data-qa="expiry-year"]').type(year)
    }

    confirmPayment() {
        cy.get('[data-qa="pay-button"]').click()
    }

    deleteAccount() {
        cy.get('a[href="/delete_account"]').click()
        cy.contains('Account Deleted').should('be.visible')
        cy.get('[data-qa="continue-button"]').click()
    }
}

export default new CheckoutPage()