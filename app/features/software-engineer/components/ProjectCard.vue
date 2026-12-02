<script lang="ts" setup>
  import type { TimelineItem } from '@nuxt/ui';

  const props = defineProps<{
    title: string;
    description: string;
    categories: string[];
    link: string;
    imgPath: string;
    timelines: TimelineItem[];
  }>();
</script>

<template>
  <div
    class="
      cursor-default
      flex flex-col
      rounded-lg
      bg-neutral-50 ring ring-default
      hover:bg-primary-50 hover:ring-1 hover:ring-primary
      transition-color
    "
  >
    <div class="h-72 w-full">
      <NuxtImg
        :src="props.imgPath"
        class="w-full h-full object-cover rounded-t-lg"
        loading="lazy"
      />
    </div>
    <MyPageVFlex class="justify-between p-4 sm:p-6 min-h-48">
      <div>
        <MyPageHFlex :gap="2" class="mb-2">
          <UBadge
            v-for="item in props.categories"
            variant="subtle"
            color="secondary"
            class="rounded-full"
          >
            {{ item }}
          </UBadge>
        </MyPageHFlex>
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