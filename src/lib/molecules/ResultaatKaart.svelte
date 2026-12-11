<script>
    let { responses = [] } = $props();
</script>

<section class="result-section">
    <h2>Alle uitslagen</h2>

    {#each responses as response (response.id)}
        <article class="cards">
            <span class="score">{response.score}</span>
            <p class="explanation">{response.explanation || "Geen toelichting gegeven"}</p>
            <time class="submitted" datetime={response.submitted_at}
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

/* scrollinggg animation*/
@supports (animation-timeline: view()) {
    .cards {
        animation: card-entry linear both;
        animation-timeline: view();
        animation-range: entry 0% cover 30%;
    }
}

@keyframes card-entry {
    from {
        opacity: 0;
        translate: 0 80px;
    }

    to {
        opacity: 1;
        translate: 0 0;
    }
}



/* kaart raare draai effect*/
.cards:hover .score {
    animation: score-crazy 1s ease-in-out infinite;
}

.cards:hover .explanation {
    animation: text-crazy 1.4s ease-in-out infinite;
}

.cards:hover .submitted {
    animation: time-crazy 1.2s ease-in-out infinite;
}

@keyframes score-crazy {
    0%, 100% {
        scale: 1;
        rotate: 0deg;
    }

    30% {
        scale: 1.3;
        rotate: -10deg;
    }

    60% {
        scale: 0.85;
        rotate: 10deg;
    }
}

@keyframes text-crazy {
    0%, 100% {
        transform: skewX(0deg) scaleX(1);
    }

    30% {
        transform: skewX(-5deg) scaleX(1.04);
    }

    60% {
        transform: skewX(5deg) scaleX(0.96);
    }
}

@keyframes time-crazy {
    0%, 100% {
        transform: rotate(0deg);
    }

    50% {
        transform: rotate(-3deg) translateX(5px);
    }
}

/* geeft versschillende vertragingen*/
@supports (animation-delay: calc(sibling-index() * 1ms)) {
    .cards:hover .score,
    .cards:hover .explanation,
    .cards:hover .submitted {
        animation-delay: calc((sibling-index() - 1) * 100ms);
    }
}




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
