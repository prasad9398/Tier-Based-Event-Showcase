import { auth } from '@clerk/nextjs/server';

export async function GET(request, { params }) {
  const { userId } = params;
  const { userId: authUserId } = auth();

  if (!authUserId || authUserId !== userId) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const user = await fetch(
      `https://api.clerk.dev/v1/users/${userId}`,
      {
        headers: { Authorization: `Bearer ${process.env.CLERK_SECRET_KEY}` },
      }
    ).then(res => res.json());

    return new Response(
      JSON.stringify({
        tier: user.public_metadata.tier || 'free',
        firstName: user.first_name,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}