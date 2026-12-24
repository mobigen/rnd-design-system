<script setup>
import { computed, ref } from 'vue'
import { Bell } from '@lucide/vue'
import ANotificationList from '../../../../components/ANotificationList.vue'
import APopover from '../../../../components/APopover.vue'
import AButton from '../../../../components/AButton.vue'
import { notifications, notificationTabs } from '../playground/notifications.js'

const items = ref(notifications.map((n) => ({ ...n })))
const open = ref(false)
const last = ref('')
const unreadCount = computed(() => items.value.filter((n) => n.unread).length)

function select(n, close) {
  n.unread = false
  last.value = n.target
  close()
}
function readAll() {
  items.value.forEach((n) => (n.unread = false))
}
</script>

<template>
  <div class="flex items-center justify-between w-full">
    <span class="text-sm text-text-tertiary">{{ last ? `연 알림: ${last}` : '종을 눌러 알림을 엽니다.' }}</span>
    <APopover v-model="open" align="end" placement="bottom" :panel-width="440">
      <template #trigger="{ toggle, open: isOpen }">
        <span class="relative inline-flex">
          <AButton
            variant="ghost"
            size="md"
            icon-only
            :aria-label="unreadCount ? `알림, 읽지 않은 알림 ${unreadCount}개` : '알림'"
            aria-haspopup="dialog"
            :aria-expanded="isOpen"
            @click="toggle"
          >
            <Bell :size="20" aria-hidden="true" />
          </AButton>
          <span
            v-if="unreadCount"
            class="absolute top-1.5 right-1.5 size-2 rounded-full bg-status-danger-solid ring-2 ring-bg-surface pointer-events-none"
            aria-hidden="true"
          />
        </span>
      </template>
      <template #content="{ close }">
        <div
          role="dialog"
          aria-label="알림"
          class="flex flex-col w-110 h-120 rounded-lg border border-border-default bg-bg-surface shadow-elevation-2 overflow-hidden"
        >
          <ANotificationList :items="items" :tabs="notificationTabs" @select="select($event, close)" @read-all="readAll" />
        </div>
      </template>
    </APopover>
  </div>
</template>
