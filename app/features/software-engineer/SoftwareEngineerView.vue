<script setup lang="ts">
  import type { Collections } from '@nuxt/content';
  import type { TimelineItem } from '@nuxt/ui';



  const { data: softwareEngineer } = await useAsyncData('se', () => {
    return queryCollection('softwareEngineer')
      .first()
  })

  // About
  const about = softwareEngineer.value?.about;

  // Skills
  // console.log('SE: ', softwareEngineer.value);
  const programmingLanguages = softwareEngineer.value?.skills.programming_languages;
  const frameworks = softwareEngineer.value?.skills.frameworks;
  const database = softwareEngineer.value?.skills.database;
  const cloud = softwareEngineer.value?.skills.cloud;
  const thirdParty = softwareEngineer.value?.skills.third_party;

  // Experiences
  type Experiences = Collections['softwareEngineer']['experiences'];
  type ExperienceAdapter = TimelineItem & Pick<Experiences[number], 'title' | 'company' | 'points'>;

  const experiences = softwareEngineer.value?.experiences ?? [];
  experiences.sort((a, b) => b.date_start.localeCompare(a.date_start));
  const expTimelines: ExperienceAdapter[] = [];

  for (const item of experiences) {
    const start = new Date(item.date_start);
    const end = new Date(item.date_end);
    const delta = getYearMonthDelta(start, end);

    const startString = getDateLocalString(start);
    const endString = getDateLocalString(end);

    expTimelines.push({
      title: item.title,
      company: item.company,
      points: item.points,
      date: `${startString} - ${endString}`,
      avatar: {
        src: item.icon_path,
      }
    });
  }
  // console.log(experiences);

  // Projects
  type Projects = Collections['softwareEngineer']['projects'];
  type ProjectsTimeline = {
    timelines: TimelineItem[],
  };
  type ProjectsAdapter = ProjectsTimeline & Projects[number];

  const projects = softwareEngineer.value?.projects ?? [];
  projects.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  const projAdapters: ProjectsAdapter[] = [];

  for (const item of projects) {
    const timelines: TimelineItem[] = [];
    for (const [index, p] of item.process.entries()) {
      timelines.push({
        title: p,
        date: `Step#${index + 1}`,
        icon: 'i-lucide-check',
      })
    }
    projAdapters.push({
      ...item,
      timelines,
    })
  }

</script>

<template>
  <MyPageVFlex :gap="16">
    <MyHeaderWithContent header="h2" title="Software Engineer" :gap="8">
      <p>{{ about }}</p>
    </MyHeaderWithContent>
    <MyHeaderWithContent header="h2" title="Skills" :gap="8">
      <MyHeaderWithContent header="h3" title="Programming Languages">
        <MyPageHFlex :gap="2">
          <SkillCard
            v-for="item in programmingLanguages"
            :name="item.name"
            :icon-path="item.icon_path"
          />
        </MyPageHFlex>
      </MyHeaderWithContent>

      <MyHeaderWithContent header="h3" title="Web Frameworks">
        <MyPageHFlex :gap="2">
          <SkillCard v-for="item in frameworks" :name="item.name" :icon-path="item.icon_path"/>
        </MyPageHFlex>
      </MyHeaderWithContent>

      <MyHeaderWithContent header="h3" title="Database">
        <MyPageHFlex :gap="2">
          <SkillCard v-for="item in database" :name="item.name" :icon-path="item.icon_path"/>
        </MyPageHFlex>
      </MyHeaderWithContent>

      <MyHeaderWithContent header="h3" title="Cloud">
        <MyPageHFlex :gap="2">
          <SkillCard v-for="item in cloud" :name="item.name" :icon-path="item.icon_path"/>
        </MyPageHFlex>
      </MyHeaderWithContent>

      <MyHeaderWithContent header="h3" title="Third Party">
        <MyPageHFlex :gap="2">
          <SkillCard v-for="item in thirdParty" :name="item.name" :icon-path="item.icon_path"/>
        </MyPageHFlex>
      </MyHeaderWithContent>

    </MyHeaderWithContent>

    <MyHeaderWithContent header="h2" title="Experiences">
      <MyPageVFlex>
        <UTimeline
          size="lg"
          :items="expTimelines"
          :ui="{ title: 'text-base md:text-lg font-bold', description: 'text-sm md:text-base' }"
        >

          <!-- Title -->
          <template #title="{ item }">
            {{ item.title }} - {{ item.company }}
          </template>
          <!-- Description -->
          <template #description="{ item }">
            <ul class="list-disc list-outside space-y-1 pl-3 mt-1">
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
        <div class="grid grid-cols-1 gap-8">
          <ProjectSteamCard
            v-for="item in projAdapters"
            :title="item.title"
            :description="item.description"
            :categories="item.categories"
            :link="item.link"
            :date="item.date"
            :img-path="item.img_path"
            :images="item.images ?? []"
          ></ProjectSteamCard>
          <!-- <UPageCard
            v-for="item in projAdapters"
            orientation="horizontal"
            reverse
            :ui="{ container: 'p-0 sm:p-0', header: 'overflow-y-scroll' }"
          >
            <template #header>
              <h3>{{ item.title }}</h3>
              <p>
                <span>Goal:</span>
                <span>{{ item.goal }}</span>
              </p>
              <p>Process:</p>
              <UTimeline :items="item.timelines"/>
            </template>
            <NuxtImg :src="item.img_path" class="w-full"/>
          </UPageCard> -->
        </div>
      </MyPageVFlex>
    </MyHeaderWithContent>
  </MyPageVFlex>

</template>