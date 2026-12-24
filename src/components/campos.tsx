import type { InputHTMLAttributes, ReactNode } from "react";

export function MensagemErro({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 font-semibold text-erro">
      {children}
    </p>
  );
}

interface CampoProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  rotulo: string;
  ajuda?: ReactNode;
  erro?: string;
}

export function Campo({ id, rotulo, ajuda, erro, ...input }: CampoProps) {
  const descricoes = [ajuda && `${id}-ajuda`, erro && `${id}-erro`].filter(Boolean);
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-bold">
        {rotulo}
      </label>
      <input
        id={id}
        className="campo"
        aria-invalid={erro ? true : undefined}
        aria-describedby={descricoes.join(" ") || undefined}
        {...input}
      />
      {ajuda && (
        <p id={`${id}-ajuda`} className="mt-1.5 text-base leading-snug text-petroleo-medio">
          {ajuda}
        </p>
      )}
      <MensagemErro id={`${id}-erro`}>{erro}</MensagemErro>
    </div>
  );
}

interface Opcao<T extends string> {
  valor: T;
  nome: string;
  ajuda: string;
}

interface EscolhaProps<T extends string> {
  nome: string;
  legenda: string;
  ajuda?: string;
  opcoes: Opcao<T>[];
  valor: T | "";
  erro?: string;
  aoMudar: (valor: T) => void;
}

/** Placas que se preenchem de petróleo quando marcadas. */
export function Escolha<T extends string>({
  nome,
  legenda,
  ajuda,
  opcoes,
  valor,
  erro,
  aoMudar,
}: EscolhaProps<T>) {
  return (
    <fieldset
      role="radiogroup"
      aria-labelledby={`${nome}-legenda`}
      aria-describedby={[ajuda && `${nome}-ajuda`, erro && `${nome}-erro`].filter(Boolean).join(" ") || undefined}
      aria-invalid={erro ? true : undefined}
      aria-required="true"
    >
      <legend id={`${nome}-legenda`} className="mb-3 text-2xl font-extrabold leading-tight tracking-[-0.015em]">
        {legenda}
      </legend>
      {ajuda && (
        <p id={`${nome}-ajuda`} className="-mt-2 mb-3 text-base leading-snug text-petroleo-medio">
          {ajuda}
        </p>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        {opcoes.map((opcao) => (
          <label
            key={opcao.valor}
            className="opcao"
          >
            <input
              type="radio"
              name={nome}
              value={opcao.valor}
              checked={valor === opcao.valor}
              onChange={() => aoMudar(opcao.valor)}
              required
            />
            <span className="leading-snug">
              <span className="block text-lg font-bold leading-snug">{opcao.nome}</span>
              <span className="block text-base text-petroleo-medio [label:has(:checked)_&]:text-petroleo-claro">
                {opcao.ajuda}
              </span>
            </span>
          </label>
        ))}
      </div>
      <MensagemErro id={`${nome}-erro`}>{erro}</MensagemErro>
    </fieldset>
  );
}

interface MarcarProps {
  id: string;
  nome?: string;
  rotulo: string;
  ajuda?: ReactNode;
  marcado: boolean;
  aoMudar: (marcado: boolean) => void;
}

export function Marcar({ id, nome, rotulo, ajuda, marcado, aoMudar }: MarcarProps) {
  return (
    <div>
      <label className="flex min-h-[3rem] cursor-pointer items-center gap-3 py-1">
        <input
          id={id}
          name={nome}
          type="checkbox"
          checked={marcado}
          onChange={(e) => aoMudar(e.target.checked)}
          aria-describedby={ajuda ? `${id}-ajuda` : undefined}
        />
        <span className="font-bold leading-snug">{rotulo}</span>
      </label>
      {ajuda && (
        <p id={`${id}-ajuda`} className="pl-9 text-base leading-snug text-petroleo-medio">
          {ajuda}
        </p>
      )}
    </div>
  );
}
