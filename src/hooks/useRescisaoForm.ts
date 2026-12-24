import { useState } from "react";
import {
  FormData,
  MotivoRescisao,
  Resultado,
} from "../types/Resultado";
import {
  calcularRescisao,
  listarPeriodosAquisitivosVencidos,
} from "../utils/rescisao";

const CAMPOS_MOEDA = [
  "ultimoSalario",
  "mediaVariaveis",
  "adiantamento13",
  "saldoFgts",
];

export function useRescisaoForm() {
  const [formData, setFormData] = useState<FormData>({
    dataAdmissao: "",
    dataDemissao: "",
    ultimoSalario: "",
    mediaVariaveis: "",
    dependentes: "",
    motivoRescisao: MotivoRescisao.DEMISSAO_SEM_JUSTA_CAUSA,
    avisoPrevioIndenizado: false,
    avisoNaoCumprido: false,
    temFeriasVencidas: false,
    feriasPeriodosVencidos: [],
    incluirFeriasProporcionais: true,
    adiantamento13: "",
    saldoFgts: "",
    saqueAniversario: false,
  });

  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target as HTMLInputElement;

    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
    } else if (CAMPOS_MOEDA.includes(name)) {
      // Guarda em centavos; zero vira vazio, para o campo poder ser limpo
      const centavos = Number(value.replace(/\D/g, ""));
      setFormData((prev) => ({
        ...prev,
        [name]: centavos ? String(centavos) : "",
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handlePeriodoChange = (id: string, anoInicio: number) => {
    setFormData((prev) => ({
      ...prev,
      feriasPeriodosVencidos: prev.feriasPeriodosVencidos.map((p) =>
        p.id === id ? { ...p, anoInicio } : p
      ),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const resultadoCalculado = calcularRescisao(formData);
    setResultado(resultadoCalculado);
    setIsModalOpen(resultadoCalculado !== null);
  };

  const adicionarPeriodo = () => {
    setFormData((prev) => {
      const livres = listarPeriodosAquisitivosVencidos(
        prev.dataAdmissao,
        prev.dataDemissao
      ).filter(
        (ano) => !prev.feriasPeriodosVencidos.some((p) => p.anoInicio === ano)
      );
      if (livres.length === 0) return prev;
      // O período mais recente é o que mais costuma estar pendente
      const anoInicio = livres[livres.length - 1];
      return {
        ...prev,
        feriasPeriodosVencidos: [
          ...prev.feriasPeriodosVencidos,
          { id: crypto.randomUUID(), anoInicio },
        ],
      };
    });
  };

  const removerPeriodo = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      feriasPeriodosVencidos: prev.feriasPeriodosVencidos.filter(
        (p) => p.id !== id
      ),
    }));
  };

  const closeModal = () => setIsModalOpen(false);

  return {
    formData,
    resultado,
    isModalOpen,
    handleInputChange,
    handleSubmit,
    adicionarPeriodo,
    removerPeriodo,
    handlePeriodoChange,
    closeModal,
  };
}
