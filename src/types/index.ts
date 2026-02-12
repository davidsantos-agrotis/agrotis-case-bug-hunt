export interface Safra {
    id: number;
    safra: string;
    cultura: string;
    dataInicio: string;
    dataFim: string | null;
    status: "ATIVO" | "PLANEJADO" | "FINALIZADO" | "RASCUNHO";
}
