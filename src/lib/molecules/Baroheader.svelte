<script>
  let { average = null, voteCount = 0 } = $props();
</script>

<header class="hva-meter">
  <div class="headertext">
    <h2>HvA-Meter</h2>
    {#if average}
      <data class="score" value={average}>{average.replace(".", ",")}</data>
    {:else}
      <span class="score">*</span>
    {/if}
    <a class="voting" href="/meter-uitslag">
      {voteCount}
      {voteCount === 1 ? "stem" : "stemmen"}
    </a>
    <span class="today">vandaag</span>
  </div>
  <p class="question">Welk cijfer geef jij je dag?</p>
  <button class="vote" command="show-modal" commandfor="popup">Stem ➔</button>
</header>

<style>
  .hva-meter {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    min-height: 3.5rem;
    padding: 0 1rem;
    background: var(--primary-color);
    color: var(--text-on-primary);

    a {
      color: var(--text-on-primary);
    }

    .headertext {
      display: flex;
      align-items: center;
      gap: 0.25rem 0.5rem;
      min-width: 0;
    }

    h2 {
      font-size: 1rem;
      white-space: nowrap;
    }

    .today,
    .question,
    .voting {
      display: none;
    }

    .vote {
      flex-shrink: 0;
      padding: 0.15rem 0.4rem;
      border: none;
      border-radius: 50px;
      background-color: var(--white);
      color: var(--primary-color);
      font-size: 0.8rem;
      font-weight: 800;
      text-transform: uppercase;
      white-space: nowrap;
      cursor: pointer;
      transition: transform 0.2s ease;

      &:hover {
        transform: scale(1.1);
      }

      &:focus-visible {
        outline: 2px solid var(--white);
        outline-offset: 3px;
      }
    }

    .score {
      font-size: 1rem;
      font-weight: 900;
    }

    .voting {
      padding: 0.25rem 0.6rem;
      border: 1.5px solid color-mix(in srgb, var(--white) 80%, transparent);
      border-radius: 50rem;
      font-size: 0.7rem;
      white-space: nowrap;
      transition: background-color 0.2s ease;

      &:hover {
        background-color: color-mix(in srgb, var(--white) 15%, transparent);
      }

      &:focus-visible {
        outline: 2px solid var(--white);
        outline-offset: 3px;
      }
    }

    @media (min-width: 48rem) {
      gap: 1rem;
      padding: 0 2rem;

      h2 {
        font-size: 1.375rem;
      }

      .score {
        font-size: 1.875rem;
      }

      .voting {
        display: inline;
        padding-left: 1rem;
        font-size: 1.0625rem;
      }

      .today {
        display: inline;
      }

      .vote {
        font-size: 1.125rem;
      }
    }

    @media (min-width: 64rem) {
      gap: 1.25rem;
      min-height: 4rem;

      .question {
        display: inline;
        margin-left: auto;
        font-size: 1.125rem;
      }

      .vote {
        margin-left: 1.75rem;
      }
    }
  }
</style>
