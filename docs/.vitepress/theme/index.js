import Layout from './Layout.vue'
import Demo from './components/Demo.vue'
import Playground from './components/Playground.vue'
import ComponentGallery from './components/ComponentGallery.vue'
import PatternParts from './components/PatternParts.vue'
import FigmaLink from './components/FigmaLink.vue'
import FoundationColors from './components/FoundationColors.vue'
import FoundationTypography from './components/FoundationTypography.vue'
import FoundationSpacing from './components/FoundationSpacing.vue'
import FoundationLayout from './components/FoundationLayout.vue'
import FoundationIcons from './components/FoundationIcons.vue'
import FoundationSemanticColors from './components/FoundationSemanticColors.vue'
import GuideVisual from './components/GuideVisual.vue'
import './style.css'

/* 코드 블록의 복사 버튼. 자체 테마라 VitePress 기본 테마의 복사 처리가 없어 직접 연결한다.
   복사에 성공하면 2초 동안 copied 클래스를 붙여 아이콘을 체크로 바꾼다(style.css) */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    /* 권한이 없거나 http 환경이면 clipboard API 가 실패한다. 임시 textarea 로 다시 시도한다 */
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  }
}

function setupCopyButtons() {
  const timers = new WeakMap()
  document.addEventListener('click', async (e) => {
    const button = e.target instanceof Element ? e.target.closest("div[class*='language-'] > button.copy") : null
    if (!button) return
    const code = button.parentElement.querySelector('pre code')
    if (!code || !(await copyText(code.textContent.replace(/\n$/, '')))) return
    button.classList.add('copied')
    clearTimeout(timers.get(button))
    timers.set(
      button,
      setTimeout(() => button.classList.remove('copied'), 2000)
    )
  })
}

/* 새로 배포하면 파일 이름의 해시가 바뀐다. 배포 전에 연 탭은 지워진 옛 조각 파일을 불러오다 실패해 화면 예시가 비어 보인다.
   조각 파일을 못 불러오면 한 번만 새로 고쳐 새 파일을 받게 한다. 계속 실패할 때 무한히 새로 고치지 않도록 10초 안에는 다시 하지 않는다 */
function reloadOnStaleChunk() {
  window.addEventListener('vite:preloadError', (event) => {
    const KEY = 'rnd-chunk-reload'
    const last = Number(sessionStorage.getItem(KEY) || 0)
    if (Date.now() - last < 10000) return
    event.preventDefault()
    sessionStorage.setItem(KEY, String(Date.now()))
    window.location.reload()
  })
}

export default {
  Layout,
  enhanceApp({ app }) {
    if (typeof window !== 'undefined') {
      setupCopyButtons()
      reloadOnStaleChunk()
    }
    app.component('Demo', Demo)
    app.component('Playground', Playground)
    app.component('ComponentGallery', ComponentGallery)
    app.component('PatternParts', PatternParts)
    app.component('FigmaLink', FigmaLink)
    app.component('FoundationColors', FoundationColors)
    app.component('FoundationTypography', FoundationTypography)
    app.component('FoundationSpacing', FoundationSpacing)
    app.component('FoundationLayout', FoundationLayout)
    app.component('FoundationIcons', FoundationIcons)
    app.component('GuideVisual', GuideVisual)
    app.component('FoundationSemanticColors', FoundationSemanticColors)
  }
}
