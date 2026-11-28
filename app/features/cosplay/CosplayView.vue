<script lang="ts" setup>
  const { data: cosplay } = await useAsyncData('cosplay', () => {
    return queryCollection('cosplay')
      .first()
  })
  const cosplayCharacter = cosplay.value?.cosplay;
  console.log('Cosplay: ', cosplayCharacter);
</script>

<template>
  <MyHeaderWithContent header="h1" title="Cosplay" :gap="16">
    <MyHeaderWithContent header="h2" title="Characters" :gap="4">
      <p>Besides programming and gaming, I also do cosplay. Not one of the good cosplayer, just want to become an anime characher in real life</p>
      <div class="grid grid-cols-1 md:grid-cols-3">
        <UCard
          v-for="item in cosplayCharacter"
          :title="item.character"
          :description="item.event_name"
        ></UCard>
      </div>
    </MyHeaderWithContent>
  </MyHeaderWithContent>
</template>