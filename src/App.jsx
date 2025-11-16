import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import Card1 from './components/Card1';
import Card2 from './components/Card2';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Card1></Card1>
      <hr></hr>
      <Card2></Card2>
    </>
  );
}

export default App;
