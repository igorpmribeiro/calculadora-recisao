import type { ChangeEvent, FormEvent } from "react";
import { FeriasSection } from "./FeriasSection";
import { FormData, MotivoRescisao } from "../types/Resultado";
import { CalendarIcon, CurrencyDollarIcon, BriefcaseIcon, DocumentTextIcon } from "@heroicons/react/24/outline";

interface RescisaoFormProps {
  formData: FormData;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onSubmit: (e: FormEvent) => void;
  formatarMoedaInput: (valor: string) => string;
  onAddPeriodo: () => void;
  onRemovePeriodo: (id: string) => void;
  onPeriodoChange: (id: string, anoInicio: number) => void;
}

export function RescisaoForm({
  formData,
  onChange,
  onSubmit,
  formatarMoedaInput,
  onAddPeriodo,
  onRemovePeriodo,
  onPeriodoChange,
}: RescisaoFormProps) {
  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <BriefcaseIcon className="h-5 w-5 text-indigo-600" />
                Dados do Contrato
            </h3>
            
            <div className="space-y-4">
                <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    Data de admissão
                </label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <CalendarIcon className="h-5 w-5 text-slate-400" aria-hidden="true" />
                    </div>
                    <input
                        type="date"
                        name="dataAdmissao"
                        value={formData.dataAdmissao}
                        onChange={onChange}
                        className="pl-10 w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
                        required
                    />
                </div>
                </div>
                
                <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                    Data de demissão
                </label>
                 <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <CalendarIcon className="h-5 w-5 text-slate-400" aria-hidden="true" />
                    </div>
                    <input
                        type="date"
                        name="dataDemissao"
                        value={formData.dataDemissao}
                        onChange={onChange}
                        className="pl-10 w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
                        required
                    />
                </div>
                </div>

                <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                    Último salário bruto
                </label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-slate-500 sm:text-sm font-bold">R$</span>
                    </div>
                    <input
                    type="text"
                    name="ultimoSalario"
                    value={formData.ultimoSalario ? formatarMoedaInput(formData.ultimoSalario) : ""}
                    onChange={onChange}
                    placeholder="0,00"
                    className="pl-10 w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
                    required
                    />
                </div>
                </div>

                <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                    Motivo da rescisão
                </label>
                <div className="relative">
                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <DocumentTextIcon className="h-5 w-5 text-slate-400" aria-hidden="true" />
                    </div>
                    <select
                        name="motivoRescisao"
                        value={formData.motivoRescisao}
                        onChange={onChange}
                        className="pl-10 w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow bg-white"
                        required
                    >
                        <option value={MotivoRescisao.DEMISSAO_SEM_JUSTA_CAUSA}>
                        Demissão sem justa causa
                        </option>
                        <option value={MotivoRescisao.PEDIDO_DEMISSAO}>
                        Pedido de demissão
                        </option>
                        <option value={MotivoRescisao.DEMISSAO_COM_JUSTA_CAUSA}>
                        Demissão com justa causa
                        </option>
                        <option value={MotivoRescisao.ACORDO}>Acordo entre as partes</option>
                    </select>
                </div>
                </div>
            </div>
        </div>
      </div>

      <div className="space-y-6">
         <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 h-full">
            <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                 <CurrencyDollarIcon className="h-5 w-5 text-emerald-600" />
                 Férias e Aviso
            </h3>

            <div className="space-y-6">
                <FeriasSection
                formData={formData}
                onChange={onChange as (e: ChangeEvent<HTMLInputElement>) => void}
                onAddPeriodo={onAddPeriodo}
                onRemovePeriodo={onRemovePeriodo}
                onPeriodoChange={onPeriodoChange}
                />

                <div className="rounded-lg border border-slate-200 bg-white p-4 transition-all hover:shadow-md">
                <div className="flex items-center gap-3">
                    <input
                    type="checkbox"
                    name="avisoPrevioIndenizado"
                    checked={formData.avisoPrevioIndenizado}
                    onChange={onChange}
                    className="h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                    id="avisoCheckbox"
                    />
                    <label htmlFor="avisoCheckbox" className="text-sm font-medium text-slate-700 cursor-pointer select-none">
                    Aviso prévio indenizado
                    </label>
                </div>

                {formData.avisoPrevioIndenizado && (
                    <div className="mt-3 pl-8 space-y-1 text-sm text-slate-600 animate-fadeIn">
                    <div className="flex items-center justify-between bg-indigo-50 p-2 rounded text-indigo-900">
                        <span>Dias calculados:</span>
                        <span className="font-bold">
                        {formData.diasAvisoPrevio} dias
                        </span>
                    </div>
                    <p className="text-xs text-slate-500 pt-1">
                        * Inclui 3 dias adicionais por ano completo trabalhado (Lei 12.506/2011).
                    </p>
                    </div>
                )}
                </div>
            </div>
        </div>
      </div>

      <div className="lg:col-span-2 pt-4">
        <button
          type="submit"
          className="w-full flex justify-center items-center py-3.5 px-8 rounded-lg text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-sm transition-colors"
        >
          Calcular Rescisão
        </button>
      </div>
    </form>
  );
}
