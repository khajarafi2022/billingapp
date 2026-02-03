import React, { useState } from 'react';
import BillTemplate from './BillTemplate';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import '../styles/BillingForm.css';


const BillingForm = () => {
  const [customer, setCustomer] = useState({ name: '', address: '', phone: '' });
  const [items, setItems] = useState([{ description: '', quantity: 1, rate: 0 }]);
  const [billNo, setBillNo] = useState(1);
  const billDate = new Date().toLocaleDateString();

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...items];
    updatedItems[index][field] = field === 'description' ? value : Number(value);
    setItems(updatedItems);
  };

  const addItem = () => setItems([...items, { description: '', quantity: 1, rate: 0 }]);
  const removeItem = (index) => setItems(items.filter((_, i) => i !== index));

  const subtotal = items.reduce((acc, item) => acc + item.quantity * item.rate, 0);

  const generatePDF = () => {
    const input = document.getElementById('bill-preview');
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Invoice-${billNo}.pdf`);
    });
  };

  const nextBill = () => {
    setBillNo(billNo + 1);
    setCustomer({ name: '', address: '', phone: '' });
    setItems([{ description: '', quantity: 1, rate: 0 }]);
  };

  return (
    <div style={{ display: 'flex', gap: '20px' }}>
      {/* Left - Form */}
      <div style={{ flex: 1 }}>
        <h2>Auto Bill Generator</h2>
        <input placeholder="Customer Name" value={customer.name}
          onChange={(e) => setCustomer({ ...customer, name: e.target.value })} /><br />
        <input placeholder="Address" value={customer.address}
          onChange={(e) => setCustomer({ ...customer, address: e.target.value })} /><br />
        <input placeholder="Phone Number" value={customer.phone}
          onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} /><br /><br />

        <h3>Items</h3>
        {items.map((item, index) => (
          <div key={index} style={{ display: 'flex', gap: '5px' }}>
            <input placeholder="Description" value={item.description}
              onChange={(e) => handleItemChange(index, 'description', e.target.value)} />
            <input type="number" placeholder="Qty" value={item.quantity}
              onChange={(e) => handleItemChange(index, 'quantity', e.target.value)} />
            <input type="number" placeholder="Rate" value={item.rate}
              onChange={(e) => handleItemChange(index, 'rate', e.target.value)} />
            <button onClick={() => removeItem(index)}>X</button>
          </div>
        ))}
        <button onClick={addItem}>Add Item</button><br /><br />

        <button onClick={generatePDF}>Download PDF</button>&nbsp;
        <button onClick={nextBill}>Next Bill</button>
      </div>

      {/* Right - Preview */}
      <div style={{ flex: 1 }}>
        <BillTemplate
          customer={customer}
          items={items}
          subtotal={subtotal}
          billNo={billNo}
          billDate={billDate}
        />
      </div>
    </div>
  );
};

export default BillingForm;
