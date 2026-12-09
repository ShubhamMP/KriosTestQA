const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://typicode.com';

test.describe('JSONPlaceholder REST API Validation', () => {
  test('GET /posts/1 should return 200 and valid post structure', async ({ request }) => {
    const response = await request.get(`${BASE_URL}/posts/1`);

    expect(response).toBeOK();
    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toMatchObject({
      id: 1,
      userId: expect.any(Number),
      title: expect.any(String),
      body: expect.any(String),
    });
    expect(body.title.trim().length).toBeGreaterThan(0);
  });

  test('POST /posts should create a new post and return submitted values', async ({ request }) => {
    const payload = {
      title: 'Playwright API Testing',
      body: 'Validating REST POST endpoint with JSONPlaceholder',
      userId: 1,
    };

    const response = await request.post(`${BASE_URL}/posts`, {
      data: payload,
    });

    expect(response).toBeOK();
    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body).toMatchObject({
      ...payload,
      id: expect.any(Number),
    });
  });
});
