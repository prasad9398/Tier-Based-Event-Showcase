import { createClient } from '@/lib/supabase';
import { auth } from '@clerk/nextjs/server';
import EventCard from '@/components/EventCard';
import TierUpgradeButton from '@/components/TierUpgradeButton';

export default async function Dashboard() {
  const { userId } = auth();
  if (!userId) return <p>Unauthorized</p>;

  const res = await fetch(`/api/user/${userId}`);
  const user = await res.json();
  const userTier = user.tier || 'free';

  const tierOrder = {
    free: 0,
    silver: 1,
    gold: 2,
    platinum: 3,
  };

  const supabase = createClient();
  const { data: events, error } = await supabase.from('events').select('*');

  if (error) {
    return <p>Error loading events: {error.message}</p>;
  }

  const accessibleEvents = events.filter(
    (event) => tierOrder[event.tier] <= tierOrder[userTier]
  );

  const lockedEvents = events.filter(
    (event) => tierOrder[event.tier] > tierOrder[userTier]
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome, {user.firstName || 'User'}
          </h1>
          <TierUpgradeButton currentTier={userTier} userId={userId} />
        </div>

        <p className="text-lg text-gray-700 mb-6">
          You are on <span className="font-semibold capitalize">{userTier}</span> tier.
        </p>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Your Events</h2>
          {accessibleEvents.length === 0 ? (
            <p className="text-gray-500">No events available at your tier.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {accessibleEvents.map((event) => (
                <EventCard key={event.id} event={event} accessible={true} />
              ))}
            </div>
          )}
        </section>

        {lockedEvents.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Upgrade to Unlock</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lockedEvents.map((event) => (
                <EventCard key={event.id} event={event} accessible={false} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}