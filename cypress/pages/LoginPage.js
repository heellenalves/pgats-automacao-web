class LoginPage {
    visit() {
        cy.visit('https://automationexercise.com/login')
    }

    login(email, password) {
        cy.get('input[data-qa="login-email"]').type(email)
        cy.get('input[data-qa="login-password"]').type(password)
        cy.contains('button', 'Login').click()
    }

    verifyLogin(username) {
        cy.get('i.fa-user').parent().should('contain', username)
        cy.get('a[href="/logout"]').should('be.visible')
    }
}

export default new LoginPage()