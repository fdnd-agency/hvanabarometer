<script>
import { fade } from 'svelte/transition';
  import "../styles/styleguide.css";
 import { deserialize } from "$app/forms";
    let { formulier } = $props();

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

<section class="popup">
  <div class="popup_inner">
<button
      type="button"
      class="close_button"
      commandfor="popup"
      command="close"
    >
      ➜] Sluiten
    </button>
    <h2>{formulier.titel}</h2>

    <form
      class="HVAmeter-form"
      action="?/formulier"
      onsubmit={verstuurFormulier}
      method="POST"
    >
      {#if formulier.intro}
        <p class="form_intro">{formulier.intro}</p>
      {/if}

      {#each formulier.vragen as vraag (vraag.id)}
        <fieldset>
          <legend>{vraag.titel}</legend>

          {#if vraag.type === "rapportcijfer"}
            {#each { length: 10 }, rating}
              <label>
                <input
                  type="radio"
                  name={`vraag_${vraag.id}`}
                  value={rating + 1}
                  required
                />
                <span>{rating + 1}</span>
              </label>
            {/each}
{:else if vraag.type === "eens-oneens"}
    <div class="choice_options">
        {#each ["Eens", "Oneens"] as optie}
            <label>
                <input
                    type="radio"
                    name={`vraag_${vraag.id}`}
                    value={optie}
                    required={vraag.verplicht ?? false}

                />
                {optie}
            </label>
        {/each}
    </div>

{:else if vraag.type === "meerkeuze"}
    <div class="choice_options">
        {#each vraag.opties ?? [] as optie}
            <label>
                <input
                    type="checkbox"
                    name={`vraag_${vraag.id}`}
                    value={optie}
                    required

                />
                {optie}
            </label>
        {/each}
    </div>

          {:else if vraag.type === "openvraag"}
            <textarea
              class="explanation_field"
              name={`vraag_${vraag.id}`}
              placeholder="Typ je antwoord..."
              required={vraag.verplicht ?? false}
              maxlength="500"
            ></textarea>
          {/if}
        </fieldset>
      {/each}

      <label for="email">
        <span class="hva-email">E-mailadres</span>
        <span class="required_mark">★ verplicht</span>
      </label>

      <input
        id="email"
        class="email_field"
        name="email"
        type="email"
        placeholder="Jouw e-mailadres"
        required
      />

      <button type="submit" class="submit_button">
        Verzend
      </button>

      {#if melding}
        <p class="form_message" transition:fade={{ duration: 300 }}>
          {melding}
        </p>
      {/if}
    </form>
  </div>
</section>


<style>

.popup {
  width: 22rem;
  max-width: 90%;
  margin: auto;
  padding: 0;
  background: transparent;
}

.popup_inner {
  box-sizing: border-box;
  padding: var(--spacing-xl) var(--spacing-s) var(--spacing-m);
  background: var(--background-color);
  color: var(--text);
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
  
.popup h2 {
  margin-bottom: var(--spacing-s);
  transform: rotate(-3deg);
  transform-origin: left center;
  color: var(--text);
}
.form_intro {
  margin-bottom: var(--spacing-m);
  font-size: var(--font-size-small);
}

/*de vragennnnnnn*/
fieldset {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs) 0;
  margin: 0 0 var(--spacing-m);
  padding: 0;
  border: 0;
}

legend {
  width: 100%;
  margin-bottom: var(--spacing-s);
  font-size: var(--font-size-small);
  color: var(--text);
}

fieldset label {
  position: relative;
  flex: 0 0 20%;
  display: flex;
  justify-content: center;
  cursor: pointer;
}

/* Alleen de rapportcijfers verbergen */
fieldset > label input {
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
    background: var(--primary-color);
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

/* Meerkeuze en eens/oneens */
.choice_options input {
       appearance: none;
       width: 1rem;    
       height: 1rem;    
       border: 1.5px solid var(--border-color);    
       border-radius: 50%;   
       cursor: pointer;    
       display: grid;    
       place-content: center;
         
       &:checked {
        background: var(--primary-color);
        border-color: var(--primary-color);

        &::before {
            content: "✓";
            color: white;
        }
    }
    }

.choice_options label {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: var(--spacing-s);
    font-size: var(--font-size-small);
    cursor: pointer;
}

.choice_options input {
    width: 1rem;
    height: 1rem;
    accent-color: var(--primary-color);
}

/* si tekstvelden guys */
.hva-email {
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-small);
}

.explanation_field,
.email_field {
  box-sizing: border-box;
  width: 100%;
  padding: var(--spacing-s);
  border: 2px solid var(--border-color);
  background: var(--background-color);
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

.required_mark {
  margin-left: var(--spacing-xs);
  color: var(--primary-color);
  font-size: 0.7rem;
  font-weight: 600;
}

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

.form_message {
  color: red;
}
</style>