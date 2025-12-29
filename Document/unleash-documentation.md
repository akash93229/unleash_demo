# Unleash Feature Flags Documentation
## Complete Implementation Guide for React Applications

---

## Table of Contents

1. Introduction to Unleash
2. What is Unleash?
3. Why Use Feature Flags?
4. Project Overview
5. Prerequisites
6. Docker Compose Configuration (Line by Line)
7. Setting Up Unleash Server
8. React Application Setup
9. Creating Feature Flags
10. Implementation Examples
11. Best Practices
12. Troubleshooting

---

## 1. Introduction to Unleash

Welcome to the comprehensive guide for implementing Unleash feature flags in your React application. This documentation will walk you through every step, from understanding what Unleash is to implementing it in your local development environment.

**What This Documentation Covers:**
- Understanding feature flags and their importance
- Setting up Unleash server using Docker
- Integrating Unleash with React applications
- Creating and managing feature flags
- Real-world implementation examples

---

## 2. What is Unleash?

### Definition

Unleash is an **open-source feature management platform** that allows you to control feature rollouts, perform A/B testing, and manage application features without deploying new code. It acts as a central control system for your application's features.

### Simple Analogy

Think of Unleash as a **remote control** for your application:
- **Traditional Development**: You need to deploy new code to enable/disable features
- **With Unleash**: You flip a switch in a dashboard, and features turn on/off instantly

### Core Concepts

**Feature Flags (Feature Toggles)**
A feature flag is a software development technique that allows you to enable or disable features without changing code. It's like having an on/off switch for each feature in your application.

**Example:**
```
if (featureFlag.enabled('dark-mode')) {
  // Show dark mode UI
} else {
  // Show light mode UI
}
```

### How Unleash Works

1. **Unleash Server**: A central server that stores all feature flag configurations
2. **Admin UI**: A web interface where you manage your feature flags
3. **Client SDK**: A library in your application that checks feature flag status
4. **Real-time Updates**: Your application checks the server periodically for flag changes

**Architecture Flow:**
```
Developer/PM → Unleash Admin UI → Unleash Server → Your React App → End Users
```

---

## 3. Why Use Feature Flags?

### Key Benefits

#### 1. **Safe Deployments**
- Deploy code with features turned OFF
- Test in production safely
- Enable features when ready
- Instant rollback if issues occur (just flip the switch back)

**Real Example:**
You deploy a new checkout process but keep it disabled. Test it thoroughly in production, then enable it for all users when confident.

#### 2. **Gradual Rollouts (Canary Releases)**
- Release to 1% of users first
- Monitor metrics (performance, errors, user feedback)
- Gradually increase to 5%, 25%, 50%, 100%
- If issues arise, instantly reduce or disable

#### 3. **A/B Testing**
- Show Feature A to 50% of users
- Show Feature B to the other 50%
- Compare metrics to see which performs better
- Roll out the winner to everyone

#### 4. **User Segmentation**
- Enable premium features only for paid users
- Show beta features to internal testers
- Regional feature control (different features per country)

#### 5. **Business Control**
- Product managers can enable/disable features
- No need for developer involvement
- No code deployments required
- Instant decision-making

#### 6. **Development Flexibility**
- Work on features over multiple sprints
- Keep unfinished work in main branch (hidden behind flags)
- No long-lived feature branches
- Continuous integration/deployment

### When NOT to Use Feature Flags

- Don't overuse (too many flags make code complex)
- Remove flags after features are permanently enabled
- Don't use for configuration that changes frequently
- Not suitable for real-time requirements (checks happen periodically)

---

## 4. Project Overview

### Your Implementation Features

Based on your screenshots, your project includes these feature flags:

#### 1. **Dark Mode** (`dark-mode`)
- **Purpose**: Toggle dark theme UI
- **Status**: Active (ON badge)
- **Use Case**: Let users or admins enable dark mode interface
- **Benefit**: Can disable if dark mode causes readability issues

