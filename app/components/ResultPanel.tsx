"use client"

export default function ResultPanel() {
    return (
        <div className="w-[420px] p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 shadow-xl">
            <h2 className="text-xl font-semibold mb-4 text-indigo-400 tracking-wide">Detection Result</h2>
            <p>Expression: <span className="font-semibold text-lg text-green-400">Neutral</span></p>
            <p>Posture: <span className="font-semibold text-lg text-green-400">Attentive</span></p>
        </div>
    )
}