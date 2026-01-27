import type { ChangeEvent } from "react";
import {
  FormData,
  PeriodoFeriasVencidas,
} from "../types/Resultado";
import {
  calcularMesesFeriasProporcionais,
  listarPeriodosAquisitivosVencidos,
} from "../utils/rescisao";

interface FeriasSectionProps {
  formData: FormData;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onAddPeriodo: () => void;
  onRemovePeriodo: (id: string) => void;
  onPeriodoChange: (id: string, anoInicio: number) => void;
}

export function FeriasSection({
  formData,
  onChange,
  onAddPeriodo,
  onRemovePeriodo,
  onPeriodoChange,
}: FeriasSectionProps) {
  const anosDisponiveis = listarPeriodosAquisitivosVencidos(
    formData.dataAdmissao,
    formData.dataDemissao
  );

  const mesesFerias = calcularMesesFeriasProporcionais(
    formData.dataAdmissao,
    formData.dataDemissao
  );

  const canSelectPeriodos =
    formData.dataAdmissao && formData.dataDemissao && anosDisponiveis.length > 0;

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          name="temFeriasVencidas"
          checked={formData.temFeriasVencidas}
          onChange={onChange}
          className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
        />
        <label className="text-sm font-medium text-slate-700">
          Possui férias vencidas não gozadas?
        </label>
      </div>

      {formData.temFeriasVencidas && (
        <div className="space-y-3">
          {formData.feriasPeriodosVencidos.map(
            ({ id, anoInicio }: PeriodoFeriasVencidas) => (
              <div key={id} className="flex flex-wrap items-center gap-2">
                <select
                  value={anoInicio || ""}
                  onChange={(e) => onPeriodoChange(id, Number(e.target.value))}
                  className="flex-1 min-w-[220px] px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
                  disabled={!canSelectPeriodos}
                >
                  <option value="">Selecione o período</option>
                  {anosDisponiveis.map((ano) => (
                    <option key={ano} value={ano}>
                      Período aquisitivo: {ano}-{ano + 1}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => onRemovePeriodo(id)}
                  className="text-sm font-medium text-slate-600 hover:text-slate-900"
                >
                  Remover
                </button>
              </div>
            )
          )}

          <button
            type="button"
            onClick={onAddPeriodo}
            className="px-4 py-2 border border-slate-300 rounded-md shadow-sm text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900"
            disabled={!canSelectPeriodos}
          >
            Adicionar período
          </button>

          {!canSelectPeriodos && (
            <small className="text-slate-500 block">
              Informe as datas para habilitar os períodos disponíveis.
            </small>
          )}
        </div>
      )}

      <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
        <div className="flex items-center justify-between text-sm text-slate-700">
          <span>Férias proporcionais (período atual)</span>
          <span className="font-semibold text-slate-900">{mesesFerias}/12</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          name="incluirFeriasProporcionais"
          checked={formData.incluirFeriasProporcionais}
          onChange={onChange}
          className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
        />
        <label className="text-sm font-medium text-slate-700">
          Incluir férias proporcionais no cálculo
        </label>
      </div>
    </div>
  );
}
