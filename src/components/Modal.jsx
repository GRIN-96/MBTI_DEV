import React from 'react'

export default function Modal({ open, onClose, children }) {
  if (!open) return null
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
          <div style={{fontWeight:800}}>MBTI 결과 둘러보기</div>
          <button className="btn ghost" onClick={onClose}>닫기</button>
        </div>
        {children}
      </div>
    </div>
  )
}


