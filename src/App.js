import "./App.css";
import React, { useState, useEffect } from "react";
import Select from "react-select";
import Card from "./SummaryCard";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LogarithmicScale, // Switched from Linear to Logarithmic
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LogarithmicScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const countryList = [
  { value: "India", label: "India" },
  { value: "USA", label: "United States" },
  { value: "Canada", label: "Canada" },
  { value: "Brazil", label: "Brazil" },
  { value: "France", label: "France" },
  { value: "Germany", label: "Germany" },
  { value: "UK", label: "United Kingdom" },
];

function App() {
  const [activeCountry, setActiveCountry] = useState("India");
  const [summaryData, setSummaryData] = useState({});
  const [timeseriesData, setTimeseriesData] = useState({ datasets: [] });
  const [loading, setLoading] = useState(false);

  const fetchData = async (country) => {
    setLoading(true);
    try {
      // 1. Fetch Summary
      const summaryRes = await fetch(`https://disease.sh/v3/covid-19/countries/${country}?strict=true`);
      const sData = await summaryRes.json();

      // 2. Fetch Historical
      const historyRes = await fetch(`https://disease.sh/v3/covid-19/historical/${country}?lastdays=30`);
      const hData = await historyRes.json();

      setSummaryData({
        cases: sData.cases?.toLocaleString(),
        deaths: sData.deaths?.toLocaleString(),
        recovered: sData.recovered > 0 ? sData.recovered.toLocaleString() : "N/A",
        vaccinated: sData.tests?.toLocaleString(),
      });

      const dates = Object.keys(hData.timeline.cases);
      
      // Filter out datasets that are all zeros (like Recovered data often is now)
      const datasets = [];
      
      datasets.push({
        label: "Cases",
        data: Object.values(hData.timeline.cases),
        borderColor: "#a32a3e",
        backgroundColor: "#a32a3e",
        tension: 0.3,
      });

      datasets.push({
        label: "Deaths",
        data: Object.values(hData.timeline.deaths),
        borderColor: "#607d8b",
        backgroundColor: "#607d8b",
        tension: 0.3,
      });

      // Only add Recovered if there is actual data
      const recoveredValues = Object.values(hData.timeline.recovered);
      if (recoveredValues.some(val => val > 0)) {
        datasets.push({
          label: "Recovered",
          data: recoveredValues,
          borderColor: "#1b4f72",
          backgroundColor: "#1b4f72",
          tension: 0.3,
        });
      }

      setTimeseriesData({ labels: dates, datasets });
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(activeCountry);
  }, [activeCountry]);

  return (
    <div className="App">
      <h1>The COVID RECORD</h1>
      <div className="dashboard-container">
        <div className="dashboard-menu">
          <Select
            options={countryList}
            onChange={(opt) => setActiveCountry(opt.value)}
            defaultValue={countryList[0]}
          />
        </div>

        <div className="dashboard-summary">
          <Card title="Total Cases" value={summaryData.cases} className="maroon" />
          <Card title="Total Recovered" value={summaryData.recovered} className="navy" />
          <Card title="Total Deaths" value={summaryData.deaths} className="slate" />
          <Card title="Total Vaccinated (Tests)" value={summaryData.vaccinated} className="teal" />
        </div>

        <div className="dashboard-timeseries" style={{ height: "450px" }}>
          {loading ? (
            <p>Updating...</p>
          ) : (
            <Line
              data={timeseriesData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  y: {
                    type: 'logarithmic', // THIS FIXES THE FLAT LINES
                    ticks: {
                      callback: (value) => value.toLocaleString(),
                    }
                  }
                },
                plugins: {
                  legend: { position: 'top' },
                  tooltip: { mode: 'index', intersect: false }
                }
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;