#### 2. **Beta Features** (`beta-features`)
- **Purpose**: Enable experimental features
- **Status**: Active (BETA badge)
- **Includes**:
  - AI Assistant (Smart suggestions powered by ML)
  - Advanced Analytics (Deep insights and predictions)
  - Real-time Collaboration (Work together seamlessly)
- **Use Case**: Show cutting-edge features to select users

#### 3. **Premium Features** (`premium-feature`)
- **Purpose**: Unlock premium access features
- **Status**: Development (PRO badge)
- **Includes**:
  - Unlimited exports
  - Priority support
  - Advanced customization
- **Use Case**: Monetization - show only to paid subscribers

#### 4. **New UI Design** (`new-ui-design`)
- **Purpose**: Show modern redesigned interface
- **Status**: Active
- **Features**:
  - Modern card-based layout
  - Smooth animations
  - Enhanced accessibility
- **Use Case**: Test new design before full rollout

### Technology Stack

- **Frontend**: React (Vite)
- **Feature Flags**: Unleash
- **Server**: Unleash Server (Docker)
- **Database**: PostgreSQL (for Unleash)
- **Styling**: CSS with modern design
- **Development Server**: Vite dev server

---

## 5. Prerequisites

### What You Need Before Starting

#### Software Requirements

1. **Node.js** (v16 or higher)
   - Check: Open terminal and run `node --version`
   - Download: https://nodejs.org

2. **Docker Desktop** (for running Unleash server)
   - Check: Run `docker --version`
   - Download: https://www.docker.com/products/docker-desktop

3. **Git** (for version control)
   - Check: Run `git --version`
   - Download: https://git-scm.com

4. **Code Editor** (VS Code recommended)
   - Download: https://code.visualstudio.com

#### Knowledge Requirements

- Basic understanding of React
- Familiarity with npm/package management
- Basic terminal/command line usage
- Understanding of REST APIs (helpful but not required)

---

## 6. Docker Compose Configuration (Line by Line)

This is the **most important file** for running Unleash. Let's break down every single line.

### Complete docker-compose.yml File

```yaml
version: '3.9'
```
**Explanation**: Specifies the Docker Compose file format version. Version 3.9 is a modern, stable version that supports all features we need.

---

```yaml
services:
```
**Explanation**: This section defines all the containers (services) we want to run. In our case, we need two services: a database and the Unleash server.

---

### PostgreSQL Database Service

```yaml
  postgres:
```
**Explanation**: Name of the first service. This is our database container. You can reference this name from other services (like Unleash).

---

```yaml
    image: postgres:15
```
**Explanation**: 
- Uses the official PostgreSQL Docker image
- Version 15 is specified (latest stable version)
- Docker will download this image from Docker Hub if not present locally
- PostgreSQL is a powerful, open-source database that Unleash requires to store feature flag data

---

```yaml
    environment:
```
**Explanation**: Defines environment variables that configure the PostgreSQL container. These are like settings you pass to the database when it starts.

---

```yaml
      POSTGRES_DB: unleash
```
**Explanation**: 
- Creates a database named "unleash" automatically when container starts
- This is where all Unleash data will be stored (feature flags, users, settings, etc.)

---

```yaml
      POSTGRES_USER: unleash_user
```
**Explanation**: 
- Creates a PostgreSQL user account with this username
- This user will have access to the "unleash" database
- Unleash server will use this username to connect

---

```yaml
      POSTGRES_PASSWORD: password
```
**Explanation**: 
- Sets the password for the unleash_user account
- **SECURITY WARNING**: This is a simple password for local development only
- **NEVER use this in production** - use strong, unique passwords

---

```yaml
    volumes:
```
**Explanation**: Volumes are used to persist data. Without volumes, all data would be lost when you stop the container.

---

```yaml
      - postgres_data:/var/lib/postgresql/data
```
**Explanation**: 
- `postgres_data`: Named volume (defined at bottom of file) stored on your computer
- `:/var/lib/postgresql/data`: Where PostgreSQL stores data inside the container
- This mapping ensures your feature flags persist even if you restart Docker

