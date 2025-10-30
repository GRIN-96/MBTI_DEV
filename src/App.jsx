import React, { useMemo, useState } from 'react'
import { QUESTIONS, ALL_TYPES, TYPE_SUMMARY, generateNicknameForType, summarizeDeveloperFuture, calculateType } from './mbtiData.js'
import Question from './components/Question.jsx'
import Modal from './components/Modal.jsx'

export default function App() {
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const [browseOpen, setBrowseOpen] = useState(false)
  const [browseType, setBrowseType] = useState('INTJ')

  const progress = useMemo(() => Object.keys(answers).length, [answers])
  const done = progress === QUESTIONS.length

  const nickname = useMemo(() => result ? generateNicknameForType(result) : '', [result])
  const future = useMemo(() => result ? summarizeDeveloperFuture(result) : '', [result])

  function handleSelect(qid, val) {
    setAnswers(prev => ({ ...prev, [qid]: val }))
  }

  function handleSubmit() {
    const type = calculateType(answers)
    setResult(type)
  }

  function reset() {
    setAnswers({})
    setResult(null)
  }

  return (
    <div className="container">
      <div className="header" style={{marginBottom:16}}>
        <div>
          <h1 className="title">MBTI 개발자 성향 테스트</h1>
          <p className="subtitle">10문항으로 나의 개발자 성향과 별칭을 확인해보세요.</p>
        </div>
        <div style={{display:'flex', gap:8}}>
          {/* {result && (
            // <button className="btn secondary" onClick={() => setBrowseOpen(true)}>모든 MBTI 결과 보기</button>
          )} */}
          <a className="btn ghost" href="https://github.com" target="_blank" rel="noreferrer">Share</a>
        </div>
      </div>

      {!result && (
        <div className="card quiz">
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8}}>
            <div><span className="badge">진행도</span> {progress} / {QUESTIONS.length}</div>
            <div style={{color:'var(--muted)'}}>선택은 언제든 수정할 수 있어요</div>
          </div>
          {QUESTIONS.map((q, i) => (
            <Question
              key={q.id}
              idx={i + 1}
              q={q}
              value={answers[q.id]}
              onSelect={handleSelect}
            />
          ))}
          <div className="footer">
            <button className="btn" disabled={!done} onClick={handleSubmit}>
              결과 보기
            </button>
          </div>
        </div>
      )}

      {result && (
        <div className="card result">
          <div>
            <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12}}>
              <div>
                <div className="badge">당신의 MBTI</div>
                <h2 style={{margin:'10px 0 6px 0', fontSize:28}}>{result}</h2>
                <div style={{color:'var(--muted)'}}>{TYPE_SUMMARY[result]}</div>
              </div>
              <div style={{display:'flex', gap:8}}>
                <button className="btn secondary" onClick={() => setBrowseOpen(true)}>다른 유형 결과 보기</button>
                <button className="btn ghost" onClick={reset}>다시 하기</button>
              </div>
            </div>
            <div className="card" style={{padding:16}}>
              <div style={{fontWeight:700, marginBottom:6}}>오늘의 개발자 닉네임</div>
              <div style={{fontSize:22}}>{nickname}</div>
              <div style={{color:'var(--muted)', marginTop:6}}>하루에 한 번, 같은 유형에서도 다른 별칭이 나올 수 있어요.</div>
            </div>
          </div>
          <div className="card" style={{padding:16}}>
            <div style={{fontWeight:700, marginBottom:8}}>앞으로의 개발자 성향</div>
            <div style={{lineHeight:1.6}}>{future}</div>
          </div>
        </div>
      )}

      <Modal open={browseOpen} onClose={() => setBrowseOpen(false)}>
        <div className="grid" style={{marginBottom:12}}>
          {ALL_TYPES.map(t => (
            <div
              key={t}
              className={`pill ${browseType === t ? 'active' : ''}`}
              onClick={() => setBrowseType(t)}
            >{t}</div>
          ))}
        </div>
        <div className="card" style={{padding:16}}>
          <div className="badge">선택한 MBTI</div>
          <h3 style={{margin:'10px 0 8px 0'}}>{browseType}</h3>
          <div style={{color:'var(--muted)', marginBottom:12}}>{TYPE_SUMMARY[browseType]}</div>
          <div style={{fontWeight:700, marginBottom:6}}>추천 닉네임(예시)</div>
          <div style={{fontSize:18}}>{generateNicknameForType(browseType)}</div>
          <div style={{marginTop:10}}>{summarizeDeveloperFuture(browseType)}</div>
        </div>
      </Modal>
    </div>
  )
}


