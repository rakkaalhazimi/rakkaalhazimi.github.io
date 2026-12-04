<template>
  <div class="bg-hero min-h-screen">
    <UContainer class="max-w-5xl bg-default ring ring-default">
      <div class="sticky top-4 z-50 flex justify-end">
        <div class="rounded-full bg-default ring ring-default p-1">
          <UColorModeButton class="rounded-full" />
        </div>
      </div>
      <slot />
    </UContainer>
  </div>
</template>