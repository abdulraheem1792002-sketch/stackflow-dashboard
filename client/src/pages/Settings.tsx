import { Button } from "@/components/ui/button";
import { Settings as SettingsIcon } from "lucide-react";

export default function Settings() {
    return (
        <div className="space-y-6">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-slate-900">Settings</h1>
                <p className="text-slate-600 mt-2">Configure system preferences</p>
            </div>

            <div className="max-w-xl">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-2 bg-slate-100 rounded-lg">
                            <SettingsIcon className="w-6 h-6 text-slate-600" />
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-slate-900">General Settings</h3>
                            <p className="text-sm text-slate-500">Manage your account and preferences</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-end">
                            <Button>Save Changes</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
