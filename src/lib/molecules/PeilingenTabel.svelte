<script>
  let { peilingen = [] } = $props();

  const formatTotal = (n) => (n ? n.toLocaleString("nl-NL") : "–");
</script>

<section>
  <header>
    <h2>Alle peilingen</h2>
    <a class="add-button" href="/redactie/peilingen/nieuw">+ Nieuwe peiling</a>
  </header>

  <table>
    <thead>
      <tr>
        <th scope="col">Vraag</th>
        <th scope="col" class="type">Type</th>
        <th scope="col" class="audience">Doelgroep</th>
        <th scope="col" class="total">Totaal</th>
        <th scope="col" class="actions">Acties</th>
      </tr>
    </thead>

    <tbody>
      {#each peilingen as peiling (peiling.id)}
        <tr>
          <th scope="row" class="question">
            <a href="/redactie/peilingen/{peiling.id}">{peiling.vraag}</a>
          </th>

          <td class="type">{peiling.type}</td>
          <td class="audience">{peiling.doelgroep}</td>
          <td class="total">
            {formatTotal(peiling.totaal)}
            {#if peiling.totaal}<span class="total-unit"> reacties</span>{/if}
          </td>

          <td class="actions">
            <a class="form-link" href="/redactie/peilingen/{peiling.id}">
              Formulier
            </a>
            <form method="POST" action="?/verwijder">
              <input type="hidden" name="id" value={peiling.id} />
              <button type="submit" class="delete">Verwijder</button>
            </form>
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
</section>

<style>
  /* ---- Header ---- */
  section {
    --card-shadow: 0 2px 12px hsl(220 40% 30% / 0.08);

    container-type: inline-size;
    width: 100%;
    max-width: var(--content-width);
    margin-inline: auto;
    padding-inline: var(--spacing-s);
    padding-block: var(--hero-height) var(--spacing-l); /* voor nu tijdelijk */
  }

  header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: var(--spacing-s);
    margin-bottom: var(--spacing-s);
  }

  .add-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-block-size: var(--target-size);
    padding: var(--spacing-xs) var(--spacing-m);
    border-radius: var(--border-radius-m);
    background: var(--primary-color);
    color: var(--text-color-light);
    font-size: var(--font-size-small);
    font-weight: var(--font-weight-bold);

    &:hover {
      background: color-mix(in hsl, var(--primary-color), black 20%);
      text-decoration: none;
    }
  }

  /* ---- Tabel ---- */
  table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    font-size: var(--font-size-small);
  }

  thead th {
    font-size: 0.75em;
    font-weight: var(--font-weight-bold);
    letter-spacing: var(--letter-spacing-caps);
    text-transform: uppercase;
    text-align: left;
    color: var(--text-color-muted);
  }

  tbody tr {
    position: relative;
  }

  /* ---- cellen ---- */
  .question {
    font-weight: var(--font-weight);
    text-align: left;

    a {
      color: inherit;
      font-size: inherit;
      font-weight: inherit;
      overflow-wrap: anywhere;

      /* alles klikbaar */
      &::after {
        content: "";
        position: absolute;
        inset: 0;
      }

      &:hover {
        text-decoration: none;
      }

      &:focus-visible {
        outline: none;
      }

      &:focus-visible::after {
        outline: 3px solid var(--primary-color);
        outline-offset: -3px;
      }
    }
  }

  td.type,
  td.audience {
    color: var(--text-color-muted);
  }

  .total {
    text-align: right;
    font-weight: var(--font-weight-semibold);
    font-variant-numeric: tabular-nums;
  }

  .total-unit {
    display: none;
    font-weight: var(--font-weight);
    color: var(--text-color-muted);
  }

  /* ---- acties ---- */
  .actions {
    position: relative;
    z-index: 1; /* boven de stretched link */

    form {
      display: inline;
    }
  }

  .form-link,
  .delete {
    font-size: inherit;
    font-weight: var(--font-weight-semibold);
    text-decoration: underline;
    text-decoration-thickness: 0.05rem;
    text-underline-offset: 0.2em;
  }

  .delete {
    padding: 0;
    border: none;
    background: none;
    color: var(--danger-color);
    cursor: pointer;

    &:hover {
      color: var(--danger-color-hover);
    }

    &:focus-visible {
      outline-color: var(--danger-color);
    }
  }

  /* ----- Mobiel: kaarten ---- */
  @container (width < 48em) {
    .add-button {
      flex: 1 1 100%;
    }

    table {
      display: block;
    }

    thead {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    tbody {
      display: grid;
      gap: var(--spacing-s);
    }

    tbody tr {
      display: grid;
      grid-template-columns: auto 1fr auto;
      grid-template-areas:
        "question question question"
        "type     audience total"
        "actions  actions  actions";
      align-items: baseline;
      padding: var(--spacing-s);
      border-radius: var(--border-radius-l);
      background: var(--white);
      box-shadow: var(--card-shadow);

      &:hover {
        background: var(--light-blue);
      }
    }

    .question {
      grid-area: question;
      margin-block-end: var(--spacing-xs);
      font-weight: var(--font-weight-bold);

      a::after {
        border-radius: var(--border-radius-l);
      }
    }

    .type {
      grid-area: type;
    }

    .audience {
      grid-area: audience;

      &::before {
        content: " · " / "";
        white-space: pre;
      }
    }

    .total {
      grid-area: total;
    }

    .type,
    .audience,
    .total {
      font-size: 0.875em;
    }

    .total-unit {
      display: inline;
    }

    .actions {
      grid-area: actions;
      display: flex;
      gap: var(--spacing-m);
      margin-block-start: var(--spacing-s);
      padding-block-start: var(--spacing-s);
      border-top: 1px solid var(--border-color-light);
    }

    .form-link,
    .delete {
      display: inline-flex;
      align-items: center;
      min-block-size: var(--target-size);
    }
  }

  /* ---- Tablet en desktop: tabel ---- */
  @container (width >= 48em) {
    table {
      border-radius: var(--border-radius-l);
      background: var(--white);
      box-shadow: var(--card-shadow);
    }

    th,
    td {
      padding: var(--spacing-s);
    }

    tbody tr {
      > * {
        border-top: 1px solid var(--border-color-light);
      }

      &:hover > * {
        background: var(--light-blue);
      }

      &:last-child > :first-child {
        border-end-start-radius: var(--border-radius-l);
      }

      &:last-child > :last-child {
        border-end-end-radius: var(--border-radius-l);
      }
    }

    .actions {
      text-align: right;
      white-space: nowrap;

      form {
        margin-inline-start: var(--spacing-s);
      }
    }
  }

  /* ----- Tablet: zonder doelgroep ---- */
  @container (48em <= width < 64em) {
    .audience {
      display: none;
    }
  }

  /* ---- Desktop: meer ruimte ----*/
  @container (width >= 64em) {
    th,
    td {
      padding: var(--spacing-s) var(--spacing-m);
    }
  }
</style>
