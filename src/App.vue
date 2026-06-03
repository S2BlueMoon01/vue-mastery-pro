<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { flatLessons } from '@/data/curriculum'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppTopbar from '@/components/layout/AppTopbar.vue'
import CertificateModal from '@/components/CertificateModal.vue'

const route = useRoute()
const sidebarOpen = ref(true)
const certOpen = ref(false)

const lessonIndex = computed(() => {
  const i = flatLessons.findIndex((l) => l.id === route.params.id)
  return i < 0 ? 0 : i
})
</script>

<template>
  <div class="flex h-screen overflow-hidden">
    <AppSidebar :open="sidebarOpen" @open-certificate="certOpen = true" />

    <div class="flex-1 flex flex-col min-w-0">
      <AppTopbar
        :lesson-index="lessonIndex"
        :lesson-total="flatLessons.length"
        @toggle-sidebar="sidebarOpen = !sidebarOpen"
      />

      <main class="flex-1 overflow-y-auto">
        <!-- RouterView render LessonView theo /lesson/:id -->
        <RouterView v-slot="{ Component }">
          <component :is="Component" />
        </RouterView>
      </main>
    </div>

    <CertificateModal :open="certOpen" @close="certOpen = false" />
  </div>
</template>
