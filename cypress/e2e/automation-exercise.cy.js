import LoginPage from '../pages/LoginPage'
import SignupPage from '../pages/SignupPage'
import ProductsPage from '../pages/ProductsPage'
import CheckoutPage from '../pages/CheckoutPage'
import userData from '../fixtures/example.json'

describe('Automation Exercise Tests', () => {

    const timestamp = new Date().getTime()
    const email = `qa-testerh-${timestamp}@hotmail.com`
    const email_fix = "qatesterh1@gmail.com"

    beforeEach(() => {
        cy.visit('https://automationexercise.com')
    })

    it('1 - Cadastrar usuário', () => {
        LoginPage.visit()
        SignupPage.signup('QA Tester', email, '123456')
        cy.contains('b', 'Account Created').should('be.visible')
        SignupPage.continueAfterSignup()
        LoginPage.verifyLogin('QA Tester')
    })

    it('2 - Login com usuário correto', () => {
        LoginPage.visit()
        LoginPage.login(email_fix, '123456')
        LoginPage.verifyLogin('QA')
    })

    it('3 - Login com senha incorreta', () => {
        LoginPage.visit()
        LoginPage.login(email, 'wrongpassword')
        cy.get('.login-form > form > p')
          .should('contain.text', 'Your email or password is incorrect!')
    })

    it('4 - Logout', () => {
        LoginPage.visit()
        LoginPage.login(email_fix, '123456')
        cy.get('a[href="/logout"]').click()
        cy.url().should('include', '/login')
    })

    it('5 - Cadastrar usuário com email existente', () => {
        LoginPage.visit()
        SignupPage.trySignup(email_fix, '123456')
        cy.get('.signup-form > form > p')
          .should('contain.text', 'Email Address already exist!')
    })

    it('6 - Enviar formulário de contato com upload', () => {
        cy.get('a[href*="contact"]').click()
        cy.get('[data-qa="name"]').type(userData.name)
        cy.get('[data-qa="email"]').type(userData.email)
        cy.get('[data-qa="subject"]').type(userData.subject)
        cy.get('[data-qa="message"]').type(userData.message)
        cy.get('input[type=file]').selectFile('cypress/fixtures/example.json')
        cy.get('[data-qa="submit-button"]').click()
        cy.get('.status').should('contain.text', 'Success! Your details have been submitted successfully.')
    })

    it('8 - Verificar produtos e detalhes', () => {
        ProductsPage.goToProducts()
        ProductsPage.viewProductDetails(1)
    })

    it('9 - Buscar produto', () => {
        ProductsPage.goToProducts()
        ProductsPage.searchProduct(userData.searchProduct)
    })

    it('10 - Verificar inscrição', () => {
        cy.scrollTo('bottom')
        cy.get('input#susbscribe_email').type(userData.subscribeEmail)
        cy.get('#subscribe').click()
        cy.get('.alert-success.alert')
          .should('contain.text', 'You have been successfully subscribed!')
    })

    it('15 - Checkout com cadastro', () => {
        const timestamp = new Date().getTime()
        const email = `qa-testerh-${timestamp}@hotmail.com`

        LoginPage.visit()
        SignupPage.signup('QA Tester', email, '123456')
        SignupPage.continueAfterSignup()
        ProductsPage.goToProducts()
        ProductsPage.addToCart(1)
        ProductsPage.proceedToCheckout()
        CheckoutPage.fillComment('Teste de checkout')
        CheckoutPage.goToPayment()
        CheckoutPage.fillPaymentDetails({
            name: 'QA Tester',
            number: '4111111111111111',
            cvc: '123',
            month: '12',
            year: '2026'
        })
        CheckoutPage.confirmPayment()
        CheckoutPage.deleteAccount()
    })
})