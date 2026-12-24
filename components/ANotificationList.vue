<template>
  <!-- 알림 목록: 제목 줄(읽지 않은 것만, 모두 읽음), 종류 탭, 날짜 묶음별 항목. 팝오버 틀(테두리, 그림자, role="dialog")은 호출부가 감싼다 -->
  <section :aria-labelledby="titleId" class="flex flex-col min-h-0 h-full font-sans">
    <div class="flex flex-col gap-4 px-6 pt-6" :class="!tabs.length && 'pb-1'">
      <div class="flex items-center justify-between gap-4">
        <h2 :id="titleId" class="m-0 text-2xl font-bold text-text-primary">{{ title }}</h2>
        <div class="flex items-center gap-3">
          <ASwitch :model-value="unreadOnlyValue" @update:model-value="setUnreadOnly">
            <span class="text-sm text-text-secondary">{{ unreadOnlyLabel }}</span>
          </ASwitch>
          <AButton variant="ghost" size="sm" :disabled="!unreadCount" @click="$emit('read-all')">{{ readAllLabel }}</AButton>
        </div>
      </div>
      <ALineTabs v-if="tabs.length" :model-value="tabValue" :tabs="tabs" :aria-label="tabsLabel" @update:model-value="setTab" />
    </div>

    <div class="flex-1 min-h-0 overflow-y-auto pb-2">
      <p v-if="!groups.length" class="m-0 px-6 py-10 text-sm text-text-secondary text-center">
        {{ unreadOnlyValue ? emptyUnreadText : emptyText }}
      </p>
      <section v-for="g in groups" :key="g.label">
        <h3 class="m-0 px-6 pt-5 pb-1 text-xs font-semibold text-text-secondary">{{ g.label }}</h3>
        <ul class="m-0 p-0 list-none">
          <li v-for="(n, i) in g.items" :key="n.id ?? i">
            <button
              type="button"
              class="flex w-full gap-3 px-6 py-3 text-left bg-transparent border-none cursor-pointer font-sans hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring"
              @click="$emit('select', n)"
            >
              <!-- 사람이 보낸 알림은 사진이나 이니셜, 시스템 알림은 이름 앞 두 글자를 쓴다. 이름이 바로 옆에 있으므로 아바타는 읽지 않는다 -->
              <AAvatar :src="n.avatar" :alt="''" :initials="n.initials || n.who.slice(0, 2)" size="lg" aria-hidden="true" />
              <span class="flex flex-col gap-1 flex-1 min-w-0">
                <span class="text-sm text-text-primary">
                  <span v-if="n.unread" class="sr-only">읽지 않음, </span>
                  <span class="font-semibold">{{ n.who }}</span> {{ n.text }}
                  <span v-if="n.time" class="text-text-tertiary">{{ n.time }}</span>
                </span>
                <span v-if="n.target" class="flex items-start gap-1.5 text-sm text-text-primary">
                  <component :is="n.icon" v-if="n.icon" :size="16" class="mt-0.5 shrink-0 text-text-secondary" aria-hidden="true" />
                  {{ n.target }}
                </span>
                <span v-if="n.meta" class="text-xs text-text-secondary">{{ n.meta }}</span>
              </span>
              <!-- 읽지 않은 항목 표시. 종의 빨간 점과 구분해 목록 안에서는 파란 점을 쓴다 -->
              <span
                class="mt-2 size-2 shrink-0 rounded-full"
                :class="n.unread ? 'bg-action-primary' : 'bg-transparent'"
                aria-hidden="true"
              />
            </button>
          </li>
        </ul>
      </section>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, useId, watch } from 'vue'
import AAvatar from './AAvatar.vue'
import AButton from './AButton.vue'
import ALineTabs from './ALineTabs.vue'
import ASwitch from './ASwitch.vue'

const props = defineProps({
  /* 알림 항목. [{ id, who, text, time, avatar, initials, icon, target, meta, unread, group, tab }] */
  items: { type: Array, required: true },
  /* 날짜 묶음 순서. 항목의 group 이 이 목록에 없으면 보이지 않는다 */
  groupOrder: { type: Array, default: () => ['오늘', '이번 주', '이전'] },
  /* 알림 종류 탭. [{ value, label }]. 비우면 탭 줄을 그리지 않고 모든 항목을 보인다 */
  tabs: { type: Array, default: () => [] },
  /* 선택된 탭 값(v-model:tab). 주지 않으면 첫 탭에서 시작한다 */
  tab: { type: String, default: undefined },
  /* 읽지 않은 것만 보기(v-model:unread-only) */
  unreadOnly: { type: Boolean, default: undefined },
  /* 제목. 영역 이름으로도 읽힌다 */
  title: { type: String, default: '알림' },
  /* 탭 묶음 이름 */
  tabsLabel: { type: String, default: '알림 종류' },
  /* 읽지 않은 것만 스위치 글자 */
  unreadOnlyLabel: { type: String, default: '읽지 않은 것만' },
  /* 모두 읽음 버튼 글자 */
  readAllLabel: { type: String, default: '모두 읽음' },
  /* 보일 알림이 없을 때 문구 */
  emptyText: { type: String, default: '알림이 없습니다' },
  /* 읽지 않은 것만 켰는데 없을 때 문구 */
  emptyUnreadText: { type: String, default: '읽지 않은 알림이 없습니다' }
})
const emit = defineEmits(['select', 'read-all', 'update:tab', 'update:unreadOnly'])

const titleId = useId()

/* v-model 을 주지 않아도 쓸 수 있게 안쪽 값을 두고, 주면 그 값을 따른다 */
const innerTab = ref(props.tab ?? props.tabs[0]?.value)
const innerUnread = ref(props.unreadOnly ?? false)
watch(
  () => props.tab,
  (v) => v !== undefined && (innerTab.value = v)
)
watch(
  () => props.unreadOnly,
  (v) => v !== undefined && (innerUnread.value = v)
)
const tabValue = computed(() => innerTab.value)
const unreadOnlyValue = computed(() => innerUnread.value)
function setTab(v) {
  innerTab.value = v
  emit('update:tab', v)
}
function setUnreadOnly(v) {
  innerUnread.value = v
  emit('update:unreadOnly', v)
}

/* 모두 읽음 버튼은 탭과 상관없이 읽지 않은 항목이 하나라도 있으면 켠다. 호출부가 전체를 읽음 처리하기 때문이다 */
const unreadCount = computed(() => props.items.filter((n) => n.unread).length)

const groups = computed(() =>
  props.groupOrder
    .map((label) => ({
      label,
      items: props.items.filter(
        (n) => n.group === label && (!props.tabs.length || n.tab === tabValue.value) && (!unreadOnlyValue.value || n.unread)
      )
    }))
    .filter((g) => g.items.length)
)
</script>
