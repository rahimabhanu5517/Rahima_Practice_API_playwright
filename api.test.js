const { test, expect, request } = require('@playwright/test');

test.describe('Fake Store API CRUD', () => {
  let apiContext;

  test.beforeAll(async ({ playwright }) => {
    apiContext = await request.newContext({
      baseURL: 'https://fakestoreapi.com',
    });
  });

  test('GET /products - List products', async () => {
    const response = await apiContext.get('/products');
    expect(response.ok()).toBeTruthy();
    const products = await response.json();
    console.log('GET Products:', products.length);
  });

  test('POST /products - Create a product', async () => {
    const newProduct = {
      title: 'Baby Shoes',
      price: 29.99,
      description: 'Super soft baby shoes',
      image: 'https://i.pravatar.cc',
      category: 'kids'
    };
    const response = await apiContext.post('/products', {
      data: newProduct
    });
    expect(response.ok()).toBeTruthy();
    const result = await response.json();
    console.log('POST Product:', result);
  });

  test('PUT /products/7 - Update a product', async () => {
    const updatedData = {
      title: 'Updated Baby Shoes',
      price: 39.99,
    };
    const response = await apiContext.put('/products/7', {
      data: updatedData
    });
    expect(response.ok()).toBeTruthy();
    const result = await response.json();
    console.log('PUT Product:', result);
  });

  test('DELETE /products/7 - Delete a product', async () => {
    const response = await apiContext.delete('/products/7');
    expect(response.ok()).toBeTruthy();
    const result = await response.json();
    console.log('DELETE Product:', result);
  });
});
