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
