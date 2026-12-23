<template>
  <div class="my-6">
    <!-- 크기: 토큰마다 실제로 쓰이는 자리를 무대 위에 그리고 아래에 토큰, 값, 쓰는 곳을 적는다 -->
    <div v-if="kind === 'size'" class="grid grid-cols-3 gap-4">
      <figure v-for="t in SIZES" :key="t.token" class="m-0 flex flex-col">
        <div class="stage">
          <!-- 16: 글자와 함께 있는 버튼 -->
          <span
            v-if="t.px === 16"
            class="inline-flex items-center gap-1.5 h-control-lg px-3 rounded-md bg-action-primary text-sm font-medium text-text-inverse"
          >
            <Plus aria-hidden="true" :size="16" />
            새 과제
          </span>
          <!-- 20: 아이콘만 있는 버튼 -->
          <span
            v-else-if="t.px === 20"
            class="inline-flex items-center justify-center size-10 rounded-md border border-border-strong bg-bg-surface text-icon-default"
          >
            <Settings aria-hidden="true" :size="20" :stroke-width="1.75" />
          </span>
          <!-- 24: 페이지 제목 옆 -->
          <span v-else class="inline-flex items-center gap-2 text-2xl font-bold text-text-primary">
            <FolderKanban aria-hidden="true" class="text-icon-default" :size="24" :stroke-width="1.75" />
            과제 목록
          </span>
          <span class="size-badge">{{ t.px }}</span>
        </div>
        <figcaption class="flex flex-col gap-1 pt-3">
          <span class="flex items-baseline gap-2">
            <code class="text-xs!">{{ t.token }}</code>
            <span class="text-sm font-semibold text-text-primary tabular-nums">{{ t.px }}px</span>
          </span>
          <span class="text-sm text-text-secondary">{{ t.use }}</span>
        </figcaption>
      </figure>
    </div>

    <!-- 색: 색마다 그 색이 쓰이는 실제 장면을 그린다 -->
    <div v-else-if="kind === 'color'" class="grid grid-cols-2 gap-4">
      <figure v-for="c in COLORS" :key="c.util" class="m-0 flex flex-col">
        <div class="stage stage-left">
          <!-- 기본: 메뉴 항목 -->
          <div v-if="c.scene === 'default'" class="flex flex-col w-full max-w-60 py-1 rounded-lg bg-bg-surface shadow-elevation-2">
            <span v-for="m in MENU" :key="m.label" class="flex items-center gap-2 h-8 px-3 text-sm text-text-primary">
              <component :is="m.icon" aria-hidden="true" class="text-icon-default" :size="16" />
              {{ m.label }}
            </span>
          </div>
          <!-- 보조: 빈 상태 -->
          <div v-else-if="c.scene === 'muted'" class="flex flex-col items-center gap-2 w-full py-2 text-center">
            <SearchX aria-hidden="true" class="text-icon-muted" :size="32" :stroke-width="1.5" />
            <span class="text-sm font-semibold text-text-primary">검색 결과가 없습니다</span>
            <span class="text-xs text-text-secondary">다른 검색어를 입력해 보세요.</span>
          </div>
          <!-- 비활성: 쓸 수 없는 입력 -->
          <div v-else-if="c.scene === 'disabled'" class="flex flex-col gap-1.5 w-full max-w-60">
            <span class="text-sm text-text-disabled">종료일</span>
            <span
              class="flex items-center justify-between h-control-lg px-3 rounded-md border border-border-default bg-bg-surface-hover text-sm text-text-disabled"
            >
              시작일을 먼저 고르세요
              <Calendar aria-hidden="true" class="text-icon-disabled" :size="16" />
            </span>
          </div>
          <!-- 상태: 알림 -->
          <div v-else class="flex flex-col gap-2 w-full">
            <span v-for="s in STATUS" :key="s.text" class="flex items-center gap-2 px-3 py-2 rounded-md text-sm" :class="[s.bg, s.fg]">
              <component :is="s.icon" aria-hidden="true" :size="16" />
              {{ s.text }}
            </span>
          </div>
        </div>
        <figcaption class="flex flex-col gap-1 pt-3">
          <code class="self-start text-xs!">{{ c.util }}</code>
          <span class="text-sm text-text-secondary">{{ c.use }}</span>
        </figcaption>
      </figure>
    </div>

    <!-- 뜻별 아이콘: 같은 뜻에 같은 아이콘을 쓰도록 묶음과 뜻을 함께 보인다 -->
    <div v-else-if="kind === 'set'" class="flex flex-col gap-8">
      <section v-for="g in GROUPS" :key="g.title" class="flex flex-col gap-3">
        <h3 class="m-0! text-sm! font-semibold text-text-primary">
          {{ g.title }} <span class="ml-1 font-normal text-text-tertiary">{{ g.desc }}</span>
        </h3>
        <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
          <div
            v-for="i in g.items"
            :key="i.name"
            class="flex flex-col items-center gap-2 pt-5 pb-3 px-1 rounded-lg border border-border-subtle bg-bg-surface"
          >
            <component :is="i.icon" aria-hidden="true" class="text-icon-default" :size="24" :stroke-width="1.75" />
            <span class="flex flex-col items-center gap-0.5">
              <span class="text-sm text-text-primary">{{ i.meaning }}</span>
              <code class="text-2xs! text-text-tertiary">{{ i.name }}</code>
            </span>
          </div>
        </div>
      </section>
    </div>

    <!-- 해야 할 것과 하지 말 것 -->
    <div v-else class="grid grid-cols-2 gap-x-6 gap-y-8">
      <figure v-for="c in CASES" :key="c.text" class="m-0 flex flex-col">
        <div class="stage stage-case">
          <!-- 글자 크기에 맞춘 아이콘 / 글자보다 큰 아이콘 -->
          <template v-if="c.scene === 'size'">
            <span
              class="inline-flex items-center gap-1.5 h-control-lg px-3 rounded-md border border-border-strong bg-bg-surface text-sm font-medium text-text-primary"
            >
              <Download aria-hidden="true" class="text-icon-default" :size="c.ok ? 16 : 24" />
              내보내기
            </span>
          </template>
          <!-- 한 세트의 선 아이콘 / 채운 아이콘과 다른 모양을 섞음 -->
          <template v-else-if="c.scene === 'set'">
            <span class="flex items-center gap-5 text-icon-default">
              <template v-if="c.ok">
                <Search aria-hidden="true" :size="20" :stroke-width="1.75" />
                <Bell aria-hidden="true" :size="20" :stroke-width="1.75" />
                <Settings aria-hidden="true" :size="20" :stroke-width="1.75" />
              </template>
              <template v-else>
                <Search aria-hidden="true" :size="20" :stroke-width="2.75" />
                <Bell aria-hidden="true" :size="20" :stroke-width="1" class="bad-fill" />
                <Settings aria-hidden="true" :size="22" :stroke-width="1.25" />
              </template>
            </span>
          </template>
          <!-- 상태는 아이콘과 글자로 / 색만으로 -->
          <template v-else-if="c.scene === 'status'">
            <span v-if="c.ok" class="inline-flex items-center gap-1.5 text-sm text-status-danger-text">
              <CircleX aria-hidden="true" :size="16" />
              연결 실패
            </span>
            <span v-else class="inline-flex items-center gap-3">
              <span class="size-2.5 rounded-full bg-status-danger-solid" />
              <span class="size-2.5 rounded-full bg-status-success-solid" />
              <span class="size-2.5 rounded-full bg-status-warning-solid" />
            </span>
          </template>
          <!-- 같은 뜻에 같은 아이콘 / 같은 뜻에 다른 아이콘 -->
          <template v-else>
            <span class="flex items-center gap-3">
              <span
                v-for="(ic, i) in c.ok ? [Trash2, Trash2] : [Trash2, X]"
                :key="i"
                class="inline-flex items-center gap-1.5 h-control-md px-2.5 rounded-md border border-border-strong bg-bg-surface text-sm text-text-primary"
              >
                <component :is="ic" aria-hidden="true" class="text-icon-default" :size="16" />
                삭제
              </span>
            </span>
          </template>
        </div>
        <span class="h-0.5" :class="c.ok ? 'bg-status-success-solid' : 'bg-status-danger-solid'" />
        <figcaption class="flex flex-col gap-1 pt-3">
          <span class="text-sm font-semibold" :class="c.ok ? 'text-status-success-text' : 'text-status-danger-text'">{{
            c.ok ? 'Do' : "Don't"
          }}</span>
          <span class="text-sm text-text-secondary">{{ c.text }}</span>
        </figcaption>
      </figure>
    </div>
  </div>
