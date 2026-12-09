const { test, expect } = require('@playwright/test');

const GRAPHQL_ENDPOINT = 'https://countries.trevorblades.com/graphql';

test.describe('Countries GraphQL API Validation', () => {
  const countryQuery = `
    query GetCountry($code: ID!) {
      country(code: $code) {
        name
        capital
      }
    }
  `;

  test('should return country name and capital for valid country code IN', async ({ request }) => {
    const response = await request.post(GRAPHQL_ENDPOINT, {
      data: {
        query: countryQuery,
        variables: { code: 'IN' }
      }
    });

    await expect(response).toBeOK();

    const body = await response.json();

    expect(body.errors).toBeUndefined();
    expect(body.data.country).toEqual({
      name: 'India',
      capital: 'New Delhi'
    });
  });

  test('should return null for an invalid country code', async ({ request }) => {
    const response = await request.post(GRAPHQL_ENDPOINT, {
      data: {
        query: countryQuery,
        variables: { code: 'INVALID_CODE' }
      }
    });

    await expect(response).toBeOK();

    const body = await response.json();

    expect(body.errors).toBeUndefined();
    expect(body.data.country).toBeNull();
  });
});
