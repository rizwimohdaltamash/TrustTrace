// StatusBadge component - reflects workflow stages without implying verification
import { Badge } from "@/components/ui/badge";

const statusStyles = {
    Draft: "bg-slate-100 text-slate-700 border border-slate-200",
    Submitted: "bg-amber-50 text-amber-700 border border-amber-200",
    Published: "bg-emerald-50 text-emerald-700 border border-emerald-200",
};

const StatusBadge = ({ status }) => (
    <Badge className={statusStyles[status] || "bg-slate-100 text-slate-700 border border-slate-200"}>
        {status}
    </Badge>
);

export default StatusBadge;
