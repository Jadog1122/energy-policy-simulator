"""
Energy Policy Simulator - AI-powered tool for testing energy policy scenarios
"""

from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
import json
from datetime import datetime, timedelta
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

class EnergyPolicySimulator:
    """Main simulation engine for energy policy scenarios"""
    
    def __init__(self):
        self.base_data = self._load_base_data()
        self.scenarios = {}
        
    def _load_base_data(self):
        """Load base energy data - in production, this would connect to real datasets"""
        return {
            'current_mix': {
                'coal': 0.20,
                'natural_gas': 0.40,
                'nuclear': 0.20,
                'renewables': 0.15,
                'hydro': 0.05
            },
            'emissions_factors': {
                'coal': 820,  # kg CO2/MWh
                'natural_gas': 490,
                'nuclear': 12,
                'renewables': 41,
                'hydro': 24
            },
            'cost_factors': {
                'coal': 65,  # $/MWh
                'natural_gas': 45,
                'nuclear': 95,
                'renewables': 40,
                'hydro': 55
            },
            'grid_capacity': 1000,  # MW
            'population': 1000000,
            'current_emissions': 450000,  # tons CO2/year
        }
    
    def simulate_scenario(self, scenario_params):
        """Run a policy scenario simulation"""
        # Extract parameters
        renewable_increase = scenario_params.get('renewable_increase', 0)
        fossil_phaseout = scenario_params.get('fossil_phaseout', 0)
        subsidy_amount = scenario_params.get('subsidy_amount', 0)
        storage_capacity = scenario_params.get('storage_capacity', 0)
        time_horizon = scenario_params.get('time_horizon', 5)  # years
        
        # Calculate new energy mix
        new_mix = self._calculate_new_mix(renewable_increase, fossil_phaseout)
        
        # Calculate impacts
        emissions_impact = self._calculate_emissions_impact(new_mix)
        cost_impact = self._calculate_cost_impact(new_mix, subsidy_amount)
        grid_stability = self._calculate_grid_stability(new_mix, storage_capacity)
        social_impact = self._calculate_social_impact(new_mix, cost_impact, emissions_impact)
        
        # Generate timeline projections
        timeline = self._generate_timeline(new_mix, time_horizon)
        
        return {
            'energy_mix': new_mix,
            'emissions_impact': emissions_impact,
            'cost_impact': cost_impact,
            'grid_stability': grid_stability,
            'social_impact': social_impact,
            'timeline': timeline,
            'scenario_params': scenario_params
        }
    
    def _calculate_new_mix(self, renewable_increase, fossil_phaseout):
        """Calculate new energy mix based on policy changes"""
        current = self.base_data['current_mix'].copy()
        
        # Increase renewables
        renewable_boost = renewable_increase / 100
        current['renewables'] = min(0.8, current['renewables'] + renewable_boost)
        
        # Phase out fossil fuels proportionally
        fossil_reduction = fossil_phaseout / 100
        total_fossil = current['coal'] + current['natural_gas']
        if total_fossil > 0:
            reduction_factor = max(0, 1 - fossil_reduction)
            current['coal'] *= reduction_factor
            current['natural_gas'] *= reduction_factor
        
        # Redistribute remaining capacity to maintain 100%
        total = sum(current.values())
        if total != 1.0:
            for key in current:
                current[key] /= total
                
        return current
    
    def _calculate_emissions_impact(self, energy_mix):
        """Calculate emissions impact of new energy mix"""
        current_emissions = 0
        new_emissions = 0
        
        for source, factor in self.base_data['emissions_factors'].items():
            current_emissions += self.base_data['current_mix'][source] * factor
            new_emissions += energy_mix[source] * factor
        
        reduction = (current_emissions - new_emissions) / current_emissions * 100
        annual_reduction = self.base_data['current_emissions'] * (reduction / 100)
        
        return {
            'reduction_percent': round(reduction, 1),
            'annual_reduction_tons': round(annual_reduction, 0),
            'cumulative_5yr_tons': round(annual_reduction * 5, 0),
            'current_emissions': self.base_data['current_emissions']
        }
    
    def _calculate_cost_impact(self, energy_mix, subsidy_amount):
        """Calculate cost impact including subsidies"""
        current_cost = 0
        new_cost = 0
        
        for source, factor in self.base_data['cost_factors'].items():
            current_cost += self.base_data['current_mix'][source] * factor
            new_cost += energy_mix[source] * factor
        
        # Apply subsidy to renewables
        renewable_subsidy = subsidy_amount / 100
        new_cost -= energy_mix['renewables'] * renewable_subsidy * 20  # $20/MWh subsidy
        
        cost_change = (new_cost - current_cost) / current_cost * 100
        
        return {
            'cost_change_percent': round(cost_change, 1),
            'current_cost_mwh': round(current_cost, 1),
            'new_cost_mwh': round(new_cost, 1),
            'subsidy_cost_annual': round(subsidy_amount * 1000, 0)  # Rough estimate
        }
    
    def _calculate_grid_stability(self, energy_mix, storage_capacity):
        """Calculate grid stability metrics"""
        # Simplified stability calculation
        renewable_share = energy_mix['renewables']
        storage_factor = min(1.0, storage_capacity / 100)  # Storage as % of grid
        
        # Higher renewables = lower stability without storage
        base_stability = 0.9 - (renewable_share * 0.3)
        stability_boost = storage_factor * 0.2
        
        final_stability = min(0.95, base_stability + stability_boost)
        
        return {
            'stability_score': round(final_stability * 100, 1),
            'reliability_rating': 'High' if final_stability > 0.8 else 'Medium' if final_stability > 0.6 else 'Low',
            'storage_benefit': round(storage_factor * 20, 1)  # % improvement
        }
    
    def _calculate_social_impact(self, energy_mix, cost_impact, emissions_impact):
        """Calculate social and economic impacts"""
        # Job creation from renewables
        renewable_jobs = energy_mix['renewables'] * 5000  # Jobs per % renewable
        
        # Health benefits from reduced emissions
        health_savings = emissions_impact['annual_reduction_tons'] * 50  # $50/ton health benefit
        
        # Energy poverty impact
        energy_affordability = max(0, 100 + cost_impact['cost_change_percent'])
        
        return {
            'jobs_created': round(renewable_jobs, 0),
            'health_savings_annual': round(health_savings, 0),
            'energy_affordability_score': round(energy_affordability, 1),
            'community_resilience': 'High' if energy_mix['renewables'] > 0.3 else 'Medium'
        }
    
    def _generate_timeline(self, energy_mix, years):
        """Generate timeline projections"""
        timeline = []
        current_year = datetime.now().year
        
        for year in range(years):
            # Gradual transition over time
            transition_factor = (year + 1) / years
            
            year_data = {
                'year': current_year + year,
                'renewable_share': round(energy_mix['renewables'] * transition_factor * 100, 1),
                'emissions_reduction': round(
                    self._calculate_emissions_impact(energy_mix)['reduction_percent'] * transition_factor, 1
                ),
                'cost_change': round(
                    self._calculate_cost_impact(energy_mix, 0)['cost_change_percent'] * transition_factor, 1
                )
            }
            timeline.append(year_data)
            
        return timeline

# Initialize simulator
simulator = EnergyPolicySimulator()

@app.route('/')
def index():
    """Main dashboard page"""
    return render_template('index.html')

@app.route('/api/simulate', methods=['POST'])
def simulate():
    """API endpoint for running simulations"""
    try:
        scenario_params = request.json
        results = simulator.simulate_scenario(scenario_params)
        return jsonify({
            'success': True,
            'results': results
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

@app.route('/api/base-data')
def get_base_data():
    """Get current base energy data"""
    return jsonify(simulator.base_data)

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 8080))
    app.run(debug=False, host='0.0.0.0', port=port)
