# GasRush - Technical Specification

## Architecture Overview
- **Framework**: React + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **Routing**: React Router (HashRouter for static deployment)
- **State**: React Context for global app state (auth, orders, current flow)
- **Maps**: Leaflet (react-leaflet) for real interactive maps
- **Icons**: Lucide React

## Screens (16 Total + 1 Login)

### Login Flow (1 screen)
| Screen | Route | Description |
|--------|-------|-------------|
| Welcome/Login | `/` | Role selection (Individual, Rider, Admin) + login form |

### Customer Flow (6 screens) - `userType: 'individual'`
| Screen | Route | Bottom Nav |
|--------|-------|------------|
| Home | `/home` | Home (active) |
| Order Setup | `/order-setup` | None (back nav) |
| Order Review | `/order-review` | None (back nav) |
| My Orders | `/orders` | Orders (active) |
| Live Tracking | `/track/:orderId` | Track (active) |
| Profile | `/profile` | Profile (active) |

### Rider Flow (4 screens) - `userType: 'rider'`
| Screen | Route | Bottom Nav |
|--------|-------|------------|
| My Jobs | `/rider/jobs` | Jobs (active) |
| Job Detail | `/rider/job/:id` | None (back nav) |
| Log Tag | `/rider/log-tag` | None (back nav) |
| Order Complete | `/rider/complete/:id` | None (back nav) |

### Admin Flow (5 screens) - `userType: 'admin'`
| Screen | Route | Sidebar |
|--------|-------|---------|
| Dashboard | `/admin` | Dashboard (active) |
| Live Orders | `/admin/orders` | Live Orders (active) |
| Pricing | `/admin/pricing` | Inventory (active) |
| Fleet | `/admin/fleet` | Fleet Manager (active) |
| Audit Log | `/admin/audit` | Inventory (active) |

## Component Inventory

### Layout Components
- `MobileLayout` - Phone-sized container centered on desktop, full-width on mobile
- `BottomNav` - Customer/Rider floating pill nav (Home, Orders, Track, Profile)
- `AdminLayout` - Desktop layout with fixed left sidebar + main content
- `AppHeader` - GasRush logo + back button + notification bell + user icon

### Shared Components
- `GasRushButton` - Primary black button with chevron icon
- `Card` - shadcn Card with custom styling
- `Input` - shadcn Input with icon prefix support
- `Avatar` - shadcn Avatar for user/rider images
- `Badge` - Status badges (Completed, Active, In Progress, etc.)
- `Toggle` - shadcn Switch for push notifications
- `MapView` - Leaflet map wrapper component

### Customer Components
- `ActiveOrderCard` - Active delivery status card with truck image
- `CylinderCard` - Quick order gas cylinder product card
- `OrderHistoryCard` - Past order with rating/reorder
- `ActiveOrderTrackingCard` - Live tracking embedded in orders list
- `TimelineStepper` - Vertical timeline for tracking
- `RiderInfoCard` - Rider profile with call/chat buttons
- `SliderInput` - Custom range slider for fuel amount
- `AddressCard` - Delivery address with map preview

### Rider Components
- `ShiftStatusCard` - Active shift summary
- `JobCard` - Job listing with map/distance/weight info
- `OrderDetailCard` - Customer + order info in job detail
- `EarningsCard` - Total earnings breakdown
- `Keypad` - Numeric keypad for cylinder tag entry
- `TagDisplay` - 6-digit tag code display boxes
- `QRScannerView` - Simulated camera viewfinder

### Admin Components
- `KPICard` - Stat card with icon and sparkline
- `OrderTable` - Data table with status badges
- `PricingCard` - Cylinder pricing config card
- `PricingEditForm` - Inline pricing edit form
- `FleetTable` - Rider list with status/deliveries
- `AuditTable` - Tag history log table
- `FleetPulseCard` - Fleet capacity status card
- `MiniMap` - Small map for dashboard/fleet view

## State Management (React Context)

```typescript
interface AppState {
  userType: 'individual' | 'rider' | 'admin' | null;
  currentUser: User | null;
  orders: Order[];
  jobs: Job[];
  riders: Rider[];
  auditLogs: AuditLog[];
  selectedOrderId: string | null;
  selectedJobId: string | null;
}
```

### Actions
- `login(userType)` - Set user type and navigate to appropriate home
- `logout()` - Clear state and return to login
- `selectOrder(id)` - Set active order for tracking/review
- `placeOrder(order)` - Add new order
- `updateOrderStatus(id, status)` - Update order status
- `verifyTag(tagId)` - Verify cylinder tag
- `completeDelivery(jobId)` - Mark job as complete

## Dependencies
```json
{
  "react-router-dom": "^6.21",
  "react-leaflet": "^4.2",
  "leaflet": "^1.9",
  "lucide-react": "latest",
  "@radix-ui/*": "via shadcn"
}
```

## Key Implementation Notes
- All maps use real Leaflet tiles (OpenStreetMap)
- No API integration - all data is mock/static
- All buttons/links are interactive and navigate
- Admin layout uses desktop full-width with sidebar
- Customer/Rider use mobile-centered layout
- Role selection on login determines which flow renders
- Protected routes redirect to login if no userType

## Asset Generation Plan
1. Truck image for active order card
2. Gas cylinder images (3 sizes) for quick order
3. User/rider avatar photos (4 different people)
4. Cylinder tag QR image for scanner view
