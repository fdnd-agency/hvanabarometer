<script>
  import IntroHeader from "$lib/molecules/IntroHeader.svelte";
  import IntroCarousel from "$lib/organisms/IntroCarousel.svelte";

  const slides = [
    {
      title: "Scoor je dag.",
      text: "Geef in één klik een cijfer van 1 tot 10, zichtbaar voor de hele Hvana-redactie.",
    },
    {
      title: "Zie de stemming.",
      text: "Alle scores komen samen in één meter. Zo zie je in een oogopslag hoe de redactie erbij zit.",
    },
    {
      title: "Eén stem per dag.",
      text: "Iedereen stemt één keer per dag. Morgen mag je weer: kort, eerlijk en zonder gedoe.",
    },
  ];
</script>

<svelte:head>
  <title>Zo werkt de barometer | Hvana</title>
</svelte:head>

<IntroHeader />

<main>
  <IntroCarousel
    title="Zo werkt de barometer"
    {slides}
    finishLink={{ href: "/", text: "Stem nu" }}
  />
</main>
