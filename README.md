# React COVID Dashboard
![COVID Dashboard Screenshot](public/preview.png)
This is a React-based COVID-19 dashboard application built as part of the **Build a COVID dashboard with React** course using IBM Cloud IDE tools.

## Overview

The app fetches and displays COVID-19 summary and timeseries data for multiple countries using the [disease.sh](https://disease.sh/) public API. It features:

- Country selection dropdown
- Summary cards showing total cases, deaths, recovered, and vaccinations
- Interactive timeseries line chart for cases, deaths, and recovered over the last 30 days
- Responsive design with React and Chart.js

## Features

- Fetches real-time COVID-19 data with no CORS issues using a public API
- Uses React hooks (`useState`, `useEffect`) for state and lifecycle management
- Implements reusable `Card` components for displaying key statistics
- Integrates `react-select` for country selection
- Visualizes historical data with `react-chartjs-2` Line charts

## Getting Started

### Prerequisites

- Node.js and npm installed (Cloud IDE comes preconfigured)
- Internet connection to fetch data from public API

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/BhanuPy/react_app_covid_dashboard.git
   cd react_app_covid_dashboard

   npm install

   npm start


    Open the app in your browser at http://localhost:3000

Project Structure

    src/App.js — Main React component handling data fetching and rendering
    src/SummaryCard.js — Reusable card component for displaying summary stats
    src/App.css — Basic styling for the dashboard
    Other standard React project files and folders

Notes

    The app uses the disease.sh API which provides COVID-19 data worldwide
    Timeseries data covers the last 30 days for selected countries
    node_modules folder is excluded from GitHub via .gitignore

Troubleshooting

    If you encounter CORS or network errors, ensure your internet connection is stable
    Clear browser cache or restart the Cloud IDE if the app fails to load
    Use the browser console for debugging errors

Resources

    React Documentation
    Chart.js Documentation
    disease.sh API Documentation

This project was developed using IBM Cloud IDE tools as part of the Build a COVID dashboard with React course.
