<script lang="ts" setup>
  const props = defineProps<{
    name: string;
    iconPath: string;
  }>();
</script>

<template>
  <div class="
    flex flex-col items-center justify-center
    p-2 w-24 h-24
    cursor-default
    rounded-lg border border-transparent
    hover:border-primary hover:bg-primary-50
    transition-all"
  >
    <LazyNuxtImg :src="props.iconPath" sizes="48"/>
    <p class="mt-1 text-center text-muted text-sm">{{ props.name }}</p>
  </div>
</template>
