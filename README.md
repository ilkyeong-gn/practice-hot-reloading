# React Fast Refresh: 검증 및 실습 환경

본 프로젝트는 **React Fast Refresh**와 기존의 Full Reload 메커니즘 간의 동작 차이를 실증적으로 검증하기 위한 샌드박스 환경을 제공합니다. 핫 모듈 교체(HMR) 시 발생하는 상태 보존(State Preservation), 에러 복구(Error Recovery), 그리고 컴포넌트 라이프사이클 관리 등을 제어된 환경에서 테스트할 수 있도록 설계되었습니다.

## ⚡️ 환경 셋업 (Environment Setup)

Node.js 환경이 필요합니다. 터미널에서 다음 명령어를 실행하십시오.

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

서버 실행 후 브라우저에서 `http://localhost:5173`으로 접속합니다.

---

## 🧪 검증 시나리오 (Verification Scenarios)

이 애플리케이션은 특정 HMR 동작을 테스트하기 위해 독립된 컴포넌트 단위로 아키텍처링 되었습니다. 상단 탭을 이동하며 아래의 테스트 케이스를 수행하십시오.

### 시나리오 1: 상태 보존 (State Preservation)
**목표**: 로컬 상태(Local State) 유지 측면에서 Full Reload와 Fast Refresh의 동작 차이 대조.
- **테스트 (Lv 1 - Pain)**: `src/components/PainForm.jsx`의 코드를 수정합니다 (예: 텍스트 내용 변경). `Full Reload`가 발생하여 폼 데이터가 유실되는 것을 확인합니다.
- **테스트 (Lv 2 - Magic)**: 동일 파일에서 스타일(CSS 등)을 변경합니다. `Fast Refresh`가 적용되어 입력 상태는 그대로 유지된 채 스타일만 변경되는 것을 확인합니다.

### 시나리오 2: 에러 경계 및 복구 (Error Boundary & Recovery)
**목표**: 런타임 에러 상황에서 개발 서버의 회복 탄력성(Resilience) 검증.
- **대상**: `src/components/ResilienceTest.jsx`
- **조치**: 고의적인 문법 에러(Syntax Error)를 유발합니다 (예: 잘못된 태그 작성).
- **관찰**: 에러 오버레이(Overlay)가 발생합니다. 코드를 수정하고 저장하면 브라우저 새로고침 없이 애플리케이션 상태(카운터 값)가 보존된 채로 복구됩니다.

### 시나리오 3: 이펙트 클린업 라이프사이클 (Effect Cleanup Lifecycle)
**목표**: 업데이트 발생 시 `useEffect`의 클린업(Cleanup) 및 재실행 순서 분석.
- **대상**: `src/components/LifecycleTimer.jsx`
- **조치**: 브라우저 콘솔을 열어둔 상태에서 컴포넌트 코드를 수정합니다.
- **관찰**: 새로운 `[Mount]` 로그가 찍히기 전에 기존 이펙트의 `[Cleanup]`이 먼저 실행되는 실행 컨텍스트 순서를 확인합니다.

### 시나리오 4: 한계점 (Class Components)
**목표**: 레거시 코드베이스(Class Component)에서의 Fast Refresh 지원 한계 입증.
- **대상**: `src/components/ClassCounter.jsx`
- **조치**: 클래스 컴포넌트 코드를 수정합니다.
- **관찰**: 상태가 초기화(Full Reload)됩니다. 이는 Fast Refresh가 주로 훅(Hooks)을 사용하는 함수형 컴포넌트에 최적화되어 있음을 시사합니다.

---

## 📖 기술 문서 (Technical Documentation)

심층적인 아키텍처 상세 내용과 학습 가이드는 아래 문서를 참조하십시오.

- [**학습 커리큘럼**](docs/hot-reloading.study.md): 단계별 상세 학습 경로 가이드.
- [**구현 명세서**](docs/hot-reloading.implementation.md): 내부 설계 아키텍처 및 설정 상세.
