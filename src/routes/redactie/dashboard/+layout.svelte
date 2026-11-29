<script>
  import DashboardHero from "$lib/molecules/DashboardHero.svelte";
  import DashboardHeader from "$lib/molecules/DashboardHeader.svelte";

  let { children } = $props();
</script>

<div class="dashboard">
  <main>
    <DashboardHero />
      <DashboardHeader />
    {@render children()}
  </main>


  {@render children()}
</div>

<style>
  .dashboard {
    min-height: 100vh;
    /* Blauwe balk bovenaan, daaronder lichtblauw */
    background: linear-gradient(
      var(--blue) 0 var(--hero-height),
      var(--light-blue) var(--hero-height)
    );
  }
</style>
