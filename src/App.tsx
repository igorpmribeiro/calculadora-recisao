import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { ResultadoModal } from "./components/ResultadoModal";
import { RescisaoForm } from "./components/RescisaoForm";
import { formatCurrency, formatCurrencyFromCents } from "./utils/format";
import {
  calcularDiasAvisoPrevio,
  calcularRescisao,
} from "./utils/rescisao";
import {
  FormData,
  MotivoRescisao,
  PeriodoFeriasVencidas,
  Resultado,
} from "./types/Resultado";

function App() {
  const [formData, setFormData] = useState<FormData>({
    dataAdmissao: "",
    dataDemissao: "",
    ultimoSalario: "",
    diasAvisoPrevio: "30", // Padrão 30 dias
    motivoRescisao: MotivoRescisao.DEMISSAO_SEM_JUSTA_CAUSA,
    avisoPrevioIndenizado: false, // Alterado para false
    temFeriasVencidas: false,
    feriasPeriodosVencidos: [], // substituir periodoFeriasVencidas por esta linha
    incluirFeriasProporcionais: true, // inicializa como true
  });

  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const formatarMoeda = (valor: number) => formatCurrency(valor);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target as HTMLInputElement;

    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
    } else if (name === "ultimoSalario") {
      const numeroLimpo = value.replace(/\D/g, "");
      setFormData((prev) => ({
        ...prev,
        [name]: numeroLimpo,
      }));
    } else if (name === "dataAdmissao" || name === "dataDemissao") {
      setFormData((prev) => {
        const newFormData = {
          ...prev,
          [name]: value,
        };
        // Atualiza automaticamente os dias de aviso prévio quando as datas mudam
        if (newFormData.dataAdmissao && newFormData.dataDemissao) {
          const diasAviso = calcularDiasAvisoPrevio(
            newFormData.dataAdmissao,
            newFormData.dataDemissao
          );
          newFormData.diasAvisoPrevio = diasAviso.toString();
        }
        return newFormData;
      });
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const resultadoCalculado = calcularRescisao(formData);
    setResultado(resultadoCalculado);
    setIsModalOpen(true);
  };

  const adicionarPeriodo = () => {
    if (!formData.dataAdmissao) return;
    const anoAdmissao = new Date(formData.dataAdmissao).getFullYear();
    const novoPeriodo: PeriodoFeriasVencidas = {
      id: crypto.randomUUID(),
      anoInicio: anoAdmissao,
      anoFim: anoAdmissao + 1,
    };

    setFormData((prev) => ({
      ...prev,
      feriasPeriodosVencidos: [...prev.feriasPeriodosVencidos, novoPeriodo],
    }));
  };

  const removerPeriodo = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      feriasPeriodosVencidos: prev.feriasPeriodosVencidos.filter(
        (p) => p.id !== id
      ),
    }));
  };

  const handlePeriodoChange = (id: string, anoInicio: number) => {
    setFormData((prev) => ({
      ...prev,
      feriasPeriodosVencidos: prev.feriasPeriodosVencidos.map((p) =>
        p.id === id ? { ...p, anoInicio, anoFim: anoInicio + 1 } : p
      ),
    }));
  };

  return (
    <>
      <Helmet>
        <title>Calculadora de Rescisão Trabalhista</title>
        <meta
          name="description"
          content="Calcule sua rescisão trabalhista de forma rápida e precisa. Ferramenta gratuita que considera férias, 13º salário, FGTS e todos os direitos trabalhistas."
        />
        <meta
          name="keywords"
          content="calculadora rescisão, rescisão trabalhista, cálculo trabalhista, direitos trabalhistas, FGTS, férias, 13º salário"
        />
        <meta
          name="google-site-verification"
          content="UYRszih-jsHyDoZ6kEYk5vRU2FPfqpAdoDQOkk8Gy_4"
        />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Calculadora de Rescisão Trabalhista"
        />
        <meta
          property="og:description"
          content="Calcule sua rescisão trabalhista de forma rápida e precisa."
        />
        <meta
          property="og:url"
          content="https://calculadora-recisao.vercel.app/"
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Calculadora de Rescisão Trabalhista"
        />
        <meta
          name="twitter:description"
          content="Calcule sua rescisão trabalhista de forma rápida e precisa."
        />

        {/* Tags adicionais para SEO */}
        <link rel="canonical" href="https://calculadora-recisao.vercel.app/" />
        <meta name="robots" content="index, follow" />
        <html lang="pt-BR" />

        {/* Adicionar logo após as meta tags existentes no Helmet */}

        {/* Estruturação de dados JSON-LD para Rich Snippets */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "Calculadora de Rescisão Trabalhista",
              "description": "Ferramenta gratuita para cálculo de rescisão trabalhista",
              "applicationCategory": "Calculadora",
              "operatingSystem": "Web Browser",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "BRL"
              }
            }
          `}
        </script>

        {/* PWA tags */}
        <meta name="application-name" content="Calculadora de Rescisão" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta
          name="apple-mobile-web-app-title"
          content="Calculadora de Rescisão"
        />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#FFFFFF" />
      </Helmet>

      <div className="min-h-screen bg-slate-50 py-8">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-6 py-8 text-center">
              <h1 className="text-2xl font-semibold text-slate-900">
                Calculadora de rescisão trabalhista
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                Simule verbas rescisórias com base na CLT e regras do FGTS.
              </p>
            </div>

            <div className="px-6 py-8">
              <RescisaoForm
                formData={formData}
                onChange={handleInputChange}
                onSubmit={handleSubmit}
                formatarMoedaInput={formatCurrencyFromCents}
                onAddPeriodo={adicionarPeriodo}
                onRemovePeriodo={removerPeriodo}
                onPeriodoChange={handlePeriodoChange}
              />
            </div>

            <div className="border-t border-slate-200 px-6 py-5 text-xs text-slate-500">
              Valores estimados. Para cálculos oficiais, consulte um profissional.
            </div>
          </div>
        </div>
      </div>

      {resultado && (
        <ResultadoModal
          resultado={resultado}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          formatarMoeda={formatarMoeda}
        />
      )}
    </>
  );
}

export default App;
