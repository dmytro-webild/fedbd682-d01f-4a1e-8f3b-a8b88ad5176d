import { Link } from "react-router-dom";
import { ArrowLeft, RefreshCw } from "lucide-react";

export default function RefundPolicyPage() {
  return (
    <div className="py-24 px-6 mx-auto max-w-4xl text-foreground min-h-svh">
      <Link to="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-accent hover:underline mb-8">
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </Link>

      <div className="border-b border-border/40 pb-8 mb-10">
        <div className="flex items-center gap-3 text-accent text-xs font-mono uppercase tracking-widest mb-3">
          <RefreshCw className="h-4 w-4" /> Billing & Terms
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Refund & Cancellation Policy
        </h1>
      </div>

      <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 font-mono text-sm text-foreground/80 leading-relaxed">
        [Final legal text to be inserted by the owner]
      </div>
    </div>
  );
}
