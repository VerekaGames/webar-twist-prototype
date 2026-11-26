import { generateText } from 'ai';

// Load AI_GATEWAY_API_KEY from .env.local (Node 20.12+). The key is never printed.
try {
  process.loadEnvFile('.env.local');
} catch {
  // No .env.local: fall back to variables already set in the shell.
}

async function main() {
  if (!process.env.AI_GATEWAY_API_KEY) {
    console.error('Missing AI_GATEWAY_API_KEY. Add it to .env.local in this folder.');
    process.exit(1);
  }

  const { text } = await generateText({
    model: 'google/gemini-2.5-flash-lite',
    prompt: 'Invent a brand-new holiday and describe its traditions.',
  });

  console.log(text);
}

main().catch((error) => {
  console.error('AI Gateway request failed:', error instanceof Error ? error.message : error);
  process.exit(1);
});
