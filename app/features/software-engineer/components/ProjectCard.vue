<script lang="ts" setup>
  import type { TimelineItem } from '@nuxt/ui';

  const props = defineProps<{
    title: string;
    description: string;
    imgPath: string;
    timelines: TimelineItem[];
  }>();
</script>

<template>
  <div className="
      grid grid-cols-2
      rounded-lg
      bg-default ring ring-default divide-y divide-default
    ">
    <div>
      <LazyNuxtImg :src="props.imgPath"></LazyNuxtImg>
    </div>

    <div className="relative">
      <!-- "absolute inset-0" prevent the col height to follow the grid -->
      <div className="absolute inset-4 overflow-y-auto">
        <MyPageVFlex :gap="8">
          <MyPageVFlex :gap="4">
            <h3>{{ props.title }}</h3>
            <p class="text-muted text-base">{{ props.description }}</p>
          </MyPageVFlex>
          <UTimeline size="sm" :items="props.timelines" :defaultValue="props.timelines.length"/>
        </MyPageVFlex>
      </div>
    </div>
  </div>
</template>