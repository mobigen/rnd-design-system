<script setup>
import { ref } from 'vue'
import { AButton, ACard, ACodeBlock, ATextarea } from '../components/index.js'
import { A2uiSurface, useA2uiHost } from '../a2ui/vue/index.js'
import { fixtures } from '../a2ui/fixtures/index.js'
import { samples, SAMPLE_MODEL } from './a2ui-samples/index.js'

// A2UI 렌더러 확인용 화면. 왼쪽에서 목 에이전트 메시지를 보내고, 가운데에서 렌더링 결과를,
// 오른쪽에서 렌더러가 에이전트로 보내는 메시지와 데이터 모델을 본다.

const outbound = ref([])
const applied = ref([])
const jsonl = ref('')
const parseError = ref('')
const dataModels = ref('{}')
// v1.0 스키마에 맞지 않는 송신 메시지 수. 0이 아니면 렌더러나 web_core 쪽을 고쳐야 한다
const invalidCount = ref(0)

const host = useA2uiHost({
  send: (message) => {
    outbound.value = [message, ...outbound.value]
  },
  validateOutbound: true,
  onInvalidOutbound: (message, issues) => {
    invalidCount.value++
    console.warn('[a2ui] v1.0 스키마에 맞지 않는 송신 메시지', message, issues)
  }
})
const { surfaces } = host

function readDataModels() {
  const models = Object.fromEntries(surfaces.value.map((s) => [s.id, s.dataModel.get('/')]))
  dataModels.value = JSON.stringify(models, null, 2)
}

function apply(messages, label) {
  host.apply(messages)
  applied.value = [...applied.value, label]
  readDataModels()
}

// 예시 요청: 고른 요청 글로 LLM 이 만들어 둔 결과를 그린다. 실제로 LLM 을 부르지는 않는다
const sample = ref(samples[0])

function showSample() {
  reset()
  jsonl.value = sample.value.jsonl.trim()
  apply(sample.value.jsonl, `예시 요청: ${sample.value.label}`)
}

function applyJsonl() {
  parseError.value = ''
  try {
    apply(jsonl.value, '직접 입력')
  } catch (e) {
    parseError.value = e.message
  }
}

function reset() {
  for (const s of surfaces.value) host.apply({ version: '1.0', deleteSurface: { surfaceId: s.id } })
  outbound.value = []
  invalidCount.value = 0
  applied.value = []
  readDataModels()
}
</script>

<template>
  <main class="grid grid-cols-[300px_minmax(0,1fr)_380px] gap-6 p-6 min-h-screen font-sans">
    <section class="flex flex-col gap-3" aria-labelledby="agent-title">
      <h1 id="agent-title" class="text-lg font-semibold text-text-primary">목 에이전트</h1>
      <h2 class="text-sm font-semibold text-text-primary">예시 요청</h2>
      <div class="flex flex-wrap gap-2" role="group" aria-label="예시 요청 선택">
        <AButton
          v-for="s in samples"
          :key="s.key"
          size="sm"
          :variant="sample.key === s.key ? 'primary' : 'secondary'"
          :aria-pressed="sample.key === s.key"
          @click="sample = s"
        >
          {{ s.label }}
        </AButton>
      </div>
      <ATextarea :model-value="sample.request" label="요청 글" rows="5" readonly />
      <AButton variant="primary" @click="showSample">화면 만들기</AButton>
      <p class="text-sm text-text-tertiary">
        {{ SAMPLE_MODEL }} 가 이 요청 글로 미리 만들어 둔 결과를 보여 줍니다. LLM 을 실제로 부르지는 않습니다.
      </p>
      <h2 class="mt-4 text-sm font-semibold text-text-primary">예시 메시지</h2>
      <p class="text-sm text-text-tertiary">위에서부터 차례로 적용합니다.</p>
      <AButton v-for="f in fixtures" :key="f.key" variant="secondary" @click="apply(f.messages, f.label)">{{ f.label }}</AButton>
      <ATextarea v-model="jsonl" label="JSONL 직접 입력" placeholder='{"version":"1.0", ...}' rows="6" :error="parseError" />
      <div class="flex gap-2">
        <AButton variant="secondary" @click="applyJsonl">적용</AButton>
        <AButton variant="ghost" @click="reset">초기화</AButton>
      </div>
      <p class="text-sm text-text-tertiary">적용한 순서: {{ applied.join(' → ') || '없음' }}</p>
    </section>

    <section class="flex flex-col gap-6" aria-labelledby="render-title">
      <h2 id="render-title" class="text-lg font-semibold text-text-primary">렌더링 결과</h2>
      <p v-if="!surfaces.length" class="text-sm text-text-tertiary">왼쪽에서 시나리오를 적용하세요.</p>
      <div v-for="s in surfaces" :key="s.id" class="flex flex-col gap-2">
        <span class="text-xs text-text-tertiary">surface: {{ s.id }}</span>
        <A2uiSurface :key="s.id" :surface="s" />
      </div>
    </section>

    <section class="flex flex-col gap-4">
      <ACard title="송신 메시지" description="렌더러 → 에이전트 (최신순)" width="100%">
        <p data-testid="schema-status" class="mb-2 text-sm" :class="invalidCount ? 'text-status-danger-text' : 'text-text-tertiary'">
          v1.0 스키마 위반 {{ invalidCount }}건
        </p>
        <ACodeBlock
          data-testid="outbound"
          :code="outbound.length ? JSON.stringify(outbound, null, 2) : '없음'"
          language="json"
          max-height="420px"
        />
      </ACard>
      <ACard title="데이터 모델" width="100%">
        <template #footer>
          <AButton size="sm" variant="ghost" @click="readDataModels">새로 읽기</AButton>
        </template>
        <ACodeBlock data-testid="datamodel" :code="dataModels" language="json" max-height="420px" />
      </ACard>
    </section>
  </main>
</template>
