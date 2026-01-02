# Shop Floor Lite

[![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

A robust, offline-first React Native (Expo) application designed for manufacturing environments. It allows Operators to manage machines and log downtime, while Supervisors can monitor alerts and KPIs. Built with modern technologies for reliability in industrial settings with poor connectivity.

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Setup & Run](#-setup--run)
- [Offline & Sync Strategy](#-offline--sync-strategy)
- [KPI Logic](#-kpi-logic)
- [Architecture Decisions](#-architecture-decisions)
- [Testing the Prototype](#-testing-the-prototype)
- [Folder Structure](#-folder-structure)
- [Contributing](#-contributing)
- [License](#-license)

## 🚀 Features

- **Offline-First Architecture**: All data is persisted locally and synced when online.
- **Role-Based Access**:
  - **Operators**: View machines, log downtime with photos, complete maintenance checklists.
  - **Supervisors**: View dashboards, KPIs, and manage alerts.
- **Machine Dashboard**: Real-time (simulated) status of shop floor assets.
- **Downtime Tracking**: Nested reason codes and photo capture (compressed).
- **Maintenance Checklists**: Digital checklists to replace paper forms.
- **Alert Management**: Critical issue tracking and acknowledgement.
- **Responsive Design**: Optimized for mobile devices in industrial environments.

## 🛠 Tech Stack

- **Framework**: React Native (Expo SDK 50+)
- **Language**: TypeScript
- **Styling**: NativeWind (Tailwind CSS v3)
- **State Management**: Zustand (Persisted via AsyncStorage)
- **Navigation**: Expo Router (File-based)
- **Offline Sync**: Custom Queue + NetInfo
- **Image Handling**: Expo Image Picker + Manipulator (Compression)
- **Icons**: FontAwesome via @expo/vector-icons
- **Storage**: AsyncStorage for persistence
- **Network Detection**: @react-native-community/netinfo

## 🏃‍♂️ Setup & Run

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- Android Studio (for Android emulator) or Xcode (for iOS simulator)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/shop-floor-lite.git
   cd shop-floor-lite
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npx expo start
   ```

4. **Run on Device/Emulator**:
   - **Android**: Press `a` for Android Emulator or scan QR code with Expo Go app
   - **iOS**: Press `i` for iOS Simulator (macOS only)
   - **Web**: Press `w` for web browser (limited functionality)

### Build for Production

```bash
# Build for Android APK
npx expo build:android

# Build for iOS
npx expo build:ios
```

## � Offline & Sync Strategy

Shop Floor Lite implements an **offline-first architecture** to ensure reliability in manufacturing environments where network connectivity can be intermittent or unreliable.

### How It Works

1. **Optimistic UI Updates**: When a user performs an action (e.g., logging downtime), the UI updates immediately to provide instant feedback, regardless of network status.

2. **Command Queue**: All actions are stored in a persistent queue using AsyncStorage. Each queue item contains:
   - Action type (e.g., "LOG_DOWNTIME")
   - Payload data
   - Timestamp
   - Retry count

3. **Network Monitoring**: The `SyncIndicator` component uses `@react-native-community/netinfo` to monitor connectivity status.

4. **Background Sync**: When connectivity is restored:
   - The app automatically processes queued items
   - Failed syncs are retried with exponential backoff
   - Successful syncs remove items from the queue
   - Users receive visual feedback through the sync indicator

5. **Conflict Resolution**: For this prototype, we use a "last-write-wins" strategy. In production, this would be enhanced with conflict detection and user resolution.

### Benefits

- **Zero Downtime**: App functions fully offline
- **Data Integrity**: No data loss during network outages
- **User Experience**: Immediate feedback without waiting for network
- **Scalability**: Queue can handle large volumes of offline actions

## 🏗 Architecture Decisions

### State Management
- **Zustand**: Chosen for its simplicity, TypeScript support, and built-in persistence
- **AuthStore**: Manages user session and role-based permissions
- **MachineStore**: Handles machine data and local state updates
- **SyncStore**: Manages the offline action queue and sync status

### Navigation
- **Expo Router**: File-based routing for intuitive screen organization
- **Role-Based Routing**: Tabs are conditionally shown based on user role

### Data Persistence
- **AsyncStorage**: Used for all local data persistence
- **Zustand Persist**: Automatic state hydration on app restart
- **Mock Data**: Static machine data seeded from constants for demo purposes

### UI/UX Design
- **NativeWind**: Tailwind CSS for consistent, maintainable styling
- **Industrial Color Scheme**: Dark theme optimized for factory environments
- **Mobile-First**: Designed specifically for handheld devices used on the shop floor

## 📊 KPI Logic

The reports screen displays key performance indicators (KPIs) that are critical for manufacturing operations management. These metrics were chosen based on industry standards and their direct impact on operational efficiency and productivity.

### Utilization Rate
**Formula**: `(Running Machines / Total Machines) × 100`

**Why this metric?**
- **Overall Efficiency**: Measures the percentage of time equipment is actively producing value
- **Capacity Planning**: Helps identify bottlenecks and underutilized resources
- **Cost Optimization**: Higher utilization typically correlates with better ROI on equipment investments
- **Industry Standard**: Widely used in manufacturing KPIs (OEE - Overall Equipment Effectiveness)

### Downtime Duration
**Current Implementation**: Simulated 45 minutes (would be calculated from actual downtime logs in production)

**Why this metric?**
- **Lost Production Tracking**: Quantifies the impact of unplanned stops on output
- **Root Cause Analysis**: Enables identification of recurring issues (e.g., "Top: Tooling" indicates tooling problems are the biggest contributor)
- **Maintenance Planning**: Helps prioritize preventive maintenance based on downtime patterns
- **Financial Impact**: Direct correlation to revenue loss during downtime periods

### Machine Status Overview
**Display**: Real-time status of all machines (RUN, IDLE, OFF)

**Why this metric?**
- **Operational Visibility**: Provides immediate awareness of shop floor status
- **Quick Issue Detection**: Allows supervisors to spot problems at a glance
- **Workload Balancing**: Helps distribute work across available machines
- **Historical Trending**: Status changes over time can reveal patterns and improvement opportunities

### Future KPI Enhancements
- **Mean Time Between Failures (MTBF)**
- **Mean Time To Repair (MTTR)**
- **Overall Equipment Effectiveness (OEE)**
- **Quality Metrics** (defect rates, scrap percentages)

## 🧪 Testing the Prototype

1. **Login**: Enter any email (e.g., `test@demo.com`).
2. **Select Role**: Choose **Operator** to use machine actions, or **Supervisor** to see Reports.
3. **Offline Test**:
   - Enable **Airplane Mode** on your device.
   - Go to a Machine -> Log Downtime -> Submit.
   - Notice the "Offline Mode" badge and "1 Pending" item.
   - Disable Airplane Mode.
   - Watch the badge change to "Syncing..." and then disappear as the queue clears.

## 📂 Folder Structure
```
src/
├── app/            # Expo Router screens (Pages)
│   ├── (tabs)/     # Tab-based navigation screens
│   ├── machine/    # Machine detail screens
│   └── index.tsx   # Login screen
├── components/     # Reusable UI components
├── constants/      # Static data (Machines, Reasons)
├── services/       # Business logic (Sync, Storage, Network)
├── store/          # Global State (Zustand stores)
├── types/          # TypeScript Interfaces
└── utils/          # Helper functions
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use meaningful commit messages
- Test offline functionality thoroughly
- Maintain consistent code style with existing codebase

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Repository**: [GitHub Link](https://github.com/your-username/shop-floor-lite)

For questions or support, please open an issue on GitHub.
