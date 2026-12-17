import { useEffect, useRef, useState } from 'react'
import { presets } from './data/presets'
import type { PostcardTheme } from './types/postcard'
import './App.css'

const themes: PostcardTheme[] = ['Снежинки', 'Ёлка', 'Мороз']
const duration = 10

function App() {
  const [theme, setTheme] = useState<PostcardTheme>('Снежинки')
  const [greeting, setGreeting] = useState(presets[0].text)
  const [seconds, setSeconds] = useState(duration)
  const [running, setRunning] = useState(false)

  const greetingInputRef = useRef<HTMLTextAreaElement | null>(null)
  const cardPreviewRef = useRef<HTMLElement | null>(null)
  const countdownTimerRef = useRef<number | null>(null)
  const randomClicksRef = useRef<number>(0)

  useEffect(() => {
    if (!running) return

    countdownTimerRef.current = window.setInterval(() => {
      setSeconds(value => Math.max(0, value - 1))
    }, 1000)

    return () => {
      if (countdownTimerRef.current !== null) {
        window.clearInterval(countdownTimerRef.current)
        countdownTimerRef.current = null
      }
    }
  }, [running])

  useEffect(() => {
    if (seconds === 0) setRunning(false)
  }, [seconds])

  function toggleTimer() {
    if (seconds === 0) setSeconds(duration)
    setRunning(!running)
  }

  function randomGreeting() {
    randomClicksRef.current += 1
    console.log('Случайных поздравлений:', randomClicksRef.current)
    const choices = presets.filter(preset => preset.text !== greeting)
    setGreeting(choices[Math.floor(Math.random() * choices.length)].text)
  }

  function signCard() {
    greetingInputRef.current?.focus()
  }

  return (
    <main>
      <header>
        <h1>Новогодняя открытка</h1>
        <button onClick={signCard}>Подписать открытку</button>
      </header>

      <section className="editor">
        <h2>Тема открытки</h2>
        <div className="themes">
          {themes.map(item => (
            <button key={item} aria-pressed={theme === item} onClick={() => setTheme(item)}>
              <span aria-hidden="true">{{ Снежинки: '❄', Ёлка: '🎄', Мороз: '🧊' }[item]}</span>
              {item}
            </button>
          ))}
        </div>
        <label htmlFor="greeting">Поздравление</label>
        <textarea id="greeting" ref={greetingInputRef} value={greeting}
          placeholder="Напишите тёплые слова…" onChange={event => setGreeting(event.target.value)} />
        <button className="random" onClick={randomGreeting}>
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q3 0 5-4m4-5q2-3 4-3h3m-3-3 3 3-3 3"/>
          </svg>
          Сгенерировать случайное поздравление
        </button>
        <button className="primary" onClick={() => cardPreviewRef.current?.scrollIntoView({ behavior: 'smooth' })}>
          Посмотреть открытку <span aria-hidden="true">↓</span>
        </button>
      </section>

      <section className="timer">
        <svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>
        </svg>
        <h2 aria-live="polite">{seconds ? 'До боя курантов' : 'С Новым годом!'}</h2>
        <output>00:{String(seconds).padStart(2, '0')}</output>
        <button onClick={toggleTimer}>{running ? 'Пауза' : seconds === duration || !seconds ? 'Старт' : 'Продолжить'}</button>
        <button onClick={() => { setRunning(false); setSeconds(duration) }}>Сброс</button>
      </section>

      <article ref={cardPreviewRef} data-theme={theme}>
        <h2>С Новым годом!</h2>
        <p>{greeting}</p>
      </article>
      <button className="back" onClick={signCard}>↑ Вернуться к редактору</button>
    </main>
  )
}

export default App
