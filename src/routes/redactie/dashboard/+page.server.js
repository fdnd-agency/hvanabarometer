// Basis-URL van de Directus API
const BASE_URL = "https://fdnd-agency.directus.app/items";

const TYPE_LABELS = {
  "multiple choice": "Meerkeuze",
  rating: "Rapportcijfer",
  "agree disagree": "Eens / oneens",
};

const AUDIENCE_LABELS = {
  students: "Studenten",
  employees: "Medewerkers",
  everyone: "Iedereen",
};

async function getItems(fetch, path) {
  const response = await fetch(`${BASE_URL}/${path}`);

  if (!response.ok) {
    throw new Error(await response.text());
  }

  const { data } = await response.json();
  return data ?? [];
}

async function getResponseCounts(fetch) {
  try {
    const counts = await getItems(fetch, "hvana_responses?aggregate[count]=id&groupBy[]=poll_id");
    return new Map(counts.map((row) => [row.poll_id, Number(row.count.id)]));
  } catch (error) {
    console.error("Fout bij tellen responses:", error);
    return new Map();
  }
}

export async function load({ fetch }) {
  try {
    const [polls, countByPoll] = await Promise.all([
      getItems(
        fetch,
        "hvana_polls?fields=id,slug,title,target_audience,hvana_questions.answer_options" +
          "&deep[hvana_questions][_sort]=position&deep[hvana_questions][_limit]=1" +
          "&sort=-submitted_at&limit=-1",
        ),
      getResponseCounts(fetch),  
    ]);

    const peilingen = polls.map((poll) => ({
      id: poll.id,
      slug: poll.slug,
      vraag: poll.title,
      type: TYPE_LABELS[poll.hvana_questions?.[0]?.answer_options] ?? "–",
      doelgroep: AUDIENCE_LABELS[poll.target_audience?.toLowerCase()] ?? "–",
      totaal: countByPoll.get(poll.id) ?? 0,
    }));

    return { peilingen };
  } catch (error) {
    console.error("Fout bij laden peilingen:", error);
    return { peilingen: [] };
  }
}