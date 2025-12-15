import CursorGlow from "@/components/CursorGlow";
import FloatingPanel from "@/components/FloatingPanel";
import AnimatedButton from "@/components/AnimatedButton";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 relative">
      <CursorGlow />

      <div className="max-w-6xl w-full">
        <FloatingPanel>
          <div className="grid md:grid-cols-2 gap-12">
            {/* LEFT */}
            <div>
              <h1 className="text-4xl font-bold mb-4">
                AI Startup Idea Validator
              </h1>
              <p className="text-neutral-400 mb-8">
                Every big business starts small — dream big and take the first leap.
              </p>

              <input
                placeholder="Startup idea title"
                className="w-full mb-4 p-4 rounded-xl bg-black/40 border border-white/10"
              />

              <textarea
                placeholder="Describe your startup idea..."
                className="w-full h-32 mb-6 p-4 rounded-xl bg-black/40 border border-white/10"
              />

              <AnimatedButton label="Validate Idea" />
            </div>

            {/* RIGHT */}
            <div className="bg-black/40 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-4">
                AI Analysis Includes
              </h3>
              <ul className="space-y-3 text-neutral-300">
                <li>✔ Problem clarity</li>
                <li>✔ Target customer</li>
                <li>✔ Market potential</li>
                <li>✔ Competitor landscape</li>
                <li>✔ Tech stack</li>
                <li>✔ Risk level</li>
                <li>✔ Profitability score</li>
              </ul>
            </div>
          </div>
        </FloatingPanel>
      </div>
    </main>
  );
}
