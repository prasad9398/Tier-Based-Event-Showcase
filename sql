CREATE OR REPLACE FUNCTION get_user_tier()
RETURNS user_tier AS $$
DECLARE
  user_tier user_tier;
BEGIN
  user_tier := COALESCE(
    NULLIF(current_setting('request.jwt.claim.public.tier', true), '')::user_tier,
    'free'::user_tier
  );
  RETURN user_tier;
END;
$$ LANGUAGE plpgsql STABLE;