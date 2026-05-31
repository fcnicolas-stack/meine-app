import { useState } from 'react'
import Habits from './components/Habits.jsx'
import Sleep from './components/Sleep.jsx'
import Goals from './components/Goals.jsx'
import styles from './App.module.css'

const TABS = [
  { id: 'habits', label: 'Gewohnheiten', icon: '✅' },
  { id: 'sleep', label: 'Schlaf', icon: '🌙' },
  { id: 'goals', label: 'Ziele', icon: '🎯' },
]

export default function App() {
  const [tab, setTab] = useState('habits')

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.logo}>🌱 Life Tracker</div>
        <p className={styles.date}>{new Date().toLocaleDateString('de-CH', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
      </header>

      <nav className={styles.nav}>
        {TABS.map(t => (
          <button
            key={t.id}
            className={`${styles.navBtn} ${tab === t.id ? styles.active : ''}`}
            onClick={() => setTab(t.id)}
          >
            <span>{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </nav>

      <main className={styles.main}>
        {tab === 'habits' && <Habits />}
        {tab === 'sleep' && <Sleep />}
        {tab === 'goals' && <Goals />}
      </main>
    </div>
  )
}
