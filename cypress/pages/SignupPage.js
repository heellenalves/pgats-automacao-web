class SignupPage {
    trySignup(email, name) {
        cy.get('input[data-qa="signup-name"]').type(name)
        cy.get('input[data-qa="signup-email"]').type(email)
        cy.contains('button', 'Signup').click()
    }
    signup(name, email, password) {
        cy.get('input[data-qa="signup-name"]').type(name)
        cy.get('input[data-qa="signup-email"]').type(email)
        cy.contains('button', 'Signup').click()

        cy.get('input[type=radio]').check('Mrs')
        cy.get('input[data-qa="password"]').type(password, { log: false })
        cy.get('select[data-qa="days"]').select('20')
        cy.get('select[data-qa="months"]').select('August')
        cy.get('select[data-qa="years"]').select('1992')
        cy.get('input#newsletter').check()
        cy.get('input#optin').check()
        cy.get('input#first_name').type('Hellen')
        cy.get('input#last_name').type('Alves')
        cy.get('input#company').type('PGATS')
        cy.get('input#address1').type('Avenida Selenium, n 2004')
        cy.get('select#country').select('Canada')
        cy.get('input#state').type('California')
        cy.get('input#city').type('Los Angeles')
        cy.get('[data-qa="zipcode"]').type('90001')
        cy.get('[data-qa="mobile_number"]').type('111 222 333')
        cy.get('[data-qa="create-account"]').click()
    }

    continueAfterSignup() {
        cy.get('[data-qa="continue-button"]').click()
    }
}

export default new SignupPage()