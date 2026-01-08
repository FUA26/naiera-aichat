"use client";

import { useState } from "react";
import { add } from "@workspace/math/add";
import { subtract } from "@workspace/math/subtract";

export function MathDemo() {
  const [num1, setNum1] = useState(10);
  const [num2, setNum2] = useState(5);

  const sum = add(num1, num2);
  const difference = subtract(num1, num2);

  return (
    <div className="math-demo">
      <h2>🧮 Math Demo Component</h2>
      <p className="description">
        This component uses the <code>@workspace/math</code> internal package.
      </p>

      <div className="inputs">
        <div className="input-group">
          <label htmlFor="num1">Number 1:</label>
          <input
            id="num1"
            type="number"
            value={num1}
            onChange={(e) => setNum1(Number(e.target.value))}
          />
        </div>
        <div className="input-group">
          <label htmlFor="num2">Number 2:</label>
          <input
            id="num2"
            type="number"
            value={num2}
            onChange={(e) => setNum2(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="results">
        <div className="result-card add">
          <span className="label">Add</span>
          <span className="formula">
            {num1} + {num2}
          </span>
          <span className="value">{sum}</span>
        </div>
        <div className="result-card subtract">
          <span className="label">Subtract</span>
          <span className="formula">
            {num1} - {num2}
          </span>
          <span className="value">{difference}</span>
        </div>
      </div>

      <style jsx>{`
        .math-demo {
          padding: 2rem;
          border-radius: 1rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          max-width: 500px;
          margin: 2rem auto;
          box-shadow: 0 10px 40px rgba(102, 126, 234, 0.4);
        }

        h2 {
          margin: 0 0 0.5rem;
          font-size: 1.5rem;
        }

        .description {
          opacity: 0.9;
          margin-bottom: 1.5rem;
        }

        code {
          background: rgba(255, 255, 255, 0.2);
          padding: 0.2rem 0.5rem;
          border-radius: 0.25rem;
          font-family: monospace;
        }

        .inputs {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .input-group {
          flex: 1;
        }

        .input-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
        }

        .input-group input {
          width: 100%;
          padding: 0.75rem;
          border: none;
          border-radius: 0.5rem;
          font-size: 1rem;
          background: rgba(255, 255, 255, 0.9);
          color: #333;
        }

        .results {
          display: flex;
          gap: 1rem;
        }

        .result-card {
          flex: 1;
          padding: 1rem;
          border-radius: 0.75rem;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
        }

        .result-card .label {
          font-weight: 600;
          text-transform: uppercase;
          font-size: 0.75rem;
          letter-spacing: 0.1em;
        }

        .result-card .formula {
          opacity: 0.8;
          font-size: 0.875rem;
        }

        .result-card .value {
          font-size: 2rem;
          font-weight: 700;
        }

        .result-card.add {
          background: rgba(16, 185, 129, 0.3);
        }

        .result-card.subtract {
          background: rgba(239, 68, 68, 0.3);
        }
      `}</style>
    </div>
  );
}
