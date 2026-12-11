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

      <h1 class="surreal">
    <span class="word">
        <span>H</span><span>o</span><span>e</span>
    </span>
    <span class="word">
        <span>e</span><span>r</span><span>v</span><span>a</span><span>r</span><span>e</span><span>n</span>
    </span>
    <span class="word">
        <span>s</span><span>t</span><span>u</span><span>d</span><span>e</span><span>n</span><span>t</span><span>e</span><span>n</span>
    </span>
    <span class="word">
        <span>d</span><span>e</span>
    </span>
    <span class="word">
        <span>H</span><span>v</span><span>A</span>
    </span>
    <span class="word">
        <span>v</span><span>a</span><span>n</span><span>d</span><span>a</span><span>a</span><span>g</span><span>?</span>
    </span>
</h1>
<p class="intro">
    <span class="word">
        <span>E</span><span>l</span><span>k</span><span>e</span>
    </span>
    <span class="word">
        <span>d</span><span>a</span><span>g</span>
    </span>
    <span class="word">
        <span>g</span><span>e</span><span>v</span><span>e</span><span>n</span>
    </span>
    <span class="word">
        <span>H</span><span>v</span><span>A</span><span>-</span><span>s</span><span>t</span><span>u</span><span>d</span><span>e</span><span>n</span><span>t</span><span>e</span><span>n</span>
    </span>
    <span class="word">
        <span>a</span><span>n</span><span>o</span><span>n</span><span>i</span><span>e</span><span>m</span>
    </span>
    <span class="word">
        <span>een</span>
    </span>
    <span class="word">
        <span>c</span><span>i</span><span>j</span><span>f</span><span>e</span><span>r</span>
    </span>
    <span class="word">
        <span>a</span><span>a</span><span>n</span>
    </span>
    <span class="word">
        <span>h</span><span>u</span><span>n</span>
    </span>
    <span class="word">
        <span>d</span><span>a</span><span>g</span>
    </span>
    <span class="word">
        <span>op</span>
    </span>
    <span class="word">
        <span>d</span><span>e</span>
    </span>
    <span class="word">
        <span>h</span><span>o</span><span>g</span><span>e</span><span>s</span><span>c</span><span>h</span><span>o</span><span>o</span><span>l</span><span>.</span>
    </span>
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
.surreal span {
    display: inline-block;
    animation: snake 1.8s ease-in-out infinite;
    animation-delay: calc(sibling-index() * -180ms);
}

@keyframes snake {
    0%, 100% {
        transform: translateY(0) rotate(0);
    }

    50% {
        transform: translateY(-10px) rotate(8deg);
    }
}

.surreal:hover span {
    animation-name: snake-hover;
    animation-duration: 0.7s;
}

@keyframes snake-hover {
    0%, 100% {
        transform: translateY(0) rotate(0) scale(1);
    }

    50% {
        transform: translateY(-15px) rotate(10deg) scale(1.2);
    }
}

@media (prefers-reduced-motion: reduce) {
    .surreal span {
        animation: none;
    }
}
.intro .word {
    display: inline-block;
    white-space: nowrap;
}

.intro .word span {
    display: inline-block;
}

.intro:hover .word span {
    animation: wavy-font 0.7s ease-in-out infinite alternate;
    animation-delay: calc(sibling-index() * -70ms);
}

@keyframes wavy-font {
    0% {
        transform: skewY(-15deg) scaleY(0.8);
    }

    50% {
        transform: skewY(0) scaleY(2);
    }

    100% {
        transform: skewY(15deg) scaleY(0.8);
    }
}

.intro:hover .word span {
    animation:
        wavy-font 0.7s ease-in-out infinite alternate,
        rainbow-wave 1.5s linear infinite;

    animation-delay:
        calc(sibling-index() * -70ms),
        calc(sibling-index() * -100ms);
}

@keyframes rainbow-wave {
    0% {
        color: red;
    }

    25% {
        color: yellow;
    }

    50% {
        color: lightgreen;
    }

    75% {
        color: lightsalmon;
    }

    100% {
        color:pink;
    }
}
    section {
        background: var(--primary-color);
        color: var(--text-color-light);
        padding-bottom: var(--spacing-l);
        padding-top: var(--spacing-xl);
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
