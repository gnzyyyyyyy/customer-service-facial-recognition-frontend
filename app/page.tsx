import Header from "./components/Header"
import CameraSection from "./components/CameraSection"
import UploadSection from "./components/UploadSection"
import ResultPanel from "./components/ResultPanel"

export default function Home() {

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col items-center gap-10 p-10">

      <Header />

      <CameraSection />

      <UploadSection />

      <ResultPanel />

    </main>
  )
}