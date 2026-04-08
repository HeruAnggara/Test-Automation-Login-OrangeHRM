describe('API Automation Testing menggunakan Cypress - Reqres.in', () => {
  const baseUrl = 'https://api.escuelajs.co/api/v1/categories';
  let idCategory;

  it('1. GET - List Categories', () => {
    // Mengambil daftar pengguna pada halaman 2
    cy.request('GET', `${baseUrl}`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an('array');
    });
  });

  it('2. GET - Get a single category by ID', () => {
    // Mengambil data satu pengguna spesifik
    cy.request('GET', `${baseUrl}/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.id).to.eq(1);
      expect(response.body).to.have.property('name');
    });
  });

  it('3. POST - Create New Category', () => {
    // Membuat data pengguna baru
    cy.request('POST', `${baseUrl}/`, {
      name: 'New Category Name 2',
      image: 'https://example.com/image.jpg'
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('name', 'New Category Name 2');
      expect(response.body).to.have.property('image', 'https://example.com/image.jpg');
      expect(response.body).to.have.property('id');
      idCategory = response.body.id;
    });
  });

  it('4. PUT - Update Category (Full Update)', () => {
    // Memperbarui seluruh data pengguna
    cy.request('PUT', `${baseUrl}/${idCategory}`, {
      name: 'Updated Category Name 2',
      image: 'https://example.com/image2.jpg'
    }).then((response) => {
      expect(response.status).to.eq(200);
    });
  });

  it('5. DELETE - Delete Category', () => {
    // Menghapus data pengguna
    cy.request('DELETE', `${baseUrl}/${idCategory}`).then((response) => {
      // Kode 204 berarti "No Content", yang merupakan standar sukses untuk method DELETE
      expect(response.status).to.eq(200);
    });
  });

  it('6. Get - Get a single category by slug', () => {
    // Mengambil data satu pengguna spesifik berdasarkan slug
    cy.request('GET', `${baseUrl}/slug/furniture`).then((response) => {
      expect(response.status).to.eq(200);
    });
  });

  it('7. Get - Get all products by category ID', () => {
    // Mengambil semua produk berdasarkan ID kategori
    cy.request('GET', `${baseUrl}/1/products`).then((response) => {
      expect(response.status).to.eq(200);
    });
  });
});