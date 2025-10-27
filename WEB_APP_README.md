# Soil Microbiome Health Prediction - Web Application

This directory contains the web application for the Soil Microbiome Health Prediction system. The application provides a user-friendly interface for monitoring soil health metrics, viewing predictions, and receiving actionable recommendations.

## Features

- **Dashboard**: Real-time visualization of soil health metrics
- **Data Charts**: Historical trends for soil health and nutrient levels
- **Field Overview**: Comparison of multiple fields
- **Recommendations**: Actionable insights based on current conditions
- **Responsive Design**: Works on desktop and mobile devices

## Technology Stack

- **Backend**: Flask (Python)
- **Frontend**: HTML, CSS, JavaScript
- **Charts**: Chart.js
- **Data**: REST API endpoints

## Project Structure

```
.
├── web_app.py             # Flask application
├── templates/             # HTML templates
│   ├── base.html          # Base template
│   ├── index.html         # Home page
│   └── dashboard.html     # Dashboard page
├── static/                # Static assets
│   ├── css/
│   │   └── style.css      # Main stylesheet
│   ├── js/
│   │   ├── main.js        # Main JavaScript
│   │   └── dashboard.js   # Dashboard JavaScript
│   └── images/            # Image assets
└── requirements.txt       # Python dependencies
```

## Installation

1. **Install Python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the application**:
   ```bash
   python web_app.py
   ```

3. **Access the application**:
   Open your browser and navigate to `http://localhost:5000`

## API Endpoints

- `GET /` - Home page
- `GET /dashboard` - Dashboard page
- `GET /api/health` - Health check
- `GET /api/data/history` - Historical data
- `GET /api/data/fields` - Field data
- `GET /api/data/current` - Current data
- `GET /api/recommendations` - Recommendations
- `POST /api/predict` - Prediction endpoint

## Development

### Adding New Features

1. Create new routes in `web_app.py`
2. Add new templates in `templates/`
3. Add new styles in `static/css/style.css`
4. Add new JavaScript functionality in `static/js/`

### Customizing the Dashboard

1. Modify `templates/dashboard.html` to change layout
2. Update `static/js/dashboard.js` for new data visualizations
3. Add new CSS styles in `static/css/style.css`

## Deployment

### Local Development

```bash
python web_app.py
```

The application will be available at `http://localhost:5000`

### Production Deployment

For production deployment, consider using:

1. **Gunicorn** as a WSGI server:
   ```bash
   pip install gunicorn
   gunicorn web_app:app
   ```

2. **Nginx** as a reverse proxy

3. **Docker** for containerization:
   ```dockerfile
   FROM python:3.9-slim
   
   WORKDIR /app
   
   COPY requirements.txt .
   RUN pip install -r requirements.txt
   
   COPY . .
   
   EXPOSE 5000
   
   CMD ["gunicorn", "web_app:app", "-b", "0.0.0.0:5000"]
   ```

## Customization

### Changing Colors

Modify the color scheme in `static/css/style.css`:
- Primary color: `#27ae60` (green)
- Secondary color: `#3498db` (blue)
- Background colors and other elements

### Adding New Metrics

1. Update the data generation functions in `web_app.py`
2. Modify the dashboard template in `templates/dashboard.html`
3. Update the JavaScript in `static/js/dashboard.js` to handle new data
4. Add new styles in `static/css/style.css` if needed

## Troubleshooting

### Common Issues

1. **Module not found**: Ensure all dependencies are installed with `pip install -r requirements.txt`

2. **Port already in use**: Change the port in `web_app.py`:
   ```python
   app.run(debug=True, host='0.0.0.0', port=5001)
   ```

3. **JavaScript errors**: Check the browser console for errors and ensure all JavaScript files are loaded correctly

### Debugging

1. Enable Flask debug mode:
   ```python
   app.run(debug=True)
   ```

2. Check browser developer tools:
   - Console for JavaScript errors
   - Network tab for API call issues
   - Elements tab to inspect HTML structure

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.