<script>
    let { average = null, voteCount = 0 } = $props();

    const formattedAverage = $derived(
        average === null
            ? "*"
            : average.toLocaleString("nl-NL", {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
              }),
    );
</script>

<svelte:head>
    <title>HvA-Meter</title>
</svelte:head>

<section>
    <div class="inner">
        <p class="label">Barometer</p>

        <h1>Hoe ervaren studenten de HvA vandaag?</h1>

        <p class="intro">
            Elke dag geven HvA-studenten anoniem een cijfer aan hun dag op de
            hogeschool. Hieronder alle uitslagen op een rij.
        </p>

        <p class="score">
            <strong class="number">{formattedAverage}</strong>
            <span class="score-info">
                gemiddeld cijfer · {voteCount}
                {voteCount === 1 ? "reactie" : "reacties"}
            </span>
        </p>
    </div>
</section>

<style>
    section {
        background: var(--primary-color);
        color: var(--text-color-light);
        padding-bottom: var(--spacing-l);
        padding-top: var(--spacing-xl);

        /* Ruimte voor de doorzichtige header, die alleen met ondersteuning over de hero ligt */
        @media (prefers-reduced-motion: no-preference) {
            @supports (animation-timeline: scroll()) {
                padding-top: calc(var(--spacing-xl) + var(--header-height));
            }
        }
    }

    .inner {
        display: grid;
        width: 80%;
        margin-inline: auto;

        @media (min-width: 740px) {
            grid-template-columns: 1fr auto;
            column-gap: var(--spacing-xl);
            align-items: center;
        }
    }

    .label,
    .score-info {
        font-family: "U8 Bold web", sans-serif;
        font-size: var(--font-size-small);
        font-weight: var(--font-weight-bold);
    }

    .label {
        text-transform: uppercase;
        margin: 0;
    }

    h1 {
        max-width: 500px;
        margin: var(--spacing-xs) 0 var(--spacing-s);

        @media (min-width: 740px) {
            font-size: 45px;
        }
    }

    .intro {
        max-width: 500px;
        font-size: var(--font-size-small);
    }

    .score {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-top: var(--spacing-l);

        @media (min-width: 740px) {
            grid-column: 2;
            grid-row: 1 / 4;
            margin-top: 0;
        }
    }

    .number {
        font-family: "U8 Bold web", sans-serif;
        font-weight: var(--font-weight-bold);
        font-size: 80px;
        line-height: 1.2;

        @media (min-width: 740px) {
            font-size: 100px;
        }
    }
</style>
