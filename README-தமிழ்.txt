SATHYA MUSIC — முதல் கட்ட இணையதளம்

கோப்புகள்: index.html, style.css, app.js, supabase-setup.sql

முக்கிய குறிப்பு:
GitHub + Vercel மட்டும் போதாது. நீங்கள் Upload செய்யும் பாடல்களை நிரந்தரமாக சேமிக்க Database + Audio Storage தேவை. இந்த வடிவமைப்பு Supabase இணைப்புக்குத் தயாராக உள்ளது. Supabase அமைத்த பிறகே Admin Upload மற்றும் பொதுமக்கள் Streaming இயங்கும்.

அடுத்த அமைப்பு படிகள்:
1. Supabase.com-ல் புதிய Project உருவாக்கவும்.
2. Project Settings > API பகுதியில் Project URL மற்றும் anon/public key பெறவும்.
3. app.js-ல் SUPABASE_URL மற்றும் SUPABASE_ANON_KEY இடங்களில் அந்த விவரங்களை இடவும். service_role key-ஐ ஒருபோதும் பயன்படுத்த வேண்டாம்.
4. Supabase SQL Editor-ல் supabase-setup.sql உள்ள SQL-ஐ இயக்கவும்.
5. Authentication > Users பகுதியில் உங்கள் Admin Email/Password கணக்கை உருவாக்கவும்.
6. Storage-ல் 'songs' என்ற பெயரில் bucket உருவாக்கவும். Public read மற்றும் authenticated upload policies அமைக்கவும். Admin upload-ஐ நம்பகமான கணக்குகளுக்கு மட்டும் அனுமதிக்கவும்.
7. index.html, style.css, app.js, supabase-setup.sql ஆகியவற்றை GitHub repository root-ல் upload செய்து Commit செய்யவும்.
8. Vercel தானாக redeploy செய்யும்.

பாதுகாப்பு மற்றும் உரிமம்:
- Admin password அல்லது service_role key-ஐ website கோப்புகளில் எழுத வேண்டாம்.
- பாடல்களை Upload செய்வதற்கான பதிப்புரிமை/விநியோக அனுமதி உங்களிடம் உள்ளதா உறுதி செய்யுங்கள்.
- இலவசமாக கேட்க அனுமதிப்பது copyright-ஐ நீக்காது.
- Storage bandwidth, கோப்பு அளவு மற்றும் traffic-க்கு திட்ட வரம்புகள்/கட்டணங்கள் இருக்கலாம். பொதுமக்களுக்கு வெளியிடும் முன் சரிபார்க்கவும்.

இது முதல் கட்ட UI + Supabase இணைப்பு அடித்தளம். Supabase setup முடிந்ததும் உண்மையான Upload/Streaming செயல்படும்.
