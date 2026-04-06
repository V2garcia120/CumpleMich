import { useEffect, useMemo, useState } from 'react'

const candleCount = 7

function App() {
  const [stage, setStage] = useState('idle')
  const [litCandles, setLitCandles] = useState(0)
  const [reduceMotion, setReduceMotion] = useState(false)

  const candleSequence = useMemo(() => Array.from({ length: candleCount }, (_, index) => index), [])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = () => setReduceMotion(mediaQuery.matches)

    updateMotionPreference()
    mediaQuery.addEventListener('change', updateMotionPreference)

    return () => mediaQuery.removeEventListener('change', updateMotionPreference)
  }, [])

  useEffect(() => {
    if (stage !== 'candles') {
      return undefined
    }

    const candleTimers = candleSequence.map((index) => {
      return window.setTimeout(() => {
        setLitCandles((current) => Math.max(current, index + 1))
      }, 240 + index * 260)
    })

    const letterTimer = window.setTimeout(() => {
      setStage('letter')
    }, 240 + candleSequence.length * 260 + 900)

    return () => {
      candleTimers.forEach((timer) => window.clearTimeout(timer))
      window.clearTimeout(letterTimer)
    }
  }, [candleSequence, stage])

  const startShow = () => {
    if (stage !== 'idle') {
      return
    }

    setLitCandles(0)
    setStage('candles')
  }

  const hintText =
    stage === 'idle'
      ? 'Haz click para despertar la luz.'
      : stage === 'candles'
        ? 'Pide un deseo mientras arden las velas.'
        : 'La carta ya está aquí.'

  return (
    <main className={`scene ${stage} ${reduceMotion ? 'reduced-motion' : ''}`}>
      <div className="backdrop" aria-hidden="true">
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
        <span className="dust dust-a" />
        <span className="dust dust-b" />
        <span className="dust dust-c" />
      </div>

      <button className="start-area" type="button" onClick={startShow} aria-label="Iniciar la animación de cumpleaños">
        <span className="central-light" aria-hidden="true" />
        <span className="start-copy">
          <span className="eyebrow">Un pequeño gesto para Michelle</span>
          <span className="headline">Feliz cumpleaños</span>
          <p>{hintText}</p>
        </span>
      </button>

      <section className="cake-stage" aria-hidden="true">
        <div className="cake-shadow" />
        <div className="cake-base">
          <div className="cake-top" />
          <div className="cake-fill" />
          <div className="candle-row">
            {candleSequence.map((index) => (
              <div key={index} className={`candle ${index < litCandles ? 'lit' : ''}`}>
                <span className="wax" />
                <span className="flame" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`letter-panel ${stage === 'letter' ? 'visible' : ''}`}>
        <div className="letter-card">
          <p className="letter-kicker">Para Michelle</p>
          <h2>Hoy la luz es tuya</h2>
          <p>
            Hoy celebro tus 20 años, una edad que ya suena seria, jaja, y que nos hace pensar que ya no
            somos los niños que se la pasaban hablando todos los días en el colegio, bromeando y riendo
            por cualquier tontería.
          </p>
          <p>
            Eres una persona muy especial para mí. Nuestra amistad, aunque ha tenido altos y bajos, ha
            prevalecido a lo largo del tiempo y sin duda me ha marcado. Te quiero con todas tus locuras,
            ocurrencias y chistes que te hacen tan única.
          </p>
          <p>
            Tienes un corazón muy bueno, y le pido a Dios que te guarde y te guíe para bendición. Eres
            luz, nunca lo olvides. Espero seguir teniendo tu amistad por muchos años más, y que si en
            algún momento me necesitas, no dudes en buscarme: para consejos, para escuchar historias de
            tus chicos o simplemente para hablar, aunque sabes que no hablo mucho.
          </p>
          <p>
            Espero que disfrutes mucho tu día y que la pases súper bien.
          </p>
          <div className="letter-signature">De Vismil</div>
        </div>
      </section>
    </main>
  )
}

export default App
