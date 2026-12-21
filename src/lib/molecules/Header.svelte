<script>
  import NavHeader from "$lib/molecules/NavHeader.svelte";
  import HvanaLogo from "$lib/atomen/HvanaLogo.svelte";
  import SocialLinks from "$lib/molecules/SocialLinks.svelte";
</script>

<header>
  <NavHeader />
  <HvanaLogo />
  <SocialLinks />
</header>

<style>
  header {
    position: sticky;
    display: flex;
    align-items: center;
    justify-content: space-between;
    top: 0;
    z-index: 10;
    background-color: var(--background-color);
    padding: 6px 20px;
    @media (min-width: 810px) {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      padding: 6px 40px;
    }

    /* Progressive enhancement: scroll-driven animations zijn niet widely available.
       Zonder ondersteuning blijft de header dekkend en ligt hij niet over de hero. */
    @media (prefers-reduced-motion: no-preference) {
      @supports (animation-timeline: scroll()) {
        height: var(--header-height);
        margin-bottom: calc(-1 * var(--header-height));
        animation: header-background linear both;
        animation-timeline: scroll();
        animation-range: 0 5rem;

        /* Het logo wordt kleiner tijdens het scrollen */
        :global(.hvana-logo) {
          animation: logo-shrink linear both;
          animation-timeline: scroll();
          animation-range: 0 5rem;
        }

        /* Bovenaan zijn logo, links en iconen wit */
        > :global(*) {
          animation: header-content linear both;
          animation-timeline: scroll();
          animation-range: 0 5rem;
        }
      }
    }
  }

  @keyframes header-background {
    from {
      background-color: transparent;
    }
  }

  @keyframes logo-shrink {
    to {
      scale: 0.8;
    }
  }

  @keyframes header-content {
    from {
      filter: brightness(0) invert(1);
    }
  }
</style>
