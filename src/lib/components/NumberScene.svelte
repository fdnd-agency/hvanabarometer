<script>
  import { T } from '@threlte/core';
  import { Text } from '@threlte/extras';
</script>

<T.PerspectiveCamera makeDefault position={[0, 0, 10]} />

<T.AmbientLight intensity={1} />

<Text
  text="1"
  fontSize={2}
  color="hotpink"
  anchorX="center"
  anchorY="middle"
/>