import type { FormEvent } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { MOTIVOS } from "../conteudo";
import { CampoMoeda, dataPlausivel, periodosDeFerias, Rescisao } from "../hooks/useRescisao";
import { MotivoRescisao } from "../types/Resultado";
import { addDays, addMonths, formatarData, parseDate } from "../utils/datas";
import { formatCurrency, formatCurrencyFromCents } from "../utils/format";
import { calcularDiasAvisoPrevio } from "../utils/rescisao";
import { Campo, Escolha, Marcar, MensagemErro } from "./campos";

/** R$ 300,00: abaixo disso, quase sempre faltou digitar os centavos. */
const SALARIO_SUSPEITO = 30000;
const FERIAS_VISIVEIS = 3;

interface FormularioProps {
  rescisao: Rescisao;
  aoEnviar: (e: FormEvent) => void;
}

function FeriasPendentes({
  rescisao: { campos, errosVisiveis, mudar },
}: {
  rescisao: Rescisao;
}) {
  const { dataAdmissao, dataDemissao, feriasPendentes } = campos;
  const anos = periodosDeFerias(campos);
  const inicio = parseDate(dataAdmissao);
  const saida = parseDate(dataDemissao);
  if (anos.length === 0 || !inicio || !saida) return null;

  const opcao = (ano: number) => {
    const meses = (ano - inicio.getFullYear()) * 12;
    const de = addMonths(inicio, meses);
    const ate = addDays(addMonths(inicio, meses + 12), -1);
    const emDobro = addDays(saida, 1) > addMonths(inicio, meses + 24);
    return (
      <Marcar
        key={ano}
        id={`ferias-${ano}`}
        nome="ferias"
        rotulo={`De ${formatarData(de)} a ${formatarData(ate)}`}
        ajuda={emDobro ? "O prazo da empresa passou: entram em dobro." : undefined}
        marcado={feriasPendentes.includes(ano)}
        aoMudar={(marcado) => {
          mudar(
            "feriasPendentes",
            marcado
              ? [...feriasPendentes, ano]
              : feriasPendentes.filter((outro) => outro !== ano)
          );
          if (marcado) mudar("tirouTodasFerias", false);
        }}
      />
    );
  };
  const antigos = anos.slice(FERIAS_VISIVEIS);

  return (
    <fieldset
      role="group"
      aria-describedby={errosVisiveis.ferias ? "ferias-ajuda ferias-erro" : "ferias-ajuda"}
    >
      <legend className="text-2xl font-extrabold leading-tight tracking-[-0.015em]">
        Ficaram férias sem tirar?
      </legend>
      <p id="ferias-ajuda" className="mb-2 mt-1 text-base text-petroleo-medio">
        Cada período é um ano de trabalho. Marque os que ainda não viraram descanso.
      </p>
      <Marcar
        id="tirouTodasFerias"
        nome="ferias"
        rotulo="Tirei todas"
        marcado={campos.tirouTodasFerias}
        aoMudar={(marcado) => {
          mudar("tirouTodasFerias", marcado);
          if (marcado) mudar("feriasPendentes", []);
        }}
      />
      {anos.slice(0, FERIAS_VISIVEIS).map(opcao)}
      {antigos.length > 0 && (
        <details className="group">
          <summary className="flex min-h-[3rem] cursor-pointer list-none items-center gap-2 font-bold underline">
            Períodos mais antigos ({antigos.length})
            <ChevronDownIcon
              aria-hidden="true"
              className="h-5 w-5 shrink-0 stroke-2 transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          {antigos.map(opcao)}
        </details>
      )}
      <MensagemErro id="ferias-erro">{errosVisiveis.ferias}</MensagemErro>
    </fieldset>
  );
}

