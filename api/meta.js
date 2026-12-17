// Vercel Serverless Function to serve dynamic OpenGraph and WhatsApp preview tags
// for social media crawlers (WhatsApp, Facebook, Twitter, Telegram, LinkedIn, etc.)

export default function handler(req, res) {
  // Extract path and query
  const rawUrl = req.headers['x-forwarded-uri'] || req.url || '';
  const parsedUrl = new URL(rawUrl, 'https://utsavpatra.uddiptatech.com');
  const pathParts = parsedUrl.pathname.split('/').filter(Boolean);
  const slug = (pathParts[0] || req.query.slug || '').toLowerCase();
  
  // Extract guest personalization if present
  const guestName = parsedUrl.searchParams.get('to') || 
                    parsedUrl.searchParams.get('guest') || 
                    (req.query && (req.query.to || req.query.guest)) || 
                    '';

  const baseUrl = 'https://utsavpatra.uddiptatech.com';
  const targetUrl = `${baseUrl}${parsedUrl.pathname}${parsedUrl.search}`;

  // Dedicated event registry — add fresh demo/client slugs here
  const events = {};

  let pageTitle = 'UtsavPatra | Cultural Digital Wedding & Celebration Invitations';
  let pageDesc = 'Bespoke interactive wedding and cultural invitations with 1-tap Google Maps, real-time WhatsApp RSVP, personalized guest links, and direct UPI Shagun. Ready in 24 hours.';
  let pageImage = `${baseUrl}/images/og-cover.jpg`;
  let robotsContent = 'index, follow';

  if (slug === 'tryout' || slug === 'create-demo') {
    pageTitle = 'Free Live Digital Invitation Preview Maker | UtsavPatra';
    pageDesc = 'Create a free personalized cultural digital wedding, Annaprashan, or birthday invitation preview in 60 seconds and share on WhatsApp.';
  } else if (slug === 'host-dashboard' || slug === 'dashboard') {
    pageTitle = 'Host Management Portal & Live RSVP Tracker | UtsavPatra';
    pageDesc = 'Track guest link opens, regional feast headcounts, and WhatsApp RSVP confirmations in one organizer dashboard.';
  } else if (slug === 'preview') {
    pageTitle = 'Live Trial Invitation Preview | UtsavPatra';
    pageDesc = '24-hour personalized invitation draft preview on UtsavPatra.';
    robotsContent = 'noindex, nofollow';
  }

  const eventData = events[slug];

  if (eventData) {
    if (guestName) {
      pageTitle = `${guestName}'s Invitation • ${eventData.title}`;
      pageDesc = `Namaste ${guestName}! You are warmly invited to grace the ${eventData.category} on ${eventData.date} at ${eventData.venue}. Tap to open your personalized invitation card and view venue directions.`;
    } else {
      pageTitle = eventData.title;
      pageDesc = `Cordially inviting you and your family to celebrate on ${eventData.date} at ${eventData.venue}. ${eventData.summary}`;
    }
    pageImage = eventData.image;
  }

  // Escape HTML entities to prevent injection
  const escapeHtml = (str) =>
    str.replace(/&/g, '&amp;')
       .replace(/</g, '&lt;')
       .replace(/>/g, '&gt;')
       .replace(/"/g, '&quot;')
       .replace(/'/g, '&#039;');

  const safeTitle = escapeHtml(pageTitle);
  const safeDesc = escapeHtml(pageDesc);
  const safeImage = escapeHtml(pageImage);
  const safeTargetUrl = escapeHtml(targetUrl);
  const safeCanonicalUrl = escapeHtml(`${baseUrl}${parsedUrl.pathname}`);

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${safeTitle}</title>
  <meta name="description" content="${safeDesc}">
  <meta name="robots" content="${robotsContent}">
  <link rel="canonical" href="${safeCanonicalUrl}">
  
  <!-- OpenGraph / WhatsApp Link Preview Tags -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="UtsavPatra by Uddipta Tech Solutions">
  <meta property="og:title" content="${safeTitle}">
  <meta property="og:description" content="${safeDesc}">
  <meta property="og:image" content="${safeImage}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:url" content="${safeTargetUrl}">
  <meta property="og:locale" content="en_IN">
  
  <!-- Twitter Card Tags -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${safeTitle}">
  <meta name="twitter:description" content="${safeDesc}">
  <meta name="twitter:image" content="${safeImage}">
</head>
<body style="font-family: serif; text-align: center; padding: 40px; background: #FFFDF9; color: #8B181B;">
  <h1>${safeTitle}</h1>
  <p>${safeDesc}</p>
  <p><a href="${safeTargetUrl}" style="color: #8B181B; font-weight: bold; font-size: 18px;">Open UtsavPatra Invitation &rarr;</a></p>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate');
  return res.status(200).send(html);
}
