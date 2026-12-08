import { Star } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

export function Favoritos() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="Favoritos"
        subtitle="Oportunidades salvas para análise posterior."
      />
      <div className="card flex min-h-[400px] flex-col items-center justify-center p-6 text-center">
        <Star size={48} className="text-slate-600 mb-4" />
        <h3 className="text-lg font-medium text-slate-200">Nenhum favorito ainda</h3>
        <p className="mt-2 text-sm text-slate-400">
          Clique na estrela em uma licitação para salvá-la aqui.
        </p>
        <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-4 text-sm text-amber-200">
          <p>Dependência de backend: <code>GET /api/favoritos</code></p>
        </div>
      </div>
    </div>
  );
}
