import { useEffect, useState } from "react";

import {
  CheckCircle2,
  Clock3,
  CalendarDays,
  Activity,
  TrendingUp,
  FileText,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

import API from "../../api/api";

const StatusBadge = ({ status }) => {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
        status === "Filed"
          ? "bg-emerald-100 text-emerald-700"
          : status === "In Process"
            ? "bg-blue-100 text-blue-700"
            : "bg-amber-100 text-amber-700"
      }`}
    >
      {status === "Filed" ? <CheckCircle2 size={14} /> : <Clock3 size={14} />}

      {status}
    </span>
  );
};

const SummaryCard = ({
  title,
  value,
  icon: Icon,
  iconBg,
  iconColor,
  description,
}) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition-all duration-300">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>

          <h3 className="mt-3 text-xl font-bold text-slate-900">{value}</h3>

          <p className="mt-2 text-sm text-slate-500">{description}</p>
        </div>

        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${iconBg}`}
        >
          <Icon size={28} className={iconColor} />
        </div>
      </div>
    </div>
  );
};

const ActivityItem = ({ activity }) => {
  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl border border-slate-100 p-4 hover:bg-slate-50 transition">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100">
          <FileText size={22} className="text-teal-600" />
        </div>

        <div>
          <h4 className="font-semibold text-slate-900">{activity.category}</h4>

          <p className="mt-1 text-sm text-slate-500">
            {activity.documentType} • {activity.documentMonth}
          </p>

          <p className="mt-2 text-xs text-slate-400">
            {new Date(activity.uploadedAt).toLocaleDateString()} at{" "}
            {new Date(activity.uploadedAt).toLocaleTimeString()}
          </p>
        </div>
      </div>

      <StatusBadge status={activity.status} />
    </div>
  );
};

const HomeDashboard = ({setBar}) => {

  const [dashboardData, setDashboardData] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await API.get("/docs/client/dashboard");

        setDashboardData(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="text-center">
          <div className="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-teal-600 border-t-transparent"></div>

          <p className="mt-5 text-lg font-semibold text-slate-700">
            Loading Dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100 p-6">
      <div className="mx-auto max-w-7xl">

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            title="Filing Status"
            value={dashboardData?.filingStatus?.status || "Pending"}
            description="Latest filing update"
            icon={CheckCircle2}
            iconBg="bg-emerald-100"
            iconColor="text-emerald-600"
          />

          <SummaryCard
            title="Next Due Date"
            value={dashboardData?.nextDueDate || "20 April 2026"}
            description="Upcoming GST due"
            icon={CalendarDays}
            iconBg="bg-red-100"
            iconColor="text-red-600"
          />

          <SummaryCard
            title="Total Documents"
            value={dashboardData?.stats?.totalDocuments || 0}
            description="Uploaded files"
            icon={FileText}
            iconBg="bg-blue-100"
            iconColor="text-blue-600"
          />

          <SummaryCard
            title="Pending Filings"
            value={dashboardData?.stats?.pendingCount || 0}
            description="Need attention"
            icon={AlertCircle}
            iconBg="bg-amber-100"
            iconColor="text-amber-600"
          />
        </div>

        {/* MAIN GRID */}
        <div className="mt-10 grid grid-cols-1 gap-8 xl:grid-cols-3">
          {/* RECENT ACTIVITIES */}
          <div className="xl:col-span-2">
            <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
              {/* HEADER */}
              <div className="flex items-center justify-between border-b border-slate-100 p-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Recent Activities
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Your latest uploads and filing activities
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100">
                  <Activity size={24} className="text-slate-600" />
                </div>
              </div>

              {/* ACTIVITIES */}
              <div className="space-y-4 p-6">
                {dashboardData?.recentActivities?.length > 0 ? (
                  dashboardData.recentActivities.map((activity) => (
                    <ActivityItem key={activity._id} activity={activity} />
                  ))
                ) : (
                  <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center">
                    <FileText size={40} className="mx-auto text-slate-400" />

                    <h3 className="mt-4 text-lg font-semibold text-slate-700">
                      No Activities Found
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      Upload your first document to get started.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="space-y-6">
            {/* QUICK ACTIONS */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-100">
                  <TrendingUp size={24} className="text-teal-600" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Quick Actions
                  </h3>

                  <p className="text-sm text-slate-500">Manage your filings</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <button
                  onClick={() => setBar("upload")}
                  className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-left hover:bg-teal-50 hover:border-teal-200 transition"
                >
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      Upload Documents
                    </h4>

                    <p className="mt-1 text-sm text-slate-500">
                      GST, ITR, TDS & more
                    </p>
                  </div>

                  <ArrowRight size={20} className="text-slate-400" />
                </button>

                <button
                  onClick={() => setBar("history")}
                  className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-left hover:bg-blue-50 hover:border-blue-200 transition"
                >
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      Filing History
                    </h4>

                    <p className="mt-1 text-sm text-slate-500">
                      View acknowledgements
                    </p>
                  </div>

                  <ArrowRight size={20} className="text-slate-400" />
                </button>
              </div>
            </div>

            {/* COMPLIANCE STATUS */}
            <div className="rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-white shadow-xl">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={30} />

                <div>
                  <h3 className="text-2xl font-bold">Compliance</h3>

                  <p className="text-emerald-100">Tax health overview</p>
                </div>
              </div>

              <div className="mt-8">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span>Filing Completion</span>

                  <span className="font-bold">85%</span>
                </div>

                <div className="h-3 w-full overflow-hidden rounded-full bg-white/20">
                  <div className="h-full w-[85%] rounded-full bg-white"></div>
                </div>
              </div>

              <p className="mt-6 text-sm text-emerald-50">
                Your GST and tax filings are mostly up to date.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default HomeDashboard;
