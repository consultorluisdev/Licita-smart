import { Download } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

export function Relatorios() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="Relatórios"
        subtitle="Gere e exporte relatórios de oportunidades."
      />
      <div className="card p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {['Oportunidades Abertas', 'Licitações de TI', 'Por Estado'].map((rel) => (
            <div key={rel} className="border border-white/10 rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-200">{rel}</p>
                <p className="text-xs text-slate-500 mt-1">Gerar relatório PDF/CSV</p>
              </div>
              <button className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition" disabled>
                <Download size={18} className="text-slate-400" />
              </button>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-4 text-sm text-amber-200">
          <p>A geração de arquivos depende da implementação dos endpoints de exportação.</p>
        </div>
      </div>
    </div>
  );
}
