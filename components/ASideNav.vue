<template>
  <aside class="flex flex-col w-(--nav-sidebar-width) shrink-0 bg-bg-surface border-r border-border-subtle font-sans">
    <!-- 머리. 위쪽 막대와 같은 높이(h-16)와 아래 선을 둬서 선이 본문까지 한 줄로 이어지게 한다 -->
    <div class="flex items-center h-16 px-3 shrink-0 border-b border-border-subtle">
      <slot name="header">
        <component
          :is="switchable ? 'button' : 'div'"
          :type="switchable ? 'button' : undefined"
          :aria-label="switchable ? `${switchLabel}, 현재 ${title}` : undefined"
          class="flex items-center gap-2.5 w-full min-w-0 p-2 rounded-md border-none bg-transparent text-left font-sans"
          :class="switchable ? 'cursor-pointer hover:bg-bg-surface-hover focus-visible:outline-2 focus-visible:outline-focus-ring' : ''"
          @click="switchable && $emit('switch')"
        >
          <span class="grid place-items-center size-8 shrink-0 rounded-lg bg-action-primary text-text-inverse" aria-hidden="true">
            <component :is="icon" v-if="icon" :size="18" />
            <span v-else class="text-sm font-bold">{{ title.slice(0, 1) }}</span>
          </span>
          <span class="flex flex-col min-w-0 flex-1">
            <span class="text-sm font-semibold text-text-primary truncate">{{ title }}</span>
            <span v-if="subtitle" class="text-xs text-text-tertiary truncate">{{ subtitle }}</span>
          </span>
          <ChevronsUpDown v-if="switchable" :size="16" class="shrink-0 text-icon-muted" aria-hidden="true" />
        </component>
      </slot>
    </div>

    <slot name="top">
      <div v-if="searchLabel" class="px-3 pt-4">
        <button
          type="button"
          class="flex items-center gap-2 w-full h-control-md px-3 rounded-md border border-border-default bg-bg-surface text-sm text-text-tertiary cursor-pointer font-sans hover:border-border-strong focus-visible:outline-2 focus-visible:outline-focus-ring"
          :aria-keyshortcuts="searchShortcutAria || undefined"
          @click="$emit('search')"
        >
          <Search :size="16" aria-hidden="true" />
          <span class="flex-1 text-left">{{ searchLabel }}</span>
          <kbd v-if="searchShortcut" class="px-1.5 rounded-sm border border-border-default text-xs text-text-tertiary font-sans">{{
            searchShortcut
          }}</kbd>
        </button>
      </div>
    </slot>

    <nav :aria-label="ariaLabel" class="flex-1 min-h-0 flex flex-col gap-5 px-3 py-4 overflow-y-auto">
      <div v-for="(g, gi) in items" :key="g.group ?? gi" class="flex flex-col gap-0.5">
        <span v-if="g.group" class="px-3 pb-1 text-xs text-text-tertiary">{{ g.group }}</span>
        <template v-for="item in g.items" :key="item.value">
          <!-- 하위 메뉴가 있는 항목은 이동하지 않고 펼치기만 하므로 링크가 아니라 버튼이다 -->
          <button
            v-if="item.children?.length"
            type="button"
            :aria-expanded="isOpen(item)"
            class="flex items-center gap-3 w-full h-9 px-3 rounded-md border-none bg-transparent text-base text-left cursor-pointer font-sans focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring"
            :class="
              hasCurrentChild(item)
                ? 'text-text-primary font-semibold hover:bg-bg-surface-hover'
                : 'text-text-secondary hover:bg-bg-surface-hover hover:text-text-primary'
            "
            @click="toggle(item)"
          >
            <component :is="item.icon" v-if="item.icon" :size="18" aria-hidden="true" class="shrink-0 text-icon-muted" />
            <span class="flex-1 min-w-0 truncate">{{ item.label }}</span>
            <ChevronDown
              :size="16"
              aria-hidden="true"
              class="shrink-0 text-icon-muted transition-transform duration-(--duration-fast)"
              :class="isOpen(item) ? 'rotate-180' : ''"
            />
          </button>
          <a
            v-else
            :href="item.href || '#'"
            :aria-current="item.value === modelValue ? 'page' : undefined"
            class="relative flex items-center gap-3 h-9 px-3 rounded-md text-base no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring"
            :class="
              item.value === modelValue
                ? 'bg-bg-surface-selected text-tone-primary-text font-semibold'
                : 'text-text-secondary hover:bg-bg-surface-hover hover:text-text-primary'
            "
            @click="onSelect($event, item)"
          >
            <!-- 면 색만으로는 옅어서 사이드바 왼쪽 끝에 막대를 더한다. 장식이라 읽지 않는다 -->
            <span
              v-if="item.value === modelValue"
              class="absolute -left-3 top-1.5 bottom-1.5 w-1 rounded-r-full bg-action-primary"
              aria-hidden="true"
            />
            <component
              :is="item.icon"
              v-if="item.icon"
              :size="18"
              aria-hidden="true"
              class="shrink-0"
              :class="item.value === modelValue ? 'text-action-primary' : 'text-icon-muted'"
            />
            <span class="flex-1 min-w-0 truncate">{{ item.label }}</span>
            <ABadge v-if="item.badge" :tone="item.badgeTone || 'danger'" size="sm">{{ item.badge }}</ABadge>
            <span v-else-if="item.count != null" class="text-xs text-text-tertiary">{{ item.count }}</span>
          </a>
          <div v-if="item.children?.length && isOpen(item)" class="flex flex-col gap-0.5 ml-5.5 pl-3 border-l border-border-subtle">
            <a
              v-for="c in item.children"
              :key="c.value"
              :href="c.href || '#'"
              :aria-current="c.value === modelValue ? 'page' : undefined"
              class="flex items-center gap-2 h-8 px-3 rounded-md text-sm no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring"
              :class="
                c.value === modelValue
                  ? 'bg-bg-surface-selected text-tone-primary-text font-semibold'
                  : 'text-text-secondary hover:bg-bg-surface-hover hover:text-text-primary'
              "
              @click="onSelect($event, c)"
            >
              <span class="flex-1 min-w-0 truncate">{{ c.label }}</span>
              <ABadge v-if="c.badge" :tone="c.badgeTone || 'danger'" size="sm">{{ c.badge }}</ABadge>
              <span v-else-if="c.count != null" class="text-xs text-text-tertiary">{{ c.count }}</span>
            </a>
          </div>
        </template>
      </div>
    </nav>

    <slot name="footer">
      <div v-if="links.length" class="flex flex-col gap-0.5 px-3 py-3 shrink-0 border-t border-border-subtle">
        <a
          v-for="l in links"
          :key="l.value"
          :href="l.href || '#'"
          :aria-current="l.value === modelValue ? 'page' : undefined"
          class="flex items-center gap-3 h-9 px-3 rounded-md text-base no-underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring"
          :class="
            l.value === modelValue
              ? 'bg-bg-surface-selected text-tone-primary-text font-semibold'
              : 'text-text-secondary hover:bg-bg-surface-hover hover:text-text-primary'
          "
          @click="onSelect($event, l)"
        >
          <component :is="l.icon" v-if="l.icon" :size="18" aria-hidden="true" class="shrink-0 text-icon-muted" />
          <span class="flex-1 min-w-0 truncate">{{ l.label }}</span>
          <template v-if="l.dot">
            <span class="sr-only">, 새 글 있음</span>
            <span class="size-1.5 rounded-full bg-status-danger-solid" aria-hidden="true" />
          </template>
        </a>
      </div>
      <div v-if="user" class="flex items-center gap-2.5 px-4 py-3 shrink-0 border-t border-border-subtle">
        <!-- 이름이 옆에 보이므로 사진은 읽지 않는다 -->
        <AAvatar :src="user.src" alt="" :initials="user.initials || user.name.slice(0, 2)" size="md" aria-hidden="true" />
        <span class="flex flex-col min-w-0 flex-1">
          <span class="text-sm font-semibold text-text-primary truncate">{{ user.name }}</span>
          <span v-if="user.role" class="text-xs text-text-tertiary truncate">{{ user.role }}</span>
        </span>
        <ADropdownMenu
          v-if="userMenu.length"
          icon-only
          size="sm"
          variant="ghost"
          align="end"
          :aria-label="userMenuLabel"
          :sections="userMenu"
          @select="$emit('user-select', $event)"
        >
          <template #trigger><Ellipsis :size="16" aria-hidden="true" /></template>
        </ADropdownMenu>
      </div>
    </slot>
  </aside>
