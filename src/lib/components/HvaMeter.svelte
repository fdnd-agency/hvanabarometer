<script>
  // Korte tekst per cijfer voor in de tooltip
  const labels = {
    1: 'heel slecht',
    2: 'slecht',
    3: 'niet zo goed',
    4: 'matig',
    5: 'gaat wel',
    6: 'oké',
    7: 'best goed!',
    8: 'goed!',
    9: 'heel goed!',
    10: 'top!'
  };

  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  let score = $state(null);
</script>

<form class="meter">
  <fieldset class="meter__fieldset">
    <legend class="meter__question">Hoe voel je je deze week op de HvA?</legend>

    <div class="meter__scale">
      {#each numbers as number}
        <label class="meter__option">
          <input class="meter__input" type="radio" name="score" value={number} bind:group={score} />
          {number}
        </label>
      {/each}
    </div>

    <output class="meter__tooltip">{#if score}{score} · {labels[score]}{/if}</output>
  </fieldset>

  <button class="meter__submit">Verstuur</button>
</form>

<style>
.meter {
  display: grid;
  gap: var(--spacing-m);
  max-inline-size: var(--content-width);
  margin-inline: auto;
  padding: var(--spacing-l) var(--spacing-s);
  background-color: rgb(240, 226, 236);
}

.meter__question {
  font-family: var(--font-heading);
  font-size: var(--font-size-h3);
  margin-block-end: var(--spacing-xl);
}

.meter__scale {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: var(--spacing-xl) var(--spacing-xs);
}

@media (min-width: 40rem) {
  .meter__scale {
    grid-template-columns: repeat(10, 1fr);
    gap: var(--spacing-xs);
  }
}

.meter__option {
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  min-inline-size: var(--target-size);
  border: var(--border-thick);
  border-radius: 50%;
  cursor: pointer;
}

.meter__option:has(:checked) {
  background: var(--primary-color);
  border-color: var(--primary-color);
  color: var(--text-on-primary);
  anchor-name: --chosen-score;
}

.meter__option:has(:focus-visible) {
  outline: 3px solid var(--primary-color);
  outline-offset: 3px;
}

.meter__input {
  position: absolute;
  opacity: 0;
  inline-size: 1px;
  block-size: 1px;
}

.meter__tooltip {
  display: block;
  inline-size: fit-content;
  padding: var(--spacing-xs) var(--spacing-s);
  border-radius: 2rem;
  background: var(--pink);
  color: var(--black);
  font-family: var(--font-heading);
  text-box: trim-both cap alphabetic;
}

.meter__tooltip:empty {
  display: none;
}

.meter__submit {
  justify-self: start;
  min-block-size: var(--target-size);
  padding: var(--spacing-xs) var(--spacing-m);
  border: 0;
  border-radius: 2rem;
  background: var(--primary-color);
  color: var(--text-on-primary);
  font-weight: var(--font-weight-bold);
  cursor: pointer;
}

@supports (anchor-name: --chosen-score) {
  .meter__tooltip {
    position: absolute;
    position-anchor: --chosen-score;
    position-area: top;
    justify-self: anchor-center;
    position-try-fallbacks: flip-block;
    min-inline-size: calc(anchor-size(width) * 2);
    margin-block-end: 0.75rem;
    text-align: center;
  }

  @supports (clip-path: shape(from 0% 0%, line to 100% 0%)) {
    .meter__tooltip::after {
        content: "";
        position: absolute;
        inset-block-start: 100%;
        inset-inline-start: 50%;
        translate: -50% -1px;
        inline-size: 1rem;
        block-size: 0.6rem;
        background: inherit;
        clip-path: shape(from 0% 0%, line to 100% 0%, line to 50% 100%, close);
    }
  }
}

.meter__option:hover {
  border-color: var(--primary-color);
}

@media (prefers-reduced-motion: no-preference) {
  .meter__option {
    transition: scale 0.15s;
  }

  .meter__option:hover {
    scale: 1.08;
  }

  .meter__tooltip {
    animation: pop 0.35s cubic-bezier(0.35, 1.55, 0.65, 1);
  }
}

@keyframes pop {
  from {
    scale: 0.4;
    opacity: 0;
  }
}
</style>