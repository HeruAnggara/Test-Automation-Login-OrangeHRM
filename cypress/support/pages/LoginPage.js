class LoginPage {
  // 1. Kumpulan Selectors
  elements = {
    usernameInput: () => cy.get('input[name="username"]'),
    passwordInput: () => cy.get('input[name="password"]'),
    loginButton: () => cy.get('button[type="submit"]'),
    errorMessage: () => cy.get('.oxd-alert-content-text'),
    requiredMessage: () => cy.get('.oxd-input-group__message'),
    forgotPasswordLink: () => cy.get('.orangehrm-login-forgot > .oxd-text'),
    dashboardHeader: () => cy.get('.oxd-topbar-header-breadcrumb > .oxd-text')
  };

  // 2. Kumpulan Actions (Methods)
  visit() {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  }

  inputUsername(username) {
    this.elements.usernameInput().clear().type(username);
  }

  inputPassword(password) {
    this.elements.passwordInput().clear().type(password);
  }

  clickLogin() {
    this.elements.loginButton().click();
  }

  // Action gabungan untuk mempercepat penulisan test
  login(username, password) {
    if (username) this.inputUsername(username);
    if (password) this.inputPassword(password);
    this.clickLogin();
  }

  clickForgotPassword() {
    this.elements.forgotPasswordLink().click();
  }
}

// Export instance dari class
export default new LoginPage();