export async function GET() {
  return Response.json({ ping: 'pong', time: Date.now() });
}
