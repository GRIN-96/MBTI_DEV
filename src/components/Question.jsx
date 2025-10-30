import React from 'react'

export default function Question({ idx, q, value, onSelect }) {
  return (
    <div className="q">
      <div className="q-text">{idx}. {q.text}</div>
      <div className="choices">
        {q.options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            className={`choice ${value === opt.value ? 'selected' : ''}`}
            onClick={() => onSelect(q.id, opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}


