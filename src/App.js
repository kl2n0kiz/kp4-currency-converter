import React, { useState } from 'react';
import './App.css';

const exchangeRates = {
  USD: 1,
  EUR: 0.93,
  RUB: 92.5,
  GBP: 0.79,
  JPY: 151.3,
  CNY: 7.25,
  CHF: 0.88,
};

const currencies = Object.keys(exchangeRates);

function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('RUB');

  const converted = (amount / exchangeRates[fromCurrency]) * exchangeRates[toCurrency];

  return (
    <div className="App">
      <h1>Конвертер валют</h1>
      <div className="converter">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
          min="0"
          step="0.01"
        />
        <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
          {currencies.map((curr) => (
            <option key={curr} value={curr}>{curr}</option>
          ))}
        </select>

        <span className="arrow"> → </span>

        <input
          type="text"
          value={isNaN(converted) ? '0.00' : converted.toFixed(2)}
          readOnly
          className="result"
        />
        <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
          {currencies.map((curr) => (
            <option key={curr} value={curr}>{curr}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default App;