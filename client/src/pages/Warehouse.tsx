import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

export default function Warehouse() {
    return (
        <div className="space-y-6">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-slate-900">Warehouse</h1>
                <p className="text-slate-600 mt-2">Manage warehouse locations</p>
            </div>

            <div className="flex items-center justify-center p-12 border-2 border-dashed border-slate-200 rounded-lg">
                <div className="text-center">
                    <MapPin className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900">Locations Overview</h3>
                    <p className="text-slate-500 mb-4">Map integration coming soon.</p>
                    <Button>Add Location</Button>
                </div>
            </div>
        </div>
    );
}
