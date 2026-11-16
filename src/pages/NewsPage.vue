<script setup lang="ts">
import NewsSection from '@/components/news/NewsSection.vue'
import AnnouncementSection from '@/components/news/AnnouncementSection.vue'
import PageHero from '@/components/common/PageHero.vue'
</script>

<template>
  <div>
    <PageHero
      overline="NEWS CENTER"
      title="公司动态"
      subtitle="新闻中心 · 公司公告"
    />
    <NewsSection />
    <AnnouncementSection />
  </div>
</template>
