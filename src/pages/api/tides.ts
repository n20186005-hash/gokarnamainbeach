import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = () =>
  new Response('Forecast endpoint retired', {
    status: 410,
    headers: { 'Cache-Control': 'no-store' },
  });
