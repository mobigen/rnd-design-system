<template>
  <div class="flex flex-col gap-1.5 font-sans">
    <span v-if="label" :id="labelId" class="text-base font-medium" :class="disabled ? 'text-text-disabled' : 'text-text-primary'">
      {{ label }}
      <span v-if="required" aria-hidden="true" :class="disabled ? 'text-text-disabled' : 'text-status-danger-text'">*</span>
      <!-- 버튼에는 aria-required 를 쓸 수 없어, 필수라는 사실을 버튼 이름에 들어가는 라벨 글로 알린다 -->
      <span v-if="required" class="sr-only">{{ requiredLabel }}</span>
    </span>

    <!-- 끌어다 놓는 영역. 누르면 파일 선택 창이 열린다.
         평소에는 흰 면에 옅은 하늘색 아이콘 원만 두고, 올리거나 끌어 오면 면 전체를 하늘색으로 바꿔 놓을 수 있는 자리임을 보인다 -->
    <div
      class="group flex flex-col items-center justify-center gap-2 px-6 py-8 rounded-lg border border-dashed text-center transition-colors duration-(--duration-fast) ease-standard"
      :class="
        disabled
          ? 'border-border-default bg-bg-disabled cursor-not-allowed'
          : dragging
            ? 'border-focus-ring bg-tone-blue-bg cursor-pointer'
            : error
              ? 'border-status-danger-text bg-bg-surface cursor-pointer hover:bg-status-danger-bg'
              : 'border-border-default bg-bg-surface cursor-pointer hover:border-border-strong hover:bg-tone-blue-bg/50'
      "
      @click="openPicker"
      @dragenter.prevent="onDragEnter"
      @dragover.prevent
      @dragleave.prevent="onDragLeave"
      @drop.prevent="onDrop"
    >
      <!-- 면이 하늘색으로 바뀌면 원은 흰색으로 뒤집어 아이콘이 묻히지 않게 한다 -->
      <span
        class="inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-(--duration-fast) ease-standard"
        :class="
          disabled
            ? 'bg-bg-surface text-icon-disabled'
            : error
              ? 'bg-status-danger-bg text-status-danger-text group-hover:bg-bg-surface'
              : dragging
                ? 'bg-bg-surface text-tone-blue-text'
                : 'bg-tone-blue-bg text-tone-blue-text group-hover:bg-bg-surface'
        "
      >
        <Upload aria-hidden="true" :size="20" :stroke-width="1.75" />
      </span>
      <span class="text-base" :class="disabled ? 'text-text-disabled' : 'text-text-primary'">
        {{ dropText }}
        <button
          type="button"
          :disabled="disabled"
          :aria-labelledby="label ? `${labelId} ${buttonId}` : undefined"
          :aria-label="!label && ariaLabel ? buttonAriaLabel : undefined"
          :aria-describedby="describedBy"
          :id="buttonId"
          class="p-0 border-none bg-transparent font-medium text-link underline underline-offset-2 cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:text-text-disabled disabled:no-underline disabled:cursor-not-allowed"
          @click.stop="openPicker"
        >
          {{ browseText }}
        </button>
      </span>
      <span v-if="description" class="text-xs" :class="disabled ? 'text-text-disabled' : 'text-text-tertiary'">{{ description }}</span>
      <input
        ref="input"
        type="file"
        class="sr-only"
        tabindex="-1"
        aria-hidden="true"
        :name="name || undefined"
        :accept="accept || undefined"
        :multiple="multiple"
        :disabled="disabled"
        @change="onChange"
      />
    </div>

    <span v-if="error" :id="messageId" class="text-xs text-status-danger-text">{{ error }}</span>
    <span v-else-if="hint" :id="messageId" class="text-xs text-text-tertiary">{{ hint }}</span>

    <!-- 고른 파일 목록. 진행률과 파일별 오류를 함께 보인다 -->
    <ul v-if="modelValue.length" class="m-0 mt-1 p-0 list-none flex flex-col gap-2">
      <li
        v-for="(file, i) in modelValue"
        :key="`${file.name}-${file.size}-${i}`"
        class="flex items-center gap-3 px-3 py-2.5 rounded-md border bg-bg-surface"
        :class="errors[file.name] ? 'border-status-danger-text' : 'border-border-default'"
      >
        <FileText aria-hidden="true" class="shrink-0 text-icon-default" :size="20" :stroke-width="1.75" />
        <div class="min-w-0 flex-1 flex flex-col gap-1">
          <div class="flex items-baseline gap-2">
            <span class="min-w-0 truncate text-sm font-medium text-text-primary">{{ file.name }}</span>
            <span class="shrink-0 text-xs text-text-tertiary">{{ formatSize(file.size) }}</span>
          </div>
          <span v-if="errors[file.name]" class="text-xs text-status-danger-text">{{ errors[file.name] }}</span>
          <div
            v-else-if="progress[file.name] != null && progress[file.name] < 100"
            role="progressbar"
            :aria-label="`${file.name} ${uploadingLabel}`"
            aria-valuemin="0"
            aria-valuemax="100"
            :aria-valuenow="progress[file.name]"
            class="h-1 rounded-full bg-bg-surface-hover overflow-hidden"
          >
            <div
              class="h-full rounded-full bg-action-primary transition-[width] duration-(--duration-base) ease-standard"
              :style="{ width: `${progress[file.name]}%` }"
            />
          </div>
        </div>
        <CircleCheck
          v-if="!errors[file.name] && progress[file.name] === 100"
          aria-hidden="true"
          class="shrink-0 text-status-success-text"
          :size="18"
          :stroke-width="2"
        />
        <button
          v-if="!disabled"
          type="button"
          :aria-label="`${file.name} ${removeLabel}`"
          class="shrink-0 inline-flex items-center justify-center w-7 h-7 p-0 border-none rounded-sm bg-transparent text-icon-muted cursor-pointer hover:bg-bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-focus-ring"
          @click="remove(i)"
        >
          <X aria-hidden="true" :size="16" :stroke-width="2" />
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { computed, ref, useId } from 'vue'
import { CircleCheck, FileText, Upload, X } from '@lucide/vue'

