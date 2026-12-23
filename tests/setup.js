import { afterEach } from 'vitest'

/* Teleport 로 body 에 붙은 패널과 열린 모달이 남긴 body 스타일이 다음 테스트로 새지 않게 비운다 */
afterEach(() => {
  document.body.innerHTML = ''
  document.body.removeAttribute('style')
})
