import { useEffect, useState } from "react";
import { FileText, Download, CheckCircle2, Clock3 } from "lucide-react";

import API, { getFileUrl } from "../../api/api";

export default function FilingHistory() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const response = await API.get("/docs/my-documents");

        setDocuments(response.data.documents);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, []);

  // DOWNLOAD FILE
  const handleDownload = (filePath, fileName) => {
    const link = document.createElement("a");

    link.href = getFileUrl(filePath);

    link.download = fileName;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
  };

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            Filing Records
          </p>

          <h1 className="text-4xl font-bold text-slate-900 mt-2">
            Filing History
          </h1>

          <p className="text-slate-600 mt-2">
            View all uploaded filings, acknowledgements and challans.
          </p>
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <FileText className="text-teal-600" />

              <h2 className="text-xl font-bold text-slate-900">All Filings</h2>
            </div>
          </div>

          {/* LOADING */}
          {loading ? (
            <div className="p-10 text-center">Loading...</div>
          ) : documents.length === 0 ? (
            <div className="p-10 text-center text-slate-500">
              No filings found
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left p-4 text-sm font-semibold text-slate-700">
                      Filing Type
                    </th>

                    <th className="text-left p-4 text-sm font-semibold text-slate-700">
                      Category
                    </th>

                    <th className="text-left p-4 text-sm font-semibold text-slate-700">
                      Month
                    </th>

                    <th className="text-left p-4 text-sm font-semibold text-slate-700">
                      Status
                    </th>

                    <th className="text-left p-4 text-sm font-semibold text-slate-700">
                      Uploaded
                    </th>

                    <th className="text-left p-4 text-sm font-semibold text-slate-700">
                      Download
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {documents.map((doc) => (
                    <tr
                      key={doc._id}
                      className="border-t border-slate-100 hover:bg-slate-50"
                    >
                      {/* TYPE */}
                      <td className="p-4 font-medium text-slate-800">
                        {doc.documentType}
                      </td>

                      {/* CATEGORY */}
                      <td className="p-4 text-slate-600">{doc.category}</td>

                      {/* MONTH */}
                      <td className="p-4 text-slate-600">
                        {doc.documentMonth}
                      </td>

                      {/* STATUS */}
                      <td className="p-4">
                        <span
                          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${
                            doc.status === "Filed"
                              ? "bg-emerald-100 text-emerald-700"
                              : doc.status === "In Process"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {doc.status === "Filed" ? (
                            <CheckCircle2 size={14} />
                          ) : (
                            <Clock3 size={14} />
                          )}

                          {doc.status}
                        </span>
                      </td>

                      {/* DATE */}
                      <td className="p-4 text-slate-600">
                        {new Date(doc.uploadedAt).toLocaleDateString()}
                      </td>

                      {/* DOWNLOAD */}
                      <td className="p-4">
                        <button
                          onClick={() =>
                            handleDownload(doc.filePath, doc.fileName)
                          }
                          className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 transition"
                        >
                          <Download size={16} />
                          Download
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
