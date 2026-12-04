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
    relative
    p-4
    rounded-lg
    ring ring-default
    hover:-translate-y-1 hover:drop-shadow-lg/40
    transition-colors
    "
    :style="{
      backgroundImage: `url(${props.bgPath})`,
      backgroundSize: 'cover',
    }"
  >
    <div class="
      pointer-events-none absolute inset-0 rounded-lg
      bg-linear-30 from-white/85 via-white/60 to-transparent
      dark:from-black/85 dark:via-black/60 dark:to-transparent
    "></div>
    <MyPageHFlex :gap="6" class="relative">
      <NuxtImg
        :src="props.logoPath"
        sizes="96"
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
