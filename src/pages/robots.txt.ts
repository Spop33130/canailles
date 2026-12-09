// robots.txt généré au build pour qu'il pointe toujours vers le bon
// domaine (celui de `site` dans astro.config.mjs).
//
// Tout le monde est le bienvenu, y compris les robots des moteurs IA
// (OAI-SearchBot, Claude-SearchBot, PerplexityBot, etc.) : un restaurant a
// tout intérêt à être cité quand on demande « où manger à Bègles ».
// Si le client veut un jour refuser l'entraînement des modèles, c'est ici
// qu'on ajoutera GPTBot, ClaudeBot ou Google-Extended, un par un.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const plan = new URL('/sitemap.xml', site).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${plan}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
