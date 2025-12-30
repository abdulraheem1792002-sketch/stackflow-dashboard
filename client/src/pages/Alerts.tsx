import { Button } from "@/components/ui/button";
import { AlertTriangle, Bell } from "lucide-react";

export default function Alerts() {
    return (
        <div className="space-y-6">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-slate-900">Alerts</h1>
                <p className="text-slate-600 mt-2">Monitor critical stock updates</p>
            </div>

            <div className="flex items-center justify-center p-12 border-2 border-dashed border-slate-200 rounded-lg">
                <div className="text-center">
                    <AlertTriangle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900">Alert Center</h3>
                    <p className="text-slate-500 mb-4">No active alerts to display.</p>
                    <Button variant="outline">
                        <Bell className="w-4 h-4 mr-2" />
                        Configure Notifications
                    </Button>
                </div>
            </div>
        </div>
    );
}
