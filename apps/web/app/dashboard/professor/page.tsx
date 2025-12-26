import LiveDashboard from '../../components/LiveDashboard';

export default function ProfessorDashboard() {
    return (
        <div className="min-h-screen bg-background">
            <div className="border-b border-gray-800 p-6 flex justify-between items-center bg-black/50 backdrop-blur-md sticky top-0 z-50">
                <h1 className="text-2xl font-bold tracking-tight text-white">Professor <span className="text-primary">Console</span></h1>
                <div className="flex items-center gap-4">
                    <span className="w-3 h-3 bg-success rounded-full animate-pulse shadow-[0_0_10px_#00ff9d]"></span>
                    <span className="text-xs font-mono text-success uppercase">System Operational</span>
                </div>
            </div>
            <LiveDashboard />
        </div>
    );
}
