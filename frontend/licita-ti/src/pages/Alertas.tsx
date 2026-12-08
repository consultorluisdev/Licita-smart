import { Bell } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Badge } from '../components/Badge';

export function Alertas() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="Central de Alertas"
        subtitle="Notificações sobre novas oportunidades e prazos próximos."
        action={<Badge tone="neutral">0 não lidos</Badge>}
      />
      <div className="card p-6">
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Bell size={48} className="text-slate-600 mb-4" />
          <h3 className="text-lg font-medium text-slate-200">Nenhum alerta no momento</h3>
          <p className="mt-2 text-sm text-slate-400">Seus alertas de licitações aparecerão aqui.</p>
        </div>
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-4 text-sm text-amber-200">
          <p className="font-medium">Dependência de backend</p>
          <p className="mt-1 text-amber-200/80">
            Endpoint esperado: <code>GET /api/alertas</code>
          </p>
        </div>
      </div>
    </div>
  );
}
