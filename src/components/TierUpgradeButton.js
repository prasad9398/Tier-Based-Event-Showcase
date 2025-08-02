'use client';

import { useState } from 'react';

export default function TierUpgradeButton({ currentTier, userId }) {
  const [loading, setLoading] = useState(false);

  const nextTierMap = {
    free: 'silver',
    silver: 'gold',
    gold: 'platinum',
    platinum: 'platinum',
  };

  const nextTier = nextTierMap[currentTier];

  if (currentTier === 'platinum') return null;

  const handleUpgrade = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/upgrade-tier', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, tier: nextTier }),
      });

      if (res.ok) {
        alert(`Upgraded to ${nextTier}! Refresh to see new events.`);
      } else {
        alert('Upgrade failed');
      }
    } catch (err) {
      console.error(err);
      alert('Error upgrading');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleUpgrade}
      disabled={loading}
      className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
    >
      {loading ? 'Upgrading...' : `Upgrade to ${nextTier}`}
    </button>
  );
}