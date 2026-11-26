// Supabase Edge Function: keeps your Anthropic key on the server.
// Deploy:  supabase functions deploy claude-proxy
// Secrets: supabase secrets set ANTHROPIC_API_KEY=sk-ant-...   (optional: CLAUDE_MODEL=claude-sonnet-5-5)

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const { system, messages, max_tokens } = await req.json();
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': Deno.env.get('ANTHROPIC_API_KEY') ?? '',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: Deno.env.get('CLAUDE_MODEL') ?? 'claude-sonnet-5-5',
        max_tokens: Math.min(Number(max_tokens) || 800, 1500),
        system,
        messages,
      }),
    });
    const data = await res.json();
    if (!res.ok) return new Response(JSON.stringify({ error: data }), { status: res.status, headers: { ...cors, 'content-type': 'application/json' } });
    const text = (data.content || []).filter((b: { type: string }) => b.type === 'text').map((b: { text: string }) => b.text).join('');
    return new Response(JSON.stringify({ text }), { headers: { ...cors, 'content-type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500, headers: { ...cors, 'content-type': 'application/json' } });
  }
});
