<script lang="ts" setup>
  import type { Collections } from '@nuxt/content';
  import type { ScrollAreaItem } from '@nuxt/ui';

  const { data: cosplay } = await useAsyncData('cosplay', () => {
    return queryCollection('cosplay')
      .first()
  })

  type Cosplay = Collections['cosplay']['cosplay'][number];
  type CosplayAdapter = ScrollAreaItem & Cosplay;

  const cosplayCharacter = cosplay.value?.cosplay ?? [];
  const cosplayAdapter: CosplayAdapter[] = [];

  for (const item of cosplayCharacter) {
    cosplayAdapter.push({
      ...item,
      width: 480,
    })
  }

  // const scrollArea = useTemplateRef<HTMLDivElement>('scrollArea')
  // const { width } = useElementSize(scrollArea)

  const { width: windowWidth } = useWindowSize();
  const isMobile = computed(() => windowWidth.value <= 640);
  const isTablet = computed(() => windowWidth.value <= 768);
  const isDesktop = computed(() => windowWidth.value <= 1024);

  const lanes = computed(() => {
    if (isMobile.value) return 1
    if (isTablet.value) return 2
    return 3
  })

</script>

<template>
  <MyPageVFlex :gap="16">
    <MyHeaderWithContent header="h2" title="Characters" :gap="4">
      <p>Besides programming and gaming, I also do cosplay. Not one of the good cosplayer, just want to become an anime characher in real life</p>
      <UScrollArea
        ref="scrollArea"
        v-slot="{ item }"
        :items="cosplayAdapter"
        :virtualize="{
          lanes: lanes,
          gap: 16
        }"
      >
        <UCard
          :title="item.character"
          :description="item.event_name"
          :ui="{ body: 'p-0 sm:p-0' }"
        >
          <NuxtImg :src="item.img_path" :width="item.width" :height="item.height" loading="lazy"></NuxtImg>
        </UCard>
      </UScrollArea>
    </MyHeaderWithContent>
  </MyPageVFlex>
</template>