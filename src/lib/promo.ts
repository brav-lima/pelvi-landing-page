// Plano único mensal, pago no cartão de crédito ou débito (ADR-001, D24/D28).
// Sem plano anual, parcelamento, desconto à vista ou promoção.
export const MONTHLY_PRICE = 89;

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const formatBRL = (value: number) => brl.format(value).replace(/ /g, " ");
