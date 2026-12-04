const SUPABASE_URL = 'https://oojfihmkeujpxtvimexk.supabase.co';
const SUPABASE_KEY = 'sb_publishable_03DfVC1r_7wEQq1KJuExpQ_NDH0ixjd';

async function insertScanResult(data) {
  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/Scan_Results`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        Prefer: 'return=representation'
      },
      body: JSON.stringify(data)
    }
  );

  if (!response.ok) {
    const error = await response.text();
    console.error('Supabase error:', error);
    throw new Error(error);
  }

  return response.json();
}

export async function submitLead({ lead, answers, result }) {
  return insertScanResult({
    Voornaam: lead.voornaam,
    Email: lead.email,
    Bedrijfsnaam: lead.bedrijf,
    Functie: lead.functie,
    Antwoorden: answers,
    Score: result.total,
    Profiel: result.profile,
    Knelpunt: result.bottleneck?.title ?? '',
    Advies: result.firstStep ?? '',
    'Created at': new Date().toISOString()
  });
}

export async function sendResultEmail() {
  return Promise.resolve(true);
}

export async function requestReview() {
  return Promise.resolve(true);
}
