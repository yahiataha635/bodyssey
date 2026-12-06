/* Bodyssey — where live results are sent.

   Fill in the two values from the Supabase project:
   Dashboard > Project settings > API > Project URL  and  anon public key.

   If they are left empty the game behaves exactly as before: every screen
   works, results queue on the device, and "My results code" is still the way
   to hand scores over. Nothing breaks. */
window.BODYSSEY_SYNC_CONFIG = {
  url: 'https://eskdduzcmpfkfpwmtdbw.supabase.co',
  anonKey: 'sb_publishable_t48JlH6YrB9TSD3ktpNl6w_vJuPtQfP'
};
