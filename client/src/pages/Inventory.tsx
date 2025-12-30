import { Button } from "@/components/ui/button";
import { Package } from "lucide-react";

export default function Inventory() {
    return (
        <div className="space-y-6">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-slate-900">Inventory</h1>
                <p className="text-slate-600 mt-2">Manage your stock and products</p>
            </div>

            <div className="flex items-center justify-center p-12 border-2 border-dashed border-slate-200 rounded-lg">
                <div className="text-center">
                    <Package className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900">Inventory Management</h3>
                    <p className="text-slate-500 mb-4">This module is under construction.</p>
                    <Button>Add Product</Button>
                </div>
            </div>
        </div>
    );
}
