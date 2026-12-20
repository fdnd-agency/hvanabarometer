<script>
  import RedactieHeader from "$lib/molecules/RedactieHeader.svelte";
  import PeilingInfo from "$lib/molecules/PeilingInfo.svelte";
  import PeilingVragen from "$lib/molecules/PeilingVragen.svelte";
  import PeilingDoelgroep from "$lib/molecules/PeilingDoelgroep.svelte";
  import ToelichtingVragen from "$lib/molecules/ToelichtingVragen.svelte";
  import InplanButton from "$lib/molecules/InplanButton.svelte";
  import { enhance } from "$app/forms";

  // form: wat de action teruggeeft, { success, title } of { error }
  let { form } = $props();

  let isLoading = $state(false);
  let savedCount = $state(0);
  let message;

  // Progressive enhancement: zonder JavaScript post het formulier gewoon en laadt de pagina opnieuw.
  // Met JavaScript blijft de pagina staan en zie je een loading state op de knop.
  function submitPoll({ cancel }) {
    // Niet twee keer versturen terwijl het formulier nog bezig is
    if (isLoading) return cancel();
    isLoading = true;

    return async ({ result, update }) => {
      // reset: false, bij een fout blijven je vragen staan
      await update({ reset: false });
      isLoading = false;

      // Na opslaan een nieuw, leeg formulier ({#key} hieronder).
      // form.reset() is niet genoeg: PeilingVragen voegt vragen toe buiten Svelte om.
      if (result.type === "success") savedCount += 1;
      message.focus();
    };
  }
</script>

<main>
  <RedactieHeader />

  {#key savedCount}
    <form method="post" use:enhance={submitPoll}>
      <PeilingInfo />
      <PeilingVragen />
      <PeilingDoelgroep />
      <ToelichtingVragen />
      <InplanButton {isLoading} />
    </form>
  {/key}

  <!-- output is een statusmelding. Zonder JavaScript laadt de pagina opnieuw:
       autofocus brengt je dan naar de melding, met JavaScript doet focus() dat -->
  <!-- svelte-ignore a11y_autofocus -->
  <output
    bind:this={message}
    tabindex="-1"
    autofocus={Boolean(form)}
    data-state={form?.success ? "success" : form?.error ? "error" : undefined}
  >
    {#if form?.success}
      <strong>{form.title}</strong> is ingepland.
      <a href="/redactie/dashboard">Bekijk alle peilingen</a>
    {:else if form?.error}
      {form.error}
    {/if}
  </output>
</main>

<style>
  :global(:root) {
    --page-width: 40rem;
    --control-size: 1.125rem;
  }

  main {
    max-inline-size: var(--page-width);
    margin-inline: auto;
    padding: var(--spacing-l) var(--spacing-s) var(--spacing-xl);
  }

  /* styleguide.css geeft alleen p, a en li Montserrat, labels en legends in een fieldset ook */
  form {
    display: grid;
    gap: var(--spacing-m);
  }

  /* Success: HvA-teal. Error: rood. De tekst blijft --text-color, voor genoeg contrast in licht en donker */
  output[data-state] {
    display: block;
    margin-block-start: var(--spacing-m);
    padding: var(--spacing-s);
    border-inline-start: var(--spacing-xs) solid var(--teal);
    font-weight: var(--font-weight-bold);

    &[data-state="error"] {
      border-color: var(--danger-color);
    }

    a {
      display: block;
    }
  }

  /* Middle layout: alle maten zijn in rem, dus een grotere basis schaalt de hele pagina mee */
  @media (min-width: 48em) {
    :global(html) {
      font-size: 106.25%;
    }

    main {
      padding-inline: var(--spacing-l);
    }
  }

  /* Desktop layout */
  @media (min-width: 64em) {
    :global(:root) {
      --page-width: 52rem;
    }

    :global(html) {
      font-size: 112.5%;
    }
  }
</style>
