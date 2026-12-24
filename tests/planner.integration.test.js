import request from 'supertest';
import app from '../server.js';
import { buildDemoRoadmap, inspectDemoMessage } from '../src/utils/demoPlanner.js';

describe('Offline welfare demo (never contacts providers)', () => {
  it('labels the API as a demo with providers and authentication disabled', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'healthy', mode: 'offline-demo', authentication: false, providers: false });
    expect(res.headers['cache-control']).toBe('no-store');
  });
  it.each([{}, {prompt: ''}, {prompt: {}}, {prompt: 'a'.repeat(2001)}])('rejects invalid planner payloads', async body => {
    const res = await request(app).post('/api/ai/planner').send(body);
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });
  it('returns a real catalog match, explicitly non-authoritative, without reflecting user data', async () => {
    const res = await request(app).post('/api/ai/planner').send({
      prompt: 'I want to build my first house', user: {saathiId: 'TEST-IDENTITY', family: [{name: 'TEST-PRIVATE-NAME'}]}
    });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.reply.candidateSchemeIds).toEqual(['pm-awas']);
    expect(res.body.reply.text).toContain('PM Awas Yojana');
    expect(res.body.reply.text).toContain('not an eligibility decision');
    expect(res.body.reply.text).toContain('https://pmaymis.gov.in');
    expect(res.text).not.toContain('TEST-IDENTITY');
    expect(res.text).not.toContain('TEST-PRIVATE-NAME');
  });
  it('supports Hindi catalog matches and does not assume other state eligibility', () => {
    expect(buildDemoRoadmap('मुझे घर बनाना है', 'hi', 'Rajasthan').candidateSchemeIds).toEqual(['pm-awas', 'mukhya-awas']);
    expect(buildDemoRoadmap('I want a house', 'en', 'Madhya Pradesh').candidateSchemeIds).toEqual(['pm-awas']);
    expect(buildDemoRoadmap('I need a pension').candidateSchemeIds).toEqual([]);
    expect(buildDemoRoadmap('I study engineering').candidateSchemeIds).toContain('scholarship');
  });
  it('reports no catalog match without inventing a scheme', () => {
    const reply = buildDemoRoadmap('xyz abc foo', 'bad-language');
    expect(reply.candidateSchemeIds).toEqual([]);
    expect(reply.detectedLang).toBe('en');
    expect(reply.text).toContain('No matching scheme');
  });
  it('flags text patterns without declaring any message safe or calculating a probability', async () => {
    const warning = inspectDemoMessage('URGENT: pay now and share your OTP');
    expect(warning.indicators.length).toBeGreaterThanOrEqual(2);
    expect(warning).not.toHaveProperty('riskScore');
    expect(warning.reason).toContain('not proof of fraud');
    const res = await request(app).post('/api/ai/scam-scan').send({message: 'hello'});
    expect(res.status).toBe(200);
    expect(res.body.data.category).toBe('unverified');
    expect(res.body.data.reason).toContain('does not establish safety');
  });
  it.each(['send-otp', 'verify-otp', 'login', 'register', 'recover', 'saathi-lookup', 'check-number'])('disables account endpoint %s', async route => {
    const body = { phoneNumber: 'TEST-PHONE', otp: '123456', password: 'TEST-PASSWORD' };
    const res = await request(app).post('/api/auth/' + route).send(body);
    expect(res.status).toBe(503);
    expect(res.body.success).toBe(false);
    expect(res.text).not.toContain('TEST-PASSWORD');
  });
  it('cannot return mock identity verification', async () => {
    const res = await request(app).get('/api/auth/verify/TEST-IDENTITY');
    expect(res.status).toBe(503);
    expect(res.body.success).toBe(false);
  });
  it.each(['stt', 'tts'])('disables speech endpoint %s', async route => {
    const res = await request(app).post('/api/ai/' + route).send({text: 'test'});
    expect(res.status).toBe(503);
  });
  it.each(['test-gemini','test-mem0','test-gnani','test-alchemyst'])('removes public diagnostic endpoint %s', async route => {
    const res = await request(app).post('/api/ai/' + route).send({});
    expect(res.status).toBe(404);
  });
  it('rejects malformed JSON without echoing submitted content', async () => {
    const res = await request(app).post('/api/ai/planner').set('Content-Type', 'application/json').send('{"prompt":"TEST-SECRET"');
    expect(res.status).toBe(400);
    expect(res.text).not.toContain('TEST-SECRET');
    expect(res.body.message).toBe('Invalid request body.');
  });
  it('rejects oversized request bodies without echoing them', async () => {
    const res = await request(app).post('/api/ai/planner').send({ prompt: 'x'.repeat(17000) });
    expect(res.status).toBe(413);
    expect(res.body.message).toBe('Request too large.');
  });
});
