import { useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : initial
    } catch {
      return initial
    }
  })

  function set(v) {
    const next = typeof v === 'function' ? v(value) : v
    setValue(next)
    localStorage.setItem(key, JSON.stringify(next))
  }

  return [value, set]
}
