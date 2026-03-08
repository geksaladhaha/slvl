# Project Structure

This Leave Management System has been restructured to support separate mobile and admin applications.

## Directory Structure

```
leave-management-system/
├── mobile/              # Employee mobile app (PWA)
│   ├── index.html
│   ├── app.js
│   ├── style.css
│   └── manifest.json
├── admin/               # Admin dashboard
│   ├── index.html
│   ├── app.js
│   └── style.css
├── backend/             # Node.js/Express API server
│   └── server.js
├── database/            # Database schema
│   └── schema.sql
└── frontend/            # Legacy frontend (deprecated)
```

## Application URLs

### Local Access (on host computer)
- Root: http://localhost:3000
- Mobile App: http://localhost:3000/mobile
- Admin Dashboard: http://localhost:3000/admin

### Network Access (from other devices)
Replace `[YOUR_IP]` with your computer's IP address (find using `ipconfig`):
- Mobile App: http://[YOUR_IP]:3000/mobile
- Admin Dashboard: http://[YOUR_IP]:3000/admin

Example: http://192.168.1.100:3000/mobile

## Server Configuration

The server is configured to:
- Listen on **0.0.0.0** (all network interfaces) instead of just localhost
- Serve the mobile app from `/mobile` route
- Serve the admin dashboard from `/admin` route
- Provide API endpoints at `/api/*`

## Starting the Server

```bash
npm start
```

The server will display:
- Server URL
- Mobile app URL
- Admin dashboard URL
- Instructions for network access

## Requirements Met

✅ Separate directories for mobile app and admin dashboard
✅ Backend serves both apps from different routes
✅ Server listens on all network interfaces (0.0.0.0)
✅ Requirements: 11.1, 11.2, 11.3
