# 🔥 Hot Reloading 실습 앱 구현 가이드 (Implementation with Vite)

이 문서는 `hot-reloading.practice.md` 설계를 바탕으로 **Vite**를 사용하여 빠르고 가볍게 실습 환경을 구축하는 방법을 안내합니다.

---

## 🚀 1. 프로젝트 셋업 (Project Setup)

CRA(Create React App) 대신 최신 트렌드이자 속도가 훨씬 빠른 **Vite**를 사용합니다.

### 1.1 Vite 프로젝트 생성

터미널을 열고 원하는 디렉토리에서 아래 명령어를 실행하세요.

```bash
# npm 7+
npm create vite@latest hot-reloading-master -- --template react

# 프로젝트 폴더로 이동
cd hot-reloading-master

# 의존성 설치
npm install
```

### 1.2 서버 실행

```bash
npm run dev
```

이제 `http://localhost:5173` 으로 접속하여 기본 React 앱이 뜨는지 확인합니다.

---

## 🎨 2. 기본 스타일 (styles/App.css)

시각적 피드백을 명확히 하기 위해 간단한 스타일을 정의합니다. `src/App.css`를 아래 내용으로 교체하세요.

```css
/* src/App.css */
.app-container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  font-family: sans-serif;
  text-align: center;
}

.nav-tabs {
  display: flex;
  margin-bottom: 20px;
  border-bottom: 1px solid #ccc;
}

.nav-item {
  padding: 10px 20px;
  cursor: pointer;
  border: 1px solid transparent;
  border-bottom: none;
  background: white;
  margin-bottom: -1px;
}

.nav-item.active {
  border-color: #ccc;
  border-bottom-color: white;
  font-weight: bold;
  color: #646cff;
}

.stage-container {
  border: 1px solid #ccc;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.form-container input {
  display: block;
  width: 80%;
  margin: 10px auto;
  padding: 10px;
  font-size: 16px;
  border: 4px solid #eee; /* Fast Refresh 시각화 포인트 */
}

button {
  margin-top: 10px;
  padding: 10px 20px;
}
```

---

## 🧩 3. 컴포넌트 구현 (Components)

`src/components` 폴더를 만들고 각 단계별 컴포넌트를 작성합니다.

### Lv 1 & 2: `PainForm.jsx` (인식 & 체험)

```jsx
// src/components/PainForm.jsx
import React from 'react';

export default function PainForm() {
  return (
    <div className="form-container">
      <h3>📋 가입 신청서 (Lv1, Lv2)</h3>
      <p className="description">
        각 입력칸에 내용을 채운 뒤, 코드를 수정하여<br/>
        입력값이 유지되는지(Fast Refresh) 확인해 보세요.
      </p>
      
      {/* 
        [실습 포인트]
        1. input의 테두리 색상 등을 수정해보세요.
        2. 저장 시 입력한 텍스트가 유지되면 성공!
      */}
      <input type="text" placeholder="이름을 입력하세요" />
      <input type="text" placeholder="주소를 입력하세요" />
      <input type="text" placeholder="연락처를 입력하세요" />
      <input type="text" placeholder="이메일을 입력하세요" />
      <input type="text" placeholder="가입 동기를 입력하세요" />
      
      <button>제출하기</button>
    </div>
  );
}
```

### Lv 3: `ResilienceTest.jsx` (에러 복구)

```jsx
// src/components/ResilienceTest.jsx
import React, { useState } from 'react';

export default function ResilienceTest() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h3>🛡️ 에러 복구 테스트 (Lv3)</h3>
      <p>숫자를 올린 상태에서 코드에 오타를 내보세요.</p>
      <h1>Count: {count}</h1>
      
      {/* 
        [실습 포인트]
        1. 아래 버튼 태그에 오타를 내보세요 (예: <buttonn>)
        2. 에러 화면 발생 후, 다시 고치고 저장하세요.
        3. Count 값이 0으로 초기화되지 않고 유지되는지 확인하세요.
      */}
      <button onClick={() => setCount(count + 1)}>
        증가시키기
      </button>
    </div>
  );
}
```

