import { CheckCircle2, AlertCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Badge } from '../components/Badge';

export function Integracoes() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="Integrações"
        subtitle="Status das fontes de dados e serviços."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {/* PNCP */}
        <div className="card p-5 border border-emerald-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={20} className="text-emerald-400" />
              <h3 className="font-medium">PNCP</h3>
            </div>
            <Badge tone="success">Conectado</Badge>
          </div>
          <p className="mt-2 text-sm text-slate-400">Fonte principal de oportunidades públicas.</p>
        </div>

        {/* Compras.gov.br */}
        <div className="card p-5 border border-amber-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle size={20} className="text-amber-400" />
              <h3 className="font-medium">Compras.gov.br</h3>
            </div>
            <Badge tone="warning">Planejado</Badge>
          </div>
          <p className="mt-2 text-sm text-slate-400">Integração complementar em fase de desenvolvimento.</p>
        </div>

        {/* Ollama */}
        <div className="card p-5 border border-emerald-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={20} className="text-emerald-400" />
              <h3 className="font-medium">Ollama / AI Agent</h3>
            </div>
            <Badge tone="success">Conectado</Badge>
          </div>
          <p className="mt-2 text-sm text-slate-400">Motor de inteligência artificial local.</p>
        </div>
      </div>
    </div>
  );
}
