# CampusBite 🍔⚡
> **Smart Campus Food Court Pre-Ordering & Real-Time Kitchen Display System (KDS)**

CampusBite is a high-performance web application designed for university food courts to eliminate waiting lines, streamline order prep workflows, and give students real-time visibility into kitchen queues and pickup tokens.

---

## 🌟 Key Features

### 🎓 Student Portal & Pre-Ordering
- **Explore Food Court Stalls:** Browse menus across 10 campus eateries (Butty's, Subway, Evergreen, Dominos, etc.) with live wait-time estimates and crowd meters.
- **Live Pickup Token Tracking:** High-contrast digital token badge (e.g. `#101`) displaying live step-by-step order lifecycle:
  1. **Placed** (Order registered)
  2. **Confirmed** (Vendor acknowledged & ETA provided)
  3. **Cooking** (In kitchen preparation)
  4. **Ready for Pickup** (Chime alert & pickup prompt)
- **Audio Chime Alerts:** Integrated browser audio notifications when your order is marked ready for collection.
- **Profile & Meal Card:** Student identification, customizable avatar badges, dark/light theme switching, and campus meal card balance.
- **Rupee Pricing (₹):** Standardized currency support for all campus stalls.

### 👨‍🍳 Vendor Kitchen Display System (KDS)
- **Independent Stall Management:** Dedicated vendor view allowing kitchen staff to handle incoming tickets for their specific stall.
- **Kanban-Style Queue Management:** One-click order state transitions (`New` → `Preparing` → `Ready` → `Completed`).
- **Real-Time Cross-Tab Sync:** Instant synchronization between student orders and vendor kitchen displays using `BroadcastChannel` and `localStorage`.
- **Multi-Session Isolation:** Vendor and Student sessions operate independently across separate browser tabs without overwriting each other.

---

## 🛠️ Tech Stack

- **Frontend:** [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **State & Sync:** React Context API + Custom `syncManager` (BroadcastChannel & LocalStorage)
- **Sound Effects:** Web Audio API procedural synthesis

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` or `pnpm`

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ELITECROWN/campusbite.git
   cd campusbite
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```

4. **Open in your browser:**
   - **Student Portal:** [http://localhost:5173/student](http://localhost:5173/student)
   - **Vendor KDS Portal:** [http://localhost:5173/vendor](http://localhost:5173/vendor)

---

## 📦 Building for Production

To create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