### Lv 4: `LifecycleTimer.jsx` (심화 Effect)

```jsx
// src/components/LifecycleTimer.jsx
import React, { useEffect, useState } from 'react';

export default function LifecycleTimer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    console.log('%c✅ [Mount] 타이머 시작', 'color: green; font-weight: bold;');
    
    const timer = setInterval(() => {
      console.log('...째깍');
      setSeconds(s => s + 1);
    }, 1000);

    return () => {
      console.log('%c🧹 [Cleanup] 타이머 청소', 'color: red; font-weight: bold;');
      clearInterval(timer);
    };
  }, []);

  return (
    <div>
      <h3>⏳ Effect 라이프사이클 (Lv4)</h3>
      <p>F12 콘솔 창을 열어두세요.</p>
      <h2>{seconds}초 경과</h2>
      <p>
        이 텍스트를 수정하고 저장하면,<br/>
        Cleanup 로그가 먼저 찍히는 것을 볼 수 있습니다.
      </p>
    </div>
  );
}
```

### Lv 5: `ClassCounter.jsx` (한계점)

```jsx
// src/components/ClassCounter.jsx
import React, { Component } from 'react';

export default class ClassCounter extends Component {
  state = { count: 0 };

  render() {
    return (
      <div>
        <h3>🚫 Class Component 한계 (Lv5)</h3>
        <p>클래스 컴포넌트는 Fast Refresh가 완벽하지 않습니다.</p>
        
        <h2>Count: {this.state.count}</h2>
        
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          증가 (+)
        </button>
        
        <p style={{ marginTop: 20, color: 'gray' }}>
          숫자를 올린 뒤 코드를 수정해 보세요.<br/>
          (저장 시 숫자가 0으로 초기화됨 = Full Reload 발생)
        </p>
      </div>
    );
  }
}
```

---

## 🔗 4. 앱 통합 (App.jsx)

모든 실습을 하나의 앱에서 탭으로 이동하며 볼 수 있도록 구성합니다.

```jsx
// src/App.jsx
import React, { useState } from 'react';
import './App.css';

import PainForm from './components/PainForm';
import ResilienceTest from './components/ResilienceTest';
import LifecycleTimer from './components/LifecycleTimer';
import ClassCounter from './components/ClassCounter';

const LEVELS = [
  { id: 'lv1', title: 'Lv1. 인식', Component: PainForm }, // Lv1과 Lv2는 같은 컴포넌트로 실습
  { id: 'lv2', title: 'Lv2. 체험', Component: PainForm },
  { id: 'lv3', title: 'Lv3. 복구', Component: ResilienceTest },
  { id: 'lv4', title: 'Lv4. 심화', Component: LifecycleTimer },
  { id: 'lv5', title: 'Lv5. 한계', Component: ClassCounter },
];

function App() {
  const [activeTab, setActiveTab] = useState('lv1');

  const ActiveComponent = LEVELS.find(l => l.id === activeTab)?.Component || PainForm;

  return (
    <div className="app-container">
      <h1>🔥 Fast Refresh Master</h1>
      
      <div className="nav-tabs">
        {LEVELS.map((level) => (
          <div
            key={level.id}
            className={`nav-item ${activeTab === level.id ? 'active' : ''}`}
            onClick={() => setActiveTab(level.id)}
          >
            {level.title}
          </div>
        ))}
      </div>

      <div className="stage-container">
        <ActiveComponent />
      </div>
    </div>
  );
}

export default App;
```

---

## ✅ 5. 실행 및 검증 (Verification)

1.  모든 파일 작성이 끝났다면 저장합니다.
2.  터미널에서 서버가 실행 중인지 확인합니다. (`npm run dev`)
3.  브라우저를 열고 각 탭을 눌러보며 기능이 정상 동작하는지 확인합니다.
4.  이제 **`hot-reloading.study.md` 학습 가이드**를 펴놓고 1단계부터 실습을 쾌적하게 진행하시면 됩니다! 🎉
