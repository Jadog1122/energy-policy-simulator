# Energy Policy Simulator

An AI-powered tool that allows policymakers to test "what-if" scenarios for energy policy decisions, visualizing both environmental and social impacts to make evidence-based choices that accelerate sustainability and strengthen crisis resilience.

## Features

- **Interactive Policy Controls**: Adjust renewable energy targets, fossil fuel phase-outs, subsidies, and storage capacity
- **Real-time Simulation**: AI-powered modeling of energy grid scenarios
- **Comprehensive Impact Analysis**: 
  - Environmental impact (emissions reduction, sustainability metrics)
  - Economic analysis (cost implications, job creation)
  - Grid stability assessment (reliability and resilience)
  - Social impact (health benefits, energy affordability)
- **Visual Analytics**: Interactive charts and graphs for data visualization
- **Scenario Comparison**: Quick preset scenarios and custom policy testing
- **Export Functionality**: Download simulation results for further analysis

## Quick Start

### Prerequisites

- Python 3.8 or higher
- pip (Python package installer)

### Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd janae_test1
   ```

3. Install required dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run the application:
   ```bash
   python app.py
   ```

5. Open your web browser and navigate to:
   ```
   http://localhost:5000
   ```

## Usage

### Running Simulations

1. **Adjust Policy Controls**: Use the sliders in the left panel to set:
   - Renewable Energy Increase (%)
   - Fossil Fuel Phase-out (%)
   - Renewable Subsidy ($/MWh)
   - Storage Capacity (% of grid)
   - Time Horizon (years)

2. **Run Simulation**: Click "Run Simulation" to process your scenario

3. **Analyze Results**: Review the comprehensive impact analysis including:
   - Energy mix comparison charts
   - Environmental, economic, and social metrics
   - Projected timeline
   - Detailed impact breakdowns

### Quick Scenarios

Use the preset scenarios for quick testing:
- **Green Transition**: Moderate renewable increase with fossil phase-out
- **Moderate Shift**: Balanced approach to energy transition
- **Aggressive Phase-out**: Rapid transition to renewable energy

### Exporting Results

Click "Export Results" to download your simulation data as a JSON file for further analysis or reporting.

## Technical Architecture

### Backend (Python/Flask)
- **Simulation Engine**: AI-powered modeling of energy grid scenarios
- **Data Processing**: Real-time calculation of policy impacts
- **API Endpoints**: RESTful API for frontend communication

### Frontend (HTML/CSS/JavaScript)
- **Interactive Dashboard**: Modern, responsive web interface
- **Data Visualization**: Chart.js for dynamic charts and graphs
- **Real-time Updates**: Live simulation results and impact metrics

### Key Components

1. **EnergyPolicySimulator Class**: Core simulation logic
2. **Impact Calculators**: Environmental, economic, and social impact modeling
3. **Timeline Generator**: Multi-year projection capabilities
4. **Data Visualization**: Interactive charts for energy mix and trends

## Data Sources

The simulator uses realistic energy data including:
- Current energy mix percentages
- Emissions factors (kg CO₂/MWh)
- Cost factors ($/MWh)
- Grid capacity and population data

*Note: In production, this would integrate with real datasets from IEA, EIA, and national grid operators.*

## Customization

### Adding New Policy Scenarios

Modify the `EnergyPolicySimulator` class in `app.py` to add new policy parameters or impact calculations.

### Extending Impact Metrics

Add new impact calculations by extending the existing methods:
- `_calculate_emissions_impact()`
- `_calculate_cost_impact()`
- `_calculate_grid_stability()`
- `_calculate_social_impact()`

### UI Customization

Modify the HTML templates and CSS files to customize the user interface:
- `templates/index.html`: Main dashboard layout
- `static/css/style.css`: Styling and visual design
- `static/js/app.js`: Frontend functionality

## Deployment

### Local Development
```bash
python app.py
```

### Production Deployment
```bash
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Environment Variables
Create a `.env` file for configuration:
```
FLASK_ENV=production
DEBUG=False
```

## Future Enhancements

- **Real Data Integration**: Connect to live energy datasets
- **Advanced AI Models**: Machine learning for more accurate predictions
- **Multi-Region Support**: Simulate policies across different regions
- **Collaborative Features**: Multi-user scenario comparison
- **API Integration**: Connect with external policy databases
- **Mobile App**: Native mobile application for field use

## Contributing

This is an open-source project. Contributions are welcome! Areas for contribution include:
- Additional policy scenarios
- Enhanced impact calculations
- UI/UX improvements
- Data source integrations
- Documentation improvements

## License

This project is open source and available under the MIT License.

## Support

For questions or support, please refer to the project documentation or create an issue in the project repository.

---

**Built with ❤️ for sustainable energy policy making**
