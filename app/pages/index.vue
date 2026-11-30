<script setup lang="ts">
  import type { TabsItem } from '@nuxt/ui'

  const items = [
    {
      label: 'As a Programmer',
      icon: 'i-lucide-code',
      description: 'this is software engineer content',
      slot: 'software-engineer',
    },
    {
      label: 'As a Gamer',
      icon: 'i-lucide-gamepad-2',
      description: 'this is game content',
      slot: 'game',
    },
    {
      label: 'As a Cosplayer',
      icon: 'i-lucide-drama',
      description: 'this is cosplay content',
      slot: 'cosplay',
    }
  ] satisfies TabsItem[];
</script>

<template>
  <UPageHero
    title="Rakka Alhazimi"
    :ui="{ description: 'mt-4' }"
  >
    <template #headline>
      <UAvatar
        src="/avatar.jpg"
        alt="Rakka Alhazimi"
        sizes="128"
        :ui="{ root: 'w-24 h-24' }"
      />
    </template>

    <template #description>
      <p>Economics Graduate who learned programming since 2019</p>
      <p class="mt-4 text-sm font-semibold text-secondary">
          Programmer, Gamer, and Cosplayer
      </p>
    </template>
  </UPageHero>

  <!-- <UTabs :items="[ { label: 'rakka' } ]" class="w-full" /> -->
  <UTabs :items="items" :unmount-on-hide="false" :ui="{ trigger: 'grow' }" class="w-full" variant="link">
    <template #software-engineer="{ item }">
      <UContainer>
        <SoftwareEngineerView />
      </UContainer>
    </template>

    <template #game="{ item }">
      <UContainer>
        <GameView />
      </UContainer>
    </template>

    <template #cosplay="{ item }">
      <UContainer>
        <CosplayView />
      </UContainer>
    </template>
  </UTabs>
</template>