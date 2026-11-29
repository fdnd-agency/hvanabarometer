<script>
import { fade } from 'svelte/transition';
  import "../styles/styleguide.css";
 import { deserialize } from "$app/forms";

 let melding = $state ("");
  async function verstuurFormulier(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const button = event.submitter;

    if (button.disabled) return;

    melding = ""; 
    button.classList.remove("opgeslagen", "error");
    button.classList.add("laden");
    button.disabled = true;
    button.textContent = "Verzenden...";

    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: new URLSearchParams(formData),
      });

      const result = deserialize(await response.text());
     if (result.type === "failure") {
  melding = result.data.error;

  button.classList.remove("laden");
  button.classList.add("error");

  if (result.data.alGestemd) {
    button.disabled = true;
    button.textContent = "Al gestemd vandaag";
  } else {
    button.disabled = false;
    button.textContent = "Verzend";
  }

  return;
}
      button.classList.remove("laden");
      button.classList.add("opgeslagen");
      button.textContent = "Verzonden ✔";

      setTimeout(() => {
        const popup = document.querySelector("#popup");
        popup.close();
      }, 1000);
    } catch (error) {
      melding = "Er ging iets mis bij het versturen";

      button.classList.remove("laden");
      button.classList.add("error");
      button.disabled = false;
      button.textContent = "Opnieuw proberen";

      console.error("Fout bij verzenden:", error);
    }
  }
</script>

<dialog class="popup" id="popup">
  <div class="popup_inner" transition:fade={{ duration: 300 }}>
    <button
      type="button"
      class="close_button"
      commandfor="popup"
      command="close"
    >
      ➜] Sluiten
    </button>

    <h2>Geef je cijfer aan de HvA</h2>

    <form
      class="HVAmeter-form"
      action="?/hvameter"
      onsubmit={verstuurFormulier}
      method="POST"
    >
      <fieldset>
        <legend>
          Hoe voel je je vandaag over de HvA? Geef een cijfer van 1 tot 10 en
          licht toe waarom je dit cijfer kiest.
        </legend>

        {#each { length: 10 }, rating}
          <label>
            <input
              type="radio"
              name="rating"
              value={rating + 1}
              required={rating == 0}
            />
            <span>{rating + 1}</span>
          </label>
        {/each}
      </fieldset>

      <label for="toelichting" class="explanation_label">
        Waarom geef je de HvA vandaag dit cijfer?</label
      >
      <textarea
        id="toelichting"
        class="explanation_field"
        name="toelichting"
        maxlength="500"
        placeholder="Vertel kort waarom je voor dit cijfer hebt gekozen..."
      ></textarea>

      <label for="email">
        <span class="hva-email">HvA e-mailadres </span>
        <span class="required_mark">★ verplicht</span>
      </label>
      <input
        id="email"
        class="email_field"
        name="email"
        type="email"
        autocomplete="email"
        placeholder="Jouw HvA e-mailadres"
        pattern="[^@\s]+@(student\.)?hva\.nl"
        title="Gebruik je HvA e-mailadres (...@hva.nl)"
        required
      />
      <button type="submit" class="submit_button">Verzend</button>
      {#if melding}
      <p class="form_message" aria-live="polite"  transition:fade={{ duration: 300 }}>
  {melding}
</p>
{/if}
    </form>
  </div>
</dialog>

<style>
  /* -- popup -- */
  .popup {
    width: 22rem;
    max-width: 90%;
    margin: auto;
    padding: 0;
    border: 0;
    background: transparent;
    overflow: visible;
  }

  .popup::backdrop {
    background-color: hsla(0, 0%, 0%, 0.5);
  }

  .popup_inner {
    position: relative;
    box-sizing: border-box;
    max-height: 95vh;
    overflow: auto;
    padding: var(--spacing-xl) var(--spacing-s) var(--spacing-m);
    background: var(--background-color);
    color: var(--text-color-dark);
    border: 2px solid var(--text-color-dark);
    border-radius: 1rem;
    font-family: "Montserrat", sans-serif;
  }

  .close_button {
    position: absolute;
    top: var(--spacing-s);
    left: var(--spacing-s);
    padding: 0;
    border: 0;
    background: none;
    color: var(--text);
    font-weight: var(--font-weight-bold);
    cursor: pointer;
  }

  /* -- titel -- */
  .popup h2 {
    margin-bottom: var(--spacing-s);
    transform: rotate(-3deg);
    transform-origin: left center;
    color: var(--text);
  }

  /* -- formulier -- */
  .vote_form {
    display: flex;
    flex-direction: column;
  }

  fieldset {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-xs) 0;
    margin: 0 0 var(--spacing-s);
    padding: 0;
    border: 0;
  }

  legend {
    margin-bottom: var(--spacing-s);
    font-size: var(--font-size-small);
    color: var(--text);
  }

  fieldset label {
    position: relative;
    flex: 0 0 20%; /*verdeling van de cijfers  */
    display: flex;
    justify-content: center;
    cursor: pointer;
    color: var(--text);
  }

  /* radio verbergen maar wel toegankelijk houden */
  fieldset input {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
  }

  fieldset span {
    display: grid;
    place-items: center;
    width: 2.5rem;
    height: 2.5rem;
    border: 2px solid var(--border-color);
    border-radius: 50%;
    background: var(--background-color);
    font-weight: 600;

    &:hover {
      background-color: var(--primary-color);
      color: var(--text-color-light);
    }
  }

  fieldset input:checked + span {
    background: var(--primary-color);
    border-color: var(--primary-color);
    color: var(--text-color-light);
  }

  fieldset input:focus-visible + span {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }

  /* -- labels -- */
  .explanation_label,
  .hva-email {
    font-weight: var(--font-weight-bold);
    font-size: var(--font-size-small);
    color: var(--text);
  }

  .explanation_label {
    margin-bottom: var(--spacing-xs);
  }

  .required_mark {
    margin-left: var(--spacing-xs);
    color: var(--primary-color);
    font-size: 0.7rem;
    font-weight: 600;
  }

  /* -- velden -- */
  .explanation_field,
  .email_field {
    width: 100%;
    border: 2px solid var(--border-color);
    background-color: var(--background-color);
    color: var(--text);
    border-radius: 0.5rem;
    font: inherit;
    font-size: var(--font-size-small);
  }

  .explanation_field {
    min-height: 6rem;
    margin-bottom: var(--spacing-s);
    resize: vertical;
  }

  .email_field {
    margin-top: var(--spacing-xs);
  }

  /* -- knop -- */
  .submit_button {
    margin-top: var(--spacing-m);
    padding: var(--spacing-s);
    border: 0;
    border-radius: var(--border-radius);
    background: var(--primary-color);
    color: var(--text-color-light);
    font-weight: var(--font-weight-bold);
    cursor: pointer;

    &:hover {
      background-color: darkblue;
    }
  }
  button:disabled {
  cursor: not-allowed;
  pointer-events: none;
  opacity: 0.6;
}
 .form_message{
color:red;
  }
</style>
