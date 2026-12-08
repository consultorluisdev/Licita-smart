import { PageHeader } from '../components/PageHeader';

export function Settings() {
  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="Configurações"
        subtitle="Gerencie suas preferências e conta."
      />
      <div className="card p-6 space-y-6">
        <div>
          <h3 className="text-lg font-medium">Preferências de Interface</h3>
          <p className="text-sm text-slate-400 mt-1">O Licita Smart utiliza o tema escuro por padrão.</p>
        </div>
        <div className="h-px bg-white/10 w-full" />
        <div>
          <h3 className="text-lg font-medium">Notificações</h3>
          <p className="text-sm text-slate-400 mt-1">A configuração de alertas por e-mail dependerá do backend.</p>
        </div>
      </div>
    </div>
  );
}
