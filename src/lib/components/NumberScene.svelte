<script>
  import { onMount } from 'svelte';
  import { T } from '@threlte/core';
  import { Text3DGeometry } from '@threlte/extras';
  import gsap from 'gsap';

  const values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const numbers = $state(
    values.map((value, index) => ({
      value: value,
      x: (index - 4.5) * 1.5,
      y: 6,
      rotation: Math.PI * 2
    }))
  );

  onMount(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
        gsap.set(numbers, { y: 0, rotation: 0 });
        return;
    }

    gsap.to(numbers, {
      y: 0,
      rotation: 0,
      duration: 1.5,
      ease: 'bounce.out',
      stagger: 0.1 
    });
  });
</script>

<T.PerspectiveCamera makeDefault position={[0, 0.5, 9]} />

<T.AmbientLight intensity={0.5} />
<T.DirectionalLight position={[3, 5, 5]} intensity={2} />

{#each numbers as number}
 <T.Mesh
    position={[number.x, number.y, 0]}
    rotation={[0, number.rotation, 0]}
  >
    <Text3DGeometry text={String(number.value)} size={1} depth={0.4} />
    <T.MeshStandardMaterial color="hotpink" />
  </T.Mesh>
{/each}