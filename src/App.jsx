
import { useState } from 'react'

function App() {
  const [output, setOutput] = useState([])
  const [hasRun, setHasRun] = useState(false)

  function runEventLoopDemo() {
    const results = []

    const log = (value) => {
      results.push(value)
      console.log(value)
    }

    setOutput([])
    setHasRun(false)

    // Part 1: Synchronous code
    log(1)

    // Part 2: Timer (task queue)
    setTimeout(() => log(2), 0)

    // Part 3: Promise (microtask queue)
    Promise.resolve().then(() => log(3))

    // Part 4: Async/Await
    ;(async () => {
      log(4)
      await null
      log(5)
    })()

    // Part 5: Synchronous code continues
    log(6)

    // Display the complete result after execution
    setTimeout(() => {
      setOutput([...results])
      setHasRun(true)
    }, 50)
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

        <section className="mt-8 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold">Part 1: Event Loop Lab</h2>

          <p className="mt-3 text-slate-600">
            Click the button to execute the asynchronous JavaScript example.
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
      </div>
    </main>
  )
}

export default App
