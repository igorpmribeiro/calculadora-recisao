import React from "react";
import { Helmet } from "react-helmet-async";
import { Header } from "./components/Layout/Header";
import { Footer } from "./components/Layout/Footer";
import { FAQ } from "./components/FAQ";
import { ResultadoModal } from "./components/ResultadoModal";
import { RescisaoForm } from "./components/RescisaoForm";
import { formatCurrency, formatCurrencyFromCents } from "./utils/format";
import { useRescisaoForm } from "./hooks/useRescisaoForm";

function App() {
  const {
    formData,
    resultado,
    isModalOpen,
    handleInputChange,
    handleSubmit,
    adicionarPeriodo,
    removerPeriodo,
    handlePeriodoChange,
    closeModal,
  } = useRescisaoForm();

  const formatarMoedaInput = (valor: string) => formatCurrencyFromCents(valor);
  const formatarMoeda = (valor: number) => formatCurrency(valor);

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-slate-50">
      <Helmet>
        <title>Calculadora de Rescisão de Contrato de Trabalho | CLT 2026</title>
        <meta
          name="description"
          content="Calcule sua rescisão de contrato trabalhista de acordo com a CLT atualizada (2026). Cálculo preciso de férias, 13º, aviso prévio, multa FGTS e descontos oficiais."
        />
        <meta
          name="keywords"
          content="calculadora rescisão, rescisão trabalhista, cálculo trabalhista, direitos trabalhistas, FGTS, férias, 13º salário, 2026"
        />
        <html lang="pt-BR" />
      </Helmet>

      <Header />

      <main className="flex-grow">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl mb-4">
              Cálculo de Rescisão Trabalhista
            </h1>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Simule o valor exato da sua rescisão de contrato de acordo com as regras da CLT atualizadas para 2026. 
              Considere Férias, 13º Salário, Aviso Prévio e Multa do FGTS.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 mb-16">
            <div className="p-6 sm:p-10">
              <RescisaoForm
                formData={formData}
                onChange={handleInputChange}
                onSubmit={handleSubmit}
                formatarMoedaInput={formatarMoedaInput}
                onAddPeriodo={adicionarPeriodo}
                onRemovePeriodo={removerPeriodo}
                onPeriodoChange={handlePeriodoChange}
              />
            </div>
          </div>

          <FAQ />
        </div>
      </main>

      <Footer />

      {resultado && (
        <ResultadoModal
          isOpen={isModalOpen}
          onClose={closeModal}
          resultado={resultado}
          formatarMoeda={formatarMoeda}
        />
      )}
    </div>
  );
}

export default App;
