// Energy Policy Simulator JavaScript

class EnergyPolicySimulator {
    constructor() {
        this.currentResults = null;
        this.charts = {};
        this.initializeEventListeners();
        this.updateSliderValues();
    }

    initializeEventListeners() {
        // Form submission
        document.getElementById('simulationForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.runSimulation();
        });

        // Slider value updates
        const sliders = ['renewableIncrease', 'fossilPhaseout', 'subsidyAmount', 'storageCapacity'];
        sliders.forEach(sliderId => {
            document.getElementById(sliderId).addEventListener('input', () => {
                this.updateSliderValues();
            });
        });
    }

    updateSliderValues() {
        const renewableValue = document.getElementById('renewableIncrease').value;
        const fossilValue = document.getElementById('fossilPhaseout').value;
        const subsidyValue = document.getElementById('subsidyAmount').value;
        const storageValue = document.getElementById('storageCapacity').value;

        document.getElementById('renewableValue').textContent = renewableValue + '%';
        document.getElementById('fossilValue').textContent = fossilValue + '%';
        document.getElementById('subsidyValue').textContent = '$' + subsidyValue;
        document.getElementById('storageValue').textContent = storageValue + '%';
    }

    async runSimulation() {
        const formData = this.getFormData();
        
        // Show loading indicator
        this.showLoading(true);
        
        try {
            const response = await fetch('/api/simulate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            
            if (data.success) {
                this.currentResults = data.results;
                this.displayResults(data.results);
            } else {
                this.showError(data.error);
            }
        } catch (error) {
            this.showError('Failed to run simulation: ' + error.message);
        } finally {
            this.showLoading(false);
        }
    }

    getFormData() {
        return {
            renewable_increase: parseInt(document.getElementById('renewableIncrease').value),
            fossil_phaseout: parseInt(document.getElementById('fossilPhaseout').value),
            subsidy_amount: parseInt(document.getElementById('subsidyAmount').value),
            storage_capacity: parseInt(document.getElementById('storageCapacity').value),
            time_horizon: parseInt(document.getElementById('timeHorizon').value)
        };
    }

    showLoading(show) {
        const loadingIndicator = document.getElementById('loadingIndicator');
        const resultsContainer = document.getElementById('resultsContainer');
        const welcomeMessage = document.getElementById('welcomeMessage');

        if (show) {
            loadingIndicator.style.display = 'block';
            resultsContainer.style.display = 'none';
            welcomeMessage.style.display = 'none';
        } else {
            loadingIndicator.style.display = 'none';
        }
    }

    displayResults(results) {
        // Hide welcome message and show results
        document.getElementById('welcomeMessage').style.display = 'none';
        document.getElementById('resultsContainer').style.display = 'block';

        // Update impact metrics
        this.updateImpactMetrics(results);

        // Create charts
        this.createEnergyMixChart(results.energy_mix);
        this.createTimelineChart(results.timeline);

        // Update detailed results
        this.updateDetailedResults(results);

        // Scroll to results
        document.getElementById('resultsContainer').scrollIntoView({ 
            behavior: 'smooth' 
        });
    }

    updateImpactMetrics(results) {
        // Emissions reduction
        document.getElementById('emissionsReduction').textContent = 
            results.emissions_impact.reduction_percent + '%';
        document.getElementById('emissionsDetails').textContent = 
            results.emissions_impact.annual_reduction_tons.toLocaleString() + ' tons/year';

        // Cost impact
        const costChange = results.cost_impact.cost_change_percent;
        const costElement = document.getElementById('costImpact');
        const costDetails = document.getElementById('costDetails');
        
        costElement.textContent = costChange + '%';
        costElement.className = costChange >= 0 ? 'text-danger' : 'text-success';
        costDetails.textContent = '$' + results.cost_impact.new_cost_mwh + '/MWh';

        // Grid stability
        document.getElementById('gridStability').textContent = 
            results.grid_stability.stability_score + '%';
        document.getElementById('stabilityDetails').textContent = 
            results.grid_stability.reliability_rating;

        // Jobs created
        document.getElementById('jobsCreated').textContent = 
            results.social_impact.jobs_created.toLocaleString();
        document.getElementById('socialDetails').textContent = 
            results.social_impact.community_resilience + ' resilience';
    }

    createEnergyMixChart(energyMix) {
        const ctx = document.getElementById('energyMixChart').getContext('2d');
        
        // Destroy existing chart if it exists
        if (this.charts.energyMix) {
            this.charts.energyMix.destroy();
        }

        const colors = {
            'coal': '#8B4513',
            'natural_gas': '#FF6B6B',
            'nuclear': '#4ECDC4',
            'renewables': '#45B7D1',
            'hydro': '#96CEB4'
        };

        const labels = {
            'coal': 'Coal',
            'natural_gas': 'Natural Gas',
            'nuclear': 'Nuclear',
            'renewables': 'Renewables',
            'hydro': 'Hydro'
        };

        const data = Object.entries(energyMix).map(([key, value]) => ({
            label: labels[key],
            value: Math.round(value * 100),
            color: colors[key]
        }));

        this.charts.energyMix = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: data.map(d => d.label),
                datasets: [{
                    data: data.map(d => d.value),
                    backgroundColor: data.map(d => d.color),
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    createTimelineChart(timeline) {
        const ctx = document.getElementById('timelineChart').getContext('2d');
        
        // Destroy existing chart if it exists
        if (this.charts.timeline) {
            this.charts.timeline.destroy();
        }

        this.charts.timeline = new Chart(ctx, {
            type: 'line',
            data: {
                labels: timeline.map(t => t.year),
                datasets: [
                    {
                        label: 'Renewable Share (%)',
                        data: timeline.map(t => t.renewable_share),
                        borderColor: '#28a745',
                        backgroundColor: 'rgba(40, 167, 69, 0.1)',
                        tension: 0.4,
                        yAxisID: 'y'
                    },
                    {
                        label: 'Emissions Reduction (%)',
                        data: timeline.map(t => t.emissions_reduction),
                        borderColor: '#17a2b8',
                        backgroundColor: 'rgba(23, 162, 184, 0.1)',
                        tension: 0.4,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                scales: {
                    x: {
                        display: true,
                        title: {
                            display: true,
                            text: 'Year'
                        }
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Renewable Share (%)'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Emissions Reduction (%)'
                        },
                        grid: {
                            drawOnChartArea: false,
                        },
                    }
                },
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    }
                }
            }
        });
    }

    updateDetailedResults(results) {
        // Environmental impact
        const environmentalList = document.getElementById('environmentalImpact');
        environmentalList.innerHTML = `
            <li class="mb-2">
                <strong>Annual CO₂ Reduction:</strong> ${results.emissions_impact.annual_reduction_tons.toLocaleString()} tons
            </li>
            <li class="mb-2">
                <strong>5-Year Cumulative:</strong> ${results.emissions_impact.cumulative_5yr_tons.toLocaleString()} tons
            </li>
            <li class="mb-2">
                <strong>Reduction Rate:</strong> ${results.emissions_impact.reduction_percent}%
            </li>
        `;

        // Social impact
        const socialList = document.getElementById('socialImpact');
        socialList.innerHTML = `
            <li class="mb-2">
                <strong>Jobs Created:</strong> ${results.social_impact.jobs_created.toLocaleString()}
            </li>
            <li class="mb-2">
                <strong>Health Savings:</strong> $${results.social_impact.health_savings_annual.toLocaleString()}/year
            </li>
            <li class="mb-2">
                <strong>Energy Affordability:</strong> ${results.social_impact.energy_affordability_score}/100
            </li>
            <li class="mb-2">
                <strong>Community Resilience:</strong> ${results.social_impact.community_resilience}
            </li>
        `;
    }

    showError(message) {
        alert('Error: ' + message);
    }

    loadScenario(scenarioType) {
        const scenarios = {
            'green': {
                renewableIncrease: 25,
                fossilPhaseout: 15,
                subsidyAmount: 20,
                storageCapacity: 10
            },
            'moderate': {
                renewableIncrease: 15,
                fossilPhaseout: 10,
                subsidyAmount: 15,
                storageCapacity: 5
            },
            'aggressive': {
                renewableIncrease: 40,
                fossilPhaseout: 25,
                subsidyAmount: 30,
                storageCapacity: 15
            }
        };

        const scenario = scenarios[scenarioType];
        if (scenario) {
            document.getElementById('renewableIncrease').value = scenario.renewableIncrease;
            document.getElementById('fossilPhaseout').value = scenario.fossilPhaseout;
            document.getElementById('subsidyAmount').value = scenario.subsidyAmount;
            document.getElementById('storageCapacity').value = scenario.storageCapacity;
            
            this.updateSliderValues();
        }
    }
}

// Export results function
function exportResults() {
    if (!window.simulator || !window.simulator.currentResults) {
        alert('No results to export. Please run a simulation first.');
        return;
    }

    const results = window.simulator.currentResults;
    const exportData = {
        timestamp: new Date().toISOString(),
        scenario: results.scenario_params,
        results: {
            energy_mix: results.energy_mix,
            emissions_impact: results.emissions_impact,
            cost_impact: results.cost_impact,
            grid_stability: results.grid_stability,
            social_impact: results.social_impact
        }
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `energy_policy_simulation_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
}

// Initialize the simulator when the page loads
document.addEventListener('DOMContentLoaded', function() {
    window.simulator = new EnergyPolicySimulator();
});
