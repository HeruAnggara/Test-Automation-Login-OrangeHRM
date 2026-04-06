describe('How to Use Intercept in Cypress - Tugas 16', () => {

  beforeEach(() => {
    // Selalu buka web OrangeHRM sebelum mulai test
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  });

  it('TC_001 - Login Sukses', () => {
    // Catatan: Pasang intercept SEBELUM melakukan aksi (klik/ketik)
    // Menangkap proses cek login ke server
    cy.intercept('POST', '**/auth/validate').as('cekLoginValid');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    // Tunggu apinya dipanggil, lalu cek apakah statusnya 302 (Redirect)
    cy.wait('@cekLoginValid').then((hasilIntercept) => {
      expect(hasilIntercept.response.statusCode).to.equal(302);
    });

    // Validasi UI cek masuk ke dashboard
    cy.url().should('include', '/dashboard');
  });


  it('TC_002 - Login Gagal karena Password Salah', () => {
    // Menangkap API yang memunculkan pesan error bahasa
    cy.intercept('GET', '**/core/i18n/messages').as('apiPesanError');

    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('salahpassword123');
    cy.get('button[type="submit"]').click();

    // Cek apakah request yang dikirim itu benar-benar pakai method GET
    cy.wait('@apiPesanError').then((hasilIntercept) => {
      expect(hasilIntercept.request.method).to.equal('GET');
    });

    // Validasi UI cek ada tulisan error
    cy.get('.oxd-alert-content-text').should('contain', 'Invalid credentials');
  });


  it('TC_003 - Klik Lupa Password', () => {
    // Menangkap navigasi ke halaman reset password
    cy.intercept('GET', '**/auth/requestPasswordResetCode').as('halamanReset');

    cy.get('.orangehrm-login-forgot > .oxd-text').click();

    // Pastikan URL di dalam request API-nya beneran mengarah ke "requestPasswordResetCode"
    cy.wait('@halamanReset').then((hasilIntercept) => {
      expect(hasilIntercept.request.url).to.include('requestPasswordResetCode');
    });

    cy.url().should('include', '/auth/requestPasswordResetCode');
  });


  it('TC_004 - Login dengan huruf kecil semua', () => {
    // KITA PERBAIKI: Tangkap API "shortcuts" karena API ini lebih stabil di web demo
    cy.intercept('GET', '**/api/v2/dashboard/shortcuts').as('apiShortcuts');

    cy.get('input[name="username"]').type('admin'); 
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    // Tunggu API kepanggil, lalu kita belajar cek: apakah server mengirimkan data balik?
    cy.wait('@apiShortcuts').then((hasilIntercept) => {
      // Memastikan response body-nya ada isinya (tidak null / kosong)
      expect(hasilIntercept.response.body).to.not.be.null;
    });

    cy.url().should('include', '/dashboard');
  });


  it('TC_005 - Coba masukin kode aneh / SQL Injection', () => {
    // KITA PERBAIKI: Tangkap API login
    cy.intercept('POST', '**/auth/validate').as('cekHeaderLogin');

    cy.get('input[name="username"]').type("' OR 1=1 --");
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    // Daripada repot bongkar body yang ter-encode, kita belajar cek Header!
    cy.wait('@cekHeaderLogin').then((hasilIntercept) => {
      // Memastikan aplikasi ngirim header 'content-type' (wajib ada untuk ngirim form login)
      expect(hasilIntercept.request.headers).to.have.property('content-type');
    });

    cy.get('.oxd-alert-content-text').should('contain', 'Invalid credentials');
  });

});