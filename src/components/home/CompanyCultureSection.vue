<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { Culture } from '@/types'
import { cmsApi } from '@/api/cms'
import SectionTitle from '@/components/common/SectionTitle.vue'

const culture = ref<Culture>({ mission: '', vision: '', values: '' })

const cultureItems = computed(() => [
  {
    key: 'mission',
    title: '使命',
    content: culture.value.mission,
    icon: 'M13 10V3L4 14h7v7l9-11h-7z'
  },
  {
    key: 'vision',
    title: '愿景',
    content: culture.value.vision,
    icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
  },
  {
    key: 'values',
    title: '价值观',
    content: culture.value.values,
    icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
  }
])

/** 从 CMS 接口加载企业文化 */
async function loadCulture() {
  try {
    const res = await cmsApi.getCompanyCulture()
    if (res.data) {
      culture.value = res.data
    }
  } catch (error) {
    console.error('企业文化加载失败', error)
  }
}

onMounted(loadCulture)
</script>

<template>
  <section
    id="company-culture"
    class="relative py-16 lg:py-24 bg-deep-space overflow-hidden"
  >
    <!-- 背景装饰（深空网格 + 低饱和光斑） -->
    <div class="absolute inset-0 tech-grid-dark opacity-60"></div>
    <div class="absolute -top-24 right-0 w-80 h-80 rounded-full bg-primary-500/15 blur-3xl"></div>
    <div class="absolute -bottom-24 left-0 w-80 h-80 rounded-full bg-cyan-400/10 blur-3xl"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle title="企业文化" subtitle="我们的精神内核与行为准则" variant="dark" />

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="item in cultureItems"
          :key="item.key"
          class="group text-center p-8 rounded-2xl bg-white/[0.07] border border-white/15 tech-corner tech-corner-hover hover:bg-white/[0.12] hover:shadow-glow transition-all duration-300 hover:-translate-y-1"
        >
          <div class="w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-br from-primary-500 to-cyan-400 flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-shadow duration-300">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="item.icon" />
            </svg>
          </div>
          <h3 class="text-xl font-bold text-white mb-3">{{ item.title }}</h3>
          <p class="text-gray-400 leading-relaxed">{{ item.content }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
