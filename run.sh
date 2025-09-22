#!/bin/bash

# Energy Policy Simulator - Launch Script

echo "🌱 Starting Energy Policy Simulator..."
echo "=================================="

# Check if Python 3 is available
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8 or higher."
    exit 1
fi

# Check if pip is available
if ! command -v pip3 &> /dev/null; then
    echo "❌ pip3 is not installed. Please install pip3."
    exit 1
fi

# Install dependencies if requirements.txt exists
if [ -f "requirements.txt" ]; then
    echo "📦 Installing dependencies..."
    pip3 install -r requirements.txt
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install dependencies. Please check your Python environment."
        exit 1
    fi
    echo "✅ Dependencies installed successfully"
else
    echo "⚠️  requirements.txt not found. Make sure all dependencies are installed."
fi

# Run the application
echo "🚀 Starting the Energy Policy Simulator..."
echo "📊 Dashboard will be available at: http://localhost:8080"
echo "🔧 API endpoints available at: http://localhost:8080/api/"
echo ""
echo "Press Ctrl+C to stop the server"
echo "=================================="

python3 app.py
