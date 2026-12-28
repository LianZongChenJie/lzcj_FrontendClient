<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { CompanyIntro } from '@/types'
import SectionTitle from '@/components/common/SectionTitle.vue'
import ImageViewer from '@/components/common/ImageViewer.vue'
import { cmsApi } from '@/api/cms'

const intro = ref<CompanyIntro>({ description: '', images: [] })
const isExpanded = ref(false)
const showImageViewer = ref(false)
const currentImage = ref('')

/** 折叠状态下最多展示的段落数 */
const COLLAPSED_PARAGRAPH_COUNT = 1

/**
 * 将公司介绍文本拆分为段落列表：
 * 1. 优先按空行分段（兼容 Windows 的 \r\n\r\n）；
 * 2. 若整段文本没有空行，退化为按单个换行分段；
 * 3. 过滤空白段落。
 * 后台文本框录入时常以单个回车分段，此处的兼容保证「查看更多/收起」始终有效。
 */
const paragraphs = computed(() => {
  const text = (intro.value.description || '').trim()
  if (!text) return []
  let list = text
    .split(/(?:\r?\n){2,}/)
    .map((item) => item.trim())
    .filter(Boolean)
  if (list.length <= 1) {
    list = text
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean)
  }
  return list
})

/** 当前实际渲染的段落（折叠时只取前 N 段） */
const visibleParagraphs = computed(() =>
  isExpanded.value
    ? paragraphs.value
    : paragraphs.value.slice(0, COLLAPSED_PARAGRAPH_COUNT)
)

/** 段落多于 1 段时才需要展示「查看更多/收起」按钮 */
const canToggle = computed(() => paragraphs.value.length > COLLAPSED_PARAGRAPH_COUNT)

/** 从 CMS 接口加载公司介绍 */
async function loadCompanyIntro() {
  try {
    const res = await cmsApi.getCompanyIntro()
    const data = res.data
    if (data) {
      intro.value = {
        description: data.description || '',
        images: Array.isArray(data.images) ? data.images : []
      }
    }
  } catch (e) {
    console.error('公司介绍加载失败', e)
  }
}

function openImageViewer(src: string) {
  currentImage.value = src
  showImageViewer.value = true
}

onMounted(() => {
  loadCompanyIntro()
})
</script>

<template>
  <section id="company-intro" class="relative py-16 lg:py-24 bg-white overflow-hidden">
    <!-- 背景装饰 -->
    <div class="absolute inset-0 tech-grid-light"></div>
    <div class="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary-100/60 blur-3xl"></div>
    <div class="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-cyan-100/50 blur-3xl"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle title="公司介绍" subtitle="关于我们，了解联纵宸捷" />

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <!-- 左侧图片 -->
        <div class="grid grid-cols-2 gap-4">
          <div
            v-for="(img, index) in intro.images"
            :key="index"
            class="group relative tech-corner tech-corner-hover rounded-xl overflow-hidden ring-1 ring-primary-100/80 hover:ring-primary-300 hover:shadow-glow cursor-pointer transition-all duration-300"
            @click="openImageViewer(img)"
          >
            <img
              :src="img"
              :alt="`公司风采${index + 1}`"
              class="w-full h-48 object-cover group-hover:scale-[1.04] transition-transform duration-300"
            />
          </div>
        </div>

        <!-- 右侧文字 -->
        <div>
          <div class="flex items-center gap-3 mb-4">
            <span class="w-1.5 h-6 rounded-full bg-gradient-to-b from-primary-500 to-cyan-400 shadow-glow-sm"></span>
            <h3 class="text-xl font-bold text-gray-800">关于联纵宸捷</h3>
          </div>

          <div class="text-gray-600 leading-relaxed space-y-4">
            <p v-for="(p, index) in visibleParagraphs" :key="index">{{ p }}</p>
          </div>

          <button
            v-if="canToggle"
            class="mt-6 px-6 py-2.5 bg-gradient-to-r from-primary-600 to-cyan-500 hover:from-primary-500 hover:to-cyan-400 text-white rounded-lg text-sm font-medium tracking-wider shadow-glow-sm hover:shadow-glow transition-all duration-300"
            @click="isExpanded = !isExpanded"
          >
            {{ isExpanded ? '收起 ↑' : '查看更多 →' }}
          </button>
        </div>
      </div>
    </div>

    <!-- 图片预览 -->
    <ImageViewer
      :visible="showImageViewer"
      :src="currentImage"
      @close="showImageViewer = false"
    />
  </section>
</template>
