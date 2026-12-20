<script setup>
import { ref, shallowRef, onBeforeUnmount } from 'vue'
import { MessageProcessor } from '@a2ui/web_core'
import { AButton, ACard, ATextarea } from '../../../components/index.js'
import { rndCatalog } from './a2ui/catalog.js'
import { A2uiSurface } from './a2ui/A2uiSurface.js'
import { fixtures } from './fixtures.js'

// 렌더러 → 에이전트로 나가는 메시지(action, error) 기록
const outbound = ref([])
const applied = ref([])
const custom = ref('')
const surfaces = shallowRef([])
const dataModels = ref({})

const processor = new MessageProcessor([rndCatalog], undefined, {
  outboundListener: (message) => {
    outbound.value = [message, ...outbound.value]
  },
  unifiedOutbound: true
})

function syncSurfaces() {
  surfaces.value = Array.from(processor.model.surfacesMap.values())
}
// 렌더러가 surface 에서 낸 오류(surface.dispatchError)는 outboundListener 로 가지 않는다.
// 호스트가 onError 를 구독해 v1.0 error 메시지로 에이전트에 보낸다.
function forwardErrors(surface) {
  subs.push(
    surface.onError.subscribe((payload) => {
      outbound.value = [{ version: '1.0', error: { ...payload, surfaceId: surface.id } }, ...outbound.value]
    })
  )
}
const subs = [
  processor.onSurfaceCreated((surface) => {
    forwardErrors(surface)
    syncSurfaces()
  }),
  processor.onSurfaceDeleted(syncSurfaces)
]
onBeforeUnmount(() => subs.forEach((s) => s.unsubscribe()))

function snapshotData() {
  dataModels.value = Object.fromEntries(surfaces.value.map((s) => [s.id, s.dataModel.get('/')]))
}

function apply(messages, label) {
  // 검증 실패도 화면을 깨지 않고 error 메시지로 돌려받는다
  const errors = processor.processMessagesWithErrors(messages)
  errors.forEach((e) => (outbound.value = [e, ...outbound.value]))
  applied.value = [label, ...applied.value]
  snapshotData()
}

function applyCustom() {
  try {
    const lines = custom.value
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
    apply(
      lines.map((l) => JSON.parse(l)),
      '직접 입력'
    )
  } catch (e) {
    outbound.value = [{ localParseError: String(e) }, ...outbound.value]
  }
}
</script>

<template>
  <main class="grid grid-cols-[320px_1fr_380px] gap-6 p-6 min-h-screen">
    <section class="flex flex-col gap-4">
      <h1 class="text-lg font-semibold text-text-primary">목 에이전트</h1>
      <AButton v-for="f in fixtures" :key="f.key" variant="secondary" @click="apply(f.messages, f.label)">{{ f.label }}</AButton>
      <ATextarea v-model="custom" label="JSONL 직접 입력" placeholder='{"version":"1.0", ...}' rows="6" />
      <AButton variant="ghost" @click="applyCustom">적용</AButton>
      <p class="text-sm text-text-tertiary">적용한 순서: {{ applied.slice().reverse().join(' → ') || '없음' }}</p>
    </section>

    <section class="flex flex-col gap-6" data-testid="surfaces">
      <h2 class="text-lg font-semibold text-text-primary">렌더링 결과</h2>
      <p v-if="!surfaces.length" class="text-sm text-text-tertiary">왼쪽에서 시나리오를 적용하세요.</p>
      <div v-for="s in surfaces" :key="s.id" class="flex flex-col gap-2">
        <span class="text-xs text-text-tertiary">surface: {{ s.id }}</span>
        <A2uiSurface :surface="s" />
      </div>
    </section>

    <section class="flex flex-col gap-4">
      <ACard title="송신 메시지 (렌더러 → 에이전트)" width="100%">
        <pre data-testid="outbound" class="text-xs text-text-secondary whitespace-pre-wrap max-h-96 overflow-auto">{{
          outbound.length ? JSON.stringify(outbound, null, 2) : '없음'
        }}</pre>
      </ACard>
      <ACard title="데이터 모델" width="100%">
        <AButton size="sm" variant="ghost" @click="snapshotData">새로 읽기</AButton>
        <pre data-testid="datamodel" class="text-xs text-text-secondary whitespace-pre-wrap">{{ JSON.stringify(dataModels, null, 2) }}</pre>
      </ACard>
    </section>
  </main>
</template>