---

```yaml
    healthcheck:
```
**Explanation**: Docker will periodically check if PostgreSQL is running properly. This ensures Unleash doesn't try to connect before the database is ready.

---

```yaml
      test: ["CMD-SHELL", "pg_isready -U unleash_user -d unleash"]
```
**Explanation**: 
- Runs a PostgreSQL command to check if database is accepting connections
- `pg_isready`: PostgreSQL built-in health check command
- Returns success if database is ready, failure otherwise

---

```yaml
      interval: 5s
```
**Explanation**: Check database health every 5 seconds

---

```yaml
      timeout: 5s
```
**Explanation**: Wait maximum 5 seconds for health check to respond

---

```yaml
      retries: 5
```
**Explanation**: Try 5 times before marking as unhealthy (5 checks × 5 seconds = 25 seconds maximum wait)

---

```yaml
    networks:
      - unleash_network
```
**Explanation**: 
- Connects this container to a private network
- Only containers on this network can communicate
- Allows Unleash to talk to PostgreSQL securely

---

### Unleash Server Service

```yaml
  unleash:
```
**Explanation**: Name of second service. This is the actual Unleash server that provides the admin UI and API.

---

```yaml
    image: unleashorg/unleash-server:latest
```
**Explanation**: 
- Official Unleash server Docker image
- `latest` tag gets the most recent stable version
- Contains the complete Unleash application (server + admin UI)

---

```yaml
    ports:
      - "4242:4242"
```
**Explanation**: 
- Maps ports between your computer and the container
- Format: `"host_port:container_port"`
- `4242:4242`: Makes Unleash accessible at http://localhost:4242 on your computer
- Port 4242 is Unleash's default port

---

```yaml
    environment:
```
**Explanation**: Configuration settings for the Unleash server

---

```yaml
      DATABASE_URL: postgres://unleash_user:password@postgres:5432/unleash
```
**Explanation**: 
- Complete database connection string
- Format: `postgres://username:password@host:port/database_name`
- Breaking it down:
  - `postgres://`: Protocol (PostgreSQL)
  - `unleash_user`: Database username (from postgres service)
  - `password`: Database password (from postgres service)
  - `@postgres`: Hostname (name of postgres service)
  - `5432`: PostgreSQL default port
  - `/unleash`: Database name

---

```yaml
      DATABASE_SSL: "false"
```
**Explanation**: 
- Disables SSL for database connection
- SSL is encryption for database connections
- Not needed for local development (services are on same Docker network)
- **In production**: Should be "true" for security

---

```yaml
      INIT_ADMIN_API_TOKENS: "*:*.unleash-insecure-admin-api-token"
```
**Explanation**: 
- Creates an initial API token for server-to-server authentication
- Format: `project:environment.token_value`
- `*:*`: Applies to all projects and environments
- This token is used by your React app to connect to Unleash
- **SECURITY WARNING**: "insecure" in name means it's for development only

---

```yaml
      UNLEASH_URL: http://localhost:4242
```
**Explanation**: 
- The public URL where Unleash is accessible
- Used for generating links in emails and UI
- Points to your local machine

---

```yaml
      INIT_CLIENT_API_TOKENS: "*:development.unleash-insecure-api-token"
```
**Explanation**: 
- Creates a client API token for frontend applications
- `*:development`: Works for all projects in development environment
- Your React app uses this token to fetch feature flags
- Read-only token (cannot modify flags)

---

```yaml
    depends_on:
      postgres:
        condition: service_healthy
```
**Explanation**: 
- Unleash waits for PostgreSQL to be fully ready before starting
- `service_healthy`: Specifically waits for health check to pass
- Prevents connection errors on startup
- Ensures database is accepting connections before Unleash tries to connect

---

```yaml
    networks:
      - unleash_network
```
**Explanation**: 
- Connects Unleash to the same network as PostgreSQL
- Allows the two containers to communicate
- Isolated from other Docker containers

---

### Networks and Volumes

