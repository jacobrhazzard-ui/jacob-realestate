// Website leads -> Follow Up Boss (requires FUB_API_KEY env var)
// Website lead intake: sends each form submission to Follow Up Boss (as an
// event, so FUB creates/updates the contact and fires automations) and keeps
// the original Formspree email notification as a backup.
//
// Requires the Vercel environment variable FUB_API_KEY (Follow Up Boss →
// Admin → API). Without it, leads still go to Formspree by email.

const FORMSPREE = {
  seller: 'https://formspree.io/f/xgvzprll',
  buyer: 'https://formspree.io/f/xnnzoeen',
};

function splitName(full = '') {
  const parts = full.trim().split(/\s+/);
  return { firstName: parts[0] || '', lastName: parts.slice(1).join(' ') };
}

function buildEvent(kind, d) {
  const names = d.firstName || d.lastName
    ? { firstName: d.firstName || '', lastName: d.lastName || '' }
    : splitName(d.name);
  const person = {
    ...names,
    emails: d.email ? [{ value: d.email }] : [],
    phones: d.phone ? [{ value: d.phone }] : [],
    tags: kind === 'seller' ? ['Seller Lead', 'Website - Home Value'] : kind === 'newsletter' ? ['Newsletter - Market Notes', 'Website - Newsletter'] : ['Buyer Lead', 'Website - Buyer Inquiry'],
  };
  const lines = Object.entries(d)
    .filter(([k, v]) => v && !['firstName', 'lastName', 'name', 'email', 'phone', 'kind'].includes(k))
    .map(([k, v]) => `${k}: ${v}`);
  // Ad landing pages (/lp/...): tag the lead and, when it came from a
  // Facebook/Instagram ad (utm_source or fbclid), use that as the FUB lead source.
  const fromMetaAd = Boolean(d.fbclid) || /facebook|instagram|^fb$|^ig$|meta/i.test(d.utm_source || '');
  if (d.lp) {
    person.tags.push('Seller Landing Page');
    if (fromMetaAd) person.tags.push('Facebook/IG Ad');
  }
  const event = {
    source: d.lp && fromMetaAd ? 'Facebook/Instagram Ad' : 'jacobhazzardrealestate.com',
    system: 'JH Website',
    type: kind === 'seller' ? 'Seller Inquiry' : kind === 'newsletter' ? 'Registration' : 'General Inquiry',
    message: lines.join('\n'),
    description: d.lp ? `Home value request from seller landing page (${d.lp})` : kind === 'seller' ? 'Home value request from website' : kind === 'newsletter' ? 'Signed up for weekly market notes on the website' : 'Buyer inquiry from website',
    person,
  };
  if (kind === 'seller' && d.address) {
    event.property = { street: d.address, city: d.city || '', state: 'CA', code: d.zipCode || '' };
  }
  return event;
}

export async function POST(req) {
  let data;
  try {
    data = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'bad request' }, { status: 400 });
  }
  const kind = ['buyer', 'newsletter'].includes(data.kind) ? data.kind : 'seller';
  const results = {};

  const key = process.env.FUB_API_KEY;
  if (key) {
    try {
      const r = await fetch('https://api.followupboss.com/v1/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Basic ' + Buffer.from(key + ':').toString('base64'),
          'X-System': 'JH-Website',
        },
        body: JSON.stringify(buildEvent(kind, data)),
      });
      results.fub = r.status;
    } catch (e) {
      results.fub = 'error';
    }
  }

  try {
    const r = await fetch(FORMSPREE[kind === 'newsletter' ? 'buyer' : kind], {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, _subject: kind === 'seller' ? (data.lp ? 'New Seller Lead - Ad Landing Page' : 'New Home Value Request') : kind === 'newsletter' ? 'New Market Notes Subscriber' : 'New Home Buyer Inquiry' }),
    });
    results.formspree = r.status;
  } catch (e) {
    results.formspree = 'error';
  }

  const ok = (results.fub >= 200 && results.fub < 300) || (results.formspree >= 200 && results.formspree < 300);
  return Response.json({ ok, results }, { status: ok ? 200 : 502 });
}
