<script setup lang="ts">
withDefaults(
  defineProps<{
    /** 页面标题 */
    title: string
    /** 页面副标题 */
    subtitle?: string
    /** 顶部英文小标注 */
    overline?: string
  }>(),
  { subtitle: '', overline: '' }
)
</script>

<template>
  <!-- 上提 72px，让固定 Header 的透明渐变直接融入深色页头 -->
  <section class="relative overflow-hidden bg-ink-950 -mt-[72px]">
    <!-- 背景装饰（深空网格 + 低饱和光斑） -->
    <div class="absolute inset-0 tech-grid-dark opacity-50"></div>
    <div class="absolute -top-24 right-0 w-80 h-80 rounded-full bg-primary-500/10 blur-3xl"></div>
    <div class="absolute top-1/3 -left-24 w-72 h-72 rounded-full bg-cyan-400/10 blur-3xl"></div>
    <!-- 底部柔和过渡到页面浅色底 -->
    <div class="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[72px] pb-12">
      <!-- 顶部英文小标注 -->
      <div v-if="overline" class="flex items-center gap-3 mb-4">
        <span class="h-px w-10 bg-gradient-to-r from-transparent to-cyan-300/70"></span>
        <span class="text-xs sm:text-sm font-medium tracking-[0.3em] text-cyan-300/90">{{ overline }}</span>
      </div>

      <h1 class="text-3xl sm:text-4xl font-bold tracking-wide text-white">{{ title }}</h1>

      <p v-if="subtitle" class="mt-4 text-sm sm:text-base tracking-wider text-gray-400">
        {{ subtitle }}
      </p>
    </div>
  </section>
</template>