```yaml
networks:
  unleash_network:
    driver: bridge
```
**Explanation**: 
- Defines the private network for our services
- `bridge`: Standard Docker network type
- Creates isolated network where services can communicate by name

---

```yaml
volumes:
  postgres_data:
```
**Explanation**: 
- Declares the named volume for PostgreSQL data
- Docker manages storage location on your computer
- Data persists across container restarts
- Located in Docker's data directory (varies by OS)

---

## 7. Setting Up Unleash Server

### Step-by-Step Installation

#### Step 1: Create Project Directory

```bash
mkdir unleash-demo
cd unleash-demo
```

**What this does**: Creates a new folder for your project and navigates into it.

---

#### Step 2: Create docker-compose.yml

Create a file named `docker-compose.yml` and paste the configuration explained in Section 6.

**Why**: This file tells Docker how to run Unleash and PostgreSQL containers.

---

#### Step 3: Start Unleash Server

```bash
docker-compose up -d
```

**Explanation**:
- `docker-compose`: Command to manage multi-container applications
- `up`: Starts the containers
- `-d`: Detached mode (runs in background)

**What happens**:
1. Docker downloads PostgreSQL and Unleash images (first time only)
2. Creates the unleash_network
3. Starts PostgreSQL container
4. Waits for PostgreSQL health check
5. Starts Unleash container
6. Unleash connects to PostgreSQL and initializes database

**Expected Output**:
```
Creating network "unleash_network"
Creating volume "postgres_data"
Pulling postgres...
Pulling unleash...
Creating postgres...done
Creating unleash...done
```

---

#### Step 4: Verify Containers Are Running

```bash
docker-compose ps
```

**Expected Output**:
```
NAME       STATUS        PORTS
postgres   Up (healthy)  5432/tcp
unleash    Up            0.0.0.0:4242->4242/tcp
```

**What to check**:
- Both containers should show "Up"
- PostgreSQL should show "(healthy)"
- Unleash should show port 4242 mapped

---

#### Step 5: Access Unleash Admin UI

Open your browser and go to: **http://localhost:4242**

**First Time Login**:
- Username: `admin`
- Password: `unleash4all`

**What you'll see**:
- Welcome screen
- Dashboard showing 0 feature flags
- Navigation menu (Features, Applications, Users, etc.)

---

#### Step 6: Change Admin Password

**Important Security Step**:
1. Click on "Admin" in top right
2. Select "Profile"
3. Change password from default
4. Save changes

---

### Verification Checklist

✅ Docker containers running
✅ Can access http://localhost:4242
✅ Can log in with admin credentials
✅ See Unleash dashboard
✅ Changed default password

---

## 8. React Application Setup

### Step 1: Create React App with Vite

```bash
npm create vite@latest unleash-task -- --template react
cd unleash-task
npm install
```

**Explanation**:
- `npm create vite@latest`: Uses Vite (fast React build tool)
- `unleash-task`: Your project name
- `--template react`: Use React template
- `npm install`: Installs all dependencies

---

### Step 2: Install Unleash Client SDK

```bash
npm install @unleash/proxy-client-react
```

**What this installs**:
- Unleash client library for React
- Provides hooks and components for feature flags
- Handles communication with Unleash server

---

### Step 3: Configure Vite (vite.config.js)

Create/edit `vite.config.js`:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true
  }
})
```

**Line-by-line**:
- `import { defineConfig }`: Import Vite configuration function
- `import react`: Import React plugin for Vite
- `plugins: [react()]`: Enable React support (JSX, Fast Refresh)
- `server.port: 5173`: Development server port
- `host: true`: Makes server accessible from network

---

### Step 4: Setup Unleash Provider (main.jsx)

Edit `src/main.jsx`:

```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import { FlagProvider } from '@unleash/proxy-client-react'
import App from './App.jsx'
import './index.css'

