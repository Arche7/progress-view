import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { bestByDay, type SetEntry } from './series.ts'
import './style.css'

function sample(kg: number, reps: number[]): SetEntry[] {
  return reps.map((count, i) => ({
    day: '2026-12-' + String(1 + i * 2).padStart(2, '0'), kg, reps: count, done: true
  }))
}

const journal = [
  ...sample(80, [6, 8, 7, 9, 8, 10, 9, 11]),
  ...sample(85, [4, 6, 5, 6, 8, 7, 8, 9]),
  {day: '2026-12-15', kg: 80, reps: 12, done: false}
]

function Switch({label, values, value, onChange}: {
  label: string, values: number[], value: number, onChange: (n: number) => void
}) {
  return <div className="switch" role="group" aria-label={label}>
    <span>{label}</span>
    {values.map(n => <button key={n} aria-pressed={n === value} onClick={() => onChange(n)}>{n}</button>)}
  </div>
}

function App() {
  const [kg, setKg] = useState(80)
  const [days, setDays] = useState(8)
  const series = bestByDay(journal, kg, days)
  const change = series.length > 1 ? series.at(-1)!.reps - series[0].reps : null
  const peak = Math.max(1, ...series.map(point => point.reps))
  return <main>
    <header><b>ФОРМА</b><span>Демо · Декабрь 2026</span></header>
    <h1>Жим лёжа</h1>
    <div className="controls">
      <Switch label="Вес, кг" values={[80, 85, 90]} value={kg} onChange={setKg}/>
      <Switch label="Занятия" values={[4, 8]} value={days} onChange={setDays}/>
    </div>
    <section aria-live="polite">
      {series.length ? <>
        <h2>Лучший подход за день</h2>
        <p>{change === null ? 'Пока одно занятие' : 'Изменение числа повторов за период ' +
          (change > 0 ? '+' : '') + change}</p>
        <ol>{series.map(({day,reps}, i) =>
          <li key={day} className={i === series.length-1 ? 'last' : ''}>
            <strong>{reps}</strong>
            <div style={{height: (reps / peak * 80) + '%'}}/>
            <time dateTime={day}>{day.slice(-2)}.12</time>
          </li>)}</ol>
      </> : <p className="empty">С весом {kg} кг пока нет подходов. Выбери 80 или 85 кг.</p>}
    </section>
    <footer>Сравниваются только выполненные подходы с одинаковым весом.</footer>
  </main>
}
createRoot(document.getElementById('root')!).render(<App/>)
