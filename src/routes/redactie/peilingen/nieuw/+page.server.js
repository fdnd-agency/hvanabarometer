import { fail } from "@sveltejs/kit";

const BASE_URL = "https://fdnd-agency.directus.app/items";

// Waarde in het formulier → keuze in de dropdown answer_options van hvana_questions
const QUESTION_TYPES = {
  "multiple-choice": "multiple choice",
  grade: "rating",
  agree: "agree disagree",
};

export const actions = {
  default: async ({ request, fetch }) => {
    const formData = await request.formData();
    const title = formData.get("poll-title")?.trim() ?? "";

    if (!title) {
      return fail(400, { error: "Vul een titel in." });
    }

    // De vragen heten question-1-text, question-2-text, ... (zonder JavaScript altijd 5).
    // Lege vragen en lege opties slaan we over.
    const questions = [];

    for (let number = 1; number <= 10; number++) {
      const text = formData.get(`question-${number}-text`)?.trim();
      if (!text) continue;

      const type = QUESTION_TYPES[formData.get(`question-${number}-type`)];
      const options = formData
        .getAll(`question-${number}-option`)
        .map((option) => option.trim())
        .filter((option) => option !== "");

      if (type === "multiple choice" && options.length < 2) {
        return fail(400, { error: `Vraag ${number} is meerkeuze en heeft minstens 2 opties nodig.` });
      }

      questions.push({
        text,
        answer_options: type,
        position: questions.length + 1,
        hvana_answer_options:
          type === "multiple choice"
            ? options.map((option, index) => ({ text: option, position: index + 1 }))
            : [],
      });
    }

    if (questions.length === 0) {
      return fail(400, { error: "Vul minstens één vraag in." });
    }

    try {
      // Alles in één POST: de poll met de vragen erin, en de opties in de vragen
      const response = await fetch(`${BASE_URL}/hvana_polls`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          // De slug moet uniek zijn in Directus, daarom komt er een korte code achter
          slug: `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString(36)}`,
          introduction: formData.get("poll-intro"),
          target_audience: formData.get("audience"),
          status: "published",
          submitted_at: new Date().toISOString(),
          hvana_questions: questions,
        }),
      });

      // Directus reageert, maar met een foutcode
      if (!response.ok) {
        console.error(await response.text());
        return fail(500, { error: "De peiling kon niet worden opgeslagen. Probeer het opnieuw." });
      }
    } catch (fetchError) {
      // Directus is niet bereikbaar ("fetch failed")
      console.error(fetchError);
      return fail(503, {
        error: "Directus is niet bereikbaar. Controleer je internet en probeer het opnieuw.",
      });
    }

    return { success: true, title };
  },
};
