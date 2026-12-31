import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Licença e atribuição — Top Hawks",
  description: "Resumo da licença e atribuição do código da Top Hawks.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8 px-6 py-10 text-slate-100">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.35em] text-teal-200/70">Top Hawks</p>
        <h1 className="text-3xl font-semibold text-white">Licença e atribuição</h1>
        <p className="text-sm text-slate-300">
          O arquivo LICENSE contém a revisão que acompanha este código. Consulte também a{" "}
          <Link className="text-teal-200 hover:text-teal-100" href="https://rhawk.pro/licencas/fastapp">
            página de licença da Top Hawks
          </Link>.
        </p>
      </header>

      <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h2 className="text-xl font-semibold text-white">1. Licença e uso permitido</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-200">
          <li>• A licença é pessoal e concedida a membros ativos e verificados da Top Hawks com acesso oficial.</li>
          <li>• Membros podem baixar, rodar, copiar, modificar e adaptar o software para criar e operar suas próprias soluções, inclusive comerciais, e disponibilizá-las ao público final, desde que respeitem estas condições.</li>
          <li>• Mantenha a atribuição à Top Hawks e a Ronnald Hawk e preserve os avisos da licença.
          </li>
        </ul>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h2 className="text-xl font-semibold text-white">2. Marcas e links oficiais</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-200">
          <li>• Comunidade: Top Hawks</li>
          <li>
            • Site:{" "}
            <Link className="text-teal-200 hover:text-teal-100" href="https://www.rhawk.pro/">
              https://www.rhawk.pro/
            </Link>
          </li>
          <li>
            • YouTube:{" "}
            <Link
              className="text-teal-200 hover:text-teal-100"
              href="https://www.youtube.com/channel/UCPiCs9REsEymr43a0ceL_BQ"
            >
              Canal do Ronnald Hawk
            </Link>
          </li>
        </ul>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h2 className="text-xl font-semibold text-white">3. Monitoramento discreto</h2>
        <p className="mt-3 text-sm text-slate-200">
          Este app envia um sinal leve de uso para rhawk.pro para identificar domínios que hospedam o material. O
          payload inclui origem, nome do app, autor e timestamp, sem dados sensíveis.
        </p>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h2 className="text-xl font-semibold text-white">4. Distribuição e limitações</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-200">
          <li>• O uso do código ou de derivados em ofertas educacionais segue as restrições do LICENSE, inclusive para ofertas gratuitas.</li>
          <li>• É vedado apresentar o software ou derivados como criação original sem atribuir à Top Hawks/Ronnald Hawk.</li>
          <li>• Não remover avisos de direitos autorais ou os termos desta licença.</li>
          <li>• Mantenha os repositórios privados. O acesso pode incluir membros ativos que já tenham acesso oficial ao mesmo material e pessoas autorizadas nos limites do LICENSE.</li>
          <li>• Se a assinatura terminar sem infração, o ex-membro pode manter soluções que já estavam publicadas e em uso por usuários finais, nos limites do LICENSE.</li>
          <li>• As consequências de violação e encerramento estão descritas no LICENSE.</li>
        </ul>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h2 className="text-xl font-semibold text-white">5. Garantias e responsabilidade</h2>
        <p className="mt-3 text-sm text-slate-200">
          O software é fornecido “no estado em que se encontra”. Aplicam-se as limitações de garantia e responsabilidade
          descritas no LICENSE, preservadas as garantias e responsabilidades exigidas por lei.
        </p>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h2 className="text-xl font-semibold text-white">6. Contato</h2>
        <p className="mt-3 text-sm text-slate-200">
          Para dúvidas ou permissões adicionais, acesse{" "}
          <Link className="text-teal-200 hover:text-teal-100" href="https://www.rhawk.pro/">
            rhawk.pro
          </Link>{" "}
          ou entre em contato via comunidade Top Hawks.
        </p>
      </section>

      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Atualizado por Ronnald Hawk</p>
    </div>
  );
}
