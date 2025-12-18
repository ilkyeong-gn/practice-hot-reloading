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
