<script setup lang="ts">
  import type { TimelineItem } from '@nuxt/ui';

  const items = ref<TimelineItem[]>([
    {
      date: 'Mar 15, 2025',
      title: 'Project Kickoff',
      description: 'Kicked off the project with team alignment. Set up project milestones and allocated resources.',
      icon: 'i-lucide-rocket'
    },
    {
      date: 'Mar 22 2025',
      title: 'Design Phase',
      description: 'User research and design workshops. Created wireframes and prototypes for user testing.',
      icon: 'i-lucide-palette'
    },
    {
      date: 'Mar 29 2025',
      title: 'Development Sprint',
      description: 'Frontend and backend development. Implemented core features and integrated with APIs.',
      icon: 'i-lucide-code'
    },
    {
      date: 'Apr 5 2025',
      title: 'Testing & Deployment',
      description: 'QA testing and performance optimization. Deployed the application to production.',
      icon: 'i-lucide-check-circle'
    }
  ]);
</script>

<template>
  <MyHeaderWithContent header="h1" title="Software Engineer" :gap="16">
    <MyHeaderWithContent header="h2" title="Skills" :gap="4">
      <MyHeaderWithContent header="h3" title="Programming Languages">
        <MyPageHFlex :gap="2">
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
        </MyPageHFlex>
      </MyHeaderWithContent>

      <MyHeaderWithContent header="h3" title="Frameworks">
        <MyPageHFlex :gap="2">
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
        </MyPageHFlex>
      </MyHeaderWithContent>

      <MyHeaderWithContent header="h3" title="Database">
        <MyPageHFlex :gap="2">
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
        </MyPageHFlex>
      </MyHeaderWithContent>

      <MyHeaderWithContent header="h3" title="Cloud">
        <MyPageHFlex :gap="2">
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
          <NuxtImg src="/software-engineer/skills/python.png"/>
        </MyPageHFlex>
      </MyHeaderWithContent>

    </MyHeaderWithContent>

    <MyHeaderWithContent header="h2" title="Experiences">
      <MyPageVFlex>
        <UTimeline :items="items"/>
      </MyPageVFlex>
    </MyHeaderWithContent>

    <MyHeaderWithContent header="h2" title="Projects">
      <MyPageVFlex>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <UCard title="Project" description="my project" class="w-full"></UCard>
          <UCard title="Project" description="my project" class="w-full"></UCard>
          <UCard title="Project" description="my project" class="w-full"></UCard>
          <UCard title="Project" description="my project" class="w-full"></UCard>
          <UCard title="Project" description="my project" class="w-full"></UCard>
          <UCard title="Project" description="my project" class="w-full"></UCard>
        </div>
      </MyPageVFlex>
    </MyHeaderWithContent>
  </MyHeaderWithContent>

</template>