</template>

<script setup>
/**
 * 앱 주 메뉴 사이드바. 위에서부터 서비스(과제) 표시, 메뉴 검색, 묶음 메뉴, 보조 링크, 계정 줄을 그린다.
 *
 * 위아래를 기본으로 채우는 이유: 마크 한 자와 기관 이름 한 줄만 두면 임시 화면처럼 보인다.
 * 각 영역은 슬롯(header, top, footer)으로 바꿀 수 있다.
 *
 * 메뉴는 링크(a)다. 라우터를 쓰면 select 이벤트에서 event.preventDefault() 후 router.push 한다.
 * href 가 없는 항목은 컴포넌트가 기본 이동을 막는다.
 */
import { ref, watch } from 'vue'
import { ChevronDown, ChevronsUpDown, Ellipsis, Search } from '@lucide/vue'
import AAvatar from './AAvatar.vue'
import ABadge from './ABadge.vue'
import ADropdownMenu from './ADropdownMenu.vue'

const props = defineProps({
  /* 메뉴 묶음. [{ group, items: [{ value, label, icon, href, count, badge, badgeTone, children }] }] */
  items: { type: Array, required: true },
  /* 현재 위치 항목의 value. 실제 앱에서는 현재 라우트에서 계산해 넘긴다 */
  modelValue: { type: [String, Number], default: null },
  /* 머리에 보이는 서비스나 과제 이름 */
  title: { type: String, default: '' },
  /* 머리 둘째 줄(서비스 이름, 연도 등) */
  subtitle: { type: String, default: '' },
  /* 머리 마크 아이콘(@lucide/vue 컴포넌트). 없으면 title 첫 글자를 쓴다 */
  icon: { type: [Object, Function], default: null },
  /* 참이면 머리가 버튼이 되고 누르면 switch 이벤트를 낸다. 과제, 워크스페이스 전환에 쓴다 */
  switchable: { type: Boolean, default: false },
  /* 머리 버튼의 접근성 이름 앞부분. "과제 전환, 현재 {title}" 로 읽힌다 */
  switchLabel: { type: String, default: '과제 전환' },
  /* 값이 있으면 메뉴 위에 그 문구의 검색 버튼을 두고 누르면 search 이벤트를 낸다 */
  searchLabel: { type: String, default: '' },
  /* 검색 버튼 끝에 보이는 단축키 표시. 단축키 동작은 호출부가 만든다 */
  searchShortcut: { type: String, default: '⌘K' },
  /* 검색 단축키의 aria-keyshortcuts 값(예: Meta+K) */
  searchShortcutAria: { type: String, default: '' },
  /* 메뉴 아래 보조 링크(도움말, 새 소식). [{ value, label, icon, href, dot }] */
  links: { type: Array, default: () => [] },
  /* 맨 아래 계정 줄. { name, role, src, initials } */
  user: { type: Object, default: null },
  /* 계정 줄 끝 메뉴. ADropdownMenu 의 sections 와 같은 모양 */
  userMenu: { type: Array, default: () => [] },
  /* 계정 메뉴 버튼의 접근성 이름 */
  userMenuLabel: { type: String, default: '계정 메뉴' },
  /* nav 의 접근성 이름 */
  ariaLabel: { type: String, default: '주 메뉴' }
})

