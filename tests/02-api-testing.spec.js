// tests/02-api-testing.spec.js
// ============================================================
// DEMO: API Testing with Playwright CLI
//
// CLI Commands to run this file:
//   npx playwright test tests/02-api-testing.spec.js
//   npx playwright test --grep @api
//   npx playwright test --grep @api --project=chromium
//
// BENEFIT: Playwright CLI supports tag-based filtering with
// --grep. API tests run without launching a browser, making
// them extremely fast. No Supertest/Axios needed.
// ============================================================

const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://jsonplaceholder.typicode.com';

test.describe('02 - API Testing @api', () => {

    test('GET /posts - should return a list of posts @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/posts`);

        // Status code assertion
        expect(response.status()).toBe(200);

        const posts = await response.json();

        // Array length check
        expect(posts).toHaveLength(100);

        // Schema validation on first item
        const first = posts[0];
        expect(first).toHaveProperty('id');
        expect(first).toHaveProperty('title');
        expect(first).toHaveProperty('body');
        expect(first).toHaveProperty('userId');
    });

    test('GET /posts/1 - should return a single post @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/posts/1`);

        expect(response.status()).toBe(200);

        const post = await response.json();
        expect(post.id).toBe(1);
        expect(typeof post.title).toBe('string');
        expect(post.title.length).toBeGreaterThan(0);
    });

    test('POST /posts - should create a new post @api', async ({ request }) => {
        const newPost = {
            title: 'Playwright CLI is Amazing',
            body: 'It makes API testing incredibly simple.',
            userId: 1,
        };

        const response = await request.post(`${BASE_URL}/posts`, { data: newPost });

        // JSONPlaceholder returns 201 for POSTs
        expect(response.status()).toBe(201);

        const created = await response.json();
        expect(created.title).toBe(newPost.title);
        expect(created.body).toBe(newPost.body);
        // JSONPlaceholder returns id: 101 for new fake posts
        expect(created.id).toBeDefined();
    });

    test('PUT /posts/1 - should update an existing post @api', async ({ request }) => {
        const updatedPost = {
            id: 1,
            title: 'Updated Title via Playwright',
            body: 'Updated body content.',
            userId: 1,
        };

        const response = await request.put(`${BASE_URL}/posts/1`, { data: updatedPost });

        expect(response.status()).toBe(200);

        const result = await response.json();
        expect(result.title).toBe(updatedPost.title);
    });

    test('DELETE /posts/1 - should delete a post @api', async ({ request }) => {
        const response = await request.delete(`${BASE_URL}/posts/1`);

        // 200 with empty body {} on success
        expect(response.status()).toBe(200);
    });

    test('GET /users - should validate user schema @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/users`);
        expect(response.status()).toBe(200);

        const users = await response.json();
        expect(users.length).toBeGreaterThan(0);

        // Deep schema check on first user
        const user = users[0];
        expect(user).toMatchObject({
            id: expect.any(Number),
            name: expect.any(String),
            username: expect.any(String),
            email: expect.any(String),
            address: expect.objectContaining({ city: expect.any(String) }),
        });
    });

    test('GET /posts?userId=1 - should filter posts by query param @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}/posts`, {
            params: { userId: 1 },
        });

        expect(response.status()).toBe(200);

        const posts = await response.json();
        expect(posts.length).toBeGreaterThan(0);
        posts.forEach(post => expect(post.userId).toBe(1));
    });

});
