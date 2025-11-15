
import React, { useState } from "react";
import { LuFileVideo } from "react-icons/lu";
import { LuFileUp } from "react-icons/lu";
const mockUploads = [
  {
    name: "Newfolder.zip",
    totalSize: "1GB",
    uploadedSize: "512MB",
    duration: "8s",
    speed: "64MB/s",
    status: "uploading",
    progress: 50,
    color: "bg-purple-500",
  },
  {
    name: "Goodfriday-title.mp4",
    totalSize: "250MB",
    uploadedSize: "200MB",
    duration: "10s",
    speed: "20MB/s",
    status: "uploading",
    progress: 80,
    color: "bg-orange-500",
  },
];

export default function FileUpload() {
  const [files, setFiles] = useState(mockUploads);

  const cancelUpload = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const cancelAll = () => {
    setFiles([]);
  };

  // Simulate Upload
  const handleFileUpload = (event) => {
    const selectedFiles = Array.from(event.target.files);
    const newUploads = selectedFiles.map((file) => ({
      name: file.name,
      totalSize: `${(file.size / (1024 * 1024)).toFixed(2)}MB`,
      uploadedSize: "0MB",
      duration: "—",
      speed: "—",
      status: "uploading",
      progress: 0,
      color: "bg-blue-500",
    }));

    setFiles((prev) => [...prev, ...newUploads]);

    // Fake progress simulation
    newUploads.forEach((upload, i) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setFiles((prev) =>
          prev.map((f) =>
            f.name === upload.name
              ? {
                  ...f,
                  progress: progress,
                  uploadedSize: `${(
                    (parseFloat(upload.totalSize) * progress) /
                    100
                  ).toFixed(2)}MB`,
                  status: progress === 100 ? "done" : "uploading",
                  color: progress === 100 ? "bg-green-500" : "bg-blue-500",
                }
              : f
          )
        );
        if (progress >= 100) clearInterval(interval);
      }, 500);
    });
  };

  return (
    <div className="p-6  max-w-3xl mx-auto">
      {/* Upload Box */}
      <h1 className="text-[24px]  py-[30px] font-semibold">Video Upload</h1>
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center text-gray-500">
        <div className="flex flex-col items-center space-y-2">
          <div className="text-[45px]"><LuFileUp /></div>
          <p>Drag and drop files here or click</p>
          <label className="cursor-pointer mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Upload File
            <input
              type="file"
              multiple
              className="hidden"
              onChange={handleFileUpload}
            />
          </label>
        </div>
      </div>

      {/* Uploading List */}
      <div className="mt-6 space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">
            Uploading {files.length} Files
          </h2>
          {files.length > 0 && (
            <button
              onClick={cancelAll}
              className="text-sm text-blue-600 hover:underline"
            >
              Cancel All
            </button>
          )}
        </div>

        {files.map((file, index) => (
          <div
            key={index}
            className="border rounded-lg p-4 space-y-3 shadow-sm bg-white"
          >
            <div className="flex justify-between  items-center">
<div className="one flex items-center gap-x-[20px]">
                    <div className="gol flex justify-center items-center h-[65px] w-[65px] rounded-full bg-gray-100">
                        <LuFileVideo className="text-[35px] text-purple-500 " />
                    </div>
              <p className="font-medium">{file.name}</p>
</div>
              <button
                onClick={() => cancelUpload(index)}
                className="text-red-500 text-xl"
              >
                ×
              </button>
            </div>

            <div className="w-full bg-gray-200 h-2 rounded">
              <div
                className={`${file.color} h-2 rounded`}
                style={{ width: `${file.progress}%` }}
              />
            </div>

            <div className="text-sm text-gray-600 flex justify-between">
              <span>
                {file.status === "done"
                  ? "Upload Done"
                  : `Uploading: ${file.uploadedSize}/${file.totalSize}`}
              </span>
              <span>{file.duration} • {file.speed}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
