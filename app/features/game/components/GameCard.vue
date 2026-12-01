<script lang="ts" setup>
  const props = defineProps<{
    title: string;
    nickname: string;
    level: string;
    uid: string;
    logoPath: string;
    bgPath: string;
  }>();

  const toast = useToast();

  async function copyUid() {
    await navigator.clipboard.writeText(props.uid);
    toast.add({
      title: 'UID copied',
      description: props.uid,
      icon: 'i-lucide-check',
      color: 'success',
    });
  }
</script>

<template>
  <div class="
    p-4
    rounded-lg
    ring ring-default
    hover:-translate-y-1 hover:drop-shadow-lg/40
    transition-colors
    "
    :style="{
      backgroundImage: `linear-gradient(30deg,
        rgba(255,255,255,0.85) 0%,
        rgba(255,255,255,0.6) 45%,
        rgba(255,255,255,0) 70%),
        url(${props.bgPath})`,
      backgroundBlendMode: 'lighten',
      backgroundSize: 'cover',
    }"
  >
    <MyPageHFlex :gap="6">
      <NuxtImg
        :src="props.logoPath"
        densities="1"
        sizes="128"
        class="rounded-lg"
      />
      <div class="w-full">
        <h2>{{ props.title }}</h2>
        <p>Nickname: {{ props.nickname }}</p>
        <p>Level: {{ props.level }}</p>
        <div class="flex items-center gap-1">
          <p>UID: {{ props.uid }}</p>
          <UButton
            icon="i-lucide-copy"
            size="xs"
            variant="ghost"
            color="neutral"
            aria-label="Copy UID"
            @click="copyUid"
          />
        </div>
      </div>
    </MyPageHFlex>
  </div>
</template>
