<template>
  <MyHeaderWithContent header="h1" title="Cosplay" :gap="16">
    <MyHeaderWithContent header="h2" title="Characters" :gap="4">
      <p>Besides programming and gaming, I also do cosplay. Not one of the good cosplayer, just want to become an anime characher in real life</p>
      <div class="grid grid-cols-1 md:grid-cols-3">
        <UCard title="cosplay" description="test"></UCard>
        <UCard title="cosplay" description="test"></UCard>
        <UCard title="cosplay" description="test"></UCard>
        <UCard title="cosplay" description="test"></UCard>
      </div>
    </MyHeaderWithContent>
  </MyHeaderWithContent>
</template>