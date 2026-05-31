import { useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import styles from './Goals.module.css'

const CATEGORIES = ['🎯', '💪', '📚', '💰', '❤️', '🌍', '🎨', '💼']

export default function Goals() {
  const [goals, setGoals] = useLocalStorage('goals', [])
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [target, setTarget] = useState('')
  const [unit, setUnit] = useState('')
  const [cat, setCat] = useState('🎯')
  const [deadline, setDeadline] = useState('')

  function addGoal() {
    if (!title.trim()) return
    const goal = {
      id: Date.now(),
      title: title.trim(),
      target: Number(target) || 100,
      current: 0,
      unit: unit.trim() || '%',
      cat,
      deadline,
      created: new Date().toLocaleDateString('de-CH'),
    }
    setGoals([...goals, goal])
    setTitle(''); setTarget(''); setUnit(''); setCat('🎯'); setDeadline('')
    setShowForm(false)
  }

  function update(id, delta) {
    setGoals(goals.map(g => {
      if (g.id !== id) return g
      const current = Math.max(0, Math.min(g.target, g.current + delta))
      return { ...g, current }
    }))
  }

  function remove(id) {
    setGoals(goals.filter(g => g.id !== id))
  }

  function pct(g) {
    return Math.round((g.current / g.target) * 100)
  }

  const completed = goals.filter(g => g.current >= g.target).length

  return (
    <div>
      <div className={styles.header}>
        <div className={styles.headerStats}>
          <span className={styles.statsNum}>{completed}/{goals.length}</span>
          <span className={styles.statsLabel}>Ziele erreicht</span>
        </div>
        <button className={styles.newBtn} onClick={() => setShowForm(!showForm)}>
          {showForm ? '✕ Abbrechen' : '+ Neues Ziel'}
        </button>
      </div>

      {showForm && (
        <div className={styles.form}>
          <div className={styles.catRow}>
            {CATEGORIES.map(c => (
              <button
                key={c}
                className={`${styles.catBtn} ${cat === c ? styles.catActive : ''}`}
                onClick={() => setCat(c)}
              >{c}</button>
            ))}
          </div>

          <input
            className={styles.input}
            placeholder="Ziel (z.B. 10.000 Schritte täglich)"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />

          <div className={styles.row}>
            <input
              className={styles.input}
              placeholder="Zielwert (z.B. 100)"
              type="number"
              value={target}
              onChange={e => setTarget(e.target.value)}
            />
            <input
              className={styles.input}
              placeholder="Einheit (z.B. km, Bücher)"
              value={unit}
              onChange={e => setUnit(e.target.value)}
            />
          </div>

          <input
            className={styles.input}
            type="date"
            value={deadline}
            onChange={e => setDeadline(e.target.value)}
          />

          <button className={styles.saveBtn} onClick={addGoal}>Ziel speichern</button>
        </div>
      )}

      <div className={styles.list}>
        {goals.map(g => {
          const p = pct(g)
          const done = g.current >= g.target
          const step = Math.max(1, Math.round(g.target / 20))
          return (
            <div key={g.id} className={`${styles.card} ${done ? styles.done : ''}`}>
              <div className={styles.cardTop}>
                <span className={styles.cardCat}>{g.cat}</span>
                <div className={styles.cardInfo}>
                  <span className={styles.cardTitle}>{g.title}</span>
                  {g.deadline && (
                    <span className={styles.cardDeadline}>bis {new Date(g.deadline).toLocaleDateString('de-CH')}</span>
                  )}
                </div>
                {done && <span className={styles.badge}>✓</span>}
                <button className={styles.delBtn} onClick={() => remove(g.id)}>×</button>
              </div>

              <div className={styles.progressRow}>
                <div className={styles.bar}>
                  <div
                    className={styles.fill}
                    style={{ width: `${p}%`, background: done ? 'var(--accent2)' : 'var(--accent)' }}
                  />
                </div>
                <span className={styles.pct}>{p}%</span>
              </div>

              <div className={styles.controls}>
                <span className={styles.current}>{g.current} / {g.target} {g.unit}</span>
                {!done && (
                  <div className={styles.btns}>
                    <button className={styles.adjBtn} onClick={() => update(g.id, -step)}>−</button>
                    <button className={styles.adjBtn} onClick={() => update(g.id, step)}>+</button>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {goals.length === 0 && !showForm && (
        <p className={styles.empty}>Noch keine Ziele. Setze dein erstes Ziel!</p>
      )}
    </div>
  )
}
