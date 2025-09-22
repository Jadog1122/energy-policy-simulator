#!/usr/bin/env python3
"""
Test script for Energy Policy Simulator
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app import EnergyPolicySimulator

def test_simulator():
    """Test the energy policy simulator with various scenarios"""
    
    print("🧪 Testing Energy Policy Simulator...")
    print("=" * 50)
    
    # Initialize simulator
    simulator = EnergyPolicySimulator()
    
    # Test scenarios
    test_scenarios = [
        {
            'name': 'Green Transition',
            'params': {
                'renewable_increase': 25,
                'fossil_phaseout': 15,
                'subsidy_amount': 20,
                'storage_capacity': 10,
                'time_horizon': 5
            }
        },
        {
            'name': 'Moderate Shift',
            'params': {
                'renewable_increase': 15,
                'fossil_phaseout': 10,
                'subsidy_amount': 15,
                'storage_capacity': 5,
                'time_horizon': 5
            }
        },
        {
            'name': 'Aggressive Phase-out',
            'params': {
                'renewable_increase': 40,
                'fossil_phaseout': 25,
                'subsidy_amount': 30,
                'storage_capacity': 15,
                'time_horizon': 5
            }
        }
    ]
    
    for scenario in test_scenarios:
        print(f"\n📊 Testing Scenario: {scenario['name']}")
        print("-" * 30)
        
        try:
            results = simulator.simulate_scenario(scenario['params'])
            
            # Display key results
            print(f"✅ Renewable Share: {results['energy_mix']['renewables']*100:.1f}%")
            print(f"✅ Emissions Reduction: {results['emissions_impact']['reduction_percent']:.1f}%")
            print(f"✅ Cost Change: {results['cost_impact']['cost_change_percent']:.1f}%")
            print(f"✅ Grid Stability: {results['grid_stability']['stability_score']:.1f}%")
            print(f"✅ Jobs Created: {results['social_impact']['jobs_created']:.0f}")
            
        except Exception as e:
            print(f"❌ Error in scenario {scenario['name']}: {str(e)}")
            import traceback
            traceback.print_exc()
    
    print("\n" + "=" * 50)
    print("🎉 Testing completed!")
    
    # Test base data
    print(f"\n📈 Base Energy Mix:")
    for source, percentage in simulator.base_data['current_mix'].items():
        print(f"   {source}: {percentage*100:.1f}%")

if __name__ == "__main__":
    test_simulator()
