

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
                    type="checkbox"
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
