"""
Streamlit Dashboard for Soil Microbiome Health Prediction System
"""
import streamlit as st
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from datetime import datetime, timedelta
import json


# Set page configuration
st.set_page_config(
    page_title="Soil Microbiome Health Dashboard",
    page_icon="🌱",
    layout="wide"
)


def generate_sample_data():
    """Generate sample data for demonstration"""
    # Generate date range
    dates = pd.date_range(
        start=datetime.now() - timedelta(days=30),
        end=datetime.now(),
        freq='D'
    )
    
    # Generate sample soil health data
    data = pd.DataFrame({
        'date': dates,
        'soil_health_score': np.random.normal(0.75, 0.1, len(dates)),
        'microbial_diversity': np.random.normal(6.5, 0.8, len(dates)),
        'moisture': np.random.normal(30, 5, len(dates)),
        'temperature': np.random.normal(22, 3, len(dates)),
        'ph': np.random.normal(6.8, 0.3, len(dates)),
        'nitrogen': np.random.normal(45, 10, len(dates)),
        'phosphorus': np.random.normal(28, 5, len(dates)),
        'potassium': np.random.normal(180, 20, len(dates))
    })
    
    # Ensure values are within realistic bounds
    data['soil_health_score'] = np.clip(data['soil_health_score'], 0, 1)
    data['microbial_diversity'] = np.clip(data['microbial_diversity'], 0, 10)
    data['moisture'] = np.clip(data['moisture'], 0, 100)
    data['temperature'] = np.clip(data['temperature'], -10, 50)
    data['ph'] = np.clip(data['ph'], 0, 14)
    data['nitrogen'] = np.clip(data['nitrogen'], 0, 200)
    data['phosphorus'] = np.clip(data['phosphorus'], 0, 100)
    data['potassium'] = np.clip(data['potassium'], 0, 500)
    
    return data


def create_gauge_chart(value, min_val, max_val, title, color='blue'):
    """Create a gauge chart for key metrics"""
    fig, ax = plt.subplots(figsize=(3, 2))
    
    # Create a simple gauge visualization
    ax.barh([0], [value], height=0.3, color=color, alpha=0.7)
    ax.set_xlim(min_val, max_val)
    ax.set_yticks([])
    ax.set_xticks([min_val, (min_val + max_val) / 2, max_val])
    ax.set_title(title, fontsize=10)
    ax.spines['top'].set_visible(False)
    ax.spines['right'].set_visible(False)
    ax.spines['left'].set_visible(False)
    ax.spines['bottom'].set_visible(False)
    
    return fig


