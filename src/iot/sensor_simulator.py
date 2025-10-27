"""
IoT Sensor Simulator for Soil Microbiome Health Prediction System
Simulates realistic soil sensor data for testing and development
"""
import time
import json
import random
from datetime import datetime, timedelta
import numpy as np
from typing import Dict, List, Any


class SoilSensorSimulator:
    """
    Simulates IoT soil sensors for the Soil Microbiome Health Prediction system
    """
    
    def __init__(self, 
                 sensor_id: str,
                 field_id: str):
        """
        Initialize the sensor simulator
        
        Args:
            sensor_id (str): Unique identifier for this sensor
            field_id (str): Field identifier
        """
        self.sensor_id = sensor_id
        self.field_id = field_id
        
        # Initialize sensor values with realistic baseline values
        self.current_values = {
            'moisture': 30.0,      # Percent
            'temperature': 22.0,   # Celsius
            'ph': 6.8,            # pH scale
            'ec': 1.2,            # mS/cm
            'nitrogen': 45.0,     # ppm
            'phosphorus': 28.0,   # ppm
            'potassium': 180.0    # ppm
        }
        
        # Simulation parameters
        self.time_step = 900  # 15 minutes in seconds
        self.simulation_speed = 1.0  # 1.0 = real-time, >1 = faster
        self.running = False
        
    def simulate_sensor_drift(self):
        """
        Simulate realistic drift in sensor values over time
        """
        # Apply small random changes to each parameter
        for parameter in self.current_values:
            # Different drift characteristics for different parameters
            if parameter == 'moisture':
                # Moisture can change more rapidly
                drift = random.uniform(-2.0, 2.0)
            elif parameter == 'temperature':
                # Temperature follows daily cycles
                hour = datetime.now().hour
                daily_cycle = 5 * np.sin(2 * np.pi * (hour - 6) / 24)
                drift = random.uniform(-0.5, 0.5) + daily_cycle * 0.1
            elif parameter == 'ph':
                # pH changes slowly
                drift = random.uniform(-0.1, 0.1)
            else:
                # Other nutrients change moderately
                drift = random.uniform(-1.0, 1.0)
            
            # Apply drift with bounds checking
            new_value = self.current_values[parameter] + drift
            
            # Keep values within realistic bounds
            if parameter == 'moisture':
                new_value = max(0, min(100, new_value))
            elif parameter == 'temperature':
                new_value = max(-10, min(50, new_value))
            elif parameter == 'ph':
                new_value = max(0, min(14, new_value))
            elif parameter == 'ec':
                new_value = max(0, min(10, new_value))
            elif parameter in ['nitrogen', 'phosphorus', 'potassium']:
                new_value = max(0, new_value)
            
            self.current_values[parameter] = new_value
    
    def simulate_seasonal_effects(self):
        """
        Simulate seasonal effects on soil parameters
        """
        day_of_year = datetime.now().timetuple().tm_yday
        seasonal_factor = np.sin(2 * np.pi * day_of_year / 365)
        
        # Apply seasonal effects
        self.current_values['temperature'] += seasonal_factor * 2
        self.current_values['moisture'] += seasonal_factor * 5
    
    def generate_sensor_reading(self) -> Dict[str, Any]:
        """
        Generate a complete sensor reading
        
        Returns:
            dict: Sensor reading with timestamp and all measurements
        """
        # Apply drift and seasonal effects
        self.simulate_sensor_drift()
        self.simulate_seasonal_effects()
        
        reading = {
            "sensor_id": self.sensor_id,
            "field_id": self.field_id,
            "timestamp": datetime.now().isoformat(),
            "measurements": self.current_values.copy(),
            "device_status": {
                "battery_level": random.uniform(80, 100),
                "signal_strength": random.randint(-70, -50),
                "last_maintenance": (datetime.now() - timedelta(days=random.randint(1, 30))).isoformat()
            }
        }
        
        return reading
    
    def print_reading(self, reading: Dict[str, Any]):
        """
        Print sensor reading to console
        
        Args:
            reading (dict): Sensor reading to print
        """
        print(f"{reading['timestamp']}: ", end="")
        for param, value in reading['measurements'].items():
            print(f"{param}={value:.1f} ", end="")
        print()
    
    def run_simulation(self, duration_hours: float = 24):
        """
        Run the sensor simulation for a specified duration
        
        Args:
            duration_hours (float): Duration to run simulation in hours
        """
        self.running = True
        end_time = time.time() + (duration_hours * 3600)
        
        print(f"Starting sensor simulation for {duration_hours} hours")
        print(f"Sensor ID: {self.sensor_id}, Field ID: {self.field_id}")
        
        while self.running and time.time() < end_time:
            # Generate and print reading
            reading = self.generate_sensor_reading()
            self.print_reading(reading)
            
            # Wait for next reading
            time.sleep(self.time_step / self.simulation_speed)
        
        print("Sensor simulation completed")


class MultiFieldSimulator:
    """
    Manages multiple sensor simulators across different fields
    """
    
    def __init__(self):
        self.sensors = []
    
    def add_sensor(self, sensor_id: str, field_id: str):
        """
        Add a sensor simulator to the multi-field setup
        
        Args:
            sensor_id (str): Unique sensor identifier
            field_id (str): Field identifier
        """
        sensor = SoilSensorSimulator(
            sensor_id=sensor_id,
            field_id=field_id
        )
        self.sensors.append(sensor)
    
    def run_all_sensors(self, duration_hours: float = 24):
        """
        Run all sensor simulations concurrently
        
        Args:
            duration_hours (float): Duration to run simulations
        """
        print("Starting multi-field sensor simulation")
        
        # Run simulations for each sensor
        for sensor in self.sensors:
            sensor.run_simulation(duration_hours)


def main():
    """Main function to run the sensor simulator"""
    print("Soil Sensor Simulator for Soil Microbiome Health Prediction")
    print("=" * 60)
    
    # Create multi-field simulator
    simulator = MultiFieldSimulator()
    
    # Add sensors for different fields
    simulator.add_sensor("SM001_F001_ZA", "F001")
    simulator.add_sensor("SM002_F001_ZB", "F001")
    simulator.add_sensor("SM003_F002_ZA", "F002")
    
    try:
        # Run simulation for 0.1 hours (6 minutes) for demo
        simulator.run_all_sensors(duration_hours=0.1)
    except KeyboardInterrupt:
        print("\nSimulation interrupted by user")


if __name__ == "__main__":
    main()