<script>
  import { onMount } from "svelte";

  // De mobile als boom: een arm hangt aan een draad en draagt links en rechts een letter of een nieuwe arm.
  // drop = lengte van de draad, from/to = uiteinden van de arm (x).
  const discRadius = 32;
  const mobile = {
    drop: 40,
    from: 85,
    to: 310,
    left: {
      drop: 90,
      from: 40,
      to: 130,
      left: { letter: "H", drop: 50, color: "var(--blue)", ink: "var(--white)" },
      right: { letter: "V", drop: 110, color: "var(--orange)" },
    },
    right: {
      drop: 60,
      from: 220,
      to: 355,
      left: { letter: "A", drop: 50, color: "var(--yellow)" },
      right: {
        drop: 100,
        from: 310,
        to: 400,
        left: { letter: "N", drop: 60, color: "var(--pink)" },
        right: { letter: "A", drop: 30, color: "var(--teal)" },
      },
    },
  };

  let section;
  let art;
  let isReady = $state(false);
  let isOpen = $state(false);
  let toggle = () => {};

  onMount(() => {
    const controller = new AbortController();
    let context;

    // GSAP pas laden als de pagina er is: zonder JS blijft de mobile statisch zichtbaar
    import("gsap").then(({ gsap }) => {
      if (controller.signal.aborted) return;
      context = gsap.context(() => setup(gsap, controller.signal), section);
      isReady = true;
    });

    return () => {
      controller.abort();
      context?.revert();
    };
  });

  function setup(gsap, signal) {
    const lines = art.querySelectorAll("line");
    const discs = art.querySelectorAll("[data-disc]");
    const swayParts = art.querySelectorAll("[data-sway]");
    const windParts = art.querySelectorAll("[data-wind]");
    const movingParts = [...swayParts, ...windParts];
    const wireLength = (index, line) => line.getTotalLength();
    const prefersReducedMotion = () =>
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timeline;

    // Elk deel draait om het punt waar het aan hangt
    movingParts.forEach((part) =>
      gsap.set(part, { svgOrigin: part.dataset.sway ?? part.dataset.wind }),
    );
    gsap.set(art, { autoAlpha: 0 });

    function startSway() {
      swayParts.forEach((part, index) =>
        gsap.to(part, {
          rotation: index % 2 ? 3 : -3,
          duration: 2.4 + (index % 3) * 0.7,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        }),
      );
    }

    function show() {
      gsap.set(art, { autoAlpha: 1 });
      if (prefersReducedMotion()) return;

      timeline = gsap
        .timeline()
        .fromTo(
          lines,
          { strokeDasharray: wireLength, strokeDashoffset: wireLength },
          { strokeDashoffset: 0, duration: 0.5, stagger: 0.06, ease: "power1.inOut" },
        )
        .fromTo(
          discs,
          { y: -160, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.18, ease: "bounce.out" },
          "-=0.3",
        )
        .add(startSway);
    }

    function hide() {
      if (prefersReducedMotion()) {
        gsap.set(art, { autoAlpha: 0 });
        return;
      }

      timeline = gsap
        .timeline()
        .to(discs, { y: -40, autoAlpha: 0, duration: 0.4, stagger: 0.05, ease: "power2.in" })
        .to(art, { autoAlpha: 0, duration: 0.3 })
        .set(movingParts, { rotation: 0 });
    }

    toggle = () => {
      timeline?.kill();
      gsap.killTweensOf(movingParts);
      isOpen = !isOpen;
      isOpen ? show() : hide();
    };

    // Wind: de arm draait mee met de muis en veert terug als de muis weggaat
    art.addEventListener(
      "pointermove",
      (event) => {
        if (!isOpen || prefersReducedMotion()) return;
        const box = art.getBoundingClientRect();
        const breeze = ((event.clientX - box.left) / box.width - 0.5) * 2;
        gsap.to(windParts, { rotation: breeze * 4, duration: 1.2, ease: "power2.out" });
      },
      { signal },
    );

    art.addEventListener(
      "pointerleave",
      () =>
        gsap.to(windParts, { rotation: 0, duration: 2.5, ease: "elastic.out(1, 0.3)" }),
      { signal },
    );
  }
