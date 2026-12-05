
import { useState } from 'react'

// Promise that waits for a given number of milliseconds
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Countdown using async/await
async function countdown(n, onTick) {
  for (let i = n; i >= 1; i--) {
    onTick(i)
    await wait(1000)
  }

  onTick('Go!')
}

// Coin flip Promise
function coinFlip() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const result = Math.random() < 0.5 ? 'heads' : 'tails'

      if (result === 'heads') {
        resolve(result)
      } else {
        reject(new Error('tails'))
      }
    }, 300)
  })
}

function App() {
  const [output, setOutput] = useState([])
  const [hasRun, setHasRun] = useState(false)

  const [countdownValue, setCountdownValue] = useState(null)
  const [countdownRunning, setCountdownRunning] = useState(false)

  const [promiseResult, setPromiseResult] = useState('Waiting...')
  const [asyncResult, setAsyncResult] = useState('Waiting...')
  const [flipping, setFlipping] = useState(false)

  // PART 1: Event Loop
  function runEventLoopDemo() {
    const results = []

    const log = (value) => {
      results.push(value)
      console.log(value)
    }

    setOutput([])
    setHasRun(false)

    log(1)

    setTimeout(() => log(2), 0)

    Promise.resolve().then(() => log(3))

    ;(async () => {
      log(4)
      await null
      log(5)
    })()

    log(6)

    setTimeout(() => {
      setOutput([...results])
      setHasRun(true)
    }, 50)
  }

  // PART 2: Countdown
  async function startCountdown() {
    if (countdownRunning) return

    setCountdownRunning(true)

    await countdown(5, (value) => {
      setCountdownValue(value)
    })

    setCountdownRunning(false)
  }

  // PART 2: Coin flip with then/catch/finally
  function flipWithThen() {
    setPromiseResult('Flipping...')

    coinFlip()
      .then((result) => {
        setPromiseResult(`Success: ${result}`)
      })
      .catch((error) => {
        setPromiseResult(`Rejected: ${error.message}`)
      })
      .finally(() => {
        console.log('Promise coin flip finished')
      })
  }

  // PART 2: Coin flip with async/await and try/catch
  async function flipWithAsync() {
    if (flipping) return

    setFlipping(true)
    setAsyncResult('Flipping...')

    try {
      const result = await coinFlip()
      setAsyncResult(`Success: ${result}`)
    } catch (error) {
      setAsyncResult(`Rejected: ${error.message}`)
    } finally {
      setFlipping(false)
      console.log('Async coin flip finished')
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-4xl">

        <h1 className="text-3xl font-bold text-indigo-700">
          Week 5: Asynchronous JavaScript
        </h1>

        <p className="mt-2 text-slate-600">
          Understanding Promises, Async/Await and the Event Loop.
        </p>

        {/* PART 1 */}
        <section className="mt-8 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold">Part 1: Event Loop Lab</h2>

          <p className="mt-3 text-slate-600">
            Execute the asynchronous JavaScript example.
          </p>

          <button
            onClick={runEventLoopDemo}
            className="mt-5 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Run Event Loop
          </button>

          <div className="mt-6 rounded-lg bg-slate-900 p-5 text-white">
            <h3 className="font-semibold">Console Output</h3>

            {hasRun ? (
              <div className="mt-4 space-y-2">
                {output.map((value, index) => (
                  <p key={index} className="font-mono text-green-400">
                    {index + 1}. {value}
                  </p>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-slate-400">
                Waiting for execution...
              </p>
            )}
          </div>
        </section>

        {/* PART 2 */}
        <section className="mt-8 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold">
            Part 2: Promises by Hand
          </h2>

          <p className="mt-2 text-slate-600">
            Practice wait(), countdown() and coinFlip().
          </p>

          {/* Countdown */}
          <div className="mt-6 rounded-lg border p-5">
            <h3 className="text-lg font-semibold">1. Countdown</h3>

            <p className="mt-2 text-slate-600">
              Uses wait() and async/await to count down from 5.
            </p>

            <div className="my-5 text-center">
              <p className="text-5xl font-bold text-indigo-600">
                {countdownValue ?? '--'}
              </p>
            </div>

            <button
              onClick={startCountdown}
              disabled={countdownRunning}
              className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {countdownRunning ? 'Counting...' : 'Start Countdown'}
            </button>
          </div>

          {/* Promise then/catch */}
          <div className="mt-6 rounded-lg border p-5">
            <h3 className="text-lg font-semibold">
              2. Coin Flip with .then() and .catch()
            </h3>

            <p className="mt-2 text-slate-600">
              Handles success and failure using Promise methods.
            </p>

            <button
              onClick={flipWithThen}
              className="mt-4 rounded-lg bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
            >
              Flip Coin (then/catch)
            </button>

            <p className="mt-4 font-semibold text-slate-700">
              Result: {promiseResult}
            </p>
          </div>

          {/* Async/await */}
          <div className="mt-6 rounded-lg border p-5">
            <h3 className="text-lg font-semibold">
              3. Coin Flip with async/await
            </h3>

            <p className="mt-2 text-slate-600">
              Handles success and failure using try/catch/finally.
            </p>

            <button
              onClick={flipWithAsync}
              disabled={flipping}
              className="mt-4 rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white hover:bg-purple-700 disabled:opacity-50"
            >
              {flipping ? 'Flipping...' : 'Flip Coin (async/await)'}
            </button>

            <p className="mt-4 font-semibold text-slate-700">
              Result: {asyncResult}
            </p>
          </div>
        </section>

      </div>
    </main>
  )
}

export default App
