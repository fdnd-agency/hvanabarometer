<script>
  // isLoading: true terwijl het formulier met JavaScript wordt verstuurd
  let { isLoading = false } = $props();
</script>

<p>
  <button type="submit">Inplannen</button>
  <button type="submit" data-loading={isLoading || undefined}>
    {isLoading ? "Bezig met inplannen…" : "Inplannen"}
  </button>
</p>

<style>
  p {
    display: grid;
    justify-items: start;
  }

  [type="submit"] {
    /* Uit base.css: knoppen zijn minimaal 44px (aanraakpunt) */
    min-block-size: var(--target-size);
    cursor: pointer;
    padding-inline: var(--spacing-m);
    border: 0;
    border-radius: var(--border-radius);
    background: var(--primary-color);
    color: var(--text-on-primary);
    font-weight: var(--font-weight-bold);
    letter-spacing: var(--letter-spacing-caps);
    text-transform: uppercase;

    &:hover {
      background: var(--text-color);
      color: var(--background-color);
    }

    /* Loading state: grijs, zodat je ziet dat er niet nog een keer geklikt hoeft te worden */
    &[data-loading] {
      background: var(--text-color-muted);
      color: var(--text-on-primary);
      cursor: progress;
    }
  }
</style>
