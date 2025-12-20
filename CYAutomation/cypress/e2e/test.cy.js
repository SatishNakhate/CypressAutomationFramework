/// <reference types="cypress" />
describe('First test', () => {
  it('passes', () => {
    cy.visit('https://www.amazon.com/')
    cy.get('#nav-logo-sprites').should('be.visible')
    cy.get('#nav-logo-sprites').click()
    cy.get('#nav-link-accountList-nav-line-1').should('be.visible')
    cy.get('#nav-link-accountList-nav-line-1').trigger('mouseover')
    cy.contains('Start here.').first().click()
    // cy.get('body').then(($body) => {
    //   if($body.find('.nav-link nav-item').first().length>0){
    //     cy.get('.nav-link nav-item').first().click()
    //   }else if($body.contains('Start here.').first().length>0){
    //       cy.contains('Start here.').first().click()
    //   }
    // })
    
  })
})