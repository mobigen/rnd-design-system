import { shallowRef, watch } from 'vue'
import { effect, getValue, ResolvedBinding, isWritable } from '@a2ui/web_core'

// web_core 의 signal(@preact/signals-core)을 Vue ref 로 옮긴다.
// shallowRef 를 쓰는 이유: 값 안에 ComponentNode 같은 클래스 인스턴스가 있어 깊은 프록시를 씌우면 안 된다.
// getSignal 을 함수로 받는 이유: web_core 는 대기 중이던 자식이 도착하면 instanceId 는 같고 객체는 다른 노드로
// 바꿔 끼운다. Vue 는 같은 key 라 컴포넌트를 재사용하므로, 노드가 바뀌면 새 signal 을 다시 구독해야 한다.
export function useSignal(getSignal) {
  const state = shallowRef()
  watch(
    getSignal,
    (signal, _old, onCleanup) => {
      if (!signal) {
        state.value = undefined
        return
      }
      const stop = effect(() => {
        state.value = getValue(signal)
      })
      onCleanup(stop)
    },
    { immediate: true }
  )
  return state
}

// 바인딩이면 값을, 아니면 그대로 돌려준다
export function unwrap(value) {
  return value instanceof ResolvedBinding ? value.value : value
}

// 쓰기 가능한 바인딩이면 setter 를, 아니면 아무것도 하지 않는 함수를 돌려준다
export function setterOf(value) {
  return value instanceof ResolvedBinding && isWritable(value) ? value.set : () => {}
}
