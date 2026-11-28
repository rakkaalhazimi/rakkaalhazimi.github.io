<script lang="ts" setup>
  const { data: game } = await useAsyncData('game', () => {
    return queryCollection('game')
      .first()
  })
  const gachaGames = game.value?.gacha_games;
</script>

<template>
  <MyHeaderWithContent header="h1" title="Game" :gap="16">
    <MyHeaderWithContent header="h2" title="Gacha Games" :gap="4">
      <p>I have played a lot of gacha games in the past and until now. I have retired on some of the games but I still play small amount of them. Feel free to add me in-game and contact me.</p>
      <div class="grid grid-cols-1 md:grid-cols-2">
        <UCard
          v-for="item in gachaGames"
          :title="item.title"
          :description="item.nickname"
        >
          <template #header>
            <MyPageHFlex :gap="6">
              <NuxtImg :src="item.logo_path"/>
              <div>
                <h2>{{ item.title  }}</h2>
                <p>Nickname: {{ item.nickname }}</p>
                <p>Level: {{ item.level }}</p>
                <p>UID: {{ item.uid }}</p>
              </div>
            </MyPageHFlex>

          </template>
        </UCard>

      </div>
    </MyHeaderWithContent>
  </MyHeaderWithContent>
</template>