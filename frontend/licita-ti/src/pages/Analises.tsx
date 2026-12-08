import { PageHeader } from '../components/PageHeader';
import { Badge } from '../components/Badge';

export function Analises() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="Análises de Mercado"
        subtitle="Inteligência sobre segmentos, valores e concorrência."
        action={<Badge tone="warning">Aguardando API</Badge>}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="card h-72 flex items-center justify-center">
          <p className="text-slate-500">Gráfico de Oportunidades por Segmento</p>
        </div>
        <div className="card h-72 flex items-center justify-center">
          <p className="text-slate-500">Gráfico de Distribuição Geográfica</p>
        </div>
      </div>
      <div className="mt-5 rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-4 text-sm text-amber-200">
        <p className="font-medium">Dependência de backend</p>
        <p className="mt-1 text-amber-200/80">
          Os gráficos de análise dependem de endpoints agregados como <code>GET /api/analises/segmentos</code>.
        </p>
      </div>
    </div>
  );
}
