<section class="hva-meter">
  <h2 class="hva-meter__title">HvA-Meter vandaag</h2>

  <p class="hva-meter__score">
    <output>{average.toLocaleString('nl-NL', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</output>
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