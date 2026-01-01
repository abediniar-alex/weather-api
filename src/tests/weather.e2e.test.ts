import request from 'supertest';
import {app} from '../app';
import {getAuthToken} from './helpers/auth.helper';

describe('Weather API (E2E)', () => {
    let token: string;

    beforeAll(async () => {
        token = await getAuthToken();
        expect(token).toBeDefined();
    });

    describe('Authentication', () => {
        it('rejects unauthenticated weather creation', async () => {
            const res = await request(app)
                .post('/weather')
                .send({
                    cityName: 'London',
                    country: 'UK',
                });

            expect(res.status).toBe(401);
            expect(res.body.message).toMatch(/unauthorized/i);
        });
    });

    describe('CRUD operations', () => {
        it('creates a weather record (authenticated)', async () => {
            const res = await request(app)
                .post('/weather')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    cityName: 'London',
                    country: 'UK',
                });

            expect(res.status).toBe(201);
            expect(res.body).toEqual(
                expect.objectContaining({
                    id: expect.any(String),
                    cityName: 'London',
                    country: 'UK',
                    temperature: expect.any(Number),
                    humidity: expect.any(Number),
                    windSpeed: expect.any(Number),
                    description: expect.any(String),
                }),
            );
        });

        it('retrieves all weather records', async () => {
            const res = await request(app).get('/weather');

            expect(res.status).toBe(200);
            expect(Array.isArray(res.body)).toBe(true);
            expect(res.body.length).toBeGreaterThan(0);
        });

        it('retrieves weather by ID', async () => {
            const createRes = await request(app)
                .post('/weather')
                .set('Authorization', `Bearer ${token}`)
                .send({ cityName: 'Paris', country: 'FR' });

            expect(createRes.status).toBe(201);
            const id = createRes.body.id;

            const getRes = await request(app).get(`/weather/${id}`);

            expect(getRes.status).toBe(200);
            expect(getRes.body.id).toBe(id);
        });

        it('updates a weather record (authenticated)', async () => {
            const createRes = await request(app)
                .post('/weather')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    cityName: 'Berlin',
                    country: 'DE',
                });

            expect(createRes.status).toBe(201);
            const id = createRes.body.id;

            const updateRes = await request(app)
                .put(`/weather/${id}`)
                .set('Authorization', `Bearer ${token}`)
                .send({
                    description: 'updated description',
                });

            expect(updateRes.status).toBe(200);
            expect(updateRes.body.description).toBe('updated description');
        });

        it('deletes a weather record (authenticated)', async () => {
            const createRes = await request(app)
                .post('/weather')
                .set('Authorization', `Bearer ${token}`)
                .send({ cityName: 'Tokyo', country: 'JP' });

            expect(createRes.status).toBe(201);
            const id = createRes.body.id;

            const deleteRes = await request(app)
                .delete(`/weather/${id}`)
                .set('Authorization', `Bearer ${token}`);

            expect(deleteRes.status).toBe(204);
        });

        it('returns 404 for deleted weather record', async () => {
            const createRes = await request(app)
                .post('/weather')
                .set('Authorization', `Bearer ${token}`)
                .send({ cityName: 'Sydney', country: 'AU' });

            expect(createRes.status).toBe(201);
            const id = createRes.body.id;

            await request(app)
                .delete(`/weather/${id}`)
                .set('Authorization', `Bearer ${token}`)
                .expect(204);

            const getRes = await request(app).get(`/weather/${id}`);

            expect(getRes.status).toBe(404);
        });
    });
});