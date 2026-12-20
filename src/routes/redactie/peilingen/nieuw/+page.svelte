<script>
  import PeilingFormulier from "$lib/organisms/PeilingFormulier.svelte";

  // form: wat de action in +page.server.js teruggeeft
  let { form } = $props();
</script>

<svelte:head>
  <title>Nieuwe peiling | HVANA redactie</title>
</svelte:head>
<main>
  <PeilingFormulier {form} />
</main>
