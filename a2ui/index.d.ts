// @mobigen/rnd-design-system/a2ui 타입. 손으로 쓴 선언이다(코드에서 생성하지 않는다).
import type { DefineComponent, ShallowRef, VNode } from 'vue'
import type { ComponentApi, ComponentNode, SurfaceModel } from '@a2ui/web_core'
import type { A2uiHost, A2uiHostOptions } from './core/index.js'

export * from './core/index.js'

/** surface 하나를 그린다. surface 가 바뀌면 화면 상태도 새로 만들어야 하므로 :key="surface.id" 를 준다 */
export declare const A2uiSurface: DefineComponent<{ surface: SurfaceModel<ComponentApi> }>
export declare const A2uiNode: DefineComponent<{ node: ComponentNode }>

export interface A2uiRenderContext {
  renderChild: (node: ComponentNode) => VNode
  /** 화면 상태 키 (componentId 또는 componentId@dataPath) */
  key: string
  state: { surface: SurfaceModel<ComponentApi>; touched: Set<string>; ui: Map<string, unknown> } | null
  node: ComponentNode
}
/** A2UI 타입 → 디자인 시스템 컴포넌트 변환표 */
export declare const registry: Record<string, (props: Record<string, any>, ctx: A2uiRenderContext) => VNode | null>

/** createA2uiHost 의 Vue 래퍼. surfaces 는 함수가 아니라 ref 다. 컴포넌트 범위가 끝나면 dispose 한다 */
export declare function useA2uiHost(
  options: A2uiHostOptions
): Omit<A2uiHost, 'surfaces'> & { surfaces: ShallowRef<SurfaceModel<ComponentApi>[]> }
