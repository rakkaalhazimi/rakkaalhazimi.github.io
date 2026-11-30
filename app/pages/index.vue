<script setup lang="ts">
  import type { TabsItem } from '@nuxt/ui'

  const items = [
    {
      label: 'Software Engineer',
      icon: 'i-lucide-code',
      description: 'this is software engineer content',
      slot: 'software-engineer',
    },
    {
      label: 'Game',
      icon: 'i-lucide-gamepad-2',
      description: 'this is game content',
      slot: 'game',
    },
    {
      label: 'Cosplay',
      icon: 'i-lucide-drama',
      description: 'this is cosplay content',
      slot: 'cosplay',
    }
  ] satisfies TabsItem[];
</script>

<template>
  <div class="bg-hero min-h-screen">
    <UContainer class="max-w-5xl bg-default ring ring-default">
      <UPageHero
        title="Rakka Alhazimi"
        headline="Software Engineer, Gamer, Cosplayer"
        description="Versatile Software Engineer"
      >
        <template #headline>
          <UAvatar
            src="/avatar.jpg"
            alt="Rakka Alhazimi"
            sizes="128"
            :ui="{ root: 'w-24 h-24' }"
          />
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

    </UContainer>
  </div>
</template>