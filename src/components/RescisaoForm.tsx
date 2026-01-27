import type { ChangeEvent, FormEvent } from "react";
import { FeriasSection } from "./FeriasSection";
import { FormData, MotivoRescisao } from "../types/Resultado";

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
    <form onSubmit={onSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Data de admissão
          </label>
          <input
            type="date"
            name="dataAdmissao"
            value={formData.dataAdmissao}
            onChange={onChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Data de demissão
          </label>
          <input
            type="date"
            name="dataDemissao"
            value={formData.dataDemissao}
            onChange={onChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Último salário
          </label>
          <input
            type="text"
            name="ultimoSalario"
            value={formData.ultimoSalario ? formatarMoedaInput(formData.ultimoSalario) : ""}
            onChange={onChange}
            placeholder="R$ 0,00"
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Motivo da rescisão
          </label>
          <select
            name="motivoRescisao"
            value={formData.motivoRescisao}
            onChange={onChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900"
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

      <div className="space-y-6">
        <FeriasSection
          formData={formData}
          onChange={onChange as (e: ChangeEvent<HTMLInputElement>) => void}
          onAddPeriodo={onAddPeriodo}
          onRemovePeriodo={onRemovePeriodo}
          onPeriodoChange={onPeriodoChange}
        />

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="avisoPrevioIndenizado"
              checked={formData.avisoPrevioIndenizado}
              onChange={onChange}
              className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
            />
            <label className="text-sm font-medium text-slate-700">
              Aviso prévio indenizado
            </label>
          </div>

          {formData.avisoPrevioIndenizado && (
            <div className="mt-3 space-y-1 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Dias de aviso prévio</span>
                <span className="font-semibold text-slate-900">
                  {formData.diasAvisoPrevio} dias
                </span>
              </div>
              <span className="text-xs">
                30 dias + {Math.max(0, Number(formData.diasAvisoPrevio) - 30)}
                {" "}dias adicionais
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-2">
        <button
          type="submit"
          className="w-full flex justify-center py-3 px-4 rounded-md text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-colors"
        >
          Calcular rescisão
        </button>
      </div>
    </form>
  );
}