</script>

{#snippet part(node, x, y)}
  {#if node.letter}
    {@render letter(node, x, y)}
  {:else}
    {@render arm(node, x, y)}
  {/if}
{/snippet}

{#snippet arm(node, x, y)}
  {@const armY = y + node.drop}
  <g data-wind="{x} {y}">
    <g data-sway="{x} {y}">
      <line x1={x} y1={y} x2={x} y2={armY} />
      <line x1={node.from} y1={armY} x2={node.to} y2={armY} />
      {@render part(node.left, node.from, armY)}
      {@render part(node.right, node.to, armY)}
    </g>
  </g>
{/snippet}

{#snippet letter(node, x, y)}
  {@const centerY = y + node.drop + discRadius}
  <g
    data-sway="{x} {y}"
    style:--disc-color={node.color}
    style:--letter-color={node.ink}
  >
    <line x1={x} y1={y} x2={x} y2={y + node.drop} />
    <g data-disc>
      <circle cx={x} cy={centerY} r={discRadius} />
      <text x={x} y={centerY}>{node.letter}</text>
    </g>
  </g>
{/snippet}

<section class="calder-mobile" bind:this={section}>
  <header>
    <h2>HVANA in balans</h2>
    <p>Vijf letters, in evenwicht gehouden door draad en tegengewicht.</p>
    <button
      type="button"
      hidden={!isReady}
      aria-expanded={isOpen}
      onclick={() => toggle()}
    >
      {isOpen ? "Verberg de mobile" : "Laat de mobile zien"}
    </button>
  </header>

  <svg viewBox="-40 0 520 340" role="img" bind:this={art}>
    <title>Een hangende mobile met de letters H, V, A, N en A</title>
    {@render part(mobile, 180, 0)}
  </svg>
</section>

<style>
  .calder-mobile {
    display: grid;
    gap: var(--spacing-l);
    justify-items: center;
    max-inline-size: var(--content-width);
    margin-inline: auto;
    padding: var(--spacing-xl) var(--spacing-s);
    color: var(--text-color);
    text-align: center;

    header {
      display: grid;
      gap: var(--spacing-s);
      justify-items: inherit;
    }

    p {
      color: var(--text-color-muted);
    }

    button {
      min-block-size: var(--target-size);
      padding: var(--spacing-xs) var(--spacing-m);
      border: var(--border-thick);
      border-radius: var(--border-radius);
      background: var(--background-color);
      color: var(--text-color);
      font-weight: var(--font-weight-semibold);
      cursor: pointer;

      &:hover,
      &:focus-visible {
        border-color: var(--primary-color);
        background: var(--primary-color);
        color: var(--text-on-primary);
      }
    }

    svg {
      inline-size: 100%;
      max-inline-size: 28rem;

      /* Progressive enhancement: de scripting media feature (Baseline 2023, newly available).
         Met JS is de mobile verborgen tot de klik; zonder JS of zonder support blijft hij zichtbaar. */
      @media (scripting: enabled) {
        visibility: hidden;
      }
    }

    line {
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
    }

    circle {
      fill: var(--disc-color);
    }

    text {
      fill: var(--letter-color, var(--black));
      font-family: var(--font-heading);
      font-size: var(--font-size-h2);
      text-anchor: middle;
      dominant-baseline: central;
    }

    @media (min-width: 48em) {
      svg {
        max-inline-size: 36rem;
      }
    }

    @media (min-width: 64em) {
      grid-template-columns: 1fr 2fr;
      align-items: center;
      justify-items: start;
      text-align: start;
    }
  }
</style>
