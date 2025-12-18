# 🏗️ Hot Reloading 마스터 실습 앱 설계 (Practice App Design)

`hot-reloading.study.md` 학습 가이드의 5단계 실습을 완벽하게 지원하기 위한 React 애플리케이션 설계안입니다.

---

## 1. 프로젝트 개요 (Overview)

- **앱 이름**: `hot-reloading-master`
- **사용 기술**: React (CRA or Vite), Vanilla CSS (스타일 변경 시각화 용이성)
- **목적**: 학습자가 직접 코드를 수정하며 Fast Refresh의 동작을 검증할 수 있는 "샌드박스" 환경 제공

---

## 2. 컴포넌트 구조 (Component Structure)

학습 단계(Level)별로 명확히 분리된 컴포넌트 구조를 가집니다.

```mermaid
graph TD
    App --> Navigation
    App --> CurrentLevel
    CurrentLevel --> Lv1_PainForm
    CurrentLevel --> Lv2_MagicForm
    CurrentLevel --> Lv3_ErrorRecovery
    CurrentLevel --> Lv4_LifecycleTimer
    CurrentLevel --> Lv5_Limitations
```

### 각 컴포넌트의 역할

| 레벨 | 컴포넌트 파일 | 역할 및 학습 포인트 |
| :--- | :--- | :--- |
| **Lv 1** | `components/PainForm.jsx` | [인식] 긴 입력 폼 구현. 코드 수정 시 상태 초기화(Full Reload) 유도용 (일반적으로는 유지되나, 강제 리로드를 위해 `key` prop 변경 등의 트릭이나 초기 설정 설명 필요 - *Fast Refresh는 기본적으로 상태를 유지하므로, Lv1에서는 "새로고침이 일어난다면 얼마나 끔찍한가"를 상상하거나, 강제로 새로고침 버튼을 누르게 유도*) |
| **Lv 2** | `components/PainForm.jsx` | [체험] Lv1과 동일 컴포넌트. 스타일 수정 시 상태가 유지되는 것을 확인. |
| **Lv 3** | `components/ResilienceTest.jsx` | [복구] 간단한 카운터. 문법 에러를 의도적으로 발생시킬 타겟. |
| **Lv 4** | `components/LifecycleTimer.jsx` | [심화] `useEffect`에 로깅이 포함된 타이머. Cleanup 로그 확인용. |
| **Lv 5** | `components/ClassCounter.jsx` | [한계] `class` 컴포넌트. 수정 시 상태가 날아가는 현상 확인용. |

---

## 3. 핵심 파일 구현 가이드 (Implementation Spec)

### `App.js`
- 탭(Tab) 메뉴를 통해 각 레벨로 이동할 수 있는 네비게이션 제공.
- 현재 선택된 레벨의 컴포넌트만 렌더링.

### `components/PainForm.jsx` (Lv 1, 2)
- 5개 이상의 `<input>` 필드 보유.
- 각 필드는 `useState`로 관리하지 않고 비제어(Uncontrolled) 혹은 개별 State로 관리하여 입력의 수고로움을 강조.

```jsx
export default function PainForm() {
  return (
    <div className="form-container">
      <h3>가입 신청서</h3>
      <input placeholder="이름을 입력하세요" />
      <input placeholder="주소를 입력하세요" />
      <input placeholder="연락처를 입력하세요" />
      <input placeholder="이메일을 입력하세요" />
      <input placeholder="가입 동기를 입력하세요" />
      <button>제출</button>
    </div>
  );
}
```

### `components/LifecycleTimer.jsx` (Lv 4)
- 콘솔 로그 확인을 위한 명확한 라벨링.

```jsx
import { useEffect, useState } from 'react';

export default function LifecycleTimer() {
  useEffect(() => {
    console.log('%c[Mount] 타이머 시작', 'color: green');
    const timer = setInterval(() => console.log('...tik tok'), 1000);
    return () => {
      console.log('%c[Cleanup] 타이머 종료', 'color: red');
      clearInterval(timer);
    };
  }, []);

  return <h2>콘솔(F12)을 확인하세요</h2>;
}
```

### `components/ClassCounter.jsx` (Lv 5)
- Fast Refresh의 한계를 보여주기 위한 클래스 컴포넌트.

```jsx
import { Component } from 'react';

export default class ClassCounter extends Component {
  state = { count: 0 };
  render() {
    return (
      <div>
        <h2>Class Count: {this.state.count}</h2>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>+</button>
      </div>
    );
  }
}
```

---

## 4. 실습 시나리오 가이드 (Usage Guide)

앱을 실행(`npm start`)한 후, 브라우저와 에디터를 나란히 띄워놓고 진행합니다.

1.  **준비**: `App.js`에서 보고 싶은 레벨의 탭을 클릭합니다.
2.  **행동**: 가이드(`hot-reloading.study.md`)에 적힌 대로 코드를 수정합니다.
3.  **검증**: 저장(Save) 즉시 브라우저의 반응(깜빡임 여부, 데이터 유지 여부, 콘솔 로그)을 체크합니다.

---

## 5. 파일 디렉토리 구조 (File Tree)

```
src/
├── App.js           # 메인 레이아웃 및 네비게이션
├── App.css          # 기본 스타일
├── components/
│   ├── PainForm.jsx       # Lv1, Lv2 실습용
│   ├── ResilienceTest.jsx # Lv3 실습용
│   ├── LifecycleTimer.jsx # Lv4 실습용
│   └── ClassCounter.jsx   # Lv5 실습용
└── index.js
```
