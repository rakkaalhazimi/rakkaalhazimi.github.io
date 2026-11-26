<script lang="ts" setup>
  interface Props {
    header?: 'h1' | 'h2' | 'h3';
    title?: string;
    gap?: number;
  };

  const props = withDefaults(defineProps<Props>(), {
    header: 'h1',
    title: '',
    gap: 0,
  });


</script>

<template>
  <div>
    <h2 v-if="props.header === 'h2'" class="mb-4">{{ props.title }}</h2>
    <h3 v-else-if="props.header === 'h3'" class="mb-2.5">{{ props.title }}</h3>
    <h1 v-else="props.header === 'h1'" class="mb-6">{{ props.title }}</h1>

    <MyPageVFlex :gap="props.gap">
      <slot></slot>
    </MyPageVFlex>
  </div>
</template>