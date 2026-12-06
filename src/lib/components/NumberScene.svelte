<script>
  import { onMount } from 'svelte';
  import { T } from '@threlte/core';
  import { Text3DGeometry } from '@threlte/extras';
  import gsap from 'gsap';

  let { average } = $props();

  const values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const radius = 4;

  const numbers = values.map((value, index) => {
  const angle = (index / values.length) * Math.PI * 2;

    return {
      value: value,
      x: Math.sin(angle) * radius,
      z: Math.cos(angle) * radius,
      angle: angle
    };
  });

  const score = $derived(Math.min(10, Math.max(1, Math.round(average))));

  const carousel = $state({ rotation: 0 });

  onMount(() => {
    const scoreAngle = numbers[score - 1].angle;
    const endRotation = Math.PI * 2 * 3 - scoreAngle;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
        gsap.set(carousel, { rotation: endRotation });
        return;
    }

    gsap.to(carousel, {
      rotation: endRotation,
      duration: 4,
      ease: 'power3.out'
    });
  });
</script>

<T.PerspectiveCamera makeDefault
 position={[0, 3, 10]} 
 oncreate={(ref) => ref.lookAt(0, 0, 0)}
 />

<T.AmbientLight intensity={0.5} />
<T.DirectionalLight position={[3, 5, 5]} intensity={2} />

<T.Group rotation={[0, carousel.rotation, 0]}>
    {#each numbers as number}
    <T.Mesh
        position={[number.x, 0, number.z]}
        rotation={[0, number.angle, 0]}
    >
        <Text3DGeometry text={String(number.value)} size={1} depth={0.4} />
        <T.MeshStandardMaterial color={number.value === score ? 'white' : 'hotpink'} />
    </T.Mesh>
    {/each}
</T.Group>