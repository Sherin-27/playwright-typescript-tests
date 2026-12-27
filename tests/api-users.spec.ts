import { test , expect } from '@playwright/test';
test('GET user 1 returns username Bret' , async({ request }) =>{
    const response = await request.get('https://jsonplaceholder.typicode.com/users/1');

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.username).toBe('Bret');
  expect(body.email).toBe('Sincere@april.biz');
});

