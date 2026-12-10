import Link from "next/link";
import { ReadyPickupList } from "@/components/ReadyPickupList";
import { StatCard } from "@/components/StatCard";
import { formatCurrency } from "@/lib/currency";

type AdminDashboardProps = {
  data: {
    todayJobs: number;
    pendingJobs: number;
    pendingTokens: number;
    todayTokens: number;
    readyTokens: number;
    deliveredTokens: number;
    readyJobs: number;
    deliveredJobs: number;
    waitingApprovalJobs: number;
    outsourcedJobs: number;
    warrantyJobs: number;
    todayJobCollection: number;
    todayJobServiceCharge: number;
    todayJobSparesAmount: number;
    todayTokenCollection: number;
    todayTokenServiceCharge: number;
    todayTokenSparesAmount: number;
    monthlyJobCollection: number;
    monthlyJobServiceCharge: number;
    monthlyJobSparesAmount: number;
    monthlyTokenCollection: number;
    monthlyTokenServiceCharge: number;
    monthlyTokenSparesAmount: number;
    pendingJobCollection: number;
    pendingJobServiceCharge: number;
    pendingJobSparesAmount: number;
    pendingTokenCollection: number;
    pendingTokenServiceCharge: number;
    pendingTokenSparesAmount: number;
    readyForPickup: Array<{
      id: string;
      kind?: "job" | "token";
      jobNumber: string;
      brand: string;
      applianceType: string;
      readyAt?: string | Date | null;
      serviceAmount?: number | null;
      serviceCharge?: number | null;
      sparesAmount?: number | null;
      deliveryContactStatus: "not_contacted" | "contacted";
      expectedDeliveryAt?: string | Date | null;
      customer: { name?: string | null; mobile: string };
      completedByTechnician?: { name: string } | null;
      completedByOutsource?: { name: string } | null;
    }>;
  };
};

export function AdminDashboard({ data }: AdminDashboardProps) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <StatCard
          label="Today · Jobs"
          value={formatCurrency(data.todayJobCollection)}
          subtext={`Service ${formatCurrency(data.todayJobServiceCharge)} · Spares ${formatCurrency(data.todayJobSparesAmount)}`}
          valueClassName="text-emerald-800"
        />
        <StatCard
          label="Today · Tokens"
          value={formatCurrency(data.todayTokenCollection)}
          subtext={`Service ${formatCurrency(data.todayTokenServiceCharge)} · Spares ${formatCurrency(data.todayTokenSparesAmount)}`}
          valueClassName="text-blue-700"
        />
        <StatCard
          label="Month · Jobs"
          value={formatCurrency(data.monthlyJobCollection)}
          subtext={`Service ${formatCurrency(data.monthlyJobServiceCharge)} · Spares ${formatCurrency(data.monthlyJobSparesAmount)}`}
          valueClassName="text-emerald-800"
        />
        <StatCard
          label="Month · Tokens"
          value={formatCurrency(data.monthlyTokenCollection)}
          subtext={`Service ${formatCurrency(data.monthlyTokenServiceCharge)} · Spares ${formatCurrency(data.monthlyTokenSparesAmount)}`}
          valueClassName="text-blue-700"
        />
        <StatCard
          label="Pending · Jobs"
          value={formatCurrency(data.pendingJobCollection)}
          subtext={`Service ${formatCurrency(data.pendingJobServiceCharge)} · Spares ${formatCurrency(data.pendingJobSparesAmount)} · Ready, not delivered`}
          valueClassName="text-amber-800"
        />
        <StatCard
          label="Pending · Tokens"
          value={formatCurrency(data.pendingTokenCollection)}
          subtext={`Service ${formatCurrency(data.pendingTokenServiceCharge)} · Spares ${formatCurrency(data.pendingTokenSparesAmount)} · Ready, not delivered`}
          valueClassName="text-amber-800"
        />
      </div>

      <section>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Quick Actions
        </p>
        <div className="grid grid-cols-2 gap-2">
          <Link
            href="/jobs/new"
            prefetch={false}
            className="rounded-md border border-slate-300 bg-white py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            New Job
          </Link>
          <Link
            href="/tokens/new"
            prefetch={false}
            className="rounded-md border border-slate-300 bg-white py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            New Token
          </Link>
          <Link
            href="/tokens?status=Pending"
            prefetch={false}
            className="rounded-md border border-slate-300 bg-white py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Pending Tokens{data.pendingTokens > 0 ? ` (${data.pendingTokens})` : ""}
          </Link>
          <Link
            href="/jobs/ready"
            prefetch={false}
            className="rounded-md border border-slate-300 bg-white py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Ready
          </Link>
          <Link
            href="/jobs/delivery"
            prefetch={false}
            className="rounded-md border border-slate-300 bg-white py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Delivery
          </Link>
        </div>
      </section>

      <section>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Job Stats
        </p>
        <div className="grid grid-cols-2 gap-2">
          <StatCard
            label="Today"
            value={data.todayJobs}
            href="/jobs/search?receivedPeriod=today"
          />
          <StatCard
            label="Pending"
            value={data.pendingJobs}
            href="/jobs/search?status=Pending"
            valueClassName="text-blue-700"
          />
              <StatCard
                label="Warranty"
                value={data.warrantyJobs}
                href="/jobs/pending?warranty=true"
                valueClassName="text-sky-700"
              />
              <StatCard
                label="Outsourced"
                value={data.outsourcedJobs}
                href="/jobs/search?status=Outsourced"
                valueClassName="text-purple-700"
              />
              <StatCard
                label="Ready"
                value={data.readyJobs}
                href="/jobs/search?status=Ready"
                valueClassName="text-emerald-700"
              />
          <StatCard
            label="Delivered"
            value={data.deliveredJobs}
            href="/jobs/search?status=Delivered"
          />
        </div>
      </section>

      <section>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Token Stats
        </p>
        <div className="grid grid-cols-2 gap-2">
          <StatCard
            label="Today"
            value={data.todayTokens}
            href="/tokens?receivedPeriod=today"
          />
          <StatCard
            label="Pending"
            value={data.pendingTokens}
            href="/tokens?status=Pending"
            valueClassName="text-blue-700"
          />
          <StatCard
            label="Ready"
            value={data.readyTokens}
            href="/tokens?status=Ready"
            valueClassName="text-emerald-700"
          />
          <StatCard
            label="Delivered"
            value={data.deliveredTokens}
            href="/tokens?status=Delivered"
          />
        </div>
      </section>

      <ReadyPickupList jobs={data.readyForPickup} showBillSplit />

      <Link
        href="/admin?tab=whatsapp"
        className="block rounded-md border border-slate-300 bg-white py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
      >
        WhatsApp Automation
      </Link>
    </div>
  );
}