const emit = defineEmits(['update:modelValue', 'select', 'switch', 'search', 'user-select'])

/* 펼친 하위 메뉴 묶음. 현재 위치가 속한 묶음은 처음과 위치가 바뀔 때 펼친다. 사용자가 접은 것은 다시 펼치지 않는다 */
const opened = ref([])
function parentOf(value) {
  for (const g of props.items) for (const i of g.items) if (i.children?.some((c) => c.value === value)) return i.value
  return null
}
watch(
  () => props.modelValue,
  (v) => {
    const p = parentOf(v)
    if (p != null && !opened.value.includes(p)) opened.value = [...opened.value, p]
  },
  { immediate: true }
)

function isOpen(item) {
  return opened.value.includes(item.value)
}
function hasCurrentChild(item) {
  return item.children.some((c) => c.value === props.modelValue)
}
function toggle(item) {
  opened.value = isOpen(item) ? opened.value.filter((v) => v !== item.value) : [...opened.value, item.value]
}

/* select 를 먼저 내보내 호출부가 preventDefault 로 라우터 이동을 할 수 있게 한다. href 가 없으면 '#' 이동을 막는다 */
function onSelect(e, item) {
  if (!item.href) e.preventDefault()
  emit('select', item, e)
  emit('update:modelValue', item.value)
}
</script>
