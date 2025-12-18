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
        {/* 이 텍스트를 수정하고 저장하면,<br/>
        Cleanup 로그가 먼저 찍히는 것을 볼 수 있습니다. */}
      </p>
    </div>
  );
}