def main():
    """Main dashboard application"""
    # Title and header
    st.title("🌱 Soil Microbiome Health Dashboard")
    st.markdown("Real-time monitoring and prediction of soil health metrics")
    
    # Sidebar for controls
    st.sidebar.header("Controls")
    
    # Farm and field selection
    farm = st.sidebar.selectbox("Select Farm", ["Green Acres", "Sunny Farms", "Valley Ranch"])
    field = st.sidebar.selectbox("Select Field", ["North 40", "South 30", "East 20", "West 15"])
    
    # Date range selection
    date_range = st.sidebar.date_input(
        "Select Date Range",
        [datetime.now() - timedelta(days=30), datetime.now()]
    )
    
    # Generate sample data
    data = generate_sample_data()
    
    # Filter data based on date range
    if len(date_range) == 2:
        start_date, end_date = date_range
        data = data[(data['date'] >= pd.Timestamp(start_date)) & 
                   (data['date'] <= pd.Timestamp(end_date))]
    
    # Key metrics row
    st.subheader("Key Health Metrics")
    
    col1, col2, col3 = st.columns(3)
    
    with col1:
        latest_health = data['soil_health_score'].iloc[-1]
        st.pyplot(create_gauge_chart(latest_health, 0, 1, "Soil Health Score", 'green'))
        st.metric("Current Value", f"{latest_health:.2f}", 
                 f"{latest_health - data['soil_health_score'].iloc[-2]:+.2f}" if len(data) > 1 else None)
    
    with col2:
        latest_diversity = data['microbial_diversity'].iloc[-1]
        st.pyplot(create_gauge_chart(latest_diversity, 0, 10, "Microbial Diversity", 'blue'))
        st.metric("Current Value", f"{latest_diversity:.1f}",
                 f"{latest_diversity - data['microbial_diversity'].iloc[-2]:+.1f}" if len(data) > 1 else None)
    
    with col3:
        latest_moisture = data['moisture'].iloc[-1]
        st.pyplot(create_gauge_chart(latest_moisture, 0, 100, "Soil Moisture %", 'orange'))
        st.metric("Current Value", f"{latest_moisture:.1f}%",
                 f"{latest_moisture - data['moisture'].iloc[-2]:+.1f}%" if len(data) > 1 else None)
    
    # Time series charts
    st.subheader("Historical Trends")
    
    # Create tabs for different metrics
    tab1, tab2, tab3 = st.tabs(["Soil Health", "Microbial Diversity", "Nutrients"])
    
    with tab1:
        fig, ax = plt.subplots(figsize=(10, 4))
        ax.plot(data['date'], data['soil_health_score'], marker='o', linewidth=2)
        ax.set_title("Soil Health Score Over Time")
        ax.set_ylabel("Health Score (0-1)")
        ax.grid(True, alpha=0.3)
        plt.xticks(rotation=45)
        st.pyplot(fig)
    
    with tab2:
        fig, ax = plt.subplots(figsize=(10, 4))
        ax.plot(data['date'], data['microbial_diversity'], marker='o', color='green', linewidth=2)
        ax.set_title("Microbial Diversity Over Time")
        ax.set_ylabel("Diversity Index")
        ax.grid(True, alpha=0.3)
        plt.xticks(rotation=45)
        st.pyplot(fig)
    
    with tab3:
        fig, ax = plt.subplots(figsize=(10, 4))
        ax.plot(data['date'], data['nitrogen'], label='Nitrogen', marker='o')
        ax.plot(data['date'], data['phosphorus'], label='Phosphorus', marker='s')
        ax.plot(data['date'], data['potassium'], label='Potassium', marker='^')
        ax.set_title("Nutrient Levels Over Time")
        ax.set_ylabel("Concentration (ppm)")
        ax.legend()
        ax.grid(True, alpha=0.3)
        plt.xticks(rotation=45)
        st.pyplot(fig)
    
    # Sensor data table
    st.subheader("Recent Sensor Readings")
    
    # Display most recent readings
    recent_data = data.tail(10)
    st.dataframe(
        recent_data[['date', 'moisture', 'temperature', 'ph', 'nitrogen', 'phosphorus', 'potassium']].round(2),
        use_container_width=True
    )
    
    # Recommendations section
    st.subheader("Recommendations")
    
    # Generate sample recommendations based on current data
    latest_row = data.iloc[-1]
    
    recommendations = []
    
    if latest_row['soil_health_score'] < 0.6:
        recommendations.append("⚠️ Soil health is below optimal levels. Consider soil testing and organic amendments.")
    
    if latest_row['microbial_diversity'] < 5.0:
        recommendations.append("🌱 Microbial diversity is low. Consider planting cover crops or adding compost.")
    
    if latest_row['moisture'] < 20:
        recommendations.append("💧 Soil moisture is low. Increase irrigation frequency.")
    elif latest_row['moisture'] > 40:
        recommendations.append("💦 Soil moisture is high. Reduce irrigation to prevent waterlogging.")
    
    if latest_row['ph'] < 6.0:
        recommendations.append("🔬 Soil pH is acidic. Consider applying lime to raise pH.")
    elif latest_row['ph'] > 7.5:
        recommendations.append("🔬 Soil pH is alkaline. Consider applying sulfur to lower pH.")
    
    if not recommendations:
        recommendations.append("✅ Current soil conditions are optimal. Continue current management practices.")
        recommendations.append("📊 Continue monitoring soil health regularly for early changes.")
    
    for rec in recommendations:
        st.info(rec)
    
    # Footer
    st.markdown("---")
    st.caption(f"Last updated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')} | Farm: {farm} | Field: {field}")


if __name__ == "__main__":
    main()