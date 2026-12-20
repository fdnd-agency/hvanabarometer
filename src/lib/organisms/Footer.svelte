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
