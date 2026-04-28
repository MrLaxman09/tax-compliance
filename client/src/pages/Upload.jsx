import { useState, useRef } from "react";
import { Upload, File, Trash2, CheckCircle2, AlertCircle } from "lucide-react";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const categories = [
  "GST Documents",
  "ITR Documents",
  "TDS Documents",
  "Bank Statements",
  "Purchase/Sales Registers",
];

// Utility function to format file size
const formatFileSize = (bytes) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
};

// File Preview Item Component
const FilePreviewItem = ({ file, onRemove }) => (
  <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 p-4 hover:bg-slate-100 transition">
    <div className="flex items-center gap-3 flex-1 min-w-0">
      <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-lg bg-teal-100">
        <File size={20} className="text-teal-600" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-900 truncate">
          {file.name}
        </p>
        <p className="text-xs text-slate-500 mt-1">
          {formatFileSize(file.size)}
        </p>
      </div>
    </div>
    <button
      type="button"
      onClick={onRemove}
      className="ml-4 flex-shrink-0 flex h-8 w-8 items-center justify-center rounded-lg hover:bg-red-100 transition"
      title="Remove file"
    >
      <Trash2 size={18} className="text-red-600" />
    </button>
  </div>
);

// Progress Bar Component
const ProgressBar = ({ progress }) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between">
      <p className="text-sm font-medium text-slate-700">Uploading...</p>
      <span className="text-sm font-semibold text-teal-600">{progress}%</span>
    </div>
    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-teal-500 to-teal-600 rounded-full transition-all duration-300"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  </div>
);

// Success Message Component
const SuccessMessage = ({ fileName, onDismiss }) => (
  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 flex items-start gap-3">
    <CheckCircle2 size={20} className="text-emerald-600 flex-shrink-0 mt-0.5" />
    <div className="flex-1">
      <h3 className="font-semibold text-emerald-900">Upload Successful!</h3>
      <p className="text-sm text-emerald-800 mt-1">
        {fileName} has been uploaded successfully.
      </p>
      <button
        onClick={onDismiss}
        className="mt-3 text-sm font-medium text-emerald-700 hover:text-emerald-800 transition"
      >
        Dismiss
      </button>
    </div>
  </div>
);

// Error Message Component
const ErrorMessage = ({ message, onDismiss }) => (
  <div className="rounded-lg border border-red-200 bg-red-50 p-4 flex items-start gap-3">
    <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
    <div className="flex-1">
      <h3 className="font-semibold text-red-900">Upload Failed</h3>
      <p className="text-sm text-red-800 mt-1">{message}</p>
      <button
        onClick={onDismiss}
        className="mt-3 text-sm font-medium text-red-700 hover:text-red-800 transition"
      >
        Dismiss
      </button>
    </div>
  </div>
);

