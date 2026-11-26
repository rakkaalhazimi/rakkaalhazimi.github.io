<script lang="ts" setup>
  interface Props{
    col?: number;
    gap?: number;
  };

  const props = withDefaults(defineProps<Props>(), {
    col: 1,
    gap: 1,
  });
</script>

<template>
  <div
    :style="{
      'grid-template-columns': `repeat(${props.col}, 1fr)`,
      'gap': `${props.gap / 4}rem`,
    }"
    class="grid place-items-center"
  >
    <slot></slot>
  </div>
</template>