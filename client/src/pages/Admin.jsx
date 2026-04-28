import { useEffect, useState } from "react";
import API, { getFileUrl } from "../api/api";
import Card from "../components/Card";
import StatusBadge from "../components/StatusBadge";

const statusOptions = ["Pending", "In Process", "Filed"];

const formatDate = (value) => {
  if (!value) {
    return "No activity";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
};

export default function Admin() {
  const [documents, setDocuments] = useState([]);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProcess: 0,
    filed: 0,
  });
  const [drafts, setDrafts] = useState({});
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState("");
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  const loadData = async () => {
    try {
      const [documentsResponse, usersResponse] = await Promise.all([
        API.get("/docs/all"),
        API.get("/users"),
      ]);

      const nextDocuments = documentsResponse.data.documents || [];
      setDocuments(nextDocuments);
      setStats(documentsResponse.data.stats || {});
      setUsers(usersResponse.data.users || []);
      setDrafts(
        nextDocuments.reduce((current, document) => {
          current[document._id] = {
            status: document.status,
            adminNotes:
              document.adminNotes || (!document.category ? document.notes || "" : ""),
          };
          return current;
        }, {}),
      );
    } catch (error) {
      setFeedback({
        type: "error",
        text: error.response?.data?.message || "Unable to load admin data",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;

    const loadInitialData = async () => {
      try {
        const [documentsResponse, usersResponse] = await Promise.all([
          API.get("/docs/all"),
          API.get("/users"),
        ]);

        const nextDocuments = documentsResponse.data.documents || [];

        if (!ignore) {
          setDocuments(nextDocuments);
          setStats(documentsResponse.data.stats || {});
          setUsers(usersResponse.data.users || []);
          setDrafts(
            nextDocuments.reduce((current, document) => {
              current[document._id] = {
                status: document.status,
                adminNotes:
                  document.adminNotes || (!document.category ? document.notes || "" : ""),
              };
              return current;
            }, {}),
          );
        }
      } catch (error) {
        if (!ignore) {
          setFeedback({
            type: "error",
            text: error.response?.data?.message || "Unable to load admin data",
          });
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadInitialData();

    return () => {
      ignore = true;
    };
  }, []);

  const handleDraftChange = (documentId, field, value) => {
    setDrafts((current) => ({
      ...current,
      [documentId]: {
        ...current[documentId],
        [field]: value,
      },
    }));
  };

  const handleSave = async (documentId) => {
    try {
      setSavingId(documentId);
      const payload = drafts[documentId];

      await API.put(`/docs/${documentId}`, payload);
      setFeedback({
        type: "success",
        text: "Document status updated successfully",
      });
      await loadData();
    } catch (error) {
      setFeedback({
        type: "error",
        text: error.response?.data?.message || "Unable to update document",
      });
    } finally {
      setSavingId("");
    }
  };

  const clientCount = users.filter((user) => user.role === "client").length;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-[32px] bg-gradient-to-r from-slate-900 to-teal-800 px-6 py-8 text-white shadow-xl sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-200">
          Admin dashboard
        </p>
        <h1 className="mt-4 text-4xl font-semibold">
          Monitor users, documents, and filing progress.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-100">
          Review incoming uploads, update document status, and keep the client
          pipeline visible without leaving the dashboard.
        </p>
      </section>

      {feedback.text ? (
        <div
          className={`mt-6 rounded-2xl px-4 py-3 text-sm ${
            feedback.type === "error"
              ? "border border-red-200 bg-red-50 text-red-700"
              : "border border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          {feedback.text}
        </div>
      ) : null}

      <section className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        <Card title="Clients" value={clientCount} helper="Registered client accounts" tone="teal" />
        <Card title="Total users" value={users.length} helper="Clients and admins" tone="slate" />
        <Card title="Uploads" value={stats.total || 0} helper="All submitted documents" tone="orange" />
        <Card title="Pending" value={stats.pending || 0} helper="Waiting for review" tone="amber" />
        <Card title="Filed" value={stats.filed || 0} helper="Completed filings" tone="emerald" />
      </section>

      <section className="mt-8 rounded-[28px] border border-white bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
              Users
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">
              Registered accounts
            </h2>
          </div>
          <div className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-medium text-slate-500">
            {users.length} accounts
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-stone-200 text-slate-500">
              <tr>
                <th className="px-3 py-3 font-medium">Name</th>
                <th className="px-3 py-3 font-medium">Email</th>
                <th className="px-3 py-3 font-medium">Role</th>
                <th className="px-3 py-3 font-medium">Documents</th>
                <th className="px-3 py-3 font-medium">Last upload</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td className="px-3 py-6 text-slate-500" colSpan="5">
                    Loading users...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td className="px-3 py-6 text-slate-500" colSpan="5">
                    No users found.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user._id} className="border-b border-stone-100">
                    <td className="px-3 py-4 font-medium text-slate-900">
                      {user.name}
                    </td>
                    <td className="px-3 py-4 text-slate-600">{user.email}</td>
                    <td className="px-3 py-4">
                      <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-slate-700">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-3 py-4 text-slate-600">
                      {user.totalDocuments}
                    </td>
                    <td className="px-3 py-4 text-slate-600">
                      {formatDate(user.lastUploadedAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8 rounded-[28px] border border-white bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-600">
              Documents
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">
              Review and update filing status
            </h2>
          </div>
          <div className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-medium text-slate-500">
            {documents.length} uploads
          </div>
        </div>

        <div className="mt-6 space-y-5">
          {loading ? (
            <div className="rounded-2xl border border-stone-200 bg-stone-50 px-4 py-8 text-center text-sm text-slate-500">
              Loading documents...
            </div>
          ) : documents.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 px-4 py-10 text-center text-sm text-slate-500">
              No documents uploaded yet.
            </div>
          ) : (
            documents.map((document) => (
              (() => {
                const clientNote = document.category ? document.notes : "";

                return (
                  <article
                    key={document._id}
                    className="rounded-3xl border border-stone-200 bg-stone-50 p-5"
                  >
                    <div className="grid gap-5 xl:grid-cols-[1.2fr,0.8fr]">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                            {document.documentType}
                          </span>
                          <StatusBadge status={document.status} />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-slate-900">
                          {document.fileName}
                        </h3>
                        <div className="mt-3 space-y-2 text-sm text-slate-600">
                          <p>Client: {document.userId?.name || "Unknown user"}</p>
                          <p>Email: {document.userId?.email || "Unavailable"}</p>
                          <p>Uploaded: {formatDate(document.uploadedAt)}</p>
                          <p>Category: {document.category || document.documentType}</p>
                          <p>
                            Month:{" "}
                            {document.documentMonth
                              ? new Intl.DateTimeFormat("en-IN", {
                                  month: "long",
                                  year: "numeric",
                                }).format(new Date(`${document.documentMonth}-01T00:00:00Z`))
                              : "Not provided"}
                          </p>
                        </div>
                        {clientNote ? (
                          <div className="mt-4 rounded-2xl bg-white px-4 py-3 text-sm text-slate-600">
                            <p className="font-semibold text-slate-900">Client note</p>
                            <p className="mt-2">{clientNote}</p>
                          </div>
                        ) : null}
                        <a
                          href={getFileUrl(document.filePath)}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-5 inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-white"
                        >
                          Open file
                        </a>
                      </div>

                      <div className="rounded-2xl border border-white bg-white p-4">
                        <label className="block">
                          <span className="mb-2 block text-sm font-medium text-slate-700">
                            Status
                          </span>
                          <select
                            value={drafts[document._id]?.status || document.status}
                            onChange={(event) =>
                              handleDraftChange(
                                document._id,
                                "status",
                                event.target.value,
                              )
                            }
                            className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                          >
                            {statusOptions.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label className="mt-4 block">
                          <span className="mb-2 block text-sm font-medium text-slate-700">
                            Accountant note
                          </span>
                          <textarea
                            value={drafts[document._id]?.adminNotes || ""}
                            onChange={(event) =>
                              handleDraftChange(
                                document._id,
                                "adminNotes",
                                event.target.value,
                              )
                            }
                            rows="4"
                            placeholder="Add a note visible to the client"
                            className="w-full resize-none rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                          />
                        </label>

                        <button
                          type="button"
                          onClick={() => handleSave(document._id)}
                          disabled={savingId === document._id}
                          className="mt-4 w-full rounded-full bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {savingId === document._id ? "Saving..." : "Save update"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })()
            ))
          )}
        </div>
      </section>
    </main>
  );
}
