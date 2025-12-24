# ∞ Infinity Bottle

A full-stack bourbon tracking application for managing your "infinity bottle" - a continuous blend created by adding small pours from different bourbon bottles over time.

![Tech Stack](https://img.shields.io/badge/Stack-PostgreSQL%20%7C%20Express%20%7C%20React%20%7C%20Node.js-blue)
![Status](https://img.shields.io/badge/Status-Ready%20to%20Run-green)

---

## 📖 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Quick Start](#quick-start)
- [Documentation](#documentation)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

The Infinity Bottle app helps bourbon enthusiasts track their ever-evolving blend by:
- Logging each bourbon added to the infinity bottle
- Visualizing the current blend composition
- Tracking statistics across all additions
- Maintaining a complete history of the bottle's evolution

**What is an Infinity Bottle?**
An infinity bottle is a single bottle where you continuously add small pours from different bourbons, creating a unique blend that evolves over time. This app makes it easy to remember what went into your blend!

---

## ✨ Features

### Current Features

- **Visual Bottle Representation**: See your bottle fill up as you add bourbon
- **Blend Composition**: View percentage breakdown of each bourbon in your blend
- **Complete History**: Track every bottle added with full details
- **Statistics Dashboard**: Monitor totals, averages, and diversity
- **Manual Entry**: Add bottles with detailed information
- **Label Scanning**: Upload bottle images (demo feature)
- **Real-time Updates**: See changes instantly across all views

### Tracked Information

For each bourbon added:
- Name and distillery
- Proof (alcohol content)
- Age statement
- Volume added (ml)
- Personal tasting notes
- Date added

---

## 🚀 Quick Start

### Prerequisites

- Node.js v14+ installed
- PostgreSQL v12+ installed and running
- Terminal access

### Installation

**1. Clone or navigate to the repository:**
```bash
cd /home/raybeaver/Documents/Texineer/infinity-whiskey
```

**2. Set up the database:**
```bash
sudo -u postgres psql
```

Run these SQL commands:
```sql
CREATE USER raybeaver WITH PASSWORD 'infinity2024';
CREATE DATABASE infinity_bottle OWNER raybeaver;
\c infinity_bottle
```

Then run the SQL from `database-setup.sql`:
```bash
sudo -u postgres psql -d infinity_bottle -f database-setup.sql
```

**3. Start the backend:**
```bash
cd backend
npm run dev
```

Backend will start on http://localhost:3001

**4. Start the frontend (in a new terminal):**
```bash
cd frontend
npm start
```

Frontend will open at http://localhost:3000

**5. Access the application:**

Open your browser to **http://localhost:3000**

---

## 📚 Documentation

This project includes comprehensive documentation:

| Document | Purpose | Audience |
|----------|---------|----------|
| **[USER-GUIDE.md](USER-GUIDE.md)** | How to use the application | End users |
| **[DEVELOPMENT.md](DEVELOPMENT.md)** | Development guide and API docs | Developers |
| **[DATABASE-SETUP.md](DATABASE-SETUP.md)** | Database configuration | Setup/DevOps |
| **[SETUP-GUIDE.md](SETUP-GUIDE.md)** | Original deployment guide | All users |
| **[CLAUDE.md](CLAUDE.md)** | AI assistant guidance | Claude Code |

---

## 🛠️ Tech Stack

### Backend
- **Node.js**: Runtime environment
- **Express**: Web framework
- **PostgreSQL**: Relational database
- **pg**: PostgreSQL client for Node.js
- **CORS**: Cross-origin resource sharing
- **dotenv**: Environment variable management

### Frontend
- **React**: UI library
- **Axios**: HTTP client
- **Custom SVG Components**: No external icon dependencies
- **CSS3**: Styling with gradients and animations

### Development
- **Nodemon**: Auto-restart for backend
- **Create React App**: React development environment

---

## 📁 Project Structure

```
infinity-whiskey/
├── backend/                    # Express API server
│   ├── server.js              # Main server file
│   ├── .env                   # Environment variables (git-ignored)
│   ├── package.json           # Backend dependencies
│   └── node_modules/
│
├── frontend/                   # React application
│   ├── src/
│   │   ├── App.js             # Main React component
│   │   └── App.css            # Application styling
│   ├── public/
│   ├── .env                   # Frontend config (git-ignored)
│   ├── package.json           # Frontend dependencies
│   └── node_modules/
│
├── database-setup.sql          # Database schema
├── setup-database.sh           # Automated DB setup
├── quick-db-setup.sh           # Quick DB setup script
│
├── USER-GUIDE.md              # User documentation
├── DEVELOPMENT.md             # Developer documentation
├── DATABASE-SETUP.md          # Database setup guide
├── SETUP-GUIDE.md             # Original setup guide
├── CLAUDE.md                  # Claude Code guidance
└── README.md                  # This file
```

---

## 🖼️ Screenshots

### Bottle View
The main screen shows your infinity bottle with:
- Visual liquid level indicator
- Total volume in ml
- Blend composition percentage bar
- Real-time updates

### History View
Complete list of all bottles added:
- Bourbon details (name, distillery, proof, age)
- Volume and notes
- Date added
- Remove functionality

### Stats View
Dashboard showing:
- Total bottles count
- Total volume
- Average proof
- Unique distilleries

---

## 🔧 Configuration

### Backend Configuration (backend/.env)
```env
DB_USER=raybeaver
DB_HOST=localhost
DB_NAME=infinity_bottle
DB_PASSWORD=infinity2024
DB_PORT=5432
PORT=3001
```

### Frontend Configuration (frontend/.env)
```env
REACT_APP_API_URL=http://localhost:3001/api
```

---

## 🧪 Testing the API

Once servers are running, test with curl:

```bash
# Health check
curl http://localhost:3001/api/health

# Get all bottles
curl http://localhost:3001/api/bottles

# Get statistics
curl http://localhost:3001/api/stats

# Add a bottle
curl -X POST http://localhost:3001/api/bottles \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Eagle Rare",
    "distillery": "Buffalo Trace Distillery",
    "proof": "90",
    "age": "10 years",
    "volume": 60,
    "notes": "Rich and complex"
  }'
```

---

## 🗄️ Database Schema

```sql
CREATE TABLE bottles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    distillery VARCHAR(255),
    proof VARCHAR(50),
    age VARCHAR(100),
    volume DECIMAL(10, 2) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_bottles_created_at ON bottles(created_at DESC);
CREATE INDEX idx_bottles_name ON bottles(name);
```

---

## 🚦 Current Status

✅ **Backend**: Fully functional API server
✅ **Frontend**: Complete React application
✅ **Database**: PostgreSQL with sample data
✅ **Documentation**: Comprehensive guides
✅ **Ready to Use**: All systems operational

---

## 🛣️ Roadmap

### Planned Features
- [ ] Real AI-powered label scanning with OCR
- [ ] Export data to CSV/PDF
- [ ] Flavor profile visualization
- [ ] Rating system for bottles
- [ ] Recommendation engine
- [ ] User authentication
- [ ] Mobile app version
- [ ] Backup and restore functionality
- [ ] Image upload for bottle labels
- [ ] Social sharing features

---

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome!

To contribute:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## 📝 Development Notes

- Backend runs on port **3001**
- Frontend runs on port **3000**
- Database credentials are in `.env` files (git-ignored)
- Sample data includes 3 bottles (Buffalo Trace, Maker's Mark, Woodford Reserve)
- Camera scan feature is currently a mock/demo implementation

---

## 🔒 Security Notes

- All database queries use parameterized statements to prevent SQL injection
- CORS is configured for local development (localhost:3000)
- Environment variables should never be committed to version control
- Default password should be changed for production use

---

## 🐛 Troubleshooting

### Backend won't start
- Check PostgreSQL is running: `pg_isready`
- Verify database credentials in `backend/.env`
- Ensure port 3001 is available

### Frontend won't connect
- Verify backend is running on port 3001
- Check `frontend/.env` has correct API URL
- Look for CORS errors in browser console

### Database connection fails
- Confirm database exists: `psql -l | grep infinity_bottle`
- Check user permissions
- Verify password in `backend/.env`

See [DEVELOPMENT.md](DEVELOPMENT.md) for detailed troubleshooting.

---

## 📄 License

This project is open source and available for personal use.

---

## 🥃 Acknowledgments

Built for bourbon enthusiasts who love to experiment and track their blends!

**Remember:** Track responsibly, drink responsibly.

---

**Ready to start tracking your infinity bottle? Follow the [Quick Start](#quick-start) guide above!**

For detailed usage instructions, see [USER-GUIDE.md](USER-GUIDE.md)

For development information, see [DEVELOPMENT.md](DEVELOPMENT.md)
