<script setup lang="ts">
  import type { Collections } from '@nuxt/content';
  import type { TimelineItem } from '@nuxt/ui';



  const { data: softwareEngineer } = await useAsyncData('se', () => {
    return queryCollection('softwareEngineer')
      .first()
  })

  // Skills
  // console.log('SE: ', softwareEngineer.value);
  const programmingLanguages = softwareEngineer.value?.skills.programming_languages;
  const frameworks = softwareEngineer.value?.skills.frameworks;
  const database = softwareEngineer.value?.skills.database;
  const cloud = softwareEngineer.value?.skills.cloud;

  // Experiences
  type Experiences = Collections['softwareEngineer']['experiences'];
  type ExperienceAdapter = TimelineItem & Pick<Experiences[number], 'title' | 'company' | 'points'>;

  const experiences = softwareEngineer.value?.experiences ?? [];
  const items: ExperienceAdapter[] = [];

  for (const item of experiences) {
    const start = new Date(item.date_start);
    const end = new Date(item.date_end);
    const delta = getYearMonthDelta(start, end);

    const startString = getDateLocalString(start);
    const endString = getDateLocalString(end);

    items.push({
      title: item.title,
      company: item.company,
      points: item.points,
      date: `${startString} - ${endString}`,
      icon: 'i-lucide-rocket',
    });
  }
  // console.log(experiences);

  // Projects
  const projects = softwareEngineer.value?.projects;
</script>

<template>
  <MyHeaderWithContent header="h1" title="Software Engineer" :gap="16">
    <MyHeaderWithContent header="h2" title="Skills" :gap="4">
      <MyHeaderWithContent header="h3" title="Programming Languages">
        <MyPageHFlex :gap="2">
          <NuxtImg v-for="item in programmingLanguages" :src="item.icon_path" loading="lazy"/>
        </MyPageHFlex>
      </MyHeaderWithContent>

      <MyHeaderWithContent header="h3" title="Frameworks">
        <MyPageHFlex :gap="2">
          <NuxtImg v-for="item in frameworks" :src="item.icon_path" loading="lazy"/>
        </MyPageHFlex>
      </MyHeaderWithContent>

      <MyHeaderWithContent header="h3" title="Database">
        <MyPageHFlex :gap="2">
          <NuxtImg v-for="item in database" :src="item.icon_path" loading="lazy"/>
        </MyPageHFlex>
      </MyHeaderWithContent>

      <MyHeaderWithContent header="h3" title="Cloud">
        <MyPageHFlex :gap="2">
          <NuxtImg v-for="item in cloud" :src="item.icon_path" loading="lazy"/>
        </MyPageHFlex>
      </MyHeaderWithContent>

    </MyHeaderWithContent>

    <MyHeaderWithContent header="h2" title="Experiences">
      <MyPageVFlex>
        <UTimeline size="lg" :items="items">

          <!-- Title -->
          <template #title="{ item }">
            {{ item.title }} - {{ item.company }}
          </template>
          <!-- Description -->
          <template #description="{ item }">
            <ul class="list-disc list-inside space-y-1 mt-1">
              <li v-for="point in item.points" :key="point">
                {{ point }}
              </li>
            </ul>
          </template>

        </UTimeline>
      </MyPageVFlex>
    </MyHeaderWithContent>

    <MyHeaderWithContent header="h2" title="Projects">
      <MyPageVFlex>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <UCard
            v-for="item in projects"
            :title="item.title"
            :description="item.description"
            class="w-full"
            :ui="{ header: 'p-0 sm:p-0' }"
          >
            <template #header>
              <NuxtImg :src="item.img_path"/>
            </template>

            <p class="text-highlighted font-semibold">{{ item.title }}</p>
            <p class="mt-1 text-muted text-sm">{{ item.description }}</p>
            <NuxtLink :to="item.link">link</NuxtLink>
          </UCard>
        </div>
      </MyPageVFlex>
    </MyHeaderWithContent>
  </MyHeaderWithContent>

</template>