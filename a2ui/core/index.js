// 프레임워크와 무관한 진입점(@mobigen/rnd-design-system/a2ui/core).
// 서버, 에이전트 쪽 테스트, 다른 프레임워크 렌더러에서 카탈로그와 호스트만 쓸 때 가져온다.
export { createA2uiHost, parseJsonl, validateOutboundMessage } from './host.js'
export { checkOpenUrl } from './openUrl.js'
export { createRndCatalog, RND_CATALOG_ID, RND_CATALOG_META, RND_COMPONENT_APIS } from './catalog.js'
