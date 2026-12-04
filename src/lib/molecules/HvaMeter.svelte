<script>
    let { votes = [] } = $props();

    import { onMount } from 'svelte';
    import gsap from 'gsap';

    // kleuren voor de balletjes
    const colors = [
        '#d93a2b', '#e85a2c', '#f07a2e', '#f59a33', '#f7bb3a',
        '#e3d046', '#9bcb5a', '#4fb784', '#2fc0d6', '#e6f7ff'
    ];

    let allVotes = $state([...votes]);
    let chosenGrade = $state(null);
    let hasVoted = $state(false);

    //de stemmen berekenen
    let average = $derived(calculateAverage(allVotes));

    function calculateAverage(list) {
    if (list.length === 0) return 0;

    let total = 0;
    for (let vote of list) {
      total += vote;
    }
    return total / list.length;
    }

    // Het getal dat op het scherm staat. Begint op 0 en telt op naar het gemiddelde.
    let shownAverage = $state(0);

    // GSAP animeert dit object. shownAverage neemt elke frame het nieuwe getal over.
    const counter = { value: 0 };

    function animateAverage(newAverage) {
    // Wil iemand geen beweging? Dan meteen het eindgetal tonen.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        shownAverage = newAverage;
        return;
    }

    gsap.to(counter, {
        value: newAverage,
        duration: 1.5,
        ease: 'power2.out',
        overwrite: true,
        onUpdate: () => {
        shownAverage = counter.value;
        }
    });
    }

    // Als het component op de pagina staat: tel op van 0 naar het gemiddelde.
    onMount(() => {
    animateAverage(average);

    // Opruimen als je de pagina verlaat.
    return () => gsap.killTweensOf(counter);
});

    function vote(event) {
        event.preventDefault();
        allVotes.push(Number(chosenGrade));
        hasVoted = true;
        animateAverage(average); 
    }
</script>

<section class="hva-meter">
  <h2 class="hva-meter__title">HvA-Meter vandaag</h2>

  <p class="hva-meter__score">
    <output>{shownAverage.toLocaleString('nl-NL', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</output>
    <span class="hva-meter__count">{allVotes.length} stemmen</span>
  </p>

  {#if hasVoted}
    <p class="hva-meter__thanks">Bedankt! Jij gaf je dag een {chosenGrade}.</p>
  {:else}
    <form class="hva-meter__form" onsubmit={vote}>
      <fieldset class="hva-meter__grades">
        <legend class="hva-meter__question">Welk cijfer geef jij je dag?</legend>

        {#each colors as color, index}
          <label class="hva-meter__grade" style="--marble-color: {color}">
            <input type="radio" name="grade" value={index + 1} bind:group={chosenGrade} required />
            {index + 1}
          </label>
        {/each}
      </fieldset>

      <button class="hva-meter__button" type="submit">Gooi je knikker erin</button>
    </form>
  {/if}

  <!-- voor de pot -->
  <div class="hva-meter__jar">
    {#each allVotes as grade}
      <span class="hva-meter__marble" style="--marble-color: {colors[grade - 1]}"></span>
    {/each}
  </div>
</section>

<style>
  .hva-meter {
  display: grid;
  grid-template-columns: 1fr;
  grid-template-areas:
    'title'
    'score'
    'form'
    'jar';
  gap: var(--spacing-s);
  padding: var(--spacing-m) var(--spacing-l);
  background: var(--blue);
  color: var(--white);

  @media (min-width: 60rem) {
    grid-template-columns: 1fr 1fr;
    grid-template-areas:
      'title jar'
      'score jar'
      'form jar';
    align-items: start;
  }
}

/* Titel */
.hva-meter__title {
  grid-area: title;
  margin: 0;
  font-size: var(--font-size-small);
  letter-spacing: var(--letter-spacing-caps);
  text-transform: uppercase;
}

/* Gemiddelde en aantal stemmen */
.hva-meter__score {
  grid-area: score;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: var(--spacing-s);
  margin: 0;

  output {
    font-size: clamp(3rem, 6vw, 4.5rem);
    font-weight: var(--font-weight-bold);
    line-height: 0.85;
  }
}

.hva-meter__count {
  padding: var(--spacing-xs) var(--spacing-s);
  border: 2px solid var(--white);
  border-radius: 999px;
  font-weight: var(--font-weight-bold);
}

/* Formulier en bedankbericht */
.hva-meter__form,
.hva-meter__thanks {
  grid-area: form;
}

.hva-meter__thanks {
  font-size: 1.25rem;
  font-weight: var(--font-weight-bold);
}

/* Cijfers */
.hva-meter__grades {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-s);
  border: none;
  padding:0;
}

.hva-meter__question {
  margin-bottom: var(--spacing-xs);
  font-weight: var(--font-weight-bold);
}

.hva-meter__grade {
  display: grid;
  place-items: center;
  width: var(--target-size);
  aspect-ratio: 1;
  border: 2px solid var(--white);
  border-radius: 50%;
  font-weight: var(--font-weight-bold);
  cursor: pointer;

  input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
  }

  &:has(input:checked) {
    background: var(--marble-color);
    color: var(--black);
  }

  &:has(input:focus-visible) {
    outline: 3px solid var(--white);
    outline-offset: 3px;
  }
}

/* Stemknop */
.hva-meter__button {
  min-height: var(--target-size);
  padding: 0 var(--spacing-m);
  font: inherit;
  font-weight: var(--font-weight-bold);
  border: none;
  border-radius: 999px;
  background: var(--white);
  color: var(--blue);
  font-weight: var(--font-weight-bold);
  cursor: pointer;

  &:focus-visible {
    outline: 3px solid var(--white);
    outline-offset: 3px;
  }
}

/* Pot met knikkers */
.hva-meter__jar {
  grid-area: jar;
  justify-self: center;
  display: flex;
  flex-wrap: wrap-reverse;
  align-content: flex-start;
  justify-content: center;
  gap: 2px;
  width: min(100%, 16rem);
  height: 16rem;
  padding: var(--spacing-s);
  box-sizing: border-box;
  background: rgb(255 255 255 / 12%);
  border: 3px solid rgb(255 255 255 / 80%);
  border-top: none;
  border-radius: var(--border-radius-l) var(--border-radius-l) 4rem 4rem;
}

/* Individuele knikkers */
.hva-meter__marble {
  width: 1.5rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(
    circle at 34% 30%,
    var(--white) 0 9%,
    var(--marble-color) 34% 70%,
    rgb(0 0 0 / 25%) 100%
  );
}
</style>