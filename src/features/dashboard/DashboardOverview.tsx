import { Link } from "react-router-dom";
import {
  ArrowRight,
  Plane,
  Users,
  ClipboardList,
  Bell,
  Plus,
} from "lucide-react";
import { useAuth } from "../auth/context/AuthContext";

const actions = [
  {
    title: "Create a travel request",
    description: "Share your airport, destination and departure time.",
    path: "/dashboard/requests",
    icon: Plus,
  },
  {
    title: "Find travel buddies",
    description: "Discover passengers travelling to a nearby destination.",
    path: "/dashboard/matching",
    icon: Users,
  },
  {
    title: "View my groups",
    description: "Manage your group proposals and passenger responses.",
    path: "/dashboard/groups",
    icon: Plane,
  },
];

export default function DashboardOverview() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section>
        <p className="text-sm font-medium text-[#527397]">
          PASSENGER DASHBOARD
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#17365d] sm:text-3xl">
          Welcome back, {user?.fullName?.split(" ")[0] ?? "Traveller"}
        </h1>
        <p className="mt-2 text-sm text-slate-500 sm:text-base">
          Coordinate your airport journey with fellow travellers.
        </p>
      </section>

      <section className="rounded-2xl bg-[#17365d] p-6 text-white sm:p-8">
        <div className="max-w-2xl">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
            <Plane size={23} />
          </div>
          <h2 className="text-xl font-semibold sm:text-2xl">
            Your journey, better together.
          </h2>
          <p className="mt-2 text-sm leading-6 text-blue-100">
            Connect with passengers heading towards the same airport
            destination and coordinate your travel together.
          </p>
          <Link
            to="/dashboard/requests"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold transition hover:bg-blue-50" style={{ color: "#17365d" }}
          >
            Create travel request
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Quick actions
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Get started with your travel coordination.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {actions.map(({ title, description, path, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#245786]">
                <Icon size={20} />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {description}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#245786]">
                Explore <ArrowRight size={15} className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <ClipboardList className="text-[#245786]" size={21} />
          <div>
            <h2 className="font-semibold text-slate-900">
              Your travel activity
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your requests, group updates and notifications will appear here.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 border-t border-slate-100 pt-5 sm:grid-cols-2">
          <Link
            to="/dashboard/requests"
            className="flex items-center justify-between rounded-lg bg-slate-50 p-4 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            My requests <ArrowRight size={16} />
          </Link>
          <Link
            to="/dashboard/notifications"
            className="flex items-center justify-between rounded-lg bg-slate-50 p-4 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Notifications <Bell size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
