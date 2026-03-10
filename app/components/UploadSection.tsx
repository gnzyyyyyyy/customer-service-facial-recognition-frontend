"use client";
import { useState } from "react";

export default function UplaodSection() {

    const [videoURL, setVideoURL] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setLoading(true)

        const url = URL.createObjectURL(file);
        setTimeout(() => {
            setVideoURL(url);
            setLoading(false);
        }, 1500)
    }

    return (
        <div className="flex flex-col items-center gap-6 p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl shadow-xl w-[520px]">

            <h2 className="text-xl font-semibold text-indigo-400">
                Upload Video
            </h2>

            <input
                type="file"
                accept="video/*"
                onChange={handleUpload}
                className="file:px-4 file:py-2 file:rounded-lg file:border-0 file:bg-indigo-500 file:text-white file:font-medium hover:file:bg-indigo-600 transition cursor-pointer text-sm text-gray-300"
            />

            {/* Loading State */}
            {loading && (
                <div className="flex flex-col items-center gap-2">

                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-400"></div>

                <p className="text-sm text-gray-400">
                    Processing video...
                </p>

                </div>
            )}

            {/* Video Preview */}
            {videoURL && !loading && (
                <video
                src={videoURL}
                controls
                className="rounded-xl border border-white/10 shadow-2xl w-full"
                />
            )}

            </div>
    )
}