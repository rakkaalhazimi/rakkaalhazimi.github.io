<script lang="ts" setup>
  interface Props {
    gap?: number;
  };

  const props = withDefaults(defineProps<Props>(), {
    gap: 0,
  });
</script>

<template>
  <div :style="{ gap: `${props.gap / 4}rem` }" class="flex flex-wrap justify-start items-start">
    <slot></slot>
  </div>
</template>