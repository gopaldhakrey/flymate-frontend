import { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import {
  LayoutDashboard,
  Plane,
  Users,
  ClipboardList,
  CarFront,
  Bell,
  UserRound,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "../auth/context/AuthContext";
import { useUnreadNotificationCount } from "../notifications/hooks/useUnreadNotificationCount";
import { NotificationSocket } from "../notifications/api/notificationSocket";

const navigation = [
  { label: "Overview", path: "/dashboard", icon: LayoutDashboard, end: true },
  { label: "Find Travel Buddies", path: "/dashboard/matching", icon: Users },
  { label: "My Requests", path: "/dashboard/requests", icon: ClipboardList },
  { label: "My Groups", path: "/dashboard/groups", icon: Plane },
  { label: "My Rides", path: "/dashboard/rides", icon: CarFront },
  { label: "Notifications", path: "/dashboard/notifications", icon: Bell },
  { label: "Profile", path: "/dashboard/profile", icon: UserRound },
];

export default function DashboardLayout() {
  const { user, logout, accessToken } = useAuth();
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const queryClient = useQueryClient();
  const { data: unreadCount = 0 } = useUnreadNotificationCount();

  useEffect(() => {
    if (!accessToken) return;

    const socket = new NotificationSocket(accessToken);

    socket.connect(
      () => {
        void queryClient.invalidateQueries({
          queryKey: ["notifications"],
        });

        void queryClient.invalidateQueries({
          queryKey: ["notification-unread-count"],
        });
      },
      () => {
        console.log("Notification WebSocket connected");

        void queryClient.invalidateQueries({
          queryKey: ["notifications"],
        });

        void queryClient.invalidateQueries({
          queryKey: ["notification-unread-count"],
        });
      },
      (error) => console.error("Notification socket:", error)
    );

    return () => {
      socket.disconnect();
    };
  }, [accessToken, queryClient]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-blue-50 text-[#17365d]"
        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
    }`;

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white p-5 lg:flex lg:flex-col">
        <div className="mb-10 flex items-center gap-3 px-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#17365d] text-white">
            <Plane size={21} />
          </span>
          <span className="text-xl font-bold text-[#17365d]">FlyMate</span>
        </div>

        <nav className="flex-1 space-y-2">
          {navigation.map(({ label, path, icon: Icon, end }) => (
            <NavLink key={path} to={path} end={end} className={linkClass}>
              <Icon size={19} />
              <span className="flex-1">{label}</span>
              {label === "Notifications" && unreadCount > 0 && (
                <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-800">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={() => void logout()}
          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={19} />
          Sign out
        </button>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">
          <span className="font-semibold text-[#17365d] lg:hidden">
            FlyMate
          </span>
          <span className="hidden text-sm text-slate-500 lg:block">
            Passenger travel coordination
          </span>
          <div className="relative">
            <button
              type="button"
              onClick={() => setAccountMenuOpen((open) => !open)}
              aria-expanded={accountMenuOpen}
              aria-label="Open account menu"
              className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-[#17365d]">
                <UserRound size={17} />
              </span>
              <span className="hidden sm:inline">
                {user?.fullName ?? "Traveller"}
              </span>
              <ChevronDown size={16} />
            </button>

            {accountMenuOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                <NavLink
                  to="/dashboard/profile"
                  onClick={() => setAccountMenuOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
                >
                  <UserRound size={17} />
                  My Profile
                </NavLink>

                <button
                  type="button"
                  onClick={() => {
                    setAccountMenuOpen(false);
                    void logout();
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"
                >
                  <LogOut size={17} />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </header>

        <main className="p-5 pb-24 sm:p-8 lg:pb-8">
          <Outlet />
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-6 border-t border-slate-200 bg-white px-1 py-2 lg:hidden">
        {navigation.filter((item) => item.path !== "/dashboard/profile").map(({ label, path, icon: Icon, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-1 text-[10px] ${
                isActive ? "text-[#17365d]" : "text-slate-500"
              }`
            }
          >
            <span className="relative">
              <Icon size={19} />
              {label === "Notifications" && unreadCount > 0 && (
                <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[9px] font-semibold text-white">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </span>
            <span>{label === "Find Travel Buddies" ? "Find" : label === "Notifications" ? "Alerts" : label === "Overview" ? "Home" : label === "My Requests" ? "Requests" : label === "My Groups" ? "Groups" : "Rides"}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
