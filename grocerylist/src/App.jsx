import { useState } from 'react'
import './App.css'

const App = () => {
  const [item, setItem] = useState('')
  const [items, setItems] = useState([])

  const handleAdd = () => {
    if (item.trim() === '') return
    setItems([...items, item])
    setItem('')
  }

  return (
    <div className="container">
      <h1 className="title">Grocery List</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter an item..."
          value={item}
          onChange={(e) => setItem(e.target.value)}
        />

        <button onClick={handleAdd}>+</button>
      </div>

      <ul className="list">
        {items.map((it, index) => (
          <li key={index}>{it}</li>
        ))}
      </ul>
    </div>
  )
}

export default App