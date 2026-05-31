import { useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import styles from './Habits.module.css'

const TODAY = new Date().toISOString().slice(0, 10)

function streak(habit) {
  let count = 0
  const d = new Date()
  while (true) {
    const key = d.toISOString().slice(0, 10)
    if (!habit.done[key]) break
    count++
    d.setDate(d.getDate() - 1)
  }
  return count
}

export default function Habits() {
  const [habits, setHabits] = useLocalStorage('habits', [])
  const [input, setInput] = useState('')
  const [emoji, setEmoji] = useState('⭐')

  const EMOJIS = ['⭐', '💧', '🏃', '📚', '🥗', '🧘', '🎸', '💊', '☕', '🌿']

  function addHabit() {
    const name = input.trim()
    if (!name) return
    setHabits([...habits, { id: Date.now(), name, emoji, done: {} }])
    setInput('')
  }

  function toggle(id) {
    setHabits(habits.map(h => {
      if (h.id !== id) return h
      const done = { ...h.done }
      done[TODAY] ? delete done[TODAY] : (done[TODAY] = true)
      return { ...h, done }
    }))
  }

  function remove(id) {
    setHabits(habits.filter(h => h.id !== id))
  }

  const completed = habits.filter(h => h.done[TODAY]).length

  return (
    <div>
      <div className={styles.summary}>
        <span className={styles.summaryNum}>{completed}/{habits.length}</span>
        <span className={styles.summaryLabel}>heute erledigt</span>
        {habits.length > 0 && (
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{ width: `${habits.length ? (completed / habits.length) * 100 : 0}%` }}
            />
          </div>
        )}
      </div>

      <div className={styles.addRow}>
        <div className={styles.emojiPicker}>
          {EMOJIS.map(e => (
            <button
              key={e}
              className={`${styles.emojiBtn} ${emoji === e ? styles.emojiActive : ''}`}
              onClick={() => setEmoji(e)}
            >{e}</button>
          ))}
        </div>
        <div className={styles.inputRow}>
          <input
            className={styles.input}
            placeholder="Neue Gewohnheit..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addHabit()}
          />
          <button className={styles.addBtn} onClick={addHabit}>+</button>
        </div>
      </div>

      <ul className={styles.list}>
        {habits.map(h => {
          const done = !!h.done[TODAY]
          const s = streak(h)
          return (
            <li key={h.id} className={`${styles.item} ${done ? styles.done : ''}`}>
              <button className={styles.check} onClick={() => toggle(h.id)}>
                {done ? '✓' : ''}
              </button>
              <span className={styles.habitEmoji}>{h.emoji}</span>
              <span className={styles.habitName}>{h.name}</span>
              {s > 1 && <span className={styles.streak}>🔥 {s}</span>}
              <button className={styles.del} onClick={() => remove(h.id)}>×</button>
            </li>
          )
        })}
      </ul>

      {habits.length === 0 && (
        <p className={styles.empty}>Noch keine Gewohnheiten. Füge deine erste hinzu!</p>
      )}
    </div>
  )
}
