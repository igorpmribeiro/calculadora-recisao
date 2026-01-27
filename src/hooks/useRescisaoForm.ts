import { useState } from "react";
import {
  FormData,
  MotivoRescisao,
  PeriodoFeriasVencidas,
  Resultado,
} from "../types/Resultado";
import { calcularDiasAvisoPrevio, calcularRescisao } from "../utils/rescisao";

export function useRescisaoForm() {
  const [formData, setFormData] = useState<FormData>({
    dataAdmissao: "",
    dataDemissao: "",
    ultimoSalario: "",
    diasAvisoPrevio: "30", // Padrão 30 dias
    motivoRescisao: MotivoRescisao.DEMISSAO_SEM_JUSTA_CAUSA,
    avisoPrevioIndenizado: false,
    temFeriasVencidas: false,
    feriasPeriodosVencidos: [],
    incluirFeriasProporcionais: true,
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

  const handlePeriodoChange = (id: string, anoInicio: number) => {
    setFormData((prev) => ({
      ...prev,
      feriasPeriodosVencidos: prev.feriasPeriodosVencidos.map((p) =>
        p.id === id ? { ...p, anoInicio, anoFim: anoInicio + 1 } : p
      ),
    }));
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
