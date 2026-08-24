import React, { useState } from 'react';
import './App.css';

function App() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [isReset, setIsReset] = useState(false);

  const handleNumber = (num) => {
    if (display === '0' || isReset) {
      setDisplay(num);
      setIsReset(false);
    } else {
      setDisplay(display + num);
    }
  };

  const handleDecimal = () => {
    if (isReset) {
      setDisplay('0.');
      setIsReset(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperator = (nextOperator) => {
    const value = parseFloat(display);

    if (equation === '') {
      setEquation(`${value} ${nextOperator}`);
    } else {
   
      if (isReset && !equation.endsWith('=')) {
        setEquation(equation.slice(0, -1) + nextOperator);
        return;
      }
      
      const result = calculate();
      setEquation(`${result} ${nextOperator}`);
      setDisplay(String(result));
    }
    setIsReset(true);
  };

  const calculate = () => {
    const parts = equation.split(' ');
    const prev = parseFloat(parts[0]);
    const operator = parts[1];
    const current = parseFloat(display);

    if (isNaN(prev) || isNaN(current)) return current;

    switch (operator) {
      case '+': return prev + current;
      case '-': return prev - current;
      case '×': return prev * current;
      case '÷': return current === 0 ? 'Error' : prev / current;
      default: return current;
    }
  };

  const handleEqual = () => {
    if (equation === '' || equation.endsWith('=')) return;

    const result = calculate();
    setEquation(`${equation} ${display} =`);
    setDisplay(String(result));
    setIsReset(true);
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
    setIsReset(false);
  };

  return (
    <div className="calculator-container">
      <div className="calculator">
        <div className="screen">
          <div className="equation">{equation}</div>
          <div className="display">{display}</div>
        </div>
        <div className="keypad">
          <button className="btn op-clear" onClick={handleClear}>C</button>
          <button className="btn op" onClick={() => handleOperator('÷')}>÷</button>
          <button className="btn op" onClick={() => handleOperator('×')}>×</button>
          <button className="btn op" onClick={() => handleOperator('-')}>-</button>
          
          <button className="btn" onClick={() => handleNumber('7')}>7</button>
          <button className="btn" onClick={() => handleNumber('8')}>8</button>
          <button className="btn" onClick={() => handleNumber('9')}>9</button>
          <button className="btn op-plus" onClick={() => handleOperator('+')}>+</button>
          
          <button className="btn" onClick={() => handleNumber('4')}>4</button>
          <button className="btn" onClick={() => handleNumber('5')}>5</button>
          <button className="btn" onClick={() => handleNumber('6')}>6</button>
          
          <button className="btn" onClick={() => handleNumber('1')}>1</button>
          <button className="btn" onClick={() => handleNumber('2')}>2</button>
          <button className="btn" onClick={() => handleNumber('3')}>3</button>
          <button className="btn op-equal" onClick={handleEqual}>=</button>
          
          <button className="btn zero-btn" onClick={() => handleNumber('0')}>0</button>
          <button className="btn" onClick={handleDecimal}>.</button>
        </div>
      </div>
    </div>
  );
}

export default App;
