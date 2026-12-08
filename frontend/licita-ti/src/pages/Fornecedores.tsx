import { Building2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

export function Fornecedores() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="Fornecedores"
        subtitle="Acompanhe empresas participantes de compras públicas."
      />
      <div className="card flex min-h-[400px] flex-col items-center justify-center p-6 text-center">
        <Building2 size={48} className="text-slate-600 mb-4" />
        <h3 className="text-lg font-medium text-slate-200">Nenhum fornecedor cadastrado</h3>
        <p className="mt-2 max-w-md text-sm text-slate-400">
          Os dados de fornecedores aparecerão aqui quando o backend retornar os resultados do PNCP.
        </p>
        <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-4 text-sm text-amber-200 max-w-lg">
          <p>Dependência de backend: <code>GET /api/fornecedores</code></p>
        </div>
      </div>
    </div>
  );
}
