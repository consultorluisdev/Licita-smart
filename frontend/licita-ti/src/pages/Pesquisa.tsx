import { Search } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Badge } from '../components/Badge';

export function Pesquisa() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="Pesquisa Inteligente"
        subtitle="Encontre oportunidades por palavras-chave, órgãos ou objetos específicos."
        action={<Badge tone="info">Em breve</Badge>}
      />
      <div className="card p-6">
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0B1020] px-4 py-3">
          <Search className="text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Ex: aquisição de softwares, licenças, computadores..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
            disabled
          />
        </div>

        <div className="mt-8 rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-4 text-sm text-amber-200">
          <p className="font-medium">Dependência de backend</p>
          <p className="mt-1 text-amber-200/80">
            A interface de pesquisa avançada está pronta, mas depende da implementação do endpoint de busca no backend.
          </p>
        </div>
      </div>
    </div>
  );
}
