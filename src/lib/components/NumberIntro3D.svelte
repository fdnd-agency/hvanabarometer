<script>
  import { Canvas } from '@threlte/core';
  import NumberScene from './NumberScene.svelte';

  let { average } = $props();
</script>

<div class="number-intro-3d" aria-hidden="true">
  <Canvas>
    <NumberScene {average} />
  </Canvas>
</div>

<style>
  .number-intro-3d {
    height: 12rem;
    background-color: var(--primary-color);
  }
</style>