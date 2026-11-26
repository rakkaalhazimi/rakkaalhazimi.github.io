<template>
  <MyHeaderWithContent header="h1" title="Game" :gap="16">
    <MyHeaderWithContent header="h2" title="Gacha Games" :gap="4">
      <p>I have played a lot of gacha games in the past and until now. I have retired on some of the games but I still play small amount of them. Feel free to add me in-game and contact me.</p>
      <div class="grid grid-cols-1 md:grid-cols-2">
        <UCard title="game name" description="test" class="w-full"></UCard>
        <UCard title="game name" description="test" class="w-full"></UCard>
        <UCard title="game name" description="test" class="w-full"></UCard>
        <UCard title="game name" description="test" class="w-full"></UCard>
        <UCard title="game name" description="test" class="w-full"></UCard>
      </div>
    </MyHeaderWithContent>
  </MyHeaderWithContent>
</template>