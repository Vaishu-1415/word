import React, { useState } from 'react';
import './App.css';

function App() {
  const [text, setText] = useState('');

  const countWords = (str) => {
    return str.trim() === '' ? 0 : str.trim().split(/\s+/).length;
  };

  return (
    <div className="app">
      <h2>📝 Word Counter</h2>
      <textarea
        rows="5"
        placeholder="Type your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>Word Count: <strong>{countWords(text)}</strong></p>
    </div>
  );
}

export default App;
