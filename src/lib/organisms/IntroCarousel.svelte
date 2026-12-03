
<section class="intro-carousel">
  <h1>{title}</h1>

  <ol class={[isEnhanced && "is-enhanced"]} bind:this={slideList}>
    {#each slides as slide, index}
      <li id={slideId(index)} inert={isEnhanced && index !== currentIndex}>
        <h2>{slide.title}</h2>
        <p>{slide.text}</p>

        <nav>
          {#if index > 0}
            <a href="#{slideId(index - 1)}" rel="prev">Vorige</a>
          {/if}

          <ol>
            {#each slides as _, dotIndex}
              <li>
                <a
                  href="#{slideId(dotIndex)}"
                  aria-current={dotIndex === index ? "step" : undefined}
                >{dotIndex + 1}</a>
              </li>
            {/each}
          </ol>

          {#if index < slides.length - 1}
            <a href="#{slideId(index + 1)}" rel="next">Volgende</a>
          {:else}
            <a href={finishLink.href} rel="next">{finishLink.text}</a>
          {/if}
        </nav>
      </li>
    {/each}
  </ol>
</section>

<style>
  .intro-carousel {
    --panel-color: hsl(245, 62%, 25%);
    --next-color: hsl(166, 100%, 24%);
    --tilt: -2deg;
    --shadow-offset: 0.3rem;
    --columns: 4;

    position: relative;
    color: var(--text-color);
    /* clip i.p.v. overflow: hidden: geen scrollbalken als GSAP panelen
       buiten beeld slingert, en er ontstaat geen scrollcontainer */
    overflow: clip;

    h1 {
      inline-size: fit-content;
      margin-inline: auto var(--spacing-l);
      padding: 0 var(--spacing-xs);
      font-size: var(--font-size-small);
      text-transform: uppercase;
      letter-spacing: var(--letter-spacing-caps);
      background: var(--yellow);
      color: var(--black);
      rotate: 3deg;

      /* Brutalistisch: de paginatitel staat verticaal tegen de rechterrand */
      @media (min-width: 64em) {
        position: absolute;
        inset: 40% 0 auto auto;
        margin: 0;
        writing-mode: vertical-rl;
        rotate: 180deg;
      }
    }

    /* zowel de slides als de bolletjes */
    ol {
      list-style: none;
    }

    > ol {
      /* Zonder JS: horizontale scroll-snap carrousel */
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: 100%;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scroll-behavior: smooth;

      @media (prefers-reduced-motion: reduce) {
        scroll-behavior: auto;
      }

      /* Met JS: slides gestapeld, GSAP regelt welke zichtbaar is */
      &.is-enhanced {
        overflow-x: visible;

        > li {
          grid-area: 1 / 1;
        }
      }

      > li {
        display: grid;
        grid-template-columns: repeat(var(--columns), 1fr);
        gap: var(--spacing-s);
        align-content: start;
        padding: var(--spacing-l) var(--spacing-s);
        scroll-snap-align: start;

        @media (min-width: 48em) {
          --columns: 8;
        }

        @media (min-width: 64em) {
          --columns: 12;
          padding-inline: var(--spacing-xl);
        }
      }

      h2 {
        grid-column: 1 / -1;
        grid-row: 2;
        /* paneel loopt bewust buiten de pagina */
        margin-inline-start: calc(var(--spacing-l) * -1);
        padding: var(--spacing-l) var(--spacing-l) var(--spacing-xl) var(--spacing-xl);
        min-block-size: 12rem;
        background: var(--panel-color);
        color: var(--text-color-light);
        font-size: clamp(2.5rem, 1.5rem + 5vw, 5rem);
        line-height: 0.95;
        border: 0.2rem solid var(--black);
        rotate: var(--tilt);

        @media (min-width: 48em) {
          grid-column: 1 / 7;
          min-block-size: 16rem;
        }

        @media (min-width: 64em) {
          grid-column: 1 / 10;
          padding-inline-start: 6rem;
          min-block-size: 20rem;
        }
      }

      p {
        grid-column: 2 / -1;
        grid-row: 3;
        margin-block-start: -3rem;
        padding: var(--spacing-s);
        background: var(--background-color);
        color: var(--text-color);
        font-size: var(--font-size-small);
        border: var(--border-thick);
        box-shadow: var(--shadow-offset) var(--shadow-offset) 0 var(--border-color);
        rotate: calc(var(--tilt) * -1);

        @media (min-width: 48em) {
          grid-column: 4 / 9;
          margin-block-start: -5rem;
        }

        @media (min-width: 64em) {
          grid-column: 7 / 12;
        }
      }

      /* Progressive enhancement: subgrid (Baseline widely available sinds maart 2026).
         Zonder subgrid vallen de links netjes onder elkaar. */
      nav {
        display: grid;
        grid-column: 1 / -1;
        grid-row: 1 / 5;
        grid-template-columns: subgrid;
        grid-template-rows: subgrid;
        gap: var(--spacing-s);
        align-items: center;
      }

      nav > a {
        padding: var(--spacing-xs) var(--spacing-s);
        font-size: var(--font-size-small);
        font-weight: var(--font-weight-bold);
        text-transform: uppercase;
        letter-spacing: var(--letter-spacing-caps);
        color: var(--text-color-light);
        text-decoration: none;
        border: var(--border-thick);
        transition: translate 0.15s, box-shadow 0.15s;

        &:hover,
        &:focus-visible {
          translate: calc(var(--shadow-offset) * -1) calc(var(--shadow-offset) * -1);
          box-shadow: var(--shadow-offset) var(--shadow-offset) 0 var(--border-color);
        }

        &:focus-visible {
          outline: 0.2rem solid var(--yellow);
          outline-offset: 0.2rem;
        }
      }

      a[rel="prev"] {
        grid-column: 1 / 3;
        grid-row: 4;
        justify-self: start;
        background: var(--text-color);
        color: var(--background-color);
        rotate: calc(var(--tilt) * 1.5);

        /* Progressive enhancement: alt-tekst "" verbergt de pijl voor screenreaders (newly available) */
        &::before {
          content: "◀ ";
          content: "◀ " / "";
        }

        @media (min-width: 48em) {
          grid-column: 2 / 4;
        }

        @media (min-width: 64em) {
          grid-column: 4 / 6;
        }
      }

      nav ol {
        display: flex;
        gap: var(--spacing-xs);
        grid-column: 3 / 5;
        grid-row: 4;

        @media (min-width: 48em) {
          grid-column: 5 / 7;
        }

        @media (min-width: 64em) {
          grid-column: 7 / 9;
        }

        a {
          display: grid;
          place-items: center;
          inline-size: 1.5rem;
          block-size: 1.5rem;
          font-size: 0.7rem;
          color: var(--text-color);
          text-decoration: none;
          border: var(--border-thick);

          &:hover,
          &:focus-visible {
            background: var(--yellow);
            color: var(--black);
          }

          &[aria-current="step"] {
            background: var(--panel-color);
            color: var(--text-color-light);
          }
        }
      }

      a[rel="next"] {
        grid-column: 2 / 5;
        grid-row: 1;
        justify-self: end;
        background: var(--next-color);
        rotate: calc(var(--tilt) * -2);

        &::after {
          content: " ▶";
          content: " ▶" / "";
        }

        @media (min-width: 48em) {
          grid-column: 6 / 9;
        }

        @media (min-width: 64em) {
          grid-column: 10 / 13;
        }
      }
    }
  }
</style>
