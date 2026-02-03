import React from 'react';
import '../styles/BillTemplate.css';

const BillTemplate = ({ customer, items, subtotal, billNo, billDate }) => {
  return (
    <div id="bill-preview" className="bill-template">
      <div className="header">
        <img src="/logo.png" alt="logo" />
        <h1>SRI VIJAYARANJAN PATTU VASTRALAYAM</h1>
        <p>G.V.P Colony, Tadipatri, Anathapur (Dist), 515411</p>
        <p>PRO: LINGAM RAMANJANEYULU &nbsp;&nbsp; Cell No: 9912396553</p>
      </div>

      <div className="bill-info">
        <div><b>Bill No:</b> {billNo}</div>
        <div><b>Date:</b> {billDate}</div>
      </div>

      <div className="customer-info">
        <div><b>Name:</b> {customer.name}</div>
        <div><b>Address:</b> {customer.address}</div>
        <div><b>Phone:</b> {customer.phone}</div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Sl.No</th>
            <th>Description</th>
            <th>Qty</th>
            <th>Rate</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.description}</td>
              <td>{item.quantity}</td>
              <td>{item.rate}</td>
              <td>{item.quantity * item.rate}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="total-section">
        <div>Total: ₹ {subtotal}</div>
      </div>

      <div className="footer">
        <p>Signature</p>
      </div>
    </div>
  );
};

export default BillTemplate;
