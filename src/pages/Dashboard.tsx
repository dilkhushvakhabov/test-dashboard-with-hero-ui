import { useState } from "react";
import {
  Card,
  CardHeader,
  CardBody,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  Avatar,
  Button,
  Input,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Badge,
  Divider,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  useDisclosure,
} from "@heroui/react";
import { motion } from "framer-motion";

// ━━ Types ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

type LoadStatus = "Posted" | "Booked" | "In Transit" | "Delivered" | "Cancelled";

// ━━ Data ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const navItems = [
  { name: "Dashboard", icon: "dashboard", section: "main", badge: null },
  { name: "Load Board", icon: "loads", section: "main", badge: "47" },
  { name: "Customers", icon: "customers", section: "main", badge: null },
  { name: "Carriers", icon: "carriers", section: "main", badge: null },
  { name: "Dispatch", icon: "dispatch", section: "main", badge: "5" },
  { name: "Tracking", icon: "tracking", section: "main", badge: null },
  { name: "Invoices", icon: "invoices", section: "main", badge: "12" },
  { name: "Reports", icon: "reports", section: "main", badge: null },
  { name: "Settings", icon: "settings", section: "system", badge: null },
];

const statsData = [
  { label: "Active Loads", value: "47", sub: "+5 today", up: true, accent: "primary" },
  { label: "Monthly Revenue", value: "$128,450", sub: "+18.3%", up: true, accent: "success" },
  { label: "On-Time Rate", value: "94.2%", sub: "+2.1%", up: true, accent: "secondary" },
  { label: "Active Carriers", value: "156", sub: "12 available", up: true, accent: "warning" },
];

const loadsData: {
  id: string;
  origin: string;
  dest: string;
  customer: string;
  carrier: string;
  rate: string;
  status: LoadStatus;
  equipment: string;
}[] = [
  { id: "LD-2847", origin: "Chicago, IL", dest: "Dallas, TX", customer: "Amazon Logistics", carrier: "Swift Transport", rate: "$2,450", status: "In Transit", equipment: "Dry Van" },
  { id: "LD-2846", origin: "Atlanta, GA", dest: "Miami, FL", customer: "Walmart Supply", carrier: "JB Hunt", rate: "$1,890", status: "Delivered", equipment: "Reefer" },
  { id: "LD-2845", origin: "Los Angeles, CA", dest: "Phoenix, AZ", customer: "Target Corp", carrier: "Unassigned", rate: "$1,200", status: "Posted", equipment: "Flatbed" },
  { id: "LD-2844", origin: "New York, NY", dest: "Boston, MA", customer: "FedEx Freight", carrier: "Werner Ent.", rate: "$980", status: "Booked", equipment: "Dry Van" },
  { id: "LD-2843", origin: "Seattle, WA", dest: "Portland, OR", customer: "Costco Wholesale", carrier: "Schneider", rate: "$750", status: "In Transit", equipment: "Reefer" },
  { id: "LD-2842", origin: "Denver, CO", dest: "Kansas City, MO", customer: "Home Depot", carrier: "—", rate: "$1,650", status: "Cancelled", equipment: "Step Deck" },
];

const activitiesData = [
  { user: "Mike Chen", action: "dispatched load LD-2847 to Swift Transport", time: "5m ago", initials: "MC", type: "dispatch" as const },
  { user: "Sarah Kim", action: "created new load LD-2848 for Amazon", time: "12m ago", initials: "SK", type: "load" as const },
  { user: "Tom Wilson", action: "confirmed delivery for LD-2846", time: "28m ago", initials: "TW", type: "delivery" as const },
  { user: "Lisa Park", action: "added carrier Heartland Express", time: "1h ago", initials: "LP", type: "carrier" as const },
  { user: "James Lee", action: "generated invoice #INV-1204", time: "2h ago", initials: "JL", type: "invoice" as const },
];

