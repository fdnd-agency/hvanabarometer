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
    { name: "X", icon: "twitter.png", href: "https://twitter.com/HvanA_nl" },
    { name: "Instagram", icon: "instagram.png", href: "https://www.instagram.com/hvana_nl/" },
    { name: "TikTok", icon: "tiktok.svg", href: "https://www.tiktok.com/@hvana_nl" },
    { name: "YouTube", icon: "youtube.png", href: "https://www.youtube.com/c/HvanA" },
    { name: "LinkedIn", icon: "linkedin.png", href: "https://nl.linkedin.com/company/hvana" },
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

  <ul>
    {#each socialLinks as social}
      <li>
        <a href={social.href}>
          <img src="/assets/{social.icon}" alt={social.name} width="24" height="24" />
        </a>
      </li>
    {/each}
  </ul>
</footer>