export function Formulario({ rescisao, aoEnviar }: FormularioProps) {
  const { campos, errosVisiveis: erros, mudar, mudarMoeda } = rescisao;
  const { motivo } = campos;
  const pedido = motivo === MotivoRescisao.PEDIDO_DEMISSAO;
  const justaCausa = motivo === MotivoRescisao.DEMISSAO_COM_JUSTA_CAUSA;
  const centavos = Number(campos.ultimoSalario);
  const datasProntas =
    dataPlausivel(campos.dataAdmissao) &&
    dataPlausivel(campos.dataDemissao) &&
    campos.dataAdmissao <= campos.dataDemissao;
  const diasAviso = datasProntas
    ? calcularDiasAvisoPrevio(campos.dataAdmissao, campos.dataDemissao)
    : null;

  const moeda = (campo: CampoMoeda) => ({
    id: campo,
    type: "text",
    inputMode: "numeric" as const,
    autoComplete: "off",
    placeholder: "R$ 0,00",
    value: campos[campo] ? formatCurrencyFromCents(campos[campo]) : "",
    onChange: (e: { target: { value: string } }) => mudarMoeda(campo, e.target.value),
  });

  return (
    <form onSubmit={aoEnviar} noValidate className="space-y-10" aria-label="Dados da rescisão">
      <Escolha
        nome="motivo"
        legenda="Como o contrato terminou?"
        ajuda="Não vale para contrato de experiência ou temporário."
        opcoes={MOTIVOS}
        valor={motivo}
        erro={erros.motivo}
        aoMudar={(valor) => mudar("motivo", valor)}
      />

      <fieldset>
        <legend className="mb-3 text-2xl font-extrabold leading-tight tracking-[-0.015em]">
          Datas e salário
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Campo
            id="dataAdmissao"
            rotulo="Data de admissão"
            type="date"
            min="1950-01-01"
            max="2099-12-31"
            required
            value={campos.dataAdmissao}
            erro={erros.dataAdmissao}
            onChange={(e) => mudar("dataAdmissao", e.target.value)}
          />
          <Campo
            id="dataDemissao"
            rotulo="Último dia"
            type="date"
            min="1950-01-01"
            max="2099-12-31"
            required
            value={campos.dataDemissao}
            erro={erros.dataDemissao}
            ajuda="Se saiu na hora, é o dia da saída. Se cumpriu o aviso, é o último dia dele."
            onChange={(e) => mudar("dataDemissao", e.target.value)}
          />
          <Campo
            {...moeda("ultimoSalario")}
            rotulo="Último salário bruto"
            required
            erro={erros.ultimoSalario}
            ajuda={
              centavos > 0 && centavos < SALARIO_SUSPEITO
                ? `Está ${formatCurrency(centavos / 100)}. Os dois últimos números são os centavos.`
                : "O valor do contracheque, antes dos descontos."
            }
          />
          <Campo
            {...moeda("adiantamento13")}
            rotulo="13º já recebido no ano (opcional)"
            ajuda="Some as parcelas brutas. Se não recebeu, deixe em branco."
          />
        </div>
      </fieldset>

      {motivo &&
        !justaCausa &&
        (pedido ? (
          <Escolha
            key="pedido"
            nome="aviso"
            legenda="E o aviso prévio?"
            opcoes={[
              {
                valor: "cumprido",
                nome: "Cumpri ou fui dispensado",
                ajuda: "Nada é descontado",
              },
              {
                valor: "descontado",
                nome: "Não cumpri",
                ajuda: "A empresa pode descontar um salário",
              },
            ]}
            valor={campos.avisoPedido}
            erro={erros.aviso}
            aoMudar={(valor) => mudar("avisoPedido", valor)}
          />
        ) : (
          <Escolha
            key="empresa"
            nome="aviso"
            legenda="E o aviso prévio?"
            ajuda="Não sabe? A carta de aviso que a empresa entregou diz se ele é indenizado ou trabalhado."
            opcoes={[
              {
                valor: "indenizado",
                nome: "Saí na hora",
                ajuda: `Indenizado: a empresa paga ${
                  motivo === MotivoRescisao.ACORDO
                    ? "metade do aviso"
                    : diasAviso
                    ? `${diasAviso} dias`
                    : "os dias de aviso"
                }`,
              },
              {
                valor: "trabalhado",
                nome: "Trabalhei o aviso",
                ajuda: "Os dias já entram no salário",
              },
            ]}
            valor={campos.avisoEmpresa}
            erro={erros.aviso}
            aoMudar={(valor) => mudar("avisoEmpresa", valor)}
          />
        ))}

      <FeriasPendentes rescisao={rescisao} />

      <details className="group rounded-placa border-2 border-borda bg-branco">
        <summary className="flex min-h-[3.5rem] cursor-pointer list-none items-center justify-between gap-4 rounded-placa px-5 py-3">
          <span>
            <span className="block text-lg font-bold leading-snug">Deixar o valor mais exato</span>
            <span className="block text-base leading-snug text-petroleo-medio">
              Opcional: horas extras, saldo do FGTS e dependentes
            </span>
          </span>
          <ChevronDownIcon
            aria-hidden="true"
            className="h-6 w-6 shrink-0 stroke-2 transition-transform duration-200 group-open:rotate-180"
          />
        </summary>
        <div className="grid gap-5 px-5 pb-5 pt-2 sm:grid-cols-2">
          <Campo
            {...moeda("mediaVariaveis")}
            rotulo="Média mensal de extras"
            ajuda="Horas extras, comissões e adicionais, na média dos últimos 12 meses."
          />
          <Campo
            {...moeda("saldoFgts")}
            rotulo="Saldo do FGTS deste emprego"
            ajuda="No app FGTS, é o “saldo para fins rescisórios”. Sem ele, usamos uma estimativa."
          />
          <Campo
            id="dependentes"
            rotulo="Dependentes no Imposto de Renda"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="0"
            value={campos.dependentes}
            ajuda="Podem reduzir o imposto retido."
            onChange={(e) =>
              mudar("dependentes", e.target.value.replace(/\D/g, "").slice(0, 2))
            }
          />
          <div className="space-y-3 sm:col-span-2">
            {!justaCausa && (
              <Marcar
                id="tirouFeriasAtuais"
                rotulo="Já tirei as férias do período atual"
                ajuda="Só para quem teve férias coletivas ou antecipadas."
                marcado={campos.tirouFeriasAtuais}
                aoMudar={(marcado) => mudar("tirouFeriasAtuais", marcado)}
              />
            )}
            {!justaCausa && !pedido && (
              <Marcar
                id="saqueAniversario"
                rotulo="Optei pelo saque-aniversário do FGTS"
                marcado={campos.saqueAniversario}
                aoMudar={(marcado) => mudar("saqueAniversario", marcado)}
              />
            )}
          </div>
        </div>
      </details>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="botao-cheio min-h-[3.5rem] text-xl sm:flex-1">
          {rescisao.resultado ? "Ver a conta" : "Calcular rescisão"}
        </button>
        {rescisao.desfazer ? (
          <button type="button" className="botao-vazado min-h-[3.5rem]" onClick={rescisao.desfazer}>
            Desfazer limpeza
          </button>
        ) : (
          <button
            type="button"
            className="botao-vazado min-h-[3.5rem]"
            onClick={() => !rescisao.vazio && rescisao.recomecar()}
          >
            Limpar tudo
          </button>
        )}
      </div>
    </form>
  );
}