const allActivitiesData = [
  ...activitiesData,
  { user: "Anna Davis", action: "updated rate for lane CHI→DAL to $2,500", time: "3h ago", initials: "AD", type: "rate" as const },
  { user: "Robert Kim", action: "assigned carrier Werner to load LD-2844", time: "3h ago", initials: "RK", type: "dispatch" as const },
  { user: "Mike Chen", action: "marked load LD-2842 as cancelled", time: "4h ago", initials: "MC", type: "cancel" as const },
  { user: "Sarah Kim", action: "added new customer Home Depot", time: "4h ago", initials: "SK", type: "customer" as const },
  { user: "Tom Wilson", action: "uploaded BOL for load LD-2839", time: "5h ago", initials: "TW", type: "document" as const },
  { user: "Lisa Park", action: "created new load LD-2845 for Target Corp", time: "5h ago", initials: "LP", type: "load" as const },
  { user: "James Lee", action: "sent payment of $1,890 to JB Hunt", time: "6h ago", initials: "JL", type: "payment" as const },
  { user: "Anna Davis", action: "dispatched load LD-2843 to Schneider", time: "6h ago", initials: "AD", type: "dispatch" as const },
  { user: "Robert Kim", action: "confirmed delivery for LD-2838", time: "7h ago", initials: "RK", type: "delivery" as const },
  { user: "Mike Chen", action: "updated ETA for load LD-2847 to Mar 6", time: "8h ago", initials: "MC", type: "update" as const },
  { user: "Sarah Kim", action: "generated invoice #INV-1203 for Walmart", time: "9h ago", initials: "SK", type: "invoice" as const },
  { user: "Tom Wilson", action: "added carrier XPO Logistics to network", time: "10h ago", initials: "TW", type: "carrier" as const },
  { user: "Lisa Park", action: "created new load LD-2840 for FedEx", time: "11h ago", initials: "LP", type: "load" as const },
  { user: "James Lee", action: "resolved dispute on load LD-2835", time: "12h ago", initials: "JL", type: "update" as const },
  { user: "Anna Davis", action: "updated carrier rating for Swift Transport", time: "Yesterday", initials: "AD", type: "carrier" as const },
];

const upcomingData = [
  { id: "LD-2847", route: "Chicago → Dallas", carrier: "Swift Transport", eta: "6h 30m", onTime: true },
  { id: "LD-2843", route: "Seattle → Portland", carrier: "Schneider", eta: "2h 15m", onTime: true },
  { id: "LD-2841", route: "Houston → Austin", carrier: "XPO Logistics", eta: "45m", onTime: false },
];

const topCustomers = [
  { name: "Amazon Logistics", loads: 34, revenue: "$82,400", pct: 95 },
  { name: "Walmart Supply", loads: 28, revenue: "$64,200", pct: 78 },
  { name: "Target Corp", loads: 19, revenue: "$43,800", pct: 53 },
  { name: "FedEx Freight", loads: 12, revenue: "$28,600", pct: 35 },
];

// ━━ Status Styles ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const statusStyle: Record<LoadStatus, { bg: string; text: string; dot?: boolean }> = {
  "Posted": { bg: "bg-primary-100/60", text: "text-primary-500" },
  "Booked": { bg: "bg-warning-100/60", text: "text-warning-500" },
  "In Transit": { bg: "bg-secondary-100/60", text: "text-secondary-600", dot: true },
  "Delivered": { bg: "bg-success-100/60", text: "text-success-500" },
  "Cancelled": { bg: "bg-danger-100/60", text: "text-danger-500" },
};

const accentStyles: Record<string, { bg: string; icon: string }> = {
  primary: { bg: "bg-primary-100/50", icon: "text-primary-500" },
  success: { bg: "bg-success-100/50", icon: "text-success-500" },
  secondary: { bg: "bg-secondary-100/50", icon: "text-secondary-500" },
  warning: { bg: "bg-warning-100/50", icon: "text-warning-500" },
};

const activityTypeStyle: Record<string, { bg: string; icon: string }> = {
  dispatch: { bg: "bg-primary-100/50", icon: "text-primary-500" },
  load: { bg: "bg-secondary-100/50", icon: "text-secondary-500" },
  delivery: { bg: "bg-success-100/50", icon: "text-success-500" },
  carrier: { bg: "bg-warning-100/50", icon: "text-warning-500" },
  invoice: { bg: "bg-warning-100/50", icon: "text-warning-500" },
  rate: { bg: "bg-warning-100/50", icon: "text-warning-500" },
  cancel: { bg: "bg-danger-100/50", icon: "text-danger-500" },
  customer: { bg: "bg-success-100/50", icon: "text-success-500" },
  document: { bg: "bg-default-100", icon: "text-default-500" },
  payment: { bg: "bg-success-100/50", icon: "text-success-500" },
  update: { bg: "bg-default-100", icon: "text-default-500" },
};

