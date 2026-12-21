<script>
  // only the logo above the fold should pass "high"
  let { priority = "auto" } = $props();
</script>

<a href="/">
  <img
    class="hvana-logo"
    width="667"
    height="202"
    alt="HvanA"
    src="https://hvana.nl/wp-content/uploads/2023/03/hvana_logo_wit-2025.svg"
    data-orig-src="https://hvana.nl/wp-content/uploads/2023/03/hvana_logo_wit-2025.svg"
    fetchpriority={priority}
    loading={priority === "high" ? "eager" : "lazy"}
  />
</a>

<style>
  .hvana-logo {
    width: clamp(7.75rem, 5.9583rem + 8.9583vw, 13.125rem);
    height: clamp(2.3125rem, 1.75rem + 2.8125vw, 4rem);
    filter: brightness(0) saturate(100%) invert(20%) sepia(69%) saturate(6268%)
      hue-rotate(218deg) brightness(90%) contrast(94%);
    @media (min-width: 810px) {
      grid-column: 2;
      grid-row: 1;
    }
  }
  a {
    text-decoration: none;
  }
  @media (prefers-color-scheme: dark) {
    .hvana-logo {
      filter: brightness(0) invert(1);
    }
  }
</style>
