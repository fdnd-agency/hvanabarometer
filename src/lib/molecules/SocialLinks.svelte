<script>
  import NiewsLink from "$lib/atomen/NiewsLink.svelte";
  import VideoLink from "$lib/atomen/VideoLink.svelte";
  import ColumnLink from "$lib/atomen/ColumnLink.svelte";
  import OpinieLink from "$lib/atomen/OpinieLink.svelte";
  import PodcastLink from "$lib/atomen/PodcastLink.svelte";
</script>

<div class="container-icons-search">
  <div class="wrapper-icons">
    <a
      class="twitter-1"
      title="X"
      target="_blank"
      rel="noopener noreferrer"
      href="https://twitter.com/HvanA_nl"
    >
      <img class="twitter-img" src="/assets/twitter.png" alt="twitter-logo" />
    </a>
    <a
      class="instagram"
      title="Instagram"
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.instagram.com/hvana_nl/"
    >
      <img class="insta-img" src="/assets/instagram.png" alt="instagram-icon" />
    </a>
    <a
      class="youtube"
      title="YouTube"
      target="_blank"
      rel="noopener noreferrer"
      href="https://www.youtube.com/c/HvanA"
    >
      <img class="yt-img" src="/assets/youtube.png" alt="yt-logo" />
    </a>
    <a
      class="icon-linkedin"
      title="LinkedIn"
      target="_blank"
      rel="noopener noreferrer"
      href="https://nl.linkedin.com/company/hvana"
    >
      <img
        class="linkedin-img"
        src="/assets/linkedin.png"
        alt="linkedin-logo"
      />
    </a>
  </div>

  <button>
    <img class="search-img" src="/assets/search.svg" alt="search-icon" />
  </button>

  <button class="menu" popovertarget="mobile-menu">
    <img class="menu-img" src="/assets/menu.svg" alt="Menu" />
  </button>

  <!-- Progressive enhancement: popover is newly available, werkt zonder JavaScript -->
  <nav id="mobile-menu" popover>
    <button class="close" popovertarget="mobile-menu" popovertargetaction="hide">
      Sluiten
    </button>
    <ul>
      <NiewsLink />
      <VideoLink />
      <ColumnLink />
      <OpinieLink />
      <PodcastLink />
    </ul>
  </nav>
</div>

<style>
  .container-icons-search {
    display: flex;
    gap: clamp(0.625rem, 0rem + 3.125vw, 2.5rem);

    @media (min-width: 810px) {
      grid-column: 3;
      grid-row: 1;
      justify-self: end;
    }
  }
  .wrapper-icons {
    display: none;
    @media (min-width: 810px) {
      display: flex;
      gap: 25px;
    }
  }

  .wrapper-icons a {
    color: var(--awb-color1);
    font-size: 24px; /*how to change color bron: https://www.youtube.com/watch?v=Ni49a8gZQxY*/
  }

  button {
    all: unset;
    cursor: pointer;
    gap: 0;
  }

  button:focus-visible {
    outline: 2px solid var(--primary-color);
  }

  .menu {
    display: flex;
    @media (min-width: 1120px) {
      display: none;
    }
  }

  #mobile-menu {
    margin: 0 0 0 auto;
    width: 100%;
    height: 100dvh;
    max-width: none;
    max-height: none;
    padding: var(--spacing-l);
    border: 0;
    background-color: var(--blue);
    color: var(--white);

    .close {
      display: block;
      width: fit-content;
      margin-inline-start: auto;

      &:hover {
        text-decoration: underline;
      }
    }

    .close:focus-visible {
      outline-color: var(--white);
    }

    :global(a) {
      color: var(--white);
    }

    :global(a:focus-visible) {
      outline-color: var(--white);
    }
  }
  img {
    filter: brightness(0) saturate(100%) invert(20%) sepia(69%) saturate(6268%)
      hue-rotate(218deg) brightness(90%) contrast(94%);
    height: 24px;
    width: 24px;
  }

  @media (prefers-color-scheme: dark) {
    a {
      color: var(--text);
    }
    .wrapper-icons img,
    .search-img {
      filter: brightness(0) invert(1);
    }
    img {
      filter: brightness(0) invert(1);
    }
  }
</style>