// ━━ Animation ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 0.61, 0.36, 1] } },
};

// ━━ Main Dashboard ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const { isOpen: isActivityOpen, onOpen: onActivityOpen, onOpenChange: onActivityOpenChange } = useDisclosure();

  const mainNav = navItems.filter((n) => n.section === "main");
  const sysNav = navItems.filter((n) => n.section === "system");

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* ── Sidebar ── */}
      <aside className="w-[256px] bg-content2 border-r border-divider flex flex-col shrink-0">
        {/* Logo */}
        <div className="h-16 flex items-center gap-3 px-5 border-b border-divider">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-400 to-primary-300 flex items-center justify-center shadow-lg shadow-primary-500/20">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0d0b06" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <div>
            <span className="font-bold text-[16px] tracking-tight text-foreground">FreightPulse</span>
            <span className="text-[9px] text-primary-500/60 ml-1.5 font-semibold uppercase tracking-wider">TMS</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="text-[10px] uppercase tracking-[0.15em] text-default-400 font-semibold px-3 mb-2">Operations</p>
          {mainNav.map((item) => {
            const active = activeNav === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveNav(item.name)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-all duration-200 relative ${
                  active
                    ? "bg-primary-100/40 text-primary-500"
                    : "text-default-500 hover:text-default-700 hover:bg-default-100/50"
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="sidebar-pill"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-primary-500"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <NavIcon name={item.icon} active={active} />
                <span className="flex-1 text-left">{item.name}</span>
                {item.badge && (
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                      active ? "bg-primary-200/50 text-primary-500" : "bg-default-100 text-default-500"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
                {item.icon === "tracking" && (
                  <span className="w-2 h-2 rounded-full bg-success-500 animate-live" />
                )}
              </button>
            );
          })}

          <Divider className="my-3" />
          <p className="text-[10px] uppercase tracking-[0.15em] text-default-400 font-semibold px-3 mb-2">System</p>
          {sysNav.map((item) => {
            const active = activeNav === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveNav(item.name)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-all duration-200 ${
                  active ? "bg-primary-100/40 text-primary-500" : "text-default-500 hover:text-default-700 hover:bg-default-100/50"
                }`}
              >
                <NavIcon name={item.icon} active={active} />
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* User */}
        <div className="p-3 border-t border-divider">
          <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-default-100/40 transition-colors cursor-pointer">
            <Avatar
              name="DK"
              size="sm"
              classNames={{ base: "bg-gradient-to-br from-primary-400 to-primary-300 shrink-0", name: "text-primary-foreground text-[10px] font-bold" }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-semibold text-foreground truncate">Dilkhush K.</p>
              <p className="text-[10px] text-default-400 truncate">Dispatcher</p>
            </div>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-default-300 shrink-0"><path d="m9 18 6-6-6-6" /></svg>
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <header className="h-14 bg-background/80 backdrop-blur-2xl border-b border-divider flex items-center justify-between px-6 shrink-0 z-10">
          <div className="flex items-center gap-3">
            <h1 className="text-[17px] font-bold tracking-tight text-foreground">Dashboard</h1>
            <div className="flex items-center gap-1.5 bg-success-100/40 text-success-500 text-[11px] font-semibold px-2.5 py-1 rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-success-500 animate-live" />
              Live
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Input
              placeholder="Search loads, customers..."
              size="sm"
              classNames={{
                inputWrapper: "bg-default-50 border border-divider hover:border-default-300 h-9 min-h-9 rounded-xl group-data-[focus=true]:border-primary-500/50",
                input: "text-[12px] text-foreground placeholder:text-default-400",
              }}
              startContent={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-default-400"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>}
            />
            <Button
              size="sm"
              color="primary"
              className="font-semibold text-[12px] rounded-xl h-9 px-4 shadow-lg shadow-primary/15"
              startContent={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>}
            >
              Create Load
            </Button>
            <Badge content="7" color="danger" size="sm" shape="circle">
              <Button isIconOnly variant="flat" size="sm" className="bg-default-50 border border-divider hover:border-default-300 min-w-9 w-9 h-9 rounded-xl">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-default-500">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </Button>
            </Badge>
            <Dropdown>
              <DropdownTrigger>
                <button className="hover:opacity-80 transition-opacity">
                  <Avatar name="DK" size="sm" classNames={{ base: "bg-gradient-to-br from-primary-400 to-primary-300 w-9 h-9", name: "text-primary-foreground text-[10px] font-bold" }} />
                </button>
              </DropdownTrigger>
              <DropdownMenu aria-label="User menu">
                <DropdownItem key="profile">Profile</DropdownItem>
                <DropdownItem key="company">Company Settings</DropdownItem>
                <DropdownItem key="logout" className="text-danger" color="danger">Log Out</DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
        </header>

        {/* ── Content ── */}
        <main className="flex-1 overflow-y-auto p-5">
          <motion.div variants={stagger} initial="hidden" animate="visible" className="flex gap-5">
            {/* Left */}
            <div className="flex-1 space-y-5 min-w-0">
              {/* Stats */}
              <div className="grid grid-cols-4 gap-4">
                {statsData.map((s) => {
                  const a = accentStyles[s.accent];
                  return (
                    <motion.div key={s.label} variants={fadeUp}>
                      <Card className="bg-content1 border border-divider shadow-none hover:border-default-300/50 transition-colors">
                        <CardBody className="p-5">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-[10px] text-default-500 font-semibold uppercase tracking-[0.12em]">{s.label}</span>
                            <div className={`w-9 h-9 rounded-xl ${a.bg} flex items-center justify-center`}>
                              <StatIcon name={s.accent} className={a.icon} />
                            </div>
                          </div>
                          <span className="text-[28px] font-extrabold tracking-tight leading-none block text-foreground">{s.value}</span>
                          <span className={`text-[11px] font-semibold mt-2 flex items-center gap-1 ${s.up ? "text-success-500" : "text-danger-500"}`}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={s.up ? "" : "rotate-180"}>
                              <path d="m18 15-6-6-6 6" />
                            </svg>
                            {s.sub}
                          </span>
                        </CardBody>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>

              {/* Loads Table */}
              <motion.div variants={fadeUp}>
                <Card className="bg-content1 border border-divider shadow-none">
                  <CardHeader className="px-6 pt-6 pb-3 flex justify-between items-center">
                    <div>
                      <h3 className="text-[15px] font-bold text-foreground">Active Loads</h3>
                      <p className="text-[11px] text-default-500 mt-0.5">Manage and track all shipments</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="flat" className="bg-default-100 text-default-600 text-[11px] font-semibold rounded-xl h-8">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="mr-1"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" /></svg>
                        Filter
                      </Button>
                      <Button size="sm" variant="flat" className="bg-default-100 text-default-600 text-[11px] font-semibold rounded-xl h-8">View All</Button>
                    </div>
                  </CardHeader>
                  <CardBody className="px-0 pb-0 pt-0">
                    <Table
                      aria-label="Active loads"
                      removeWrapper
                      classNames={{
                        th: "bg-transparent text-default-400 text-[10px] font-semibold uppercase tracking-[0.12em] border-b border-divider px-6 h-10",
                        td: "py-3.5 px-6 text-[13px]",
                        tr: "hover:bg-default-50/50 transition-colors border-b border-divider last:border-0",
                      }}
                    >
                      <TableHeader>
                        <TableColumn>Load #</TableColumn>
                        <TableColumn>Route</TableColumn>
                        <TableColumn>Customer</TableColumn>
                        <TableColumn>Carrier</TableColumn>
                        <TableColumn>Rate</TableColumn>
                        <TableColumn>Status</TableColumn>
                      </TableHeader>
                      <TableBody>
                        {loadsData.map((load) => {
                          const st = statusStyle[load.status];
                          return (
                            <TableRow key={load.id}>
                              <TableCell>
                                <span className="font-mono text-[11px] text-default-500 font-medium">{load.id}</span>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-default-300 shrink-0 rotate-90">
                                    <path d="M12 5v14" /><path d="m19 12-7 7-7-7" />
                                  </svg>
                                  <div className="flex flex-col">
                                    <span className="text-foreground/90 font-medium text-[12px]">{load.origin}</span>
                                    <span className="text-default-400 text-[11px]">{load.dest}</span>
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>
                                <span className="text-default-700 font-medium">{load.customer}</span>
                              </TableCell>
                              <TableCell>
                                <span className={load.carrier === "Unassigned" || load.carrier === "—" ? "text-default-300 italic" : "text-default-500"}>
                                  {load.carrier}
                                </span>
                              </TableCell>
                              <TableCell>
                                <span className="font-mono text-foreground/90 font-medium text-[12px]">{load.rate}</span>
                              </TableCell>
                              <TableCell>
                                <Chip
                                  size="sm"
                                  variant="flat"
                                  classNames={{
                                    base: st.bg,
                                    content: `${st.text} text-[10px] font-bold flex items-center gap-1.5`,
                                  }}
                                >
                                  {st.dot && <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-live" />}
                                  {load.status}
                                </Chip>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Revenue Chart */}
              <motion.div variants={fadeUp}>
                <Card className="bg-content1 border border-divider shadow-none">
                  <CardHeader className="px-6 pt-6 pb-0 flex justify-between items-start">
                    <div>
                      <h3 className="text-[15px] font-bold text-foreground">Revenue & Load Volume</h3>
                      <p className="text-[11px] text-default-500 mt-0.5">Monthly freight revenue for 2025</p>
                    </div>
                    <div className="flex items-center gap-4 text-[11px]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-primary-500" />
                        <span className="text-default-500 font-medium">Revenue</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-secondary-400/50" />
                        <span className="text-default-500 font-medium">Loads</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardBody className="px-2 pb-3 pt-2">
                    <RevenueChart />
                  </CardBody>
                </Card>
              </motion.div>
            </div>

            {/* ── Right Panel ── */}
            <div className="w-[300px] space-y-5 shrink-0">
              {/* Quick Actions */}
              <motion.div variants={fadeUp}>
                <Card className="bg-content1 border border-divider shadow-none">
                  <CardHeader className="px-5 pt-5 pb-2">
                    <h3 className="text-[14px] font-bold text-foreground">Quick Actions</h3>
                  </CardHeader>
                  <CardBody className="px-5 pb-5 pt-1">
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { label: "New Load", icon: "package", cls: "bg-primary-100/40 text-primary-500 hover:bg-primary-100/70" },
                        { label: "Add Customer", icon: "user-plus", cls: "bg-success-100/40 text-success-500 hover:bg-success-100/70" },
                        { label: "Find Carrier", icon: "truck-search", cls: "bg-secondary-100/40 text-secondary-500 hover:bg-secondary-100/70" },
                        { label: "New Invoice", icon: "receipt", cls: "bg-warning-100/40 text-warning-500 hover:bg-warning-100/70" },
                      ].map((a) => (
                        <button
                          key={a.label}
                          className={`flex flex-col items-center gap-2.5 p-4 rounded-xl transition-all duration-200 ${a.cls}`}
                        >
                          <QuickActionIcon name={a.icon} />
                          <span className="text-[11px] font-semibold">{a.label}</span>
                        </button>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Upcoming Deliveries */}
              <motion.div variants={fadeUp}>
                <Card className="bg-content1 border border-divider shadow-none">
                  <CardHeader className="px-5 pt-5 pb-1 flex justify-between items-center">
                    <h3 className="text-[14px] font-bold text-foreground">Upcoming Deliveries</h3>
                    <span className="w-2 h-2 rounded-full bg-success-500 animate-live" />
                  </CardHeader>
                  <CardBody className="px-5 pb-5 pt-3">
                    <div className="space-y-3">
                      {upcomingData.map((d) => (
                        <div
                          key={d.id}
                          className="flex items-center gap-3 p-3 rounded-xl bg-default-50/50 border border-divider hover:border-default-300/40 transition-colors"
                        >
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${d.onTime ? "bg-success-100/40" : "bg-danger-100/40"}`}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={d.onTime ? "text-success-500" : "text-danger-500"}>
                              <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
                            </svg>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[11px] text-default-400 font-medium">{d.id}</span>
                              <span className="text-[12px] text-default-700 font-medium truncate">{d.route}</span>
                            </div>
                            <p className="text-[10px] text-default-400 mt-0.5">{d.carrier}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className={`font-mono text-[12px] font-bold ${d.onTime ? "text-success-500" : "text-danger-500"}`}>
                              {d.eta}
                            </span>
                            <p className={`text-[9px] font-semibold uppercase tracking-wider mt-0.5 ${d.onTime ? "text-success-500/50" : "text-danger-500/50"}`}>
                              {d.onTime ? "On Time" : "Delayed"}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Activity Feed */}
              <motion.div variants={fadeUp}>
                <Card className="bg-content1 border border-divider shadow-none">
                  <CardHeader className="px-5 pt-5 pb-1 flex justify-between items-center">
                    <h3 className="text-[14px] font-bold text-foreground">Activity</h3>
                    <Button size="sm" variant="light" className="text-default-500 text-[11px] font-semibold min-w-0 px-2 h-6" onPress={onActivityOpen}>See all</Button>
                  </CardHeader>
                  <CardBody className="px-5 pb-5 pt-3">
                    <div className="space-y-0">
                      {activitiesData.map((act, idx) => (
                        <div key={idx} className="flex items-start gap-3 relative py-3 first:pt-0 last:pb-0">
                          {idx < activitiesData.length - 1 && (
                            <div className="absolute left-[14px] top-[38px] w-px h-[calc(100%-20px)] bg-gradient-to-b from-divider to-transparent" />
                          )}
                          <Avatar
                            name={act.initials}
                            size="sm"
                            classNames={{ base: "bg-default-100 w-7 h-7 shrink-0 z-10", name: "text-default-500 text-[9px] font-bold" }}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] text-default-500 leading-relaxed">
                              <span className="font-semibold text-foreground/90">{act.user}</span>{" "}
                              {act.action}
                            </p>
                            <p className="text-[10px] text-default-400 mt-0.5 font-medium">{act.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Top Customers */}
              <motion.div variants={fadeUp}>
                <Card className="bg-content1 border border-divider shadow-none">
                  <CardHeader className="px-5 pt-5 pb-1">
                    <h3 className="text-[14px] font-bold text-foreground">Top Customers</h3>
                  </CardHeader>
                  <CardBody className="px-5 pb-5 pt-3">
                    <div className="space-y-4">
                      {topCustomers.map((c, idx) => (
                        <div key={idx}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[12px] text-default-700 font-medium">{c.name}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] text-default-400 font-mono">{c.loads} loads</span>
                              <span className="text-[11px] text-foreground/80 font-mono font-semibold">{c.revenue}</span>
                            </div>
                          </div>
                          <div className="w-full h-[5px] rounded-full bg-default-100 overflow-hidden">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-primary-400 to-primary-600"
                              initial={{ width: 0 }}
                              animate={{ width: `${c.pct}%` }}
                              transition={{ duration: 0.9, delay: 0.5 + idx * 0.1, ease: [0.22, 0.61, 0.36, 1] }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </main>
      </div>

      {/* ── Activity Modal ── */}
      <Modal
        isOpen={isActivityOpen}
        onOpenChange={onActivityOpenChange}
        size="2xl"
        scrollBehavior="inside"
        classNames={{
          base: "bg-content1 border border-divider",
          header: "border-b border-divider",
          body: "p-0",
          closeButton: "text-default-400 hover:text-foreground",
        }}
      >
        <ModalContent>
          {() => (
            <>
              <ModalHeader className="flex flex-col gap-1 px-6 py-5">
                <h2 className="text-[16px] font-bold text-foreground">All Activity</h2>
                <p className="text-[12px] text-default-500 font-medium">{allActivitiesData.length} events logged today</p>
              </ModalHeader>
              <ModalBody>
                <div className="divide-y divide-divider">
                  {allActivitiesData.map((act, idx) => {
                    const style = activityTypeStyle[act.type] ?? activityTypeStyle.update;
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, delay: idx * 0.03 }}
                        className="flex items-start gap-4 px-6 py-4 hover:bg-default-50/50 transition-colors"
                      >
                        <div className={`w-9 h-9 rounded-xl ${style.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                          <ActivityTypeIcon type={act.type} className={style.icon} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] text-default-600 leading-relaxed">
                            <span className="font-semibold text-foreground">{act.user}</span>{" "}
                            {act.action}
                          </p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className="text-[11px] text-default-400 font-medium">{act.time}</span>
                            <span className="w-1 h-1 rounded-full bg-default-300" />
                            <Chip
                              size="sm"
                              variant="flat"
                              classNames={{
                                base: `${style.bg} h-5`,
                                content: `${style.icon} text-[9px] font-bold uppercase tracking-wider`,
                              }}
                            >
                              {act.type}
                            </Chip>
                          </div>
                        </div>
                        <Avatar
                          name={act.initials}
                          size="sm"
                          classNames={{
                            base: "bg-default-100 w-8 h-8 shrink-0",
                            name: "text-default-500 text-[9px] font-bold",
                          }}
                        />
                      </motion.div>
                    );
                  })}
                </div>
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}

// ━━ Nav Icons ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function NavIcon({ name, active }: { name: string; active: boolean }) {
  const c = active ? "text-primary-500" : "text-current";
  const p = { width: 17, height: 17, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className: c };

  switch (name) {
    case "dashboard":
      return <svg {...p}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>;
    case "loads":
      return <svg {...p}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><path d="M3.27 6.96 12 12.01l8.73-5.05" /><path d="M12 22.08V12" /></svg>;
    case "customers":
      return <svg {...p}><path d="M3 21h18" /><path d="M5 21V7l8-4v18" /><path d="M19 21V11l-6-4" /><path d="M9 9h1" /><path d="M9 13h1" /><path d="M9 17h1" /></svg>;
    case "carriers":
      return <svg {...p}><path d="M10 17h4V5H2v12h3" /><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1" /><circle cx="7.5" cy="17.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" /></svg>;
    case "dispatch":
      return <svg {...p}><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>;
    case "tracking":
      return <svg {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>;
    case "invoices":
      return <svg {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /><path d="M16 13H8" /><path d="M16 17H8" /><path d="M10 9H8" /></svg>;
    case "reports":
      return <svg {...p}><path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" /></svg>;
    case "settings":
      return <svg {...p}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" /></svg>;
    default:
      return null;
  }
}

// ━━ Stat Icons ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function StatIcon({ name, className }: { name: string; className: string }) {
  const p = { width: 17, height: 17, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className };

  switch (name) {
    case "primary":
      return <svg {...p}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></svg>;
    case "success":
      return <svg {...p}><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>;
    case "secondary":
      return <svg {...p}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>;
    case "warning":
      return <svg {...p}><path d="M10 17h4V5H2v12h3" /><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1" /><circle cx="7.5" cy="17.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" /></svg>;
    default:
      return null;
  }
}

// ━━ Quick Action Icons ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function QuickActionIcon({ name }: { name: string }) {
  const p = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  switch (name) {
    case "package":
      return <svg {...p}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><path d="M3.27 6.96 12 12.01l8.73-5.05" /><path d="M12 22.08V12" /></svg>;
    case "user-plus":
      return <svg {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M19 8v6" /><path d="M22 11h-6" /></svg>;
    case "truck-search":
      return <svg {...p}><path d="M10 17h4V5H2v12h3" /><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1" /><circle cx="7.5" cy="17.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" /></svg>;
    case "receipt":
      return <svg {...p}><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" /><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" /><path d="M12 17.5v-11" /></svg>;
    default:
      return null;
  }
}

// ━━ Activity Type Icons ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function ActivityTypeIcon({ type, className }: { type: string; className: string }) {
  const p = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className };

  switch (type) {
    case "dispatch":
      return <svg {...p}><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>;
    case "load":
      return <svg {...p}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /></svg>;
    case "delivery":
      return <svg {...p}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><path d="m9 11 3 3L22 4" /></svg>;
    case "carrier":
      return <svg {...p}><path d="M10 17h4V5H2v12h3" /><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1" /><circle cx="7.5" cy="17.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" /></svg>;
    case "invoice":
    case "rate":
      return <svg {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /><path d="M16 13H8" /><path d="M16 17H8" /></svg>;
    case "cancel":
      return <svg {...p}><circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></svg>;
    case "customer":
      return <svg {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M19 8v6" /><path d="M22 11h-6" /></svg>;
    case "document":
      return <svg {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /></svg>;
    case "payment":
      return <svg {...p}><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>;
    default:
      return <svg {...p}><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>;
  }
}

// ━━ Revenue Chart ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

function RevenueChart() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const revenue = [85, 92, 78, 105, 118, 95, 110, 125, 108, 132, 120, 128];
  const loads = [35, 40, 32, 48, 52, 42, 50, 56, 47, 60, 54, 58];

  const w = 720;
  const h = 200;
  const pad = { t: 20, r: 20, b: 32, l: 44 };
  const cw = w - pad.l - pad.r;
  const ch = h - pad.t - pad.b;

  const buildPath = (vals: number[]) => {
    const max = Math.max(...vals) * 1.1;
    const min = Math.min(...vals) * 0.8;
    const pts = vals.map((v, i) => ({
      x: pad.l + (i / (vals.length - 1)) * cw,
      y: pad.t + ch - ((v - min) / (max - min)) * ch,
    }));
    const line = pts.reduce((d, p, i) => {
      if (i === 0) return `M ${p.x} ${p.y}`;
      const prev = pts[i - 1];
      const cx1 = prev.x + (p.x - prev.x) * 0.4;
      const cx2 = p.x - (p.x - prev.x) * 0.4;
      return `${d} C ${cx1} ${prev.y}, ${cx2} ${p.y}, ${p.x} ${p.y}`;
    }, "");
    const area = `${line} L ${pts[pts.length - 1].x} ${pad.t + ch} L ${pts[0].x} ${pad.t + ch} Z`;
    return { line, area, pts };
  };

  const rev = buildPath(revenue);
  const ld = buildPath(loads);

  const maxRev = Math.max(...revenue) * 1.1;
  const minRev = Math.min(...revenue) * 0.8;
  const gridYs = [0, 0.25, 0.5, 0.75, 1].map((pct) => ({
    y: pad.t + ch * (1 - pct),
    label: `${Math.round(minRev + (maxRev - minRev) * pct)}k`,
  }));

  // Theme-aware colors
  const gridColor = "#1c1a13";
  const labelColor = "#5a5548";
  const primaryLine = "#d4a73a";
  const primaryLight = "#b38e32";
  const secondaryLine = "#918a79";
  const bgFill = "#0b0a07";

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
      <defs>
        <linearGradient id="revArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={primaryLine} stopOpacity="0.18" />
          <stop offset="100%" stopColor={primaryLine} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="revLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={primaryLight} />
          <stop offset="100%" stopColor={primaryLine} />
        </linearGradient>
        <linearGradient id="ldArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={secondaryLine} stopOpacity="0.06" />
          <stop offset="100%" stopColor={secondaryLine} stopOpacity="0" />
        </linearGradient>
      </defs>

      {gridYs.map((g, i) => (
        <g key={i}>
          <line x1={pad.l} y1={g.y} x2={w - pad.r} y2={g.y} stroke={gridColor} strokeWidth="1" strokeDasharray={i === 0 ? "0" : "3 3"} />
          <text x={pad.l - 10} y={g.y + 3} fill={labelColor} fontSize="9" textAnchor="end" fontFamily="'DM Mono', monospace">{g.label}</text>
        </g>
      ))}

      {months.map((m, i) => (
        <text key={m} x={pad.l + (i / (months.length - 1)) * cw} y={h - 6} fill={labelColor} fontSize="9" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="500">{m}</text>
      ))}

      <motion.path d={ld.area} fill="url(#ldArea)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.8 }} />
      <motion.path d={ld.line} fill="none" stroke={secondaryLine} strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.25" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: 0.5, ease: "easeInOut" }} />

      <motion.path d={rev.area} fill="url(#revArea)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }} />
      <motion.path d={rev.line} fill="none" stroke="url(#revLine)" strokeWidth="2.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, delay: 0.3, ease: "easeInOut" }} />

      {rev.pts.map((p, i) => (
        <motion.circle key={i} cx={p.x} cy={p.y} r="3.5" fill={bgFill} stroke={primaryLine} strokeWidth="2" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25, delay: 0.6 + i * 0.04 }} />
      ))}
    </svg>
  );
}
