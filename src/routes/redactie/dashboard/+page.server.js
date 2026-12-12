import { fail } from "@sveltejs/kit";

// Basis-URL van de Directus API
const BASE_URL = "https://fdnd-agency.directus.app/items";

const TYPE_LABELS = {
  MULTIPLE_CHOICE: "Meerkeuze",
  RATING: "Rapportcijfer",
  AGREE_DISAGREE: "Eens / oneens",
  OPEN_ENDED: "Open vraag",
};

const AUDIENCE_LABELS = {
  STUDENTS: "Studenten",
  EMPLOYEES: "Medewerkers",
  EVERYONE: "Iedereen",
};

// Haalt items uit een Directus-collectie op
async function getItems(fetch, path) {
  const response = await fetch(`${BASE_URL}/${path}`);

  if (!response.ok) {
    throw new Error(await response.text());
  }

  const { data } = await response.json();
  return data ?? [];
}

export async function load({ fetch }) {
  try {
    const [polls, questions, counts] = await Promise.all([
      getItems(fetch, "hvana_polls?fields=id,slug,title,target_audience&sort=-submitted_at&limit=-1"),
      getItems(fetch, "hvana_questions?fields=poll_id,type&sort=position&limit=-1"),
      getItems(fetch, "hvana_responses?aggregate[count]=id&groupBy[]=poll_id"),
    ]);

    // Type van de eerste vraag per peiling
    const typeByPoll = new Map();
    for (const { poll_id, type } of questions) {
      if (!typeByPoll.has(poll_id)) typeByPoll.set(poll_id, type);
    }

    // Aantal responses per peiling
    const countByPoll = new Map(counts.map((row) => [row.poll_id, Number(row.count.id)]));

    const peilingen = polls.map((poll) => ({
      id: poll.id,
      slug: poll.slug,
      vraag: poll.title,
      type: TYPE_LABELS[typeByPoll.get(poll.id)] ?? "–",
      doelgroep: AUDIENCE_LABELS[poll.target_audience] ?? "–",
      totaal: countByPoll.get(poll.id) ?? 0,
    }));

    return { peilingen };
  } catch (error) {
    // Directus onbereikbaar of foutcode: lege lijst in plaats van een 500-pagina
    console.error("Fout bij laden peilingen:", error);
    return { peilingen: [] };
  }
}

export const actions = {
  verwijder: async ({ request, fetch }) => {
    const formData = await request.formData();
    const id = formData.get("id")?.toString();

    // validatie met id 
    if (!id) {
      return fail(400, { error: "Geen peiling gekozen." });
    }

    try {
      const response = await fetch(
        `${BASE_URL}/hvana_polls/${encodeURIComponent(id)}`,
        { method: "DELETE" },
      );

      // Directus reageert met een foutcode
      if (!response.ok) {
        console.error(await response.text());
        return fail(500, { error: "Kon de peiling niet verwijderen." });
      }

      return { success: true };
    } catch (error) {
      // Als Directus onbereikbaar is
      console.error("Fout bij verwijderen peiling:", error);
      return fail(500, {
        error: "De server is tijdelijk niet bereikbaar. Probeer het later opnieuw.",
      });
    }
  },
};