</template>

<script setup>
/**
 * 아이콘 가이드 그림. 크기와 색은 표 대신 실제로 쓰이는 장면으로 보인다.
 * 뜻별 아이콘 목록은 컴포넌트가 실제로 쓰는 Lucide 아이콘에 화면에서 자주 쓰는 것을 더했다.
 */
import {
  ArrowUpDown,
  Bell,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  CircleX,
  Copy,
  Download,
  Ellipsis,
  File,
  FileText,
  Filter,
  Folder,
  FolderKanban,
  FolderOpen,
  Info,
  LoaderCircle,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  SearchX,
  Settings,
  Trash2,
  TriangleAlert,
  Upload,
  User,
  X
} from '@lucide/vue'
import iconography from '../../../../tokens/iconography.json'

defineProps({ kind: { type: String, required: true } }) // size | color | set | dodont

const tokenValue = (name) => parseInt(iconography.tokens[name].value)

const SIZES = [
  { token: 'icon-size-sm', px: tokenValue('icon-size-sm'), use: '버튼, 입력창, 메뉴, 표 안. 기본값입니다.' },
  { token: 'icon-size-md', px: tokenValue('icon-size-md'), use: '아이콘만 있는 버튼, 카드 제목 옆.' },
  { token: 'icon-size-lg', px: tokenValue('icon-size-lg'), use: '페이지 제목 옆.' }
]

const COLORS = [
  { util: 'text-icon-default', scene: 'default', use: '기본. 메뉴, 표, 입력 안의 아이콘.' },
  { util: 'text-icon-muted', scene: 'muted', use: '보조. 빈 상태 그림, 덜 중요한 표시.' },
  { util: 'text-icon-disabled', scene: 'disabled', use: '쓸 수 없는 컨트롤 안.' },
  { util: 'text-status-*-text', scene: 'status', use: '성공, 경고, 오류. 글자와 같은 색을 씁니다.' }
]

const MENU = [
  { icon: Pencil, label: '수정' },
  { icon: Copy, label: '복제' },
  { icon: Download, label: '내보내기' }
]

const STATUS = [
  { icon: CircleCheck, text: '연결되었습니다', bg: 'bg-status-success-bg', fg: 'text-status-success-text' },
  { icon: TriangleAlert, text: '인증서가 7일 뒤 만료됩니다', bg: 'bg-status-warning-bg', fg: 'text-status-warning-text' }
]

const GROUPS = [
  {
    title: '동작',
    desc: '버튼과 메뉴',
    items: [
      { icon: Plus, name: 'Plus', meaning: '추가, 새로 만들기' },
      { icon: Pencil, name: 'Pencil', meaning: '수정' },
      { icon: Trash2, name: 'Trash2', meaning: '삭제' },
      { icon: Copy, name: 'Copy', meaning: '복사, 복제' },
      { icon: Download, name: 'Download', meaning: '내려받기, 내보내기' },
      { icon: Upload, name: 'Upload', meaning: '올리기' },
      { icon: RefreshCw, name: 'RefreshCw', meaning: '새로 고침' },
      { icon: Ellipsis, name: 'Ellipsis', meaning: '더보기 메뉴' }
    ]
  },
  {
    title: '찾기와 정리',
    desc: '검색, 필터, 정렬',
    items: [
      { icon: Search, name: 'Search', meaning: '검색' },
      { icon: Filter, name: 'Filter', meaning: '필터' },
      { icon: ArrowUpDown, name: 'ArrowUpDown', meaning: '정렬' },
      { icon: X, name: 'X', meaning: '닫기, 지우기' }
    ]
  },
  {
    title: '이동',
    desc: '펼치기, 앞뒤 이동',
    items: [
      { icon: ChevronDown, name: 'ChevronDown', meaning: '펼치기' },
      { icon: ChevronLeft, name: 'ChevronLeft', meaning: '이전' },
      { icon: ChevronRight, name: 'ChevronRight', meaning: '다음, 하위로' }
    ]
  },
  {
    title: '상태',
    desc: '알림, 검사 결과',
    items: [
      { icon: CircleCheck, name: 'CircleCheck', meaning: '성공' },
      { icon: Info, name: 'Info', meaning: '안내' },
      { icon: TriangleAlert, name: 'TriangleAlert', meaning: '경고' },
      { icon: CircleX, name: 'CircleX', meaning: '실패' },
      { icon: CircleAlert, name: 'CircleAlert', meaning: '입력 오류' },
      { icon: LoaderCircle, name: 'LoaderCircle', meaning: '처리 중' },
      { icon: Check, name: 'Check', meaning: '선택됨' }
    ]
  },
  {
    title: '대상',
    desc: '파일, 사람, 날짜',
    items: [
      { icon: File, name: 'File', meaning: '파일' },
      { icon: FileText, name: 'FileText', meaning: '문서' },
      { icon: Folder, name: 'Folder', meaning: '폴더' },
      { icon: FolderOpen, name: 'FolderOpen', meaning: '열린 폴더' },
      { icon: User, name: 'User', meaning: '사람, 계정' },
      { icon: Calendar, name: 'Calendar', meaning: '날짜' },
      { icon: Bell, name: 'Bell', meaning: '알림' },
      { icon: Settings, name: 'Settings', meaning: '설정' }
    ]
  }
]

const CASES = [
  { ok: true, scene: 'size', text: '글자와 함께 쓰면 16px 로 글자 높이에 맞춥니다.' },
  { ok: false, scene: 'size', text: '글자보다 큰 아이콘을 넣지 않습니다. 버튼의 균형이 깨집니다.' },
  { ok: true, scene: 'set', text: 'Lucide 한 세트를 같은 크기, 같은 선 두께로 씁니다.' },
  { ok: false, scene: 'set', text: '선 두께와 크기를 제각각으로 두거나 다른 아이콘 세트를 섞지 않습니다.' },
  { ok: true, scene: 'status', text: '상태는 아이콘과 글자로 함께 알립니다.' },
  { ok: false, scene: 'status', text: '색 점만으로 상태를 구분하지 않습니다. 색을 구분하기 어려운 사용자가 읽지 못합니다.' },
  { ok: true, scene: 'meaning', text: '같은 동작에는 화면 어디서나 같은 아이콘을 씁니다.' },
  { ok: false, scene: 'meaning', text: '같은 "삭제" 에 휴지통과 X 를 섞어 쓰지 않습니다.' }
]
</script>

<style scoped>
/* 그림을 놓는 옅은 무대. Layout 가이드와 같은 모양이다 */
.stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 160px;
  padding: 32px 24px;
  border-radius: var(--radius-lg);
  background: var(--color-bg-canvas);
}
.stage-left {
  min-height: 200px;
}
.stage-case {
  min-height: 120px;
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
}
/* 무대 오른쪽 위 크기 표시 */
.size-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 2px 8px;
  border-radius: 9999px;
  background: var(--color-bg-surface);
  color: var(--color-text-secondary);
  font-size: var(--text-xs);
  font-variant-numeric: tabular-nums;
}
/* 하지 말 것 예시: 채운 아이콘이 섞인 모습 */
.bad-fill {
  fill: currentColor;
}
</style>
