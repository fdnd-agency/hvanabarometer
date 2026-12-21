<script>
  import HvanaLogo from "$lib/atomen/HvanaLogo.svelte";

  const aboutUrl = "https://hvana.nl/over-hvana";

  const aboutLinks = [
    { label: "Auteurs", href: `${aboutUrl}/auteurs-hvana-redactie-van-hvana` },
    { label: "Over HvanA", href: aboutUrl },
    { label: "Colofon", href: `${aboutUrl}/colofon` },
    { label: "Privacyverklaring", href: `${aboutUrl}/privacyverklaring` },
    { label: "Cookie voorkeuren", href: `${aboutUrl}/privacyverklaring` },
    { label: "Adverteren", href: `${aboutUrl}/adverteren` },
    { label: "Werken bij HvanA", href: `${aboutUrl}/werken-bij-hvana` },
    { label: "Opinie op HvanA", href: `${aboutUrl}/opinie-op-hvana` },
    { label: "Huisregels", href: `${aboutUrl}/huisregels` },
  ];

  const socialLinks = [
    { name: "X", icon: "twitter-white.png", href: "https://twitter.com/HvanA_nl" },
    { name: "Instagram", icon: "instagram-white.png", href: "https://www.instagram.com/hvana_nl/" },
    { name: "TikTok", icon: "tiktok.svg", href: "https://www.tiktok.com/@hvana_nl" },
    { name: "YouTube", icon: "youtube-white.png", href: "https://www.youtube.com/c/HvanA" },
    { name: "LinkedIn", icon: "linkedin-white.png", href: "https://nl.linkedin.com/company/hvana" },
  ];
</script>

<footer>
  <HvanaLogo />

  <nav>
    <h2>Over HvanA</h2>
    <ul>
      {#each aboutLinks as link}
        <li><a href={link.href}>{link.label}</a></li>
      {/each}
    </ul>
  </nav>

  <address>
    <a href="mailto:info@hvana.nl">info@hvana.nl</a>
  </address>

  <nav>
    <ul>
      {#each socialLinks as social}
        <li>
          <a href={social.href}>
            <picture>
              {#if social.icon.endsWith(".png")}
                <source srcset="/assets/{social.icon.replace('.png', '.avif')}" type="image/avif" />
              {/if}
              <img src="/assets/{social.icon}" alt={social.name} width="24" height="24" loading="lazy" />
            </picture>
          </a>
        </li>
      {/each}
    </ul>
  </nav>
</footer>

<style>
  footer {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--spacing-xl);
    padding: var(--spacing-xl) var(--spacing-m);
    background-color: var(--black);
    color: var(--white);

    /* the logo is blue by default, white on the black footer */
    :global(.hvana-logo) {
      width: 12.5rem;
      height: auto;
      filter: brightness(0) invert(1);
    }

    a {
      color: var(--white);
      font-family: "U8 Regular web", sans-serif;
      font-size: var(--font-size-small);
      font-weight: var(--font-weight);

      &:focus-visible {
        outline-color: var(--white);
      }
    }

    nav:first-of-type {
      align-self: stretch;

      h2 {
        margin-block-end: var(--spacing-m);
        font-size: var(--font-size-small);
      }

      ul {
        padding-inline-start: var(--spacing-m);
      }

      li {
        padding-block: var(--spacing-xs) 0;
      }
    }

    address {
      font-style: normal;

      a {
        font-family: var(--font-heading);
        text-decoration: underline 2px var(--yellow);
        text-underline-offset: 0.25em;

        &:hover {
          text-decoration-thickness: 4px;
        }
      }
    }

    nav:last-of-type ul {
      display: flex;
      gap: var(--spacing-s);

      a {
        display: block;

        &:hover {
          opacity: 0.7;
        }
      }

      img {
        display: block;
      }
    }

    @media (min-width: 48em) {
      nav:first-of-type {
        align-self: center;

        ul {
          padding-inline-start: 0;
        }
      }
    }
  }
</style>
