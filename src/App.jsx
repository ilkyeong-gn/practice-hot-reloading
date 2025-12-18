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
