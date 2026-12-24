import type { ChangeEvent } from "react";
import {
  FormData,
  PeriodoFeriasVencidas,
} from "../types/Resultado";
import {
  calcularMesesFeriasProporcionais,
  listarPeriodosAquisitivosVencidos,
} from "../utils/rescisao";
import { SunIcon, TrashIcon, CalendarDaysIcon } from "@heroicons/react/24/outline";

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
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-4 transition-all hover:shadow-md">
        <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-3 pb-2 border-b border-slate-100">
            <SunIcon className="h-4 w-4 text-orange-500" />
            Férias Vencidas
        </h4>
        
        <div className="flex items-center gap-3 mb-4">
            <input
            type="checkbox"
            name="temFeriasVencidas"
            checked={formData.temFeriasVencidas}
            onChange={onChange}
            className="h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
            id="feriasVencidasCheck"
            />
            <label htmlFor="feriasVencidasCheck" className="text-sm font-medium text-slate-700 cursor-pointer select-none">
            Possui férias vencidas não gozadas?
            </label>
        </div>

        {formData.temFeriasVencidas && (
            <div className="mt-3 space-y-3 pl-8 animate-fadeIn">
            {formData.feriasPeriodosVencidos.map(
                ({ id, anoInicio }: PeriodoFeriasVencidas) => (
                <div key={id} className="flex flex-wrap items-center gap-2">
                    <div className="relative flex-1 min-w-[200px]">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <CalendarDaysIcon className="h-4 w-4 text-slate-400" />
                        </div>
                        <select
                        value={anoInicio || ""}
                        onChange={(e) => onPeriodoChange(id, Number(e.target.value))}
                        className="pl-9 w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                        disabled={!canSelectPeriodos}
                        >
                        <option value="">Selecione o período</option>
                        {anosDisponiveis.map((ano) => (
                            <option
                            key={ano}
                            value={ano}
                            disabled={formData.feriasPeriodosVencidos.some(
                                (p) => p.anoInicio === ano && p.id !== id
                            )}
                            >
                            Período aquisitivo: {ano}-{ano + 1}
                            </option>
                        ))}
                        </select>
                    </div>
                    <button
                    type="button"
                    onClick={() => onRemovePeriodo(id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                    title="Remover período"
                    >
                    <TrashIcon className="h-5 w-5" />
                    </button>
                </div>
                )
            )}

            <button
                type="button"
                onClick={onAddPeriodo}
                className="inline-flex items-center px-3 py-1.5 border border-slate-300 shadow-sm text-xs font-medium rounded text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                disabled={!canSelectPeriodos || formData.feriasPeriodosVencidos.length >= anosDisponiveis.length}
            >
                + Adicionar novo período
            </button>

            {!canSelectPeriodos && (
                <p className="text-xs text-amber-600 bg-amber-50 p-2 rounded border border-amber-100 flex items-center gap-2">
                Nenhum período de 12 meses completo entre a admissão e o desligamento.
                </p>
            )}
            </div>
        )}
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-4 transition-all hover:shadow-md">
        <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-3 pb-2 border-b border-slate-100">
            <SunIcon className="h-4 w-4 text-emerald-500" />
            Férias Proporcionais
        </h4>
        <div className="flex items-center gap-3">
            <input
            type="checkbox"
            name="incluirFeriasProporcionais"
            checked={formData.incluirFeriasProporcionais}
            onChange={onChange}
            className="h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
            id="feriasProporcionaisCheck"
            />
            <label htmlFor="feriasProporcionaisCheck" className="text-sm font-medium text-slate-700 cursor-pointer select-none">
            Incluir férias proporcionais
            </label>
        </div>
        
        {formData.incluirFeriasProporcionais && (
             <div className="mt-2 pl-8 text-xs text-slate-500 flex items-center gap-2">
                <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-100 font-medium">
                    {mesesFerias}/12 avos
                </span>
                <span>do período atual, sem a projeção do aviso.</span>
             </div>
        )}
      </div>
    </div>
  );
}
