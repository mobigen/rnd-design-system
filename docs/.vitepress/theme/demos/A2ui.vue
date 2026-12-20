<script setup>
import { ref } from 'vue'
import AButton from '../../../../components/AButton.vue'
import ACodeBlock from '../../../../components/ACodeBlock.vue'
import { A2uiSurface, useA2uiHost } from '../../../../a2ui/vue/index.js'
import { fixtures } from '../../../../a2ui/fixtures/index.js'
import { examples as promptExamples } from '../../../../a2ui/catalog/examples.js'

// A2UI 문서의 라이브 예시. 에이전트 서버 대신 확인용 메시지(fixtures)를 넣어,
// 같은 JSON 이 디자인 시스템 컴포넌트로 그려지고 버튼을 누르면 어떤 메시지가 나가는지 보여 준다.
// 메시지가 여러 단계로 나뉜 시나리오는 첫 화면만으로 뜻이 통하는 1번(입력 폼)과 6번(표와 설정)만 쓴다.
// 삭제는 시스템 프롬프트의 작성 예시를 그대로 써서, 에이전트에게 보여 주는 예시와 문서의 예시가 어긋나지 않게 한다.
const deleteExample = promptExamples.find((e) => e.title === '되돌릴 수 없는 동작')
const examples = [
  { key: 'form', label: '입력 폼', fixture: fixtures[0] },
  { key: 'table', label: '표와 설정', fixture: fixtures[5] },
  { key: 'delete', label: '삭제 확인', fixture: { messages: deleteExample.turns[0].output } }
]

const current = ref(examples[0])
const outbound = ref(null)

const host = useA2uiHost({
  send: (message) => {
    // 문서에서는 실제로 보내지 않고 마지막 송신 메시지만 보여 준다
    outbound.value = message
  }
})

function show(example) {
  for (const s of host.surfaces.value) host.apply({ version: '1.0', deleteSurface: { surfaceId: s.id } })
  outbound.value = null
  current.value = example
  host.apply(example.fixture.messages)
}

show(examples[0])
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <div class="flex gap-2" role="group" aria-label="예시 선택">
      <AButton
        v-for="e in examples"
        :key="e.key"
        :variant="current.key === e.key ? 'primary' : 'secondary'"
        size="sm"
        :aria-pressed="current.key === e.key"
        @click="show(e)"
      >
        {{ e.label }}
      </AButton>
    </div>
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div class="flex min-w-0 flex-col gap-2">
        <span class="text-xs text-text-tertiary">에이전트가 보낸 메시지 → 그려진 화면</span>
        <A2uiSurface v-for="s in host.surfaces.value" :key="s.id" :surface="s" />
      </div>
      <div class="flex min-w-0 flex-col gap-2">
        <span class="text-xs text-text-tertiary">버튼을 누르면 에이전트로 가는 메시지</span>
        <ACodeBlock :code="outbound ? JSON.stringify(outbound, null, 2) : '화면의 버튼을 눌러 보세요.'" language="json" />
        <details class="text-sm text-text-secondary">
          <summary class="cursor-pointer">에이전트가 보낸 메시지 보기</summary>
          <ACodeBlock :code="JSON.stringify(current.fixture.messages, null, 2)" language="json" />
        </details>
      </div>
    </div>
  </div>
</template>
