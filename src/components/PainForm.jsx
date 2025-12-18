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
      <input type="text" style={{color:'green'}} placeholder="이름을 입력하세요" />
      <input type="text" placeholder="주소를 입력하세요" />
      <input type="text" placeholder="연락처를 입력하세요" />
      <input type="text" placeholder="이메일을 입력하세요" />
      <input type="text" placeholder="가입 동기를 입력하세요" />
      
      <button>제출하기</button>
    </div>
  );
}
