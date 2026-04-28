import React from 'react';
import '../vanilla/table/table.css';

export function Table({ headers = [], rows = [], colClasses = [], ...props }) {
  return (
    <div className="pkv-table-wrap" {...props}>
      <table className="pkv-table">
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th key={index} className={colClasses[index] || undefined}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className={colClasses[cellIndex] || undefined}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
