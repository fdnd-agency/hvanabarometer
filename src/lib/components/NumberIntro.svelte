<script>
  import { onMount } from 'svelte';
  import gsap from 'gsap';

  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];


  onMount(() => {
    gsap.from('.number-intro__item', {
      y: -300,
      duration: 1,
      ease: 'bounce.out',
      stagger: 0.1
    });
  });
</script>

<ul class="number-intro" aria-hidden="true">
  {#each numbers as number}
    <li class="number-intro__item">{number}</li>
  {/each}
</ul>

<style>
  .number-intro {
    display: flex;
    gap: 1rem;
    list-style: none;
    padding: 0;
    font-size: 3rem;
    font-weight: bold;
  }
</style>