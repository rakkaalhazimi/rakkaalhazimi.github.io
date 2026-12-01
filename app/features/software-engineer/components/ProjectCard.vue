<script lang="ts" setup>
  import type { TimelineItem } from '@nuxt/ui';

  const props = defineProps<{
    title: string;
    description: string;
    link: string;
    imgPath: string;
    timelines: TimelineItem[];
  }>();
</script>

<template>
  <div
    class="
      flex flex-col
      rounded-lg
      bg-neutral-50 ring ring-default
    "
  >
    <LazyNuxtImg :src="props.imgPath" class="rounded-t-lg" />
    <MyPageVFlex class="justify-between p-4 sm:p-6 h-full">
      <div>
        <h3>{{ props.title }}</h3>
        <p class="text-muted text-base">{{ props.description }}</p>
      </div>
      <div class="grow-0 self-end">
        <UButton
          as="a"
          :href="props.link"
          target="_blank"
          rel="noopener noreferrer"
          trailing-icon="i-lucide-arrow-up-right"
          size="md"
          variant="outline"
          class="cursor-pointer"
        >
          Link
        </UButton>
      </div>
    </MyPageVFlex>
  </div>
</template>