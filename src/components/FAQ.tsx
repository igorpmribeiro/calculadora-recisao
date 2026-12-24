import { Disclosure } from '@headlessui/react'
import { ChevronUpIcon } from '@heroicons/react/20/solid'

const faqs = [
  {
    question: "O que é o Aviso Prévio Indenizado?",
    answer: "É quando a empresa decide desligar o funcionário imediatamente, sem que ele precise trabalhar os 30 dias de aviso. Nesse caso, a empresa deve pagar o valor correspondente a um salário mensal (mais dias proporcionais por tempo de casa) na rescisão."
  },
  {
    question: "Como funciona a multa de 40% do FGTS?",
    answer: "Em demissões sem justa causa, o empregador deve pagar uma multa de 40% sobre todo o valor depositado no FGTS durante o contrato de trabalho. Esse valor é depositado na conta do FGTS e liberado para saque. No acordo entre as partes, a multa é de 20%, e o saque é limitado a 80%."
  },
  {
    question: "Tenho direito a Seguro Desemprego?",
    answer: "Você tem direito se foi demitido sem justa causa e trabalhou pelo menos 12 meses nos últimos 18 meses (para a primeira solicitação). O pedido deve ser feito após a rescisão."
  },
  {
    question: "Qual o prazo para pagamento da rescisão?",
    answer: "Conforme a reforma trabalhista, a empresa tem até 10 dias corridos após o término do contrato para pagar as verbas rescisórias, independente se o aviso prévio foi trabalhado ou indenizado."
  },
]

export function FAQ() {
  return (
    <div id="faq" className="w-full py-16 bg-slate-50">
      <div className="mx-auto w-full max-w-4xl px-4">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-8">Dúvidas Frequentes</h2>
        <div className="mx-auto w-full max-w-2xl rounded-2xl bg-white p-2 border border-slate-200 shadow-sm">
          {faqs.map((faq, index) => (
            <Disclosure as="div" key={index} className="mt-2">
              {({ open }) => (
                <>
                  <Disclosure.Button className="flex w-full justify-between rounded-lg bg-slate-50 px-4 py-4 text-left text-sm font-medium text-slate-900 hover:bg-slate-100 focus:outline-none focus-visible:ring focus-visible:ring-indigo-500 focus-visible:ring-opacity-75 transition-colors">
                    <span>{faq.question}</span>
                    <ChevronUpIcon
                      className={`${
                        open ? 'rotate-180 transform' : ''
                      } h-5 w-5 text-indigo-500`}
                    />
                  </Disclosure.Button>
                  <Disclosure.Panel className="px-4 pt-4 pb-2 text-sm text-slate-600 leading-relaxed">
                    {faq.answer}
                  </Disclosure.Panel>
                </>
              )}
            </Disclosure>
          ))}
        </div>
      </div>
    </div>
  )
}
