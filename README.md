# 🚌 Smart School Bus Tracking System

A comprehensive full-stack web application for real-time school bus tracking, biometric student verification, and transportation safety management.

![School Bus Tracker](https://img.shields.io/badge/Status-Ready%20for%20Development-green)
![License](https://img.shields.io/badge/License-MIT-blue)

## 🌟 Features

### Real-Time Tracking
- Live GPS bus location tracking
- Route optimization and geofencing
- ETA predictions and route history

### Student Safety
- Biometric verification (fingerprint/facial recognition simulation)
- Automated attendance logging
- Boarding/alighting notifications

### Multi-Role Dashboard
- **Parents**: Track children, receive alerts, view attendance
- **Drivers**: Student verification, route navigation, communication
- **Administrators**: Fleet management, analytics, reporting

### Security & Notifications
- Secure authentication with JWT
- Real-time WebSocket updates
- SMS/Email alerts for emergencies and updates

## 🛠 Tech Stack

### Frontend
- **Next.js** - React framework
- **TailwindCSS** - Styling
- **Leaflet** - Maps
- **Axios** - API client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **WebSocket** - Real-time updates

### Deployment Ready
- Docker containerization
- Environment-based configuration
- Production security measures

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- MongoDB 6+
- npm or yarn

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/your-username/school-bus-tracking.git
   cd school-bus-tracking
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm run install:all
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp backend/.env.example backend/.env
   # Edit backend/.env with your configuration
   \`\`\`

4. **Initialize database**
   \`\`\`bash
   cd backend
   node create-users.js
   \`\`\`

5. **Start development servers**
   \`\`\`bash
   npm run dev
   \`\`\`

### Access Points
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 👥 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@school.edu | Admin123! |
| Parent | parent@family.com | Parent123! |
| Driver | driver@school.edu | Driver123! |

**⚠️ Important**: Change these passwords in production!

## 📁 Project Structure

\`\`\`
smart-school-bus-tracking/
├── frontend/                 # Next.js frontend application
│   ├── components/          # React components
│   ├── pages/              # Next.js pages
│   ├── styles/             # TailwindCSS styles
│   └── utils/              # Utility functions
├── backend/                 # Node.js backend API
│   ├── models/             # MongoDB models
│   ├── routes/             # Express routes
│   ├── middleware/         # Custom middleware
│   └── config/             # Configuration files
├── database/               # Database scripts
└── deployment/             # Docker & deployment configs
\`\`\`

## 🎯 Key Features Detail

### For Parents
- Real-time bus location tracking
- Student boarding/alighting notifications
- Attendance history and reports
- Emergency alert system

### For Drivers
- Biometric student verification
- Optimized route navigation
- Real-time communication with parents/admin
- Performance analytics

### For Administrators
- Fleet management dashboard
- Route optimization and planning
- Comprehensive reporting
- System analytics and monitoring

## 🔒 Security Features

- Password hashing with bcrypt
- JWT authentication
- Rate limiting
- Input validation and sanitization
- CORS protection
- Security headers
- XSS protection

## 🐳 Docker Deployment

\`\`\`bash
# Using Docker Compose
cd deployment
docker-compose up -d
\`\`\`

## 📊 API Documentation

The backend provides a RESTful API:

\`\`\`http
GET    /api/health          # Health check
POST   /api/auth/login      # User authentication
GET    /api/buses           # Get all buses
POST   /api/buses/:id/location  # Update bus location
POST   /api/students/:id/verify-biometric  # Biometric verification
\`\`\`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review existing issues

## 🙏 Acknowledgments

- Icons from [Heroicons](https://heroicons.com/)
- Maps by [Leaflet](https://leafletjs.com/)
- UI components with [TailwindCSS](https://tailwindcss.com/)
