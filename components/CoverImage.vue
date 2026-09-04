<template>
  <img
    :src="unsplashSrc(src, width)"
    :srcset="unsplashSrcset(src)"
    :sizes="sizes"
    :alt="alt"
    :width="width"
    :height="height"
    :loading="priority ? 'eager' : 'lazy'"
    :fetchpriority="priority ? 'high' : 'low'"
    :decoding="priority ? 'sync' : 'async'"
  />
</template>

<script setup lang="ts">
import { unsplashSrc, unsplashSrcset } from '~/utils/image'

withDefaults(defineProps<{
  src: string
  alt?: string
  sizes?: string
  priority?: boolean
  width?: number
  height?: number
}>(), {
  alt: '',
  sizes: '100vw',
  priority: false,
  width: 1400,
  height: 933
})
</script>
