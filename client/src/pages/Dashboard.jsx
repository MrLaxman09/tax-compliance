import { useNavigate } from "react-router-dom";
import {
  FileUp,
  Calendar,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
} from "lucide-react";

// Reusable Summary Card Component
const SummaryCard = ({
  icon: Icon,
  title,
  value,
  badge,
  badgeColor,
  bgColor,
}) => (
  <div className="group rounded-2xl bg-white border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all hover:border-slate-200">
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <p className="text-sm font-medium text-slate-600">{title}</p>
        <p className={`mt-3 text-3xl font-bold ${bgColor}`}>{value}</p>
      </div>
      <div
        className={`rounded-xl ${bgColor} p-3 opacity-80 group-hover:opacity-100 transition`}
      >
        <Icon className="text-white" size={24} />
      </div>
    </div>
    {badge && (
      <div className="mt-4">
        <span
          className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${badgeColor}`}
        >
          {badge}
        </span>
      </div>
    )}
  </div>
);

// Activity Item Component
const ActivityItem = ({ title, date, time, status }) => (
  <div className="flex items-center gap-4 rounded-xl p-4 hover:bg-slate-50 transition group">
    <div className="flex-shrink-0">
      {status === "Completed" ? (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
          <CheckCircle2 size={20} className="text-emerald-600" />
        </div>
      ) : (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
          <AlertCircle size={20} className="text-amber-600" />
        </div>
      )}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      <p className="text-xs text-slate-500 mt-1">
        {date} at {time}
      </p>
    </div>
    <div className="flex-shrink-0">
      <span
        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
          status === "Completed"
            ? "bg-emerald-100 text-emerald-700"
            : "bg-amber-100 text-amber-700"
        }`}
      >
        {status}
      </span>
    </div>
  </div>
);

// Dummy data
const dashboardData = {
  filingStatus: {
    status: "Filed",
    date: "15 April 2026",
    type: "GSTR-3B",
  },
  nextDueDate: "20 April 2026",
  nextDueType: "GSTR-3B",
  recentActivities: [
    {
      id: 1,
      title: "GST Return Filed",
      date: "15 April 2026",
      time: "2:30 PM",
      status: "Completed",
    },
    {
      id: 2,
      title: "ITR Uploaded",
      date: "12 April 2026",
      time: "11:45 AM",
      status: "Completed",
    },
    {
      id: 3,
      title: "TDS Payment Done",
      date: "10 April 2026",
      time: "3:15 PM",
      status: "Completed",
    },
    {
      id: 4,
      title: "GST Reconciliation Pending",
      date: "8 April 2026",
      time: "10:00 AM",
      status: "Pending",
    },
    {
      id: 5,
      title: "Bank Statement Verification",
      date: "5 April 2026",
      time: "9:30 AM",
      status: "Pending",
    },
  ],
};

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <main className="bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
      {/* Header Section */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
                ✓ Welcome Back
              </p>
              <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
                Your Tax Dashboard
              </h1>
              <p className="mt-2 text-slate-600">
                Manage your GST filings and tax compliance in one place
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Summary Cards Section */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {/* Filing Status Card */}
          <SummaryCard
            icon={CheckCircle2}
            title="Filing Status"
            value={dashboardData.filingStatus.status}
            badge="GSTR-3B"
            badgeColor="bg-emerald-100 text-emerald-700"
            bgColor="text-emerald-600"
          />

          {/* Next Due Date Card */}
          <SummaryCard
            icon={Calendar}
            title="Next Due Date"
            value={dashboardData.nextDueDate}
            badge="GSTR-3B"
            badgeColor="bg-blue-100 text-blue-700"
            bgColor="text-blue-600"
          />

          {/* Upload Documents Card */}
          <div className="group rounded-2xl bg-gradient-to-br from-teal-500 to-teal-600 border border-teal-600 p-6 shadow-sm hover:shadow-lg transition-all text-white">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-sm font-medium text-teal-100">
                  Upload Documents
                </p>
                <p className="mt-2 text-sm text-teal-50">
                  Add your tax documents
                </p>
              </div>
              <div className="rounded-xl bg-white/20 p-3">
                <FileUp className="text-white" size={24} />
              </div>
            </div>
            <button
              onClick={() => navigate("/upload")}
              className="w-full rounded-full bg-white text-teal-700 px-4 py-2 text-sm font-semibold hover:bg-slate-50 transition"
            >
              Upload Now
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Recent Activities - Takes 2 columns */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="border-b border-slate-100 px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Recent Activities
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Your latest tax compliance updates
                    </p>
                  </div>
                  <TrendingUp size={24} className="text-slate-400" />
                </div>
              </div>

              {/* Activity List */}
              <div className="divide-y divide-slate-100">
                {dashboardData.recentActivities.map((activity) => (
                  <ActivityItem
                    key={activity.id}
                    title={activity.title}
                    date={activity.date}
                    time={activity.time}
                    status={activity.status}
                  />
                ))}
              </div>

              {/* View All Button */}
              <div className="border-t border-slate-100 px-6 py-4 text-center">
                <button className="text-sm font-semibold text-teal-600 hover:text-teal-700 transition">
                  View All Activities →
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar - Quick Stats */}
          <div className="space-y-6">
            {/* Quick Actions Card */}
            <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-6">
              <h3 className="font-bold text-slate-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => navigate("/upload")}
                  className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 transition font-medium text-slate-700 text-sm flex items-center gap-2"
                >
                  <FileUp size={16} className="text-teal-600" />
                  Upload GST Returns
                </button>
                <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 transition font-medium text-slate-700 text-sm flex items-center gap-2">
                  <Calendar size={16} className="text-blue-600" />
                  View Due Dates
                </button>
                <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 transition font-medium text-slate-700 text-sm flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600" />
                  View Filings
                </button>
              </div>
            </div>

            {/* Compliance Status Card */}
            <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 p-6">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 size={20} className="text-emerald-600" />
                <h3 className="font-bold text-emerald-900">
                  Compliance Status
                </h3>
              </div>
              <p className="text-sm text-emerald-800 mb-4">
                All your tax filings are up to date. Great job!
              </p>
              <div className="bg-white rounded-lg p-3">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-slate-600">Completion</span>
                  <span className="font-bold text-emerald-700">100%</span>
                </div>
                <div className="w-full h-2 bg-emerald-200 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 w-full rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Info Card */}
            <div className="rounded-2xl bg-blue-50 border border-blue-200 p-6">
              <h3 className="font-bold text-blue-900 mb-3">Need Help?</h3>
              <p className="text-sm text-blue-800 mb-4">
                Check our documentation for common questions about GST filing
                and compliance.
              </p>
              <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition">
                View Documentation →
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
