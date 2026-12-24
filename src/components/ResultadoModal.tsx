import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { Resultado } from "../types/Resultado";

interface ResultadoModalProps {
  resultado: Resultado;
  isOpen: boolean;
  onClose: () => void;
  formatarMoeda: (valor: number) => string;
}

export function ResultadoModal({
  resultado,
  isOpen,
  onClose,
  formatarMoeda,
}: ResultadoModalProps) {
  const motivoLabel =
    resultado.motivoRescisao === "PEDIDO_DEMISSAO"
      ? "Pedido de demissão"
      : resultado.motivoRescisao === "DEMISSAO_SEM_JUSTA_CAUSA"
      ? "Demissão sem justa causa"
      : resultado.motivoRescisao === "DEMISSAO_COM_JUSTA_CAUSA"
      ? "Demissão com justa causa"
      : "Acordo entre as partes";

  const linha = (
    rotulo: string,
    valor: number,
    { desconto = false, detalhe = "" } = {}
  ) =>
    valor > 0 && (
      <div className="flex justify-between gap-4 py-1 hover:bg-slate-50 px-2 rounded">
        <dt>
          {rotulo}
          {detalhe && <span className="block text-xs text-slate-500">{detalhe}</span>}
        </dt>
        <dd className={`font-semibold text-right whitespace-nowrap ${desconto ? "text-red-600" : "text-slate-900"}`}>
          {desconto && "- "}
          {formatarMoeda(valor)}
        </dd>
      </div>
    );
  const avos = (quantidade: number) =>
    `${quantidade} ${quantidade === 1 ? "avo" : "avos"}`;
  const doAviso = (quantidade: number) =>
    quantidade > 0 ? `Inclui ${avos(quantidade)} da projeção do aviso` : "";

  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-[60]" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-slate-900 bg-opacity-75 transition-opacity backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              enterTo="opacity-100 translate-y-0 sm:scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 translate-y-0 sm:scale-100"
              leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            >
              <Dialog.Panel className="relative transform rounded-xl bg-white px-4 pb-4 pt-6 text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-5xl sm:p-8">
                <div className="absolute right-0 top-0 pr-4 pt-4">
                  <button
                    type="button"
                    className="rounded-md bg-white text-slate-400 hover:text-slate-500 focus:outline-none"
                    onClick={onClose}
                    aria-label="Fechar"
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>

                <div className="sm:flex sm:items-start">
                  <div className="w-full">
                    <Dialog.Title
                      as="h3"
                      className="text-2xl font-bold leading-6 text-slate-900 mb-8 text-center"
                    >
                      Resumo da Rescisão
                    </Dialog.Title>

                    {/* Informações Gerais */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                          <p className="text-xs text-slate-500 uppercase font-semibold">Tempo de Casa</p>
                          <p className="text-lg font-medium text-slate-900">{resultado.mesesTrabalhados} meses</p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                          <p className="text-xs text-slate-500 uppercase font-semibold">Motivo</p>
                          <p className="text-lg font-medium text-slate-900">{motivoLabel}</p>
                        </div>
                         <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                          <p className="text-xs text-slate-500 uppercase font-semibold">Direitos</p>
                          <div className="flex gap-2 text-sm text-slate-700 mt-1">
                             <span className="bg-white px-2 py-0.5 rounded border border-slate-200">13º: {avos(resultado.avosDecimoTerceiro)}</span>
                             <span className="bg-white px-2 py-0.5 rounded border border-slate-200">Férias: {avos(resultado.avosFerias)}</span>
                          </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Coluna 1: Proventos */}
                      <div>
                        <h4 className="flex items-center text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>
                          Verbas Rescisórias (Proventos)
                        </h4>
                        <dl className="space-y-3 text-sm text-slate-700">
                          {linha(`Saldo de salário (${resultado.diasSaldoSalario} dias)`, resultado.saldoSalario)}
                          {linha(`Aviso prévio indenizado (${resultado.diasAvisoPago.toLocaleString("pt-BR")} dias)`, resultado.avisoIndenizado)}
                          {linha(`13º proporcional (${resultado.avosDecimoTerceiro}/12)`, resultado.decimoTerceiro, {
                            detalhe: doAviso(resultado.avosDecimoTerceiroAviso),
                          })}
                          {linha(`Férias proporcionais (${resultado.avosFerias}/12)`, resultado.feriasProporcionais, {
                            detalhe: doAviso(resultado.avosFeriasAviso),
                          })}
                          {linha("1/3 sobre férias proporcionais", resultado.umTercoFeriasProporcionais)}
                          {linha("Férias vencidas", resultado.feriasVencidas)}
                          {linha("1/3 sobre férias vencidas", resultado.umTercoFeriasVencidas)}
                          <div className="flex justify-between border-t border-slate-200 pt-3 px-2 mt-2">
                            <dt className="font-bold text-slate-900">Total Proventos</dt>
                            <dd className="font-bold text-emerald-600">{formatarMoeda(resultado.totalVerbas)}</dd>
                          </div>
                        </dl>
                      </div>

                      {/* Coluna 2: Descontos e FGTS */}
                      <div className="space-y-8">
                        {/* Descontos */}
                        <div>
                           <h4 className="flex items-center text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                            <span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span>
                            Descontos
                          </h4>
                          <dl className="space-y-3 text-sm text-slate-700">
                             {linha("INSS sobre saldo de salário", resultado.inssSobreSaldoSalario, { desconto: true })}
                             {linha("INSS sobre 13º", resultado.inssSobre13, { desconto: true })}
                             {linha("IRRF sobre saldo de salário", resultado.irrfSobreSalario, { desconto: true })}
                             {linha("IRRF sobre 13º", resultado.irrfSobre13, { desconto: true })}
                             {linha("Aviso prévio não cumprido", resultado.descontoAviso, { desconto: true })}
                             {linha("13º já recebido", resultado.descontoAdiantamento13, { desconto: true })}

                             <div className="flex justify-between border-t border-slate-200 pt-3 px-2 mt-2">
                                <dt className="font-bold text-slate-900">Total Descontos</dt>
                                <dd className="font-bold text-red-600">- {formatarMoeda(resultado.totalDescontos)}</dd>
                            </div>
                          </dl>
                        </div>

                         {/* FGTS */}
                        <div>
                           <h4 className="flex items-center text-lg font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-200">
                            <span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>
                            FGTS
                          </h4>
                          <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                              <dl className="space-y-2 text-sm text-slate-700">
                                <div className="flex justify-between">
                                    <dt>Saldo da conta{resultado.fgtsEstimado && " (estimado)"}</dt>
                                    <dd className="font-semibold">{formatarMoeda(resultado.saldoFgts)}</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt>Depósitos da rescisão</dt>
                                    <dd className="font-semibold">{formatarMoeda(resultado.fgtsRescisao)}</dd>
                                </div>
                                {resultado.percentualMulta > 0 && (
                                  <div className="flex justify-between">
                                    <dt>Multa rescisória ({resultado.percentualMulta * 100}%)</dt>
                                    <dd className="font-semibold">{formatarMoeda(resultado.multaFgts)}</dd>
                                  </div>
                                )}
                                 <div className="flex justify-between border-t border-blue-200 pt-2 mt-2">
                                    <dt className="text-blue-800 font-medium">Total FGTS + Multa</dt>
                                    <dd className="text-blue-800 font-bold">{formatarMoeda(resultado.fgtsTotal)}</dd>
                                </div>
                              </dl>
                          </div>
                          
                        </div>
                      </div>
                    </div>

                    {/* Totais Finais */}
                    <div className="mt-10 border-t border-slate-200 pt-8">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <div className="bg-slate-900 rounded-xl p-6 text-white shadow-lg">
                                <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">Valor Líquido a Receber</p>
                                <p className="text-3xl font-bold mt-2">{formatarMoeda(resultado.totalLiquido)}</p>
                                <p className="text-xs text-slate-400 mt-2">Proventos - Descontos (Pago pela empresa)</p>
                           </div>

                           <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">FGTS Disponível para Saque</p>
                                <p className="text-3xl font-bold mt-2 text-slate-900">{formatarMoeda(resultado.totalFgtsSaque)}</p>
                                <p className="text-xs text-slate-400 mt-2">{resultado.percentualMulta === 0
                                    ? "Este motivo de desligamento não libera o saque"
                                    : resultado.motivoRescisao === "ACORDO" && resultado.totalFgtsSaque !== resultado.multaFgts
                                    ? "80% do saldo com a multa (CLT, art. 484-A)"
                                    : "Pago pela Caixa, fora do valor líquido"}</p>
                           </div>
                       </div>
                       <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                         <p className="font-semibold">Este resultado é uma simulação</p>
                         <ul className="mt-2 list-disc space-y-1 pl-5">
                           {resultado.observacoes.map((observacao) => (
                             <li key={observacao}>{observacao}</li>
                           ))}
                           <li>Convenção coletiva, faltas e outros descontos podem mudar o valor. Confira com o sindicato ou com um advogado.</li>
                         </ul>
                       </div>
                    </div>

                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}
