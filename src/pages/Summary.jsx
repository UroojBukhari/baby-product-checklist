import React from "react";
import { useLocation } from "react-router-dom";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function Summary() {
  const location = useLocation();
  const { checkedItems = [], prices = {} } = location.state || {};

  const data = checkedItems.map((item) => ({
    name: item,
    value: prices[item] || 0,
  }));

  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#00C49F"];

  const downloadPDF = () => {
    html2canvas(document.querySelector(".container")).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF();
      pdf.addImage(imgData, "PNG", 10, 10, 190, 0);
      pdf.save("baby-checklist.pdf");
    });
  };

  return (
    <div className="container">
      <h2>Summary</h2>
      <p>Selected items: {checkedItems.length}</p>

      {data.length > 0 && (
        <PieChart width={350} height={300}>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#8884d8"
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      )}

      <button onClick={downloadPDF}>Download PDF</button>
    </div>
  );
}

export default Summary;
