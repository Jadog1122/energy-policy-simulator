# 🚀 Deployment Guide - Energy Policy Simulator

## Quick Deploy to Heroku

### Option 1: Automated Deployment (Recommended)

1. **Install Heroku CLI** (if not already installed):
   ```bash
   # macOS
   brew install heroku/brew/heroku
   
   # Or download from: https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Run the deployment script**:
   ```bash
   ./deploy.sh
   ```

3. **Follow the prompts** - the script will:
   - Check Heroku CLI installation
   - Log you in to Heroku
   - Create a new app
   - Deploy your code
   - Open your live app

### Option 2: Manual Deployment

1. **Initialize Git repository** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Login to Heroku**:
   ```bash
   heroku login
   ```

3. **Create Heroku app**:
   ```bash
   heroku create your-app-name
   ```

4. **Set environment variables**:
   ```bash
   heroku config:set FLASK_ENV=production
   heroku config:set DEBUG=False
   ```

5. **Deploy**:
   ```bash
   git push heroku main
   ```

6. **Open your app**:
   ```bash
   heroku open
   ```

## Alternative Deployment Options

### Railway (Easy Alternative)

1. **Sign up at**: https://railway.app
2. **Connect your GitHub repository**
3. **Railway will auto-detect Python and deploy**

### Render (Free Tier Available)

1. **Sign up at**: https://render.com
2. **Create new Web Service**
3. **Connect your GitHub repository**
4. **Use these settings**:
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `gunicorn app:app`

### Vercel (For Static + API)

1. **Install Vercel CLI**: `npm i -g vercel`
2. **Run**: `vercel`
3. **Follow prompts**

## Post-Deployment

### Monitoring Your App

```bash
# View logs
heroku logs --tail

# Check app status
heroku ps

# Scale your app (if needed)
heroku ps:scale web=1
```

### Custom Domain (Optional)

```bash
# Add custom domain
heroku domains:add yourdomain.com

# Configure DNS to point to your Heroku app
```

## Environment Variables

Your app uses these environment variables:

- `FLASK_ENV=production` (set automatically)
- `DEBUG=False` (set automatically)
- `PORT` (set automatically by Heroku)

## Troubleshooting

### Common Issues

1. **Build fails**: Check `requirements.txt` for correct package names
2. **App crashes**: Check logs with `heroku logs --tail`
3. **Static files not loading**: Ensure proper file paths in templates

### Getting Help

- **Heroku Docs**: https://devcenter.heroku.com/
- **Flask Deployment**: https://flask.palletsprojects.com/en/2.3.x/deploying/
- **Check logs**: `heroku logs --tail`

## Cost Information

### Heroku
- **Free tier**: Discontinued (as of Nov 2022)
- **Basic**: $7/month per dyno
- **Eco**: $5/month per dyno (sleeps after 30 min inactivity)

### Railway
- **Free tier**: $5 credit monthly
- **Pro**: $5/month per service

### Render
- **Free tier**: Available with limitations
- **Starter**: $7/month

## Security Notes

- Your app is configured for production with `DEBUG=False`
- Environment variables are secure on Heroku
- HTTPS is enabled automatically
- No sensitive data is hardcoded

---

## 🎉 Your App is Live!

Once deployed, your Energy Policy Simulator will be available at:
**https://your-app-name.herokuapp.com**

Share this URL with policymakers, researchers, and stakeholders to demonstrate the power of AI-driven energy policy simulation!
