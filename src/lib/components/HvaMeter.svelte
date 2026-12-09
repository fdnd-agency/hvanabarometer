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