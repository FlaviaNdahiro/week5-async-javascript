
import { useEffect, useState } from 'react'

// REUSABLE FETCH FUNCTION
async function getJSON(url) {
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }

  return response.json()
}

// PART 2: WAIT FUNCTION
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// PART 2: COUNTDOWN FUNCTION
async function countdown(n, onTick) {
  for (let i = n; i >= 1; i--) {
    onTick(i)
    await wait(1000)
  }

  onTick('Go!')
}

// PART 2: COIN FLIP PROMISE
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
  // PART 1: EVENT LOOP STATES
  const [output, setOutput] = useState([])
  const [hasRun, setHasRun] = useState(false)

  // PART 2: PROMISE STATES
  const [countdownValue, setCountdownValue] = useState(null)
  const [countdownRunning, setCountdownRunning] = useState(false)
  const [promiseResult, setPromiseResult] = useState('Waiting...')
  const [asyncResult, setAsyncResult] = useState('Waiting...')
  const [flipping, setFlipping] = useState(false)

  // PART 3: QUOTE STATES
  const [quote, setQuote] = useState(null)
  const [quoteLoading, setQuoteLoading] = useState(false)
  const [quoteError, setQuoteError] = useState('')

  // PART 3: PRODUCT STATES
  const [products, setProducts] = useState([])
  const [productsLoading, setProductsLoading] = useState(true)
  const [productsError, setProductsError] = useState('')

  // PART 3: WEATHER STATES
  const [weather, setWeather] = useState(null)
  const [weatherLoading, setWeatherLoading] = useState(false)
  const [weatherError, setWeatherError] = useState('')

  // PART 4: PROMISE.ALL STATES
  const [parallelUsers, setParallelUsers] = useState([])
  const [parallelLoading, setParallelLoading] = useState(false)
  const [parallelError, setParallelError] = useState('')

  // PART 4: PROMISE.ALLSETTLED STATES
  const [settledResults, setSettledResults] = useState([])
  const [settledLoading, setSettledLoading] = useState(false)

  // PART 1: EVENT LOOP DEMONSTRATION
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

  // PART 2: COUNTDOWN
  async function startCountdown() {
    if (countdownRunning) return

    setCountdownRunning(true)

    await countdown(5, (value) => {
      setCountdownValue(value)
    })

    setCountdownRunning(false)
  }

  // PART 2: COIN FLIP USING THEN AND CATCH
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

  // PART 2: COIN FLIP USING ASYNC/AWAIT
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

  // PART 3: FETCH RANDOM QUOTE
  async function fetchQuote() {
    setQuoteLoading(true)
    setQuoteError('')
    setQuote(null)

    try {
      const data = await getJSON(
        'https://dummyjson.com/quotes/random'
      )

      setQuote(data)
    } catch (error) {
      setQuoteError(error.message)
    } finally {
      setQuoteLoading(false)
    }
  }

  // PART 3: FETCH PRODUCTS WHEN APP LOADS
  useEffect(() => {
    async function fetchProducts() {
      setProductsLoading(true)
      setProductsError('')

      try {
        const data = await getJSON(
          'https://dummyjson.com/products?limit=12'
        )

        setProducts(data.products)
      } catch (error) {
        setProductsError(error.message)
      } finally {
        setProductsLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // PART 3: FETCH KIGALI WEATHER
  async function fetchWeather() {
    setWeatherLoading(true)
    setWeatherError('')

    try {
      const data = await getJSON(
        'https://api.open-meteo.com/v1/forecast?latitude=-1.94&longitude=30.06&current=temperature_2m'
      )

      setWeather(data.current)
    } catch (error) {
      setWeatherError(error.message)
    } finally {
      setWeatherLoading(false)
    }
  }

  // PART 4: PROMISE.ALL
  async function fetchParallelData() {
    setParallelLoading(true)
    setParallelError('')
    setParallelUsers([])

    try {
      const [users, posts] = await Promise.all([
        getJSON('https://jsonplaceholder.typicode.com/users'),
        getJSON('https://jsonplaceholder.typicode.com/posts'),
      ])

      const usersWithPostCounts = users.map((user) => {
        const userPosts = posts.filter(
          (post) => post.userId === user.id
        )

        return {
          ...user,
          postCount: userPosts.length,
        }
      })

      setParallelUsers(usersWithPostCounts)
    } catch (error) {
      setParallelError(error.message)
    } finally {
      setParallelLoading(false)
    }
  }

  // PART 4: PROMISE.ALLSETTLED
  async function fetchSettledData() {
    setSettledLoading(true)
    setSettledResults([])

    try {
      const results = await Promise.allSettled([
        getJSON('https://jsonplaceholder.typicode.com/users'),
        getJSON('https://jsonplaceholder.typicode.com/invalid-endpoint'),
      ])

      setSettledResults(results)
    } finally {
      setSettledLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-3xl font-bold text-indigo-700">
          Week 5: Asynchronous JavaScript
        </h1>

        <p className="mt-2 text-slate-600">
          Understanding Promises, Async/Await, the Event Loop and Fetch API.
        </p>

        {/* PART 1: EVENT LOOP */}
        <section className="mt-8 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold">
            Part 1: Event Loop Lab
          </h2>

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

        {/* PART 2: PROMISES */}
        <section className="mt-8 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold">
            Part 2: Promises by Hand
          </h2>

          <p className="mt-2 text-slate-600">
            Practice wait(), countdown() and coinFlip().
          </p>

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

          <div className="mt-6 rounded-lg border p-5">
            <h3 className="text-lg font-semibold">
              2. Coin Flip with .then() and .catch()
            </h3>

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

          <div className="mt-6 rounded-lg border p-5">
            <h3 className="text-lg font-semibold">
              3. Coin Flip with async/await
            </h3>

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

        {/* PART 3: FETCH API */}
        <section className="mt-8 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold">
            Part 3: Fetch API
          </h2>

          <p className="mt-2 text-slate-600">
            Fetch data from external APIs using async/await.
          </p>

          {/* RANDOM QUOTE */}
          <div className="mt-6 rounded-lg border p-5">
            <h3 className="text-lg font-semibold">
              1. Random Quote
            </h3>

            <p className="mt-2 text-slate-600">
              Fetch a random quote from DummyJSON.
            </p>

            <button
              onClick={fetchQuote}
              disabled={quoteLoading}
              className="mt-4 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {quoteLoading ? 'Loading Quote...' : 'Get Random Quote'}
            </button>

            {quoteLoading && (
              <p className="mt-4 text-slate-500">
                Loading quote...
              </p>
            )}

            {quoteError && (
              <p className="mt-4 text-red-600">
                Error: {quoteError}
              </p>
            )}

            {quote && (
              <div className="mt-5 rounded-lg bg-indigo-50 p-5">
                <p className="text-lg italic text-slate-800">
                  "{quote.quote}"
                </p>

                <p className="mt-3 font-semibold text-indigo-700">
                  — {quote.author}
                </p>
              </div>
            )}
          </div>

          {/* PRODUCTS */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold">
              2. Product Grid
            </h3>

            <p className="mt-2 text-slate-600">
              Fetch and display 12 products from DummyJSON.
            </p>

            {productsLoading && (
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="animate-pulse rounded-lg border p-4"
                  >
                    <div className="h-40 rounded-lg bg-slate-200" />
                    <div className="mt-4 h-4 rounded bg-slate-200" />
                    <div className="mt-3 h-4 w-1/2 rounded bg-slate-200" />
                  </div>
                ))}
              </div>
            )}

            {productsError && (
              <p className="mt-4 text-red-600">
                Error loading products: {productsError}
              </p>
            )}

            {!productsLoading && !productsError && (
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <article
                    key={product.id}
                    className="overflow-hidden rounded-lg border bg-white p-4 shadow-sm"
                  >
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="h-40 w-full rounded-lg object-contain"
                    />

                    <h4 className="mt-3 font-semibold text-slate-800">
                      {product.title}
                    </h4>

                    <p className="mt-2 font-bold text-indigo-700">
                      ${product.price}
                    </p>

                    <p className="mt-1 text-sm text-slate-600">
                      Rating: {product.rating} / 5
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* KIGALI WEATHER */}
          <div className="mt-8 rounded-lg border p-5">
            <h3 className="text-lg font-semibold">
              3. Kigali Weather
            </h3>

            <p className="mt-2 text-slate-600">
              Get the current temperature in Kigali using Open-Meteo.
            </p>

            <button
              onClick={fetchWeather}
              disabled={weatherLoading}
              className="mt-4 rounded-lg bg-sky-600 px-5 py-3 font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
            >
              {weatherLoading ? 'Loading Weather...' : 'Get Kigali Weather'}
            </button>

            {weatherError && (
              <p className="mt-4 text-red-600">
                Error: {weatherError}
              </p>
            )}

            {weather && (
              <div className="mt-5 rounded-lg bg-sky-50 p-5">
                <p className="text-slate-600">
                  Current temperature in Kigali
                </p>

                <p className="mt-2 text-4xl font-bold text-sky-700">
                  {weather.temperature_2m}°C
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  Updated: {weather.time}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* PART 4: PARALLEL REQUESTS */}
        <section className="mt-8 rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold">
            Part 4: Parallel Requests
          </h2>

          <p className="mt-2 text-slate-600">
            Learn how Promise.all() and Promise.allSettled()
            handle multiple asynchronous requests.
          </p>

          {/* PROMISE.ALL */}
          <div className="mt-6 rounded-lg border p-5">
            <h3 className="text-lg font-semibold">
              1. Promise.all()
            </h3>

            <p className="mt-2 text-slate-600">
              Fetch users and posts simultaneously and display
              how many posts belong to each user.
            </p>

            <button
              onClick={fetchParallelData}
              disabled={parallelLoading}
              className="mt-4 rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {parallelLoading ? 'Loading Data...' : 'Load Users and Posts'}
            </button>

            {parallelError && (
              <p className="mt-4 text-red-600">
                Error: {parallelError}
              </p>
            )}

            {parallelUsers.length > 0 && (
              <div className="mt-5 space-y-3">
                {parallelUsers.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center justify-between rounded-lg bg-slate-50 p-4"
                  >
                    <p className="font-semibold text-slate-800">
                      {user.name}
                    </p>

                    <p className="text-sm text-indigo-700">
                      {user.postCount} posts
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* PROMISE.ALLSETTLED */}
          <div className="mt-6 rounded-lg border p-5">
            <h3 className="text-lg font-semibold">
              2. Promise.allSettled()
            </h3>

            <p className="mt-2 text-slate-600">
              One request will succeed and another will deliberately
              fail. Promise.allSettled() lets us inspect both results.
            </p>

            <button
              onClick={fetchSettledData}
              disabled={settledLoading}
              className="mt-4 rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white hover:bg-purple-700 disabled:opacity-50"
            >
              {settledLoading ? 'Testing Requests...' : 'Test Promise.allSettled'}
            </button>

            {settledResults.length > 0 && (
              <div className="mt-5 space-y-3">
                {settledResults.map((result, index) => (
                  <div
                    key={index}
                    className="rounded-lg bg-slate-50 p-4"
                  >
                    <p className="font-semibold text-slate-800">
                      Request {index + 1}
                    </p>

                    {result.status === 'fulfilled' ? (
                      <p className="mt-2 text-green-700">
                        Success! Received {result.value.length} users.
                      </p>
                    ) : (
                      <p className="mt-2 text-red-600">
                        Failed: {result.reason.message}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

      </div>
    </main>
  )
}

export default App
