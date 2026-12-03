<script>
    let { responses = [] } = $props();
</script>

<section class="result-section">
    <h2>Alle uitslagen</h2>

    {#each responses as response (response.id)}
        <article class="cards">
            <span>{response.score}</span>
        <div class="tube">
            <p class="line line1">{response.explanation || "Geen toelichting gegeven"}</p>
            <p class="line line2">{response.explanation || "Geen toelichting gegeven"}</p>
            <p class="line line3">{response.explanation || "Geen toelichting gegeven"}</p>
            <p class="line line4">{response.explanation || "Geen toelichting gegeven"}</p>

            </div>

            <time datetime={response.submitted_at}
                >Vandaag {new Date(response.submitted_at).toLocaleString(
                    "nl-NL",
                    {
                        hour: "2-digit",
                        minute: "2-digit",
                    },
                )}</time
            >
        </article>
    {:else}
        <p>Er zijn nog geen uitslagen</p>
    {/each}
</section>

<section class="prompt">
    <h3>Nog geen cijfer gegeven vandaag?</h3>
    <p>Het kost je minder dan een minuut en je blijft anoniem.</p>

    <button command="show-modal" commandfor="popup" class="prompt-button">
        + Hva-meter invullen
    </button>
</section>

<style>
    .result-section {
        margin-top: 50px;
    }
    h2 {
        width: 80%;
        margin-inline: auto;
        margin-bottom: 25px;
        color: var(--text);
    }
    .cards {
        display: grid;
        grid-template-columns: 80px 1fr;
        grid-template-rows: auto auto;
        column-gap: 20px;
        padding-bottom: 18px;
        border-bottom: 1px solid #e5eaf5;
        width: 80%;
        margin-inline: auto;
        margin-bottom: 15px;
    }

    .cards span {
        grid-column: 1;
        grid-row: 1 / 3;
        display: grid;
        place-items: center;
        width: 80px;
        aspect-ratio: 1; /*dan blijft het blokje altijd vierkant ondanks de inhoud*/
        background-color: var(--blue);
        color: var(--white);
        font-weight: bolder;
    }

    .cards p {
        grid-column: 2;
        grid-row: 1;
        margin: 0;
        font-size: 18px;
        color: var(--text);
    }

    .cards time {
        grid-column: 2;
        grid-row: 2;
        margin: 0;
        color: #687ba5;
        font-size: 16px;
        font-weight: 700;
        text-transform: uppercase;
    }

    /* APARTE COMPONENT MAKEN DIT IS DE ONDERKANTSTUK */
    .prompt {
        margin-top: 50px;
        margin-bottom: 20px;
        margin-inline: auto;
        display: grid;
        grid-template-columns: 1fr;
        gap: 12px;
        width: 80%;
        padding: 20px;
        background: var(--background-color);
        border: 1px solid var(--blue);

        @media (min-width: 768px) {
            bottom: 25px;
            grid-template-columns: 1fr auto;
        }
    }

    .prompt h3,
    .prompt p {
        grid-column: 1;
        color: var(--text);
    }

    .prompt p {
        margin-top: 5px;
        color: #52617d;
        font-size: 16px;
    }

    .prompt-button {
        cursor: pointer;
        grid-column: 1;
        grid-row: auto;
        padding: 11px 16px;
        background: var(--blue);
        color: var(--white);
        font-size: 16px;
        align-self: center;
        text-transform: uppercase;
        border: none;
        &:hover {
            background: #063fa8;
        }
        @media (min-width: 768px) {
            grid-column: 2;
            grid-row: 1 / 3;
        }
    }
</style>
