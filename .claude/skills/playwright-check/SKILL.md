---
name: playwright-check
description: Playwright MCP로 실행 중인 Next.js 앱의 브라우저 콘솔 오류를 수집하고 분석한 뒤 수정까지 진행합니다. 브라우저 동작 검증이 필요할 때 사용하세요.
---

# Playwright 오류 수집 & 수정

## 순서

1. **개발 서버 확인**: `netstat`으로 3000 포트가 열려있는지 확인. 꺼져있으면 `npm run dev`를 백그라운드에서 시작하고 준비될 때까지 대기.

2. **Playwright MCP로 페이지 순회**: 아래 경로를 순서대로 방문하며 오류 수집.
   - `http://localhost:3000/`
   - `http://localhost:3000/components`
   - `http://localhost:3000/docs`
   - 그 외 app/ 하위에 있는 라우트

3. **각 페이지에서 수집**:
   - `browser_console_messages(level: "error")` — JavaScript 에러
   - `browser_console_messages(level: "warning")` — 경고
   - `browser_console_messages(level: "info")` — VERBOSE DOM 경고 포함
   - `browser_snapshot()` — 접근성 트리로 렌더링 이상 감지

4. **분석**: 수집된 오류를 분류.
   - **JavaScript 런타임 에러**: 즉시 수정
   - **DOM 접근성 경고**: form 래핑, aria 속성, autocomplete 등
   - **React 경고**: key props, hydration mismatch 등
   - **네트워크 에러**: 404, CORS 등

5. **수정 & 재검증**: 오류를 수정한 뒤 해당 페이지를 다시 방문해 오류가 사라졌는지 확인.

6. **결과 리포트**: 발견된 오류 목록, 원인, 수정 내용, 수정 후 상태를 표로 정리.

## 참고

- Playwright MCP 서버는 `.mcp.json`에 설정되어 있음
- 오류가 없으면 "콘솔 오류 없음" 으로 보고
- 서버 측 오류는 터미널 출력에서 확인 (`npm run dev` 로그)
