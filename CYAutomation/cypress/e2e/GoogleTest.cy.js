/// <reference types="cypress" />

describe('login functionality ', ()=>{

    beforeEach('run the google command', ()=>{
          cy.visit('https://www.amazon.com/')
           
        
    })
    it('user shuld be amazon page ', ()=>{
      cy.contains('amazon').should('be.visible')
      //cy.title().should('include','ama')
      const ele = $body.find('[data-action-type="DISMISS"]')
      cy.get('body').then(($body)=>{
        if(ele.length>0){
            cy.wrap('ele').click()
        }else{
            cy.wrap('[data-action-type="DISMISS"]').should('not.be.visible')
        }
      })
      
        // Assert is it visible
      
      cy.get('#twotabsearchtextbox').should('be.visible').click()
      cy.get('#twotabsearchtextbox').type('iphone').type('{enter}')
      
    })

    it('on the amazon login page', ()=> {
    cy.contains('amazon').should('be.visible')
    cy.get('body').then(($body)=>{
        if($body.find('#nav-signin-tooltip').length>0){
            cy.wrap('.nav-action-inner').first().click()
        }
        else{
            cy.wrap('#nav-link-accountList-nav-line-1').click()
        }
    })

     })
})