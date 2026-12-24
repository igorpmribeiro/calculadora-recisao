import type { ChangeEvent, FormEvent } from "react";
import { FeriasSection } from "./FeriasSection";
import { FormData, MotivoRescisao } from "../types/Resultado";
import { calcularDiasAvisoPrevio } from "../utils/rescisao";
import { CalendarIcon, CurrencyDollarIcon, BriefcaseIcon, DocumentTextIcon } from "@heroicons/react/24/outline";

interface CampoOpcionalProps {
  name: "mediaVariaveis" | "adiantamento13" | "saldoFgts" | "dependentes";
  label: string;
  ajuda: string;
  value: string;
  placeholder: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

function CampoOpcional({ name, label, ajuda, ...input }: CampoOpcionalProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={name === "dependentes" ? "number" : "text"}
        min={0}
        inputMode="numeric"
        aria-describedby={`${name}-ajuda`}
        className="w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
        {...input}
      />
      <p id={`${name}-ajuda`} className="text-xs text-slate-500">{ajuda}</p>
    </div>
  );
}

interface CampoCheckboxProps {
  name: "avisoPrevioIndenizado" | "avisoNaoCumprido" | "saqueAniversario";
  label: string;
  checked: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

function CampoCheckbox({ name, label, checked, onChange }: CampoCheckboxProps) {
  return (
    <div className="flex items-center gap-3">
      <input
        type="checkbox"
        id={name}
        name={name}
        checked={checked}
        onChange={onChange}
        className="h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
      />
      <label htmlFor={name} className="text-sm font-medium text-slate-700 cursor-pointer select-none">
        {label}
      </label>
    </div>
  );
}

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
  const { motivoRescisao: motivo } = formData;
  const pedido = motivo === MotivoRescisao.PEDIDO_DEMISSAO;
  const justaCausa = motivo === MotivoRescisao.DEMISSAO_COM_JUSTA_CAUSA;
  const moeda = (valor: string) => (valor ? formatarMoedaInput(valor) : "");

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
                    Último dia do contrato
                </label>
                 <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <CalendarIcon className="h-5 w-5 text-slate-400" aria-hidden="true" />
                    </div>
                    <input
                        type="date"
                        name="dataDemissao"
                        min={formData.dataAdmissao}
                        value={formData.dataDemissao}
                        onChange={onChange}
                        className="pl-10 w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
                        required
                    />
                </div>
                <p className="text-xs text-slate-500">
                    Com aviso indenizado, é o último dia trabalhado. Com aviso trabalhado, é o último dia do aviso.
                </p>
                </div>

                <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                    Último salário bruto
                </label>
                <div className="relative">
                    <input
                    type="text"
                    name="ultimoSalario"
                    value={formData.ultimoSalario ? formatarMoedaInput(formData.ultimoSalario) : ""}
                    onChange={onChange}
                    placeholder="R$ 0,00"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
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

                {!justaCausa && (
                <div className="rounded-lg border border-slate-200 bg-white p-4 transition-all hover:shadow-md">
                    {pedido ? (
                    <>
                        <CampoCheckbox
                        name="avisoNaoCumprido"
                        label="Não cumpri o aviso prévio"
                        checked={formData.avisoNaoCumprido}
                        onChange={onChange}
                        />
                        <p className="mt-2 pl-8 text-xs text-slate-500">
                        A empresa pode descontar um salário (CLT, art. 487, §2º). Deixe desmarcado se ela dispensou o aviso.
                        </p>
                    </>
                    ) : (
                    <>
                        <CampoCheckbox
                        name="avisoPrevioIndenizado"
                        label="Aviso prévio indenizado"
                        checked={formData.avisoPrevioIndenizado}
                        onChange={onChange}
                        />
                        {formData.avisoPrevioIndenizado && (
                        <div className="mt-3 pl-8 space-y-1 text-sm text-slate-600 animate-fadeIn">
                            <div className="flex items-center justify-between bg-indigo-50 p-2 rounded text-indigo-900">
                            <span>Dias de aviso:</span>
                            <span className="font-bold">
                                {calcularDiasAvisoPrevio(formData.dataAdmissao, formData.dataDemissao)} dias
                                {motivo === MotivoRescisao.ACORDO && " (metade é paga)"}
                            </span>
                            </div>
                            <p className="text-xs text-slate-500 pt-1">
                            Inclui 3 dias por ano completo trabalhado (Lei 12.506/2011).
                            </p>
                        </div>
                        )}
                    </>
                    )}
                </div>
                )}
            </div>
        </div>
      </div>

      <div className="lg:col-span-2 bg-slate-50 p-6 rounded-xl border border-slate-100">
        <h3 className="text-lg font-semibold text-slate-800">Para um resultado mais próximo do real</h3>
        <p className="text-sm text-slate-500 mb-4">Campos opcionais. Preencha os que se aplicam a você.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <CampoOpcional
            name="mediaVariaveis"
            label="Média mensal de variáveis"
            ajuda="Horas extras, comissões e adicionais habituais, na média dos últimos 12 meses."
            value={moeda(formData.mediaVariaveis)}
            placeholder="R$ 0,00"
            onChange={onChange}
            />
            <CampoOpcional
            name="adiantamento13"
            label="13º já recebido neste ano"
            ajuda="Some as parcelas brutas já pagas. O valor é descontado."
            value={moeda(formData.adiantamento13)}
            placeholder="R$ 0,00"
            onChange={onChange}
            />
            <CampoOpcional
            name="saldoFgts"
            label="Saldo do FGTS para fins rescisórios"
            ajuda="Está no extrato do app FGTS. Sem ele, o saldo é estimado."
            value={moeda(formData.saldoFgts)}
            placeholder="R$ 0,00"
            onChange={onChange}
            />
            <CampoOpcional
            name="dependentes"
            label="Dependentes no Imposto de Renda"
            ajuda="Reduzem o IRRF quando valem mais que o desconto simplificado."
            value={formData.dependentes}
            placeholder="0"
            onChange={onChange}
            />
        </div>
        {!pedido && !justaCausa && (
            <div className="mt-4">
            <CampoCheckbox
                name="saqueAniversario"
                label="Optei pelo saque-aniversário do FGTS"
                checked={formData.saqueAniversario}
                onChange={onChange}
            />
            </div>
        )}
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
