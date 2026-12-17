<script lang="ts" setup>
  const props = withDefaults(defineProps<{
    title: string;
    description: string;
    categories: string[];
    link: string;
    imgPath: string;
    date: Date | string;
    images?: string[];
  }>(), {
    images: () => [],
  });

  const formattedDate = computed(() => {
    return new Date(props.date).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  });

  const previewOpen = ref(false);
  const previewIndex = ref(0);
  const previewActiveIndex = ref(0);
  const previewSession = ref(0);
  const imageLen = props.images.length;

  function openPreview(index: number) {
    previewIndex.value = index;
    previewActiveIndex.value = index;
    previewSession.value++;
    previewOpen.value = true;
  }
</script>

<template>
  <div>
    <p class="text-muted text-sm text-right mb-2">{{ formattedDate }}</p>

    <div class="
      ring ring-default
      hover:bg-primary/10 hover:ring-1 hover:ring-primary
    ">
    <NuxtImg
      :src="props.imgPath"
      class="w-full aspect-video object-cover"
      loading="lazy"
    />

    <MyPageVFlex :gap="4" class="p-4 sm:p-6">
      <MyPageHFlex :gap="2">
        <UBadge
          v-for="item in props.categories"
          variant="subtle"
          color="secondary"
          class="rounded-full"
        >
          {{ item }}
        </UBadge>
      </MyPageHFlex>
      
      <div>
        <h2>{{ props.title }}</h2>
        <p class="text-muted text-base">{{ props.description }}</p>
      </div>

      <div
        v-if="props.images.length"
        class="flex gap-2 overflow-x-auto pb-1"
      >
        <button
          v-for="(image, index) in props.images"
          :key="image"
          type="button"
          class="shrink-0 rounded-md overflow-hidden ring ring-default hover:ring-primary transition cursor-pointer"
          @click="openPreview(index)"
        >
          <NuxtImg
            :src="image"
            class="h-20 w-32 object-cover"
            loading="lazy"
          />
        </button>
      </div>
      
      <div class="self-end">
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

    <UModal
      v-model:open="previewOpen"
      fullscreen
      :close="false"
      :ui="{
        overlay: 'bg-black/80',
        content: 'bg-transparent divide-y-0',
        body: 'flex items-center justify-center p-4 sm:p-8',
      }"
    >
      <template #body>
        <UButton
          icon="i-lucide-x"
          color="neutral"
          variant="ghost"
          square
          aria-label="Close preview"
          class="fixed top-4 right-4 z-50 hover:bg-white/20! cursor-pointer"
          :ui="{ leadingIcon: 'text-white' }"
          @click="previewOpen = false"
        />
        <UCarousel
          :key="previewSession"
          :items="props.images"
          :start-index="previewIndex"
          :prev="{ variant: previewActiveIndex === 0 ? 'ghost' : 'subtle' }"
          :next="{ variant: previewActiveIndex >= imageLen - 1 ? 'ghost' : 'subtle' }"
          arrows
          class="w-full"
          :ui="{
            prev: 'start-4 sm:start-4',
            next: 'end-4 sm:end-4',
          }"
          @select="previewActiveIndex = $event"
        >
          <template #default="{ item }">
            <NuxtImg
              :src="item"
              class="w-full max-h-[calc(100dvh-4rem)] object-contain"
            />
          </template>
        </UCarousel>
      </template>
    </UModal>
    </div>
  </div>
</template>
