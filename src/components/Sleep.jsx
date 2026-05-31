import { useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import styles from './Sleep.module.css'

const QUALITY = ['😴', '😐', '🙂', '😊', '🌟']

export default function Sleep() {
  const [entries, setEntries] = useLocalStorage('sleep', [])
  const [bedtime, setBedtime] = useState('23:00')
  const [wakeup, setWakeup] = useState('07:00')
  const [quality, setQuality] = useState(2)
  const [note, setNote] = useState('')

  function calcHours(bed, wake) {
    const [bh, bm] = bed.split(':').map(Number)
    const [wh, wm] = wake.split(':').map(Number)
    let mins = (wh * 60 + wm) - (bh * 60 + bm)
    if (mins < 0) mins += 24 * 60
    return Math.round(mins / 6) / 10
  }

  function addEntry() {
    const hours = calcHours(bedtime, wakeup)
    const entry = {
      id: Date.now(),
      date: new Date().toLocaleDateString('de-CH'),
      bedtime,
      wakeup,
      hours,
      quality,
      note: note.trim(),
    }
    setEntries([entry, ...entries].slice(0, 30))
    setNote('')
  }

  const avgHours = entries.length
    ? Math.round(entries.slice(0, 7).reduce((s, e) => s + e.hours, 0) / Math.min(7, entries.length) * 10) / 10
    : null

  const preview = calcHours(bedtime, wakeup)

  function remove(id) {
    setEntries(entries.filter(e => e.id !== id))
  }

  return (
    <div>
      {avgHours !== null && (
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>{avgHours}h</span>
            <span className={styles.statLabel}>Ø letzte 7 Tage</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>{entries.length}</span>
            <span className={styles.statLabel}>Einträge</span>
          </div>
        </div>
      )}

      <div className={styles.form}>
        <h3 className={styles.formTitle}>🌙 Schlaf erfassen</h3>
        <div className={styles.timeRow}>
          <label className={styles.timeLabel}>
            Schlafen
            <input type="time" className={styles.timeInput} value={bedtime} onChange={e => setBedtime(e.target.value)} />
          </label>
          <div className={styles.arrow}>→</div>
          <label className={styles.timeLabel}>
            Aufwachen
            <input type="time" className={styles.timeInput} value={wakeup} onChange={e => setWakeup(e.target.value)} />
          </label>
          <div className={styles.duration}>{preview}h</div>
        </div>

        <div className={styles.qualityRow}>
          <span className={styles.qualityLabel}>Qualität:</span>
          {QUALITY.map((q, i) => (
            <button
              key={i}
              className={`${styles.qualityBtn} ${quality === i ? styles.qualityActive : ''}`}
              onClick={() => setQuality(i)}
            >{q}</button>
          ))}
        </div>

        <input
          className={styles.noteInput}
          placeholder="Notiz (optional)"
          value={note}
          onChange={e => setNote(e.target.value)}
        />

        <button className={styles.saveBtn} onClick={addEntry}>Speichern</button>
      </div>

      <div className={styles.history}>
        {entries.length > 0 && <h3 className={styles.histTitle}>Verlauf</h3>}
        {entries.map(e => (
          <div key={e.id} className={styles.entry}>
            <div className={styles.entryTop}>
              <span className={styles.entryDate}>{e.date}</span>
              <span className={styles.entryHours}>{e.hours}h</span>
              <span className={styles.entryQuality}>{QUALITY[e.quality]}</span>
              <span className={styles.entryTime}>{e.bedtime} – {e.wakeup}</span>
              <button className={styles.delBtn} onClick={() => remove(e.id)}>×</button>
            </div>
            {e.note && <p className={styles.entryNote}>{e.note}</p>}
          </div>
        ))}
        {entries.length === 0 && <p className={styles.empty}>Noch keine Einträge.</p>}
      </div>
    </div>
  )
}
