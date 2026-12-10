<script>
  import DashboardHeader from "$lib/molecules/DashboardHeader.svelte";

  let { children } = $props();
</script>

<main>
  <DashboardHeader />

  {@render children()}
</main>

<style>
  main {
    min-height: 100vh;
    /* Blauwe balk bovenaan, daaronder lichtblauw */
    background: linear-gradient(
      var(--blue) 0 var(--hero-height),
      var(--light-blue) var(--hero-height)
    );
  }
</style>