const config = {
  url: 'http://localhost:4242/api/frontend',
  clientKey: '*:development.unleash-insecure-api-token',
  refreshInterval: 15,
  appName: 'unleash-demo',
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <FlagProvider config={config}>
      <App />
    </FlagProvider>
  </React.StrictMode>,
)
```

**Line-by-line explanation**:

```javascript
import { FlagProvider } from '@unleash/proxy-client-react'
```
- Imports the main Unleash component
- `FlagProvider`: Wraps your app and provides feature flag access to all components

```javascript
const config = {
  url: 'http://localhost:4242/api/frontend',
```
- **url**: Unleash API endpoint
- `/api/frontend`: Frontend-specific API (optimized for browsers)
- Must match where your Unleash server is running

```javascript
  clientKey: '*:development.unleash-insecure-api-token',
```
- **clientKey**: Authentication token
- Must match the token from docker-compose.yml `INIT_CLIENT_API_TOKENS`
- This is a READ-ONLY token (can fetch flags, cannot modify)

```javascript
  refreshInterval: 15,
```
- **refreshInterval**: How often to check for flag updates (in seconds)
- 15 means every 15 seconds, your app checks if flags changed
- Lower = more real-time but more requests
- Higher = less traffic but slower updates

```javascript
  appName: 'unleash-demo',
```
- **appName**: Identifier for your application
- Shows up in Unleash dashboard under "Applications"
- Helps track which apps are using which flags

```javascript
<FlagProvider config={config}>
  <App />
</FlagProvider>
```
- Wraps your entire app with Unleash functionality
- All child components can now access feature flags
- Provider pattern (similar to React Context)

---

### Step 5: Create App Component (App.jsx)

Create `src/App.jsx`:

```javascript
import React from 'react'
import { useFlag } from '@unleash/proxy-client-react'
import './App.css'

function App() {
  // Check feature flag status
  const darkModeEnabled = useFlag('dark-mode')
  const betaFeaturesEnabled = useFlag('beta-features')
  const premiumEnabled = useFlag('premium-feature')
  const newUIEnabled = useFlag('new-ui-design')

  return (
    <div className={darkModeEnabled ? 'dark-theme' : 'light-theme'}>
      <header>
        <h1>Unleash Feature Flags Demo</h1>
      </header>

      <main>
        {/* Dark Mode Feature */}
        <section>
          <h2>Dark Mode</h2>
          <p>Status: {darkModeEnabled ? 'ON' : 'OFF'}</p>
          {darkModeEnabled && (
            <p>Enjoying the dark theme! Easy on the eyes.</p>
          )}
        </section>

        {/* Beta Features */}
        {betaFeaturesEnabled && (
          <section className="beta">
            <h2>Beta Features 🚀</h2>
            <ul>
              <li>AI Assistant</li>
              <li>Advanced Analytics</li>
              <li>Real-time Collaboration</li>
            </ul>
          </section>
        )}

        {/* Premium Features */}
        {premiumEnabled && (
          <section className="premium">
            <h2>Premium Access 💎</h2>
            <ul>
              <li>Unlimited exports</li>
              <li>Priority support</li>
              <li>Advanced customization</li>
            </ul>
          </section>
        )}

        {/* New UI */}
        {newUIEnabled && (
          <section>
            <h2>New Modern UI</h2>
            <p>You're seeing our redesigned interface!</p>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
```

**Hook-by-hook explanation**:

```javascript
const darkModeEnabled = useFlag('dark-mode')
```
- **useFlag**: React hook from Unleash
- Returns `true` or `false` based on flag status
- `'dark-mode'`: Must match flag name in Unleash dashboard
- Updates automatically when flag changes (every 15 seconds)

**Conditional rendering**:
```javascript
{betaFeaturesEnabled && (
  <section>...</section>
)}
```
- Only renders content if flag is enabled
- `&&`: Logical AND operator
- If `betaFeaturesEnabled` is true, show section
- If false, section doesn't render at all

---

### Step 6: Create Styles (App.css)

```css
.light-theme {
  background-color: #ffffff;
  color: #000000;
}

.dark-theme {
  background-color: #1a1a1a;
  color: #ffffff;
}

.beta {
  background-color: #4a5568;
  padding: 20px;
  border-radius: 8px;
}

.premium {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  border-radius: 8px;
  color: white;
}
```

---

### Step 7: Run Development Server

```bash
npm run dev
```

**What happens**:
1. Vite starts development server
2. Opens at http://localhost:5173
3. App connects to Unleash at http://localhost:4242
4. Fetches current feature flag status
5. Renders UI based on flags

---

## 9. Creating Feature Flags

### Creating Your First Flag: Dark Mode

#### Step 1: Access Unleash Dashboard

Open http://localhost:4242 in your browser

---

#### Step 2: Navigate to Feature Flags

Click "Features" in the sidebar → "New feature flag" button

---

#### Step 3: Fill in Flag Details

**Form Fields**:

**Name**: `dark-mode`
- **Why**: This must match exactly what you use in code (`useFlag('dark-mode')`)
- **Format**: Use kebab-case (lowercase with hyphens)
- **Best Practice**: Descriptive, clear naming

**Description**: `Toggle dark mode UI theme`
- **Why**: Helps team understand the flag's purpose
- **What to include**: What it does, why it exists

**Type**: Select "Release"
- **Release**: For gradual rollouts of new features
- **Experiment**: For A/B tests
- **Operational**: For system operations (maintenance mode)
- **Kill switch**: For emergency shutdowns
- **Permission**: For access control

---

#### Step 4: Enable the Flag

1. Click "Create feature flag"
2. You'll see the flag in "Development" environment
3. Toggle the switch to "ON"

**Environments**:
- **Development**: For local development
- **Production**: For live users (created separately)

---

#### Step 5: Create Additional Flags

Repeat for:
- `beta-features` (Type: Release)
- `premium-feature` (Type: Permission)
- `new-ui-design` (Type: Release)

---

### Understanding Flag States

**Enabled (ON)**:
- Green toggle switch
- `useFlag()` returns `true`
- Feature is visible to users

**Disabled (OFF)**:
- Gray toggle switch
- `useFlag()` returns `false`
- Feature is hidden

**Gradual Rollout** (Advanced):
- Percentage slider (0-100%)
- Example: 25% means 1 in 4 users see the feature
- Great for testing with small audience first

---

## 10. Implementation Examples

### Example 1: Simple Toggle

```javascript
const newFeatureEnabled = useFlag('new-feature')

return (
  <div>
    {newFeatureEnabled ? (
      <NewFeature />
    ) : (
      <OldFeature />
    )}
  </div>
)
```

**Use Case**: Switch between old and new implementations

---

### Example 2: Access Control

```javascript
const isPremiumUser = useFlag('premium-access')

return (
  <div>
    <button onClick={handleExport}>
      {isPremiumUser ? 'Unlimited Exports' : 'Export (3/3 remaining)'}
    </button>
    {!isPremiumUser && (
      <p>Upgrade to Premium for unlimited exports</p>
    )}
  </div>
)
```

**Use Case**: Lock features behind subscription

---

### Example 3: Multiple Flags

```javascript
const hasAI = useFlag('ai-assistant')
const hasAnalytics = useFlag('advanced-analytics')
const isPremium = useFlag('premium-access')

return (
  <div>
    {hasAI && <AIAssistant />}
    {hasAnalytics && isPremium && <AdvancedAnalytics />}
  </div>
)
```

**Use Case**: Complex feature combinations

---

### Example 4: Loading State

```javascript
import { useFlagsStatus } from '@unleash/proxy-client-react'

function App() {
  const { flagsReady } = useFlagsStatus()
  
  if (!flagsReady) {
    return <div>Loading features...</div>
  }
  
  return <MainApp />
}
```

**Use Case**: Wait for flags to load before rendering

---

## 11. Best Practices

### Naming Conventions

✅ **Good Names**:
- `dark-mode`
- `premium-features`
- `new-checkout-flow`
- `beta-ai-assistant`

❌ **Bad Names**:
- `feature1`
- `test`
- `newstuff`
- `flag_for_testing_the_new_thing_we_built`

**Rules**:
- Use kebab-case (hyphens)
- Be descriptive but concise
- Include context (e.g., `beta-`, `new-`, `premium-`)

---

### Flag Lifecycle

**1. Creation (Day 1)**
- Create flag in Unleash
- Add code with flag check
- Deploy with flag OFF

**2. Testing (Days 2-7)**
- Enable for internal team
- Test thoroughly
- Monitor for issues

**3. Gradual Rollout (Weeks 2-4)**
- Enable for 1% of users
- Monitor metrics
- Increase to 5%, 25%, 50%
- Watch for performance/error spikes

**4. Full Release (Week 5)**
- Enable for 100% of users
- Monitor for 1-2 weeks
- Verify stability

**5. Cleanup (Week 7)**
- Remove flag from code
- Keep feature permanently
- Delete flag from Unleash
- Deploy cleaned code

---

### Security Guidelines

**Development**:
- Simple passwords OK
- Insecure tokens acceptable
- localhost connections

**Production**:
- Strong unique passwords
- Secure API tokens
- HTTPS connections
- Environment variables for secrets
- Never commit tokens to Git

---

### Performance Tips

**1. Optimize Refresh Interval**
```javascript
refreshInterval: 60  // Check every minute instead of 15 seconds
```

**2. Use Flag Status Hook**
```javascript
const { flagsReady, flagsError } = useFlagsStatus()
```

**3. Avoid Too Many Flags**
- Each flag adds complexity
- Clean up old flags regularly
- Combine related flags when possible

---

## 12. Troubleshooting

### Common Issues

#### Issue 1: "Connection Refused" Error

**Symptom**: React app can't connect to Unleash

**Solutions**:
1. Check Unleash is running: `docker-compose ps`
2. Verify URL in config: `http://localhost:4242/api/frontend`
3. Check Docker containers: `docker-compose logs unleash`
4. Restart services: `docker-compose restart`

---

#### Issue 2: Flags Not Updating

**Symptom**: Changed flag in dashboard but app still shows old state

**Solutions**:
1. Wait for refresh interval (15 seconds by default)
2. Force refresh: Close and reopen browser
3. Check browser console for errors
4. Verify flag name matches exactly (case-sensitive)

---

#### Issue 3: "Invalid Token" Error

**Symptom**: 401/403 errors in browser console

**Solutions**:
1. Verify token in `main.jsx` matches docker-compose.yml
2. Token format: `*:development.unleash-insecure-api-token`
3. Check for typos or extra spaces
4. Restart Unleash: `docker-compose restart unleash`

---

#### Issue 4: PostgreSQL Not Starting

**Symptom**: Unleash container exits immediately

**Solutions**:
1. Check PostgreSQL health: `docker-compose ps`
2. View logs: `docker-compose logs postgres`
3. Delete volume and restart: 
   ```bash
   docker-compose down -v
   docker-compose up -d
   ```

---

#### Issue 5: Port Already in Use

**Symptom**: "Port 4242 is already allocated"

**Solutions**:
1. Find process using port: `lsof -i :4242` (Mac/Linux)
2. Kill process or change port in docker-compose.yml:
   ```yaml
   ports:
     - "4243:4242"  # Use 4243 on host instead
   ```
3. Update React config URL to match new port

---

### Debug Commands

**View all containers**:
```bash
docker ps -a
```

**View Unleash logs**:
```bash
docker-compose logs -f unleash
```

**View PostgreSQL logs**:
```bash
docker-compose logs -f postgres
```

**Restart everything**:
```bash
docker-compose down
docker-compose up -d
```

**Complete reset** (deletes all data):
```bash
docker-compose down -v
docker-compose up -d
```

---

## Conclusion

### What You've Learned

✅ What feature flags are and why they're important
✅ How Unleash architecture works
✅ Setting up Unleash server with Docker
✅ Integrating Unleash with React applications
✅ Creating and managing feature flags
✅ Best practices for feature flag implementation