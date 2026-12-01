<script lang="ts" setup>
  interface Props {
    gap?: number;
  };

  const props = withDefaults(defineProps<Props>(), {
    gap: 1,
  });
</script>

<template>
  <div :style="{ gap: `${props.gap / 4}rem` }" class="flex flex-col w-full">
    <slot></slot>
  </div>
</template>