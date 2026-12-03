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
    })
  }
</script>

<template>
  <MyPageVFlex :gap="16">
    <MyHeaderWithContent header="h2" title="Characters" :gap="4">
      <p>Besides programming and gaming, I also do cosplay. Not one of the good cosplayer, just want to become an anime characher in real life</p>
      <UScrollArea
        v-slot="{ item }"
        :items="cosplayAdapter"
        :virtualize="{
          lanes: 3,
          gap: 16
        }"
      >
        <UCard
          :title="item.character"
          :description="item.event_name"
          :ui="{ body: 'p-0 sm:p-0' }"
        >
          <NuxtImg :src="item.img_path" loading="lazy"></NuxtImg>
        </UCard>
      </UScrollArea>
    </MyHeaderWithContent>
  </MyPageVFlex>
</template>