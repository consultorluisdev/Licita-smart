import { Radar } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Badge } from '../components/Badge';

export function Monitoramento() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="Monitoramento"
        subtitle="Acompanhe prazos, alterações e atualizações nas oportunidades."
        action={<Badge tone="warning">Aguardando API</Badge>}
      />
      <div className="card flex min-h-[400px] flex-col items-center justify-center p-6 text-center">
        <Radar size={48} className="text-slate-600 mb-4" />
        <h3 className="text-lg font-medium text-slate-200">Nenhuma licitação monitorada</h3>
        <p className="mt-2 max-w-md text-sm text-slate-400">
          Quando você favoritar ou monitorar uma oportunidade, ela aparecerá aqui com o histórico de atualizações.
        </p>
        <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-4 text-sm text-amber-200 max-w-lg">
          <p>Funcionalidade dependente do backend. Endpoint esperado: <code>GET /api/monitoramento</code></p>
        </div>
      </div>
    </div>
  );
}
