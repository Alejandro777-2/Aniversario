import { useEffect, useState } from 'react'

function compute(start) {
  const secs = Math.max(0, Math.floor((Date.now() - start.getTime()) / 1000))
  return {
    days: Math.floor(secs / 86400),
    hours: Math.floor((secs % 86400) / 3600),
    minutes: Math.floor((secs % 3600) / 60),
    seconds: secs % 60,
  }
}

export default function useElapsed(startedAt) {
  const [elapsed, setElapsed] = useState(() => compute(new Date(startedAt)))

  useEffect(() => {
    const start = new Date(startedAt)
    setElapsed(compute(start))
    const id = setInterval(() => setElapsed(compute(start)), 1000)
    return () => clearInterval(id)
  }, [startedAt])

  return elapsed
}
