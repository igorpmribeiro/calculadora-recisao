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
  const totalFGTSDepositos = Number(
    (
      resultado.saldoFgts +
      resultado.fgtsSobreSaldo +
      resultado.fgtsSobreAviso +
      resultado.fgtsSobre13
    ).toFixed(2)
  );

  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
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
              <Dialog.Panel className="relative transform rounded-xl bg-white px-4 pb-4 pt-6 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-5xl sm:p-8">
                <div className="absolute right-0 top-0 pr-4 pt-4">
                  <button
                    type="button"
                    className="rounded-md bg-white text-gray-400 hover:text-gray-500"
                    onClick={onClose}
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>

                <div className="sm:flex sm:items-start">
                  <div className="w-full">
                    <Dialog.Title
                      as="h3"
                      className="text-2xl font-semibold leading-6 text-slate-900 mb-6 text-center"
                    >
                      Resumo da rescisão
                    </Dialog.Title>

                    {/* Informações Gerais */}
                    <div className="border border-slate-200 bg-slate-50 p-4 rounded-lg mb-6">
                      <h4 className="text-sm font-semibold text-slate-700">
                        Informações gerais
                      </h4>
                      <div className="mt-3 grid grid-cols-1 md:grid-cols-4 gap-3 text-sm text-slate-600">
                        <div className="rounded-md bg-white border border-slate-200 p-3">
                          <span className="block text-xs uppercase tracking-wide text-slate-500">
                            Período trabalhado
                          </span>
                          <span className="text-base font-semibold text-slate-900">
                            {resultado.mesesTrabalhados} meses
                          </span>
                        </div>
                        <div className="rounded-md bg-white border border-slate-200 p-3">
                          <span className="block text-xs uppercase tracking-wide text-slate-500">
                            13º proporcional
                          </span>
                          <span className="text-base font-semibold text-slate-900">
                            {resultado.mesesDecimoTerceiro}/12 avos
                          </span>
                        </div>
                        <div className="rounded-md bg-white border border-slate-200 p-3">
                          <span className="block text-xs uppercase tracking-wide text-slate-500">
                            Férias proporcionais
                          </span>
                          <span className="text-base font-semibold text-slate-900">
                            {resultado.mesesFeriasProporcionais}/12 avos
                          </span>
                        </div>
                        <div className="rounded-md bg-white border border-slate-200 p-3">
                          <span className="block text-xs uppercase tracking-wide text-slate-500">
                            Motivo
                          </span>
                          <span className="text-base font-semibold text-slate-900">
                            {motivoLabel}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Verbas Rescisórias */}
                      <div>
                        <div className="bg-white rounded-lg border border-slate-200">
                          <div className="px-4 py-5 sm:p-6">
                            <h4 className="text-lg font-semibold text-slate-900 mb-4">
                              Verbas rescisórias
                            </h4>
                            <dl className="space-y-3 text-sm text-slate-700">
                              <div className="flex justify-between">
                                <dt>Saldo de salário</dt>
                                <dd className="font-semibold text-right">
                                  {formatarMoeda(resultado.saldoSalario)}
                                </dd>
                              </div>
                              {resultado.valorFeriasProporcionais > 0 && (
                                <>
                                  <div className="flex justify-between border-t pt-2">
                                    <dt>Férias proporcionais</dt>
                                    <dd className="font-semibold text-right">
                                      {formatarMoeda(
                                        resultado.valorFeriasProporcionais
                                      )}
                                    </dd>
                                  </div>
                                  <div className="flex justify-between">
                                    <dt>1/3 de férias</dt>
                                    <dd className="font-semibold text-right">
                                      {formatarMoeda(resultado.umTercoFerias)}
                                    </dd>
                                  </div>
                                </>
                              )}
                              {resultado.feriasVencidasTotal > 0 && (
                                <>
                                  <div className="flex justify-between border-t pt-2">
                                    <dt>Férias vencidas</dt>
                                    <dd className="font-semibold text-right">
                                      {formatarMoeda(
                                        resultado.valorFeriasVencidas
                                      )}
                                    </dd>
                                  </div>
                                  <div className="flex justify-between">
                                    <dt>1/3 sobre férias vencidas</dt>
                                    <dd className="font-semibold text-right">
                                      {formatarMoeda(
                                        resultado.umTercoFeriasVencidas
                                      )}
                                    </dd>
                                  </div>
                                </>
                              )}
                              <div className="flex justify-between border-t pt-2">
                                <dt>13º salário</dt>
                                <dd className="font-semibold text-right">
                                  {formatarMoeda(resultado.decimoTerceiro)}
                                </dd>
                              </div>
                              {resultado.avisoIndenizado > 0 && (
                                <div className="flex justify-between border-t pt-2">
                                  <dt>Aviso prévio indenizado</dt>
                                  <dd className="font-semibold text-right">
                                    {formatarMoeda(resultado.avisoIndenizado)}
                                  </dd>
                                </div>
                              )}
                            </dl>
                          </div>
                        </div>
                      </div>

                      {/* FGTS e Totais */}
                      <div className="space-y-6">
                        <div className="bg-white rounded-lg border border-slate-200">
                          <div className="px-4 py-5 sm:p-6">
                            <h4 className="text-lg font-semibold text-slate-900 mb-4">
                              FGTS
                            </h4>
                            <dl className="space-y-3 text-sm text-slate-700">
                              <div className="flex justify-between">
                                <dt>Saldo FGTS acumulado</dt>
                                <dd className="font-semibold">
                                  {formatarMoeda(resultado.saldoFgts)}
                                </dd>
                              </div>
                              <div className="flex justify-between">
                                <dt>FGTS sobre saldo de salário</dt>
                                <dd className="font-semibold">
                                  {formatarMoeda(resultado.fgtsSobreSaldo)}
                                </dd>
                              </div>
                              <div className="flex justify-between">
                                <dt>FGTS sobre 13º</dt>
                                <dd className="font-semibold">
                                  {formatarMoeda(resultado.fgtsSobre13)}
                                </dd>
                              </div>
                              {resultado.fgtsSobreAviso > 0 && (
                                <div className="flex justify-between">
                                  <dt>FGTS sobre aviso</dt>
                                  <dd className="font-semibold">
                                    {formatarMoeda(resultado.fgtsSobreAviso)}
                                  </dd>
                                </div>
                              )}
                              <div className="flex justify-between border-t pt-2">
                                <dt>Total de depósitos FGTS</dt>
                                <dd className="font-semibold">
                                  {formatarMoeda(totalFGTSDepositos)}
                                </dd>
                              </div>
                              {resultado.multaFgts > 0 && (
                                <div className="flex justify-between border-t pt-2">
                                  <dt>Multa FGTS</dt>
                                  <dd className="font-semibold">
                                    {formatarMoeda(resultado.multaFgts)}
                                  </dd>
                                </div>
                              )}
                            </dl>
                          </div>
                        </div>

                        <div className="rounded-lg border border-slate-200 bg-slate-900 p-6 text-white">
                          <h4 className="text-sm uppercase tracking-wide text-slate-200">
                            Total em verbas rescisórias
                          </h4>
                          <p className="text-3xl font-semibold mt-2">
                            {formatarMoeda(resultado.totalVerbas)}
                          </p>
                          <div className="mt-4 text-xs text-slate-300">
                            Total geral (verbas + FGTS): {formatarMoeda(resultado.totalGeral)}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Valores sobre Aviso Prévio */}
                    {resultado.avisoIndenizado > 0 && (
                      <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-6">
                        <h4 className="text-sm font-semibold text-slate-700 mb-4">
                          Acréscimos pelo aviso indenizado
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-700">
                          <div>
                            <dt className="font-medium">13º proporcional</dt>
                            <dd>{formatarMoeda(resultado.decimoTerceiroSobreAviso)}</dd>
                          </div>
                          <div>
                            <dt className="font-medium">Férias proporcionais</dt>
                            <dd>
                              {formatarMoeda(resultado.feriasProporcionaisSobreAviso)}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-medium">1/3 sobre férias</dt>
                            <dd>{formatarMoeda(resultado.umTercoFeriasSobreAviso)}</dd>
                          </div>
                        </div>
                      </div>
                    )}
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