export default function DocumentUpload() {
  const fileInputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [category, setCategory] = useState(categories[0]);
  const [month, setMonth] = useState("April");
  const [notes, setNotes] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  // Handle file selection from input
  const handleFileInputChange = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    addFiles(selectedFiles);
  };

  // Handle drag over
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  // Handle drag leave
  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  // Handle drop
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFiles = Array.from(e.dataTransfer.files || []);
    addFiles(droppedFiles);
  };

  // Add files to state
  const addFiles = (newFiles) => {
    if (files.length + newFiles.length > 10) {
      setErrorMessage(
        "Maximum 10 files allowed. You already have " +
          files.length +
          " file(s).",
      );
      return;
    }

    const validFiles = newFiles.filter((file) => {
      const validTypes = [
        "application/pdf",
        "image/jpeg",
        "image/png",
        "image/jpg",
      ];
      const validExtensions = [".pdf", ".jpg", ".jpeg", ".png"];

      const isValidType = validTypes.includes(file.type);
      const isValidExtension = validExtensions.some((ext) =>
        file.name.toLowerCase().endsWith(ext),
      );

      return isValidType || isValidExtension;
    });

    if (validFiles.length < newFiles.length) {
      setErrorMessage(
        `${newFiles.length - validFiles.length} file(s) have invalid format. Only PDF, JPG, JPEG, and PNG are allowed.`,
      );
    }

    setFiles([...files, ...validFiles]);
  };

  // Remove a file
  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  // Simulate file upload
  const simulateUpload = async () => {
    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload with progress
    for (let i = 0; i <= 100; i += Math.random() * 30) {
      await new Promise((resolve) => setTimeout(resolve, 200));
      setUploadProgress(Math.min(i, 100));
    }

    setUploadProgress(100);

    // Show success message after a short delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const fileNames =
      files.length === 1 ? files[0].name : `${files.length} files`;
    setSuccessMessage(fileNames);

    // Reset form
    setTimeout(() => {
      setFiles([]);
      setCategory(categories[0]);
      setMonth("April");
      setNotes("");
      setIsUploading(false);
      setUploadProgress(0);
    }, 2000);
  };

  const handleUpload = (e) => {
    e.preventDefault();

    if (files.length === 0) {
      setErrorMessage("Please select at least one file to upload.");
      return;
    }

    simulateUpload();
  };

  return (
    <main className="bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen py-12">
      {/* Header Section */}
      <div className="mb-8">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
              📤 Document Management
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
              Upload Documents
            </h1>
            <p className="mt-2 text-slate-600">
              Upload your tax documents in a secure, organized way. Organize by
              category and month for easy tracking.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        {/* Messages */}
        <div className="mb-8 space-y-4">
          {successMessage && (
            <SuccessMessage
              fileName={successMessage}
              onDismiss={() => setSuccessMessage(null)}
            />
          )}
          {errorMessage && (
            <ErrorMessage
              message={errorMessage}
              onDismiss={() => setErrorMessage(null)}
            />
          )}
        </div>

        {/* Upload Form Card */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-sm overflow-hidden">
          <form onSubmit={handleUpload} className="space-y-6 p-6 sm:p-8">
            {/* Category Selector */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Select Category <span className="text-red-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm hover:border-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition"
                required
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-slate-500">
                Select the category that best describes your documents.
              </p>
            </div>

            {/* Month Selector */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Select Month <span className="text-red-500">*</span>
              </label>
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm hover:border-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition"
                required
              >
                {months.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-slate-500">
                Choose the month these documents are for.
              </p>
            </div>

            {/* Notes Section */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">
                Notes <span className="text-slate-400">(Optional)</span>
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any additional notes or context about these documents..."
                rows="4"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 shadow-sm hover:border-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition resize-none"
              />
              <p className="mt-1 text-xs text-slate-500">
                Maximum 500 characters
              </p>
            </div>

            {/* File Upload Area */}
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-3">
                Upload Files <span className="text-red-500">*</span>
              </label>

              {/* Drag & Drop Area */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative rounded-xl border-2 border-dashed transition-all ${
                  isDragging
                    ? "border-teal-500 bg-teal-50"
                    : "border-slate-300 bg-slate-50 hover:border-slate-400"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileInputChange}
                  className="hidden"
                  disabled={isUploading}
                />

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="cursor-pointer p-8 sm:p-12 text-center"
                >
                  <div className="flex justify-center mb-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-100">
                      <Upload size={32} className="text-teal-600" />
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    Drag and drop your files here
                  </h3>
                  <p className="text-sm text-slate-600 mb-4">
                    or click to browse from your computer
                  </p>
                  <p className="text-xs text-slate-500">
                    Supported formats: PDF, JPG, JPEG, PNG (Max 10 files, 10MB
                    each)
                  </p>
                </div>
              </div>
            </div>

            {/* File Preview List */}
            {files.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-slate-900">
                    Selected Files ({files.length}/10)
                  </h4>
                  <button
                    type="button"
                    onClick={() => setFiles([])}
                    className="text-xs font-medium text-red-600 hover:text-red-700 transition"
                  >
                    Clear All
                  </button>
                </div>
                <div className="space-y-2">
                  {files.map((file, index) => (
                    <FilePreviewItem
                      key={`${file.name}-${index}`}
                      file={file}
                      onRemove={() => removeFile(index)}
                    />
                  ))}
                </div>
                <div className="mt-4 rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <p className="text-xs text-slate-600">
                    <span className="font-semibold">Total size:</span>{" "}
                    {formatFileSize(
                      files.reduce((sum, file) => sum + file.size, 0),
                    )}
                  </p>
                </div>
              </div>
            )}

            {/* Upload Progress */}
            {isUploading && <ProgressBar progress={uploadProgress} />}

            {/* Upload Button */}
            <button
              type="submit"
              disabled={files.length === 0 || isUploading}
              className="w-full rounded-lg bg-gradient-to-r from-teal-600 to-teal-700 px-6 py-3 text-center font-semibold text-white shadow-sm hover:from-teal-700 hover:to-teal-800 disabled:from-slate-400 disabled:to-slate-400 disabled:cursor-not-allowed transition-all"
            >
              {isUploading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                  Uploading...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Upload size={18} />
                  Upload Documents
                </span>
              )}
            </button>

            {/* Helper Text */}
            <div className="rounded-lg bg-blue-50 border border-blue-200 p-4">
              <p className="text-xs text-blue-800">
                <span className="font-semibold">💡 Tip:</span> You can upload up
                to 10 files at once. Each file should not exceed 10MB. We
                support PDF, JPG, JPEG, and PNG formats.
              </p>
            </div>
          </form>
        </div>

        {/* Info Section */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg bg-white border border-slate-100 p-6 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-2">
              📋 Document Types
            </h3>
            <ul className="text-sm text-slate-600 space-y-1">
              <li>• GST Returns (GSTR-1, GSTR-3B)</li>
              <li>• ITR Forms</li>
              <li>• Bank Statements</li>
              <li>• Invoice & Registers</li>
            </ul>
          </div>

          <div className="rounded-lg bg-white border border-slate-100 p-6 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-2">
              ✓ Best Practices
            </h3>
            <ul className="text-sm text-slate-600 space-y-1">
              <li>• Use clear file names</li>
              <li>• Organize by month</li>
              <li>• Add notes for context</li>
              <li>• Keep documents updated</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
