# Device Tracking Dashboard

A simple internal dashboard for tracking company devices, assignments, and repair status.

Built as part of a technical test for an IT Staff position.

---

## Overview

This application helps manage company devices through a simple and responsive dashboard interface.

Users can:

- Add new devices
- Edit existing devices
- Delete devices
- Update device information and status
- Search and filter devices
- Export device data to CSV
- Track device statistics through dashboard cards

All data is stored locally using LocalStorage.

---

## Live Demo

https://device-tracking-dashboard.vercel.app/

## Repository

https://github.com/HerdianBay/device-tracking-dashboard

## Features

### Device Management

- Create new devices
- Edit device information
- Delete devices
- Update device status
- View all devices

### Dashboard Statistics

- Total Devices
- Assigned Devices
- Unassigned Devices
- Devices In Repair

### Search & Filter

- Search by:
  - Device Name
  - Device Type
  - Assigned Employee

- Filter by status:
  - Active
  - Borrowed
  - In Repair
  - Unassigned

### Export CSV

- Export filtered device data
- Download as CSV file

### Responsive Design

- Mobile friendly
- Tablet friendly
- Desktop friendly

## Device Status

| Status     | Description                             |
| ---------- | --------------------------------------- |
| Active     | Device is currently assigned and in use |
| Borrowed   | Device is temporarily borrowed          |
| In Repair  | Device is under maintenance or repair   |
| Unassigned | Device is available and not assigned    |

---

## Tech Stack

### Frontend

- React
- TypeScript
- Vite

### Styling

- Tailwind CSS
- shadcn/ui

### Icons

- Lucide React

### Storage

- Browser LocalStorage

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/device-tracking-dashboard.git
```

Navigate to the project:

```bash
cd device-tracking-dashboard
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

---

## Project Structure

```text
src
│
├── components
│   ├── dashboard
│   ├── devices
│   ├── filters
│   └── ui
│
├── data
│   └── initialDevices.ts
│
├── helper
│   ├── exportDevicesToCSV.ts
│   └── uihelper.ts
│
├── hooks
│   └── useLocalStorage.ts
│
├── lib
│   └── utils.ts
│
├── styles
│   └── global.css
│
├── types
│   └── device.css
│
├── main.tsx
│
└── App.tsx
```

---

## Future Improvements

- Device history/logs
- Supabase integration
- Authentication
- Role-based access control
- Advanced filtering
- Pagination

---

## Author

Mohammad Herdian Bayu Pratama

Technical Test Assessment – IT Staff Position