const props = defineProps({
  /* 고른 파일 목록 (File[]) */
  modelValue: { type: Array, default: () => [] },
  multiple: { type: Boolean, default: false },
  /* input accept 값. 예: '.csv,.xlsx' 또는 'image/*' */
  accept: { type: String, default: '' },
  /* 파일 하나의 최대 크기(바이트). 0 이면 제한하지 않는다 */
  maxSize: { type: Number, default: 0 },
  /* 최대 파일 수. 0 이면 제한하지 않는다 */
  maxFiles: { type: Number, default: 0 },
  /* 파일 이름별 업로드 진행률 0~100. 100 이면 완료 표시를 보인다 */
  progress: { type: Object, default: () => ({}) },
  /* 파일 이름별 오류 메시지 */
  errors: { type: Object, default: () => ({}) },
  label: { type: String, default: '' },
  /* 화면에 label 을 보이지 않을 때 파일 선택 버튼 이름 앞에 붙일 접근성 이름 */
  ariaLabel: { type: String, default: '' },
  name: { type: String, default: '' },
  /* 영역 안에 보이는 안내 (허용 형식, 크기 등) */
  description: { type: String, default: '' },
  hint: { type: String, default: '' },
  error: { type: String, default: '' },
  required: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  dropText: { type: String, default: '파일을 끌어다 놓거나' },
  browseText: { type: String, default: '파일 선택' },
  removeLabel: { type: String, default: '삭제' },
  uploadingLabel: { type: String, default: '업로드 중' },
  /* required 일 때 보조기기에 읽히는 필수 표시 글 */
  requiredLabel: { type: String, default: '필수' }
})

const emit = defineEmits(['update:modelValue', 'reject'])

const autoId = useId()
const labelId = `${autoId}-label`
const buttonId = `${autoId}-button`
const messageId = `${autoId}-message`
const describedBy = computed(() => (props.error || props.hint ? messageId : undefined))
/* label 이 있을 때 읽히는 "라벨 (필수) 파일 선택" 과 같은 순서로 이름을 만든다 */
const buttonAriaLabel = computed(() =>
  [props.ariaLabel, props.required ? props.requiredLabel : '', props.browseText].filter(Boolean).join(' ')
)

const input = ref(null)
const dragging = ref(false)
let dragDepth = 0

function openPicker() {
  if (!props.disabled) input.value?.click()
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

/* accept 와 같은 규칙으로 확장자·MIME 형식을 확인한다. 끌어다 놓은 파일은 브라우저가 걸러 주지 않는다 */
function matchesAccept(file) {
  if (!props.accept) return true
  return props.accept
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => {
      if (rule.startsWith('.')) return file.name.toLowerCase().endsWith(rule)
      if (rule.endsWith('/*')) return file.type.toLowerCase().startsWith(rule.slice(0, -1))
      return file.type.toLowerCase() === rule
    })
}

function addFiles(list) {
  if (props.disabled) return
  const incoming = [...list]
  const accepted = []
  const rejected = []
  /* progress·errors 를 파일 이름으로 찾으므로, 여러 파일을 받을 때 같은 이름이 두 번 들어오지 않게 막는다.
     파일 하나만 받을 때는 새 파일이 기존 파일을 바꾸므로 확인하지 않는다 */
  const names = new Set(props.multiple ? props.modelValue.map((f) => f.name) : [])
  for (const file of incoming) {
    if (!matchesAccept(file)) rejected.push({ file, reason: 'type' })
    else if (props.maxSize && file.size > props.maxSize) rejected.push({ file, reason: 'size' })
    else if (props.multiple && names.has(file.name)) rejected.push({ file, reason: 'duplicate' })
    else {
      names.add(file.name)
      accepted.push(file)
    }
  }
  let next = props.multiple ? [...props.modelValue, ...accepted] : accepted.slice(0, 1)
  if (!props.multiple && accepted.length > 1) accepted.slice(1).forEach((file) => rejected.push({ file, reason: 'count' }))
  if (props.maxFiles && next.length > props.maxFiles) {
    next.slice(props.maxFiles).forEach((file) => rejected.push({ file, reason: 'count' }))
    next = next.slice(0, props.maxFiles)
  }
  if (accepted.length) emit('update:modelValue', next)
  if (rejected.length) emit('reject', rejected)
}

function onChange(e) {
  addFiles(e.target.files)
  /* 같은 파일을 지웠다가 다시 고를 수 있게 비운다 */
  e.target.value = ''
}
function onDragEnter() {
  if (props.disabled) return
  dragDepth++
  dragging.value = true
}
function onDragLeave() {
  dragDepth = Math.max(0, dragDepth - 1)
  if (!dragDepth) dragging.value = false
}
function onDrop(e) {
  dragDepth = 0
  dragging.value = false
  addFiles(e.dataTransfer?.files ?? [])
}
function remove(index) {
  emit(
    'update:modelValue',
    props.modelValue.filter((_, i) => i !== index)
  )
}

defineExpose({ open: openPicker })
</script>
