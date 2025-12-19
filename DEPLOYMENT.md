# Deployment Guide - cPanel Hosting

This guide will help you deploy the Personal Finance Tracker application to a cPanel hosting server.

## Prerequisites

Before you begin, ensure your cPanel hosting account has:
- **Node.js support** (version 18.x or higher)
- **npm or yarn** package manager
- **SSH access** (recommended) or File Manager access
- **Sufficient storage** for node_modules (~200MB)
- **At least 512MB RAM** for the Node.js process

## Step 1: Prepare Your Application

### 1.1 Download the Project Files
Download your project as a ZIP file from v0 or clone from your Git repository.

### 1.2 Install Dependencies Locally (Optional)
If you want to test before deployment:
```bash
npm install
npm run build
npm start
```

## Step 2: Access Your cPanel

1. Log in to your cPanel account at `https://yourdomain.com/cpanel`
2. Navigate to the **File Manager** or use **SSH** (preferred)

## Step 3: Upload Application Files

### Method A: Using File Manager (Easy)

1. In cPanel File Manager, navigate to `public_html` or your desired directory
2. Create a new folder for your app (e.g., `finance-tracker`)
3. Upload the ZIP file containing your project
4. Extract the ZIP file using the Extract option
5. Your structure should look like:
   ```
   public_html/finance-tracker/
   ├── app/
   ├── components/
   ├── lib/
   ├── public/
   ├── package.json
   ├── next.config.mjs
   └── tsconfig.json
   ```

### Method B: Using SSH (Recommended)

1. Connect via SSH:
   ```bash
   ssh username@yourdomain.com
   ```

2. Navigate to your directory:
   ```bash
   cd public_html
   mkdir finance-tracker
   cd finance-tracker
   ```

3. Upload files using SCP or Git:
   ```bash
   # Using Git
   git clone https://github.com/yourusername/finance-tracker.git .
   
   # Or use SCP from your local machine
   scp -r /path/to/project/* username@yourdomain.com:~/public_html/finance-tracker/
   ```

## Step 4: Setup Node.js Application in cPanel

1. In cPanel, search for **"Setup Node.js App"** or **"Node.js Selector"**
2. Click **"Create Application"**
3. Configure the application:
   - **Node.js Version**: Select 18.x or higher
   - **Application Mode**: Production
   - **Application Root**: `finance-tracker` (or your folder name)
   - **Application URL**: Choose your domain/subdomain
   - **Application Startup File**: `server.js` (we'll create this)
   - **Environment Variables**: Add these (if needed):
     ```
     NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=your_paystack_public_key
     PORT=3000
     ```

4. Click **"Create"**

## Step 5: Install Dependencies

### Via cPanel Terminal or SSH:

1. Navigate to your application directory:
   ```bash
   cd ~/public_html/finance-tracker
   ```

2. Install dependencies:
   ```bash
   npm install
   ```
   This may take 5-10 minutes depending on your server speed.

3. Build the application:
   ```bash
   npm run build
   ```

## Step 6: Create Server Startup File

Create a `server.js` file in your project root:

```javascript
const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')

const dev = process.env.NODE_ENV !== 'production'
const hostname = 'localhost'
const port = process.env.PORT || 3000

const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true)
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('internal server error')
    }
  })
    .once('error', (err) => {
      console.error(err)
      process.exit(1)
    })
    .listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`)
    })
})
```

Upload this file to your application root directory.

## Step 7: Configure .htaccess (For Apache Servers)

Create or edit `.htaccess` in your application root:

```apache
# Proxy requests to Node.js application
RewriteEngine On
RewriteCond %{HTTPS} !=on
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ http://localhost:3000/$1 [P,L]
