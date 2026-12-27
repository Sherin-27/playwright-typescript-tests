import { test , expect } from '@playwright/test';
test ( 'POST creates a new post' ,async ({request}) =>{
    const response = await request.post('https://jsonplaceholder.typicode.com/comments', {
    data: { postId: 1, name: 'Test comment', email: 'tester@example.com',body:'Created by my first POST test' },
  });
  expect(response.status()).toBe(201);

  const body = await response.json();
  expect(body.name).toBe('Test comment');
  expect(body.email).toBe('tester@example.com');
});