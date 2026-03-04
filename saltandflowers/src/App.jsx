import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import House from './House'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>My house</h1>

      <h2>My Counter</h2>

        <button onClick={() => setCount(count - 1)}>
          -
        </button>
        {count}

        <button onClick={() => setCount(count + 1)}>
          +
        </button>

      <House name="paradise" />
    </>
  );
}

export default App;