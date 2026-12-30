// 仅处理 CMS 文件服务的图片：后端响应带 no-store，浏览器 HTTP 缓存不会保存，
// 导致每次进入页面都要重新下载全部图片、逐张出现加载过程。
// 采用 stale-while-revalidate：命中缓存立即显示（无加载过程），同时后台刷新缓存，
// 这样后台原地替换图片后，下次访问就能看到新图。
const CACHE_NAME = 'cms-images-v2'
const MAX_ENTRIES = 150

self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.includes('/infra/file/')) return

  const cachePromise = caches.open(CACHE_NAME)
  const networkPromise = cachePromise.then(async (cache) => {
    const response = await fetch(request)
    if (response.ok) {
      await cache.put(request, response.clone())
      const keys = await cache.keys()
      if (keys.length > MAX_ENTRIES) {
        await Promise.all(
          keys.slice(0, keys.length - MAX_ENTRIES).map((key) => cache.delete(key))
        )
      }
    }
    return response
  })

  event.waitUntil(networkPromise.catch(() => {}))

  event.respondWith(
    cachePromise.then(async (cache) => {
      const cached = await cache.match(request)
      if (cached) return cached
      return networkPromise.catch(() => Response.error())
    })
  )
})
