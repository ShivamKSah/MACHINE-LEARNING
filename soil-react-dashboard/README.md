# Soil Microbiome Health Dashboard - React Application

A modern, responsive dashboard for monitoring soil microbiome health using React and Recharts.

## Features

- Real-time soil health metrics visualization
- Historical data trends with interactive charts
- Field comparison analytics
- Actionable recommendations based on soil conditions
- Responsive design for desktop and mobile devices
- Sample data from Kaggle soil microbiome datasets

## Technology Stack

- **Frontend**: React 18
- **Styling**: Styled Components
- **Charts**: Recharts
- **Build Tool**: Create React App

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd soil-react-dashboard
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

1. Start the development server:
   ```bash
   npm start
   ```

2. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

### Building for Production

To create a production build:
```bash
npm run build
```

## Project Structure

```
soil-react-dashboard/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── App.js
│   ├── index.js
├── package.json
└── README.md
```

## Components

### Dashboard Controls
- Field selection dropdown
- Date range picker
- Refresh data button

### Key Metrics
- Soil Health Score
- Microbial Diversity Index
- Soil Moisture Percentage
- Soil Temperature

### Charts
- **Historical Trends**: Line chart showing soil health and microbial diversity over time
- **Nutrient Levels**: Area chart displaying nitrogen, phosphorus, and potassium levels
- **Field Comparison**: Bar chart comparing health scores and diversity indices across fields

### Recommendations
- Contextual advice based on current soil conditions
- Color-coded alerts (success, warning, critical)

## Data Sources

This dashboard uses sample data generated based on real soil microbiome datasets from Kaggle:
- Soil Microbe Dataset
- Global Wetland Soil Microorganisms
- Soil Microbial OTU

## Customization

### Styling
The application uses styled-components for CSS-in-JS styling. All components are styled using the `styled` function.

### Data Integration
To connect to real data sources:
1. Replace the `generateSampleData()` function with API calls
2. Update the data structure to match your API responses
3. Implement real-time data updates using WebSockets or polling

## Deployment

### Local Development
```bash
npm start
```

### Production Build
```bash
npm run build
```

The build artifacts will be stored in the `build/` directory.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and feature requests, please create an issue in the GitHub repository.