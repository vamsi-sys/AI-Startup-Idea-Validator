import MetricCard from "@/components/MetricCard";

export default function Dashboard() {
  return (
    <main className="min-h-screen px-10 py-16">
      <h1 className="text-5xl font-bold mb-10">SaaS Analytics</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="MRR" value="$28,900" />
        <MetricCard title="Active Subscribers" value="1,982" />
        <MetricCard title="Churn Rate" value="3.1%" />
        <MetricCard title="Growth" value="+3.5%" />
      </div>

      <div className="mt-12 bg-white/5 rounded-3xl h-64 flex items-center justify-center text-neutral-400">
        Revenue Breakdown (hover animated chart placeholder)
      </div>
    </main>
  );
}
