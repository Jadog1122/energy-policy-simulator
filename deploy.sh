#!/bin/bash

# Energy Policy Simulator - Deployment Script

echo "🚀 Deploying Energy Policy Simulator to Heroku..."
echo "================================================"

# Check if Heroku CLI is installed
if ! command -v heroku &> /dev/null; then
    echo "❌ Heroku CLI is not installed."
    echo "Please install it from: https://devcenter.heroku.com/articles/heroku-cli"
    exit 1
fi

# Check if user is logged in to Heroku
if ! heroku auth:whoami &> /dev/null; then
    echo "🔐 Please log in to Heroku first:"
    heroku login
fi

# Get app name from user
read -p "Enter your Heroku app name (or press Enter for 'energy-policy-simulator'): " APP_NAME
APP_NAME=${APP_NAME:-energy-policy-simulator}

echo "📱 Creating Heroku app: $APP_NAME"

# Create Heroku app
heroku create $APP_NAME

# Set environment variables
echo "⚙️  Setting up environment variables..."
heroku config:set FLASK_ENV=production
heroku config:set DEBUG=False

# Deploy to Heroku
echo "📦 Deploying to Heroku..."
git add .
git commit -m "Deploy Energy Policy Simulator"
git push heroku main

# Open the app
echo "🌐 Opening your deployed app..."
heroku open

echo ""
echo "✅ Deployment complete!"
echo "🔗 Your app is available at: https://$APP_NAME.herokuapp.com"
echo ""
echo "📊 To view logs: heroku logs --tail"
echo "🔧 To manage your app: heroku dashboard"
