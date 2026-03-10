"use client";

import React from "react";
import { useRef } from "react";

export default function CameraSection() {
    const videoRef = useRef<HTMLVideoElement>(null);

    const startCamera = async () => {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if(videoRef.current) {
            videoRef.current.srcObject = stream;
        }
    }

    return (
        <div className="flex flex-col items-center gap-6 p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl shadow-xl">
            <button onClick={startCamera} className="px-6 py-3 rounded-lg bg-blue-500 hover:bg-blue-600 transition-all duration-200 shadow-lg hover:shadow-blue-500/40 font-medium">Start Camera</button>
            <video ref={videoRef} autoPlay className="w-[520px] rounded-xl border border-white/10 shadow-2xl" />
        </div>
    )
}