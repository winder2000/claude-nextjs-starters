---
name: commit-push-pr
description: 변경 사항을 의미 있는 단위로 커밋하고, origin에 푸시한 뒤 GitHub PR을 생성합니다. 작업 완료 후 원격 반영이 필요할 때 사용하세요.
disable-model-invocation: true
---

# 커밋 → 푸시 → PR 워크플로우

## 순서

1. **상태 확인** (병렬 실행):
   - `git status` — 변경 파일 목록
   - `git diff` — 실제 변경 내용
   - `git log --oneline -5` — 최근 커밋 스타일 파악

2. **의미 있는 단위로 분류**: 변경 사항을 논리적 그룹으로 나누기.
   - 의존성 변경 (package.json, lock 파일)
   - 기반 설정 (config, utils, styles)
   - 컴포넌트 (UI 컴포넌트 추가/수정)
   - 페이지 (라우트 추가/수정)
   - 버그 수정 (접근성, 오류 수정 등)

3. **각 그룹별 커밋**: 각 커밋 메시지는 한국어로 작성.
   ```
   git add <해당 파일들>
   git commit -m "$(cat <<'EOF'
   <커밋 제목>
   
   - 변경 내용 1
   - 변경 내용 2
   
   Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
   EOF
   )"
   ```

4. **린트 통과 확인**: `npm run lint` 실행 후 오류 없으면 계속.

5. **푸시**: `git push origin <브랜치명>`

6. **PR 생성** (origin이 GitHub인 경우):
   ```
   gh pr create --title "<PR 제목>" --body "$(cat <<'EOF'
   ## 변경 사항
   - ...
   
   ## 테스트
   - [ ] 로컬 `npm run dev` 확인
   - [ ] 브라우저 콘솔 오류 없음
   
   🤖 Generated with [Claude Code](https://claude.com/claude-code)
   EOF
   )"
   ```

## 주의사항

- 커밋 전 `git status`로 `.env*`, secrets 파일이 포함되지 않았는지 확인
- AGENTS.md는 `next dev` 실행 시 자동 재생성됨 — 변경됐으면 함께 커밋
- 브랜치가 `master`인 경우 PR 대신 직접 푸시 (main 브랜치 PR은 사용자 확인 후)
