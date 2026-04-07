import loginPage from '../support/pages/LoginPage';

describe('OrangeHRM Login Feature Automation - POM Approach', () => {
  let testData;

  // Memuat data dari file fixtures sebelum semua test dijalankan
  before(() => {
    cy.fixture('loginData').then((data) => {
      testData = data;
    });
  });

  beforeEach(() => {
    // Memanggil method visit dari LoginPage sebelum tiap test case
    loginPage.visit();
  });

  it('TC_001 - Harus berhasil login dengan data valid (Positive)', () => {
    loginPage.login(testData.validUser.username, testData.validUser.password);

    // Validasi Dashboard
    cy.url().should('include', '/dashboard');
    loginPage.elements.dashboardHeader().should('contain', 'Dashboard');
  });

  it('TC_002 - Harus gagal login dengan password salah (Negative)', () => {
    loginPage.login(testData.invalidPassword.username, testData.invalidPassword.password);

    // Validasi Error Message
    loginPage.elements.errorMessage().should('contain', testData.messages.invalidCredentials);
  });

  it('TC_003 - Harus gagal login dengan username salah (Negative)', () => {
    loginPage.login(testData.invalidUsername.username, testData.invalidUsername.password);

    // Validasi Error Message
    loginPage.elements.errorMessage().should('contain', testData.messages.invalidCredentials);
  });

  it('TC_004 - Harus memunculkan pesan error saat field dikosongkan (Negative)', () => {
    // Langsung klik tanpa input data
    loginPage.clickLogin();

    // Validasi Required Message
    loginPage.elements.requiredMessage()
      .should('have.length', 2)
      .and('contain', testData.messages.required);
  });

  it('TC_005 - Mengarahkan ke halaman Reset Password saat klik Lupa Password (Positive)', () => {
    loginPage.clickForgotPassword();

    // Validasi URL
    cy.url().should('include', '/auth/requestPasswordResetCode');
  });

  it('TC_006 - Harus gagal login karena password Case Sensitive (Negative)', () => {
    loginPage.login(testData.caseSensitiveUser.username, testData.caseSensitiveUser.password);

    // Validasi Error Message
    loginPage.elements.errorMessage().should('contain', testData.messages.invalidCredentials);
  });

  it('TC_007 - Karakter pada field password harus disamarkan (UI/UX)', () => {
    loginPage.inputPassword(testData.validUser.password);

    // Validasi masking (atribut type)
    loginPage.elements.passwordInput().should('have.attr', 'type', 'password');
  });

  it('TC_008 - Username bersifat Case Insensitive, harus bisa login (Positive/Edge Case)', () => {
    loginPage.login(testData.caseInsensitiveUser.username, testData.caseInsensitiveUser.password);

    // Validasi Dashboard (Sesuai dengan actual result sistem)
    cy.url().should('include', '/dashboard');
  });

  it('TC_009 - Harus menolak input karakter ilegal SQL Injection (Security)', () => {
    loginPage.login(testData.sqlInjectionUser.username, testData.sqlInjectionUser.password);

    // Validasi Error Message
    loginPage.elements.errorMessage().should('contain', testData.messages.invalidCredentials);
  });
});