import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BrainCog, Check, Smartphone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SpecularButton from "@/components/ui/specular-button";
import { specularPlum } from "@/lib/specular";
import { Logo } from "@/components/pelvi/Logo";
import { Screen, StepsFragment } from "@/components/pelvi/product-ui";
import { SIGNUPS_PAUSED } from "@/lib/signups";
import {
  ANNUAL_LIST_PRICE,
  PURPLE_WEEK,
  annualCashPrice,
  annualInstallment,
  annualPrice,
  formatBRL,
} from "@/lib/promo";

/* ------------------------------------------------------------------ */
/* AÇÃO PRINCIPAL                                                       */
/* ------------------------------------------------------------------ */
export function SignupButton({ className = "" }: { className?: string }) {
  return (
    <SpecularButton
      as={Link}
      to="/cadastro"
      size="md"
      {...specularPlum}
      className={`min-h-12 w-full sm:w-auto ${className}`}
    >
      {SIGNUPS_PAUSED ? "Entrar na lista de espera" : "Experimente por 14 dias"}{" "}
      <ArrowRight className="h-4 w-4" aria-hidden />
    </SpecularButton>
  );
}

const heroGround = {
  backgroundColor: "hsl(296 28% 12%)",
  backgroundImage:
    "radial-gradient(circle 520px at 0% 0%, hsl(296 28% 32% / 0.35), transparent 70%), radial-gradient(circle 460px at 100% 100%, hsl(296 28% 22% / 0.5), transparent 70%)",
} as const;

export function Steps() {
  return (
    <section id="comece" className="sec !pt-16 lg:!pt-24">
      <div className="wrap">
        <h2 className={`${h2} text-center`}>Comece sem cartão</h2>
        <p className={`${lead} mx-auto max-w-2xl text-center`}>
          Você tem 14 dias para usar sem pagar e só contrata se fizer sentido.
        </p>
        <div className="mt-10">
          <StepsFragment />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* RECURSOS — uma tela real por recurso                                 */
/* ------------------------------------------------------------------ */
const h2 = "text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem]";
const lead = "mt-4 text-pretty text-lg leading-relaxed text-muted-foreground";

type Row = { title: string; text: string };

/* Linhas de texto sem ícone nem cartão: o espaço e a linha fina agrupam. */
function Rows({ items }: { items: Row[] }) {
  return (
    <ul className="space-y-6">
      {items.map(({ title, text }) => (
        <li key={title} className="border-t border-border pt-5">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="mt-1.5 text-base leading-relaxed text-muted-foreground">{text}</p>
        </li>
      ))}
    </ul>
  );
}

/* Texto à esquerda e tela à direita (ou o contrário com `flip`). No celular: título, tela, linhas. */
function FeatureSplit({
  id,
  title,
  text,
  screen,
  alt,
  items,
  zoom = false,
  flip = false,
  muted = false,
}: {
  id: string;
  title: ReactNode;
  text: string;
  screen: "evolucoes" | "agenda" | "financeiro";
  alt: string;
  items: Row[];
  zoom?: boolean;
  flip?: boolean;
  muted?: boolean;
}) {
  const textCol = flip ? "lg:col-start-8" : "lg:col-start-1";
  const screenCol = flip ? "lg:col-start-1" : "lg:col-start-6";
  return (
    <section id={id} className={`sec ${muted ? "bg-muted/60" : ""}`}>
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-10">
        <div className={`lg:col-span-5 lg:row-start-1 ${textCol}`}>
          <h2 className={h2}>{title}</h2>
          <p className={lead}>{text}</p>
        </div>
        <div className={`lg:col-span-7 lg:row-span-2 lg:row-start-1 lg:self-center ${screenCol}`}>
          <Screen name={screen} alt={alt} zoom={zoom} />
        </div>
        <div className={`lg:col-span-5 lg:row-start-2 ${textCol}`}>
          <Rows items={items} />
        </div>
      </div>
    </section>
  );
}

/* Centrada e compacta: o recurso que só precisa de uma tela e uma frase. */
function FeatureCompact({
  id,
  title,
  text,
  screen,
  alt,
}: {
  id: string;
  title: string;
  text: string;
  screen: "evolucoes" | "agenda" | "financeiro";
  alt: string;
}) {
  return (
    <section id={id} className="sec !py-16 lg:!py-20">
      <div className="wrap text-center">
        <h2 className={`${h2} mx-auto max-w-3xl text-balance`}>{title}</h2>
        <p className={`${lead} mx-auto max-w-2xl text-balance`}>{text}</p>
        <div className="mx-auto mt-8 max-w-4xl text-left">
          <Screen name={screen} alt={alt} />
        </div>
      </div>
    </section>
  );
}

export function Prontuario() {
  return (
    <FeatureSplit
      id="produto"
      title={
        <>
          Prontuário feito
          <span className="block text-primary/60">para saúde pélvica</span>
        </>
      }
      text="Fichas de anamnese específicas para a pélvica e para a gestação, exame físico e evolução no mesmo registro, escritos por você e ligados a cada consulta."
      items={[
        {
          title: "Anamnese estruturada",
          text: "Duas fichas: pélvica e gestação, com orientações de “o que investigar” ao lado de cada campo. Rascunho com salvamento automático e histórico de revisões.",
        },
        {
          title: "Exame físico completo",
          text: "Inspeção, avaliação neurológica, mobilidade de tecidos, função do assoalho pélvico, dor e diagnóstico cinesiológico funcional em um único registro.",
        },
        {
          title: "Evolução com técnicas aplicadas",
          text: "Cada evolução fica ligada à consulta e às técnicas usadas. Você monta o catálogo de técnicas e acompanha a linha do tempo da paciente.",
        },
      ]}
      screen="evolucoes"
      alt="Evoluções clínicas de uma paciente em linha do tempo, com o atendimento vinculado e o botão de exportar PDF"
    />
  );
}

export function Rotina() {
  return (
    <FeatureSplit
      id="rotina"
      muted
      flip
      zoom
      title="A rotina de quem atende em uma só tela"
      text="Agenda por dia, semana e mês, com aviso de conflito de horário e confirmação por WhatsApp em um clique."
      items={[
        {
          title: "Agenda que acompanha seu dia",
          text: "Blocos proporcionais à duração, remarcação arrastando e filtro por profissional.",
        },
        {
          title: "Confirmação por WhatsApp",
          text: "A mensagem já sai pronta, com nome, data, hora e profissional. Você personaliza o texto e envia pelo seu WhatsApp.",
        },
      ]}
      screen="agenda"
      alt="Agenda da semana com atendimentos marcados por dia e horário"
    />
  );
}

export function Finance() {
  return (
    <FeatureCompact
      id="financeiro"
      title="Financeiro simples, direto da agenda"
      text="Receitas e despesas, resumo do mês, parcelamento e baixa direto na tela. Dá para receber a consulta a partir da própria agenda."
      screen="financeiro"
      alt="Financeiro do mês com receitas, despesas, faturas pendentes e a lista de registros financeiros"
    />
  );
}

export function Security() {
  return (
    <section id="seguranca" className="sec">
      <div className="wrap">
        <h2 className={`${h2} max-w-3xl text-balance`}>Dados sensíveis, tratados com cuidado</h2>
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-x-8">
          <div
            className="on-dark rounded-3xl p-8 text-white sm:p-12 lg:col-span-7"
            style={heroGround}
          >
            <BrainCog className="h-8 w-8 text-[hsl(296_60%_85%)]" aria-hidden />
            <h3 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">
              Sem inteligência artificial.
            </h3>
            <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-white/85">
              Na saúde, a decisão é sua. O prontuário não é escrito, resumido nem interpretado por
              IA: o que está registrado é o que você registrou.
            </p>
          </div>
          <div className="lg:col-span-5 lg:self-center">
            <Rows
              items={[
                {
                  title: "Pensado para a LGPD",
                  text: "Registro da base legal dos dados sensíveis, aceite de termos com histórico e consentimento da paciente.",
                },
                {
                  title: "Seus dados são seus",
                  text: "Exporte um pacote completo com os seus dados quando quiser, inclusive depois do encerramento do contrato.",
                },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ComingSoon() {
  return (
    <section id="em-breve" className="sec bg-primary-soft">
      <div className="wrap grid items-center gap-6 lg:grid-cols-12 lg:gap-x-6">
        <h2 className={`${h2} lg:col-span-5`}>
          App da paciente
          <span className="ml-3 inline-flex translate-y-[-0.2em] items-center gap-1.5 rounded-full bg-primary px-3 py-1 align-middle text-sm font-semibold leading-none [word-spacing:0.12em] text-primary-foreground">
            <Smartphone className="h-3.5 w-3.5" aria-hidden /> Em breve
          </span>
        </h2>
        <p className="text-pretty text-lg leading-relaxed text-foreground/80 lg:col-span-7 lg:col-start-6">
          A paciente acessa suas consultas e seu plano de tratamento, e registra o diário miccional
          e o diário evacuatório em casa, sem depender da memória na hora da consulta. Você
          acompanha tudo no prontuário.
        </p>
      </div>
    </section>
  );
}

/* Profissionais que usam desde o início e autorizaram aparecer. Com 8 ou mais, trocar a fileira por carrossel. */
const PARTNERS = [
  {
    name: "Carol Lazzarim, fisioterapia pélvica",
    src: "/parceiros/carol-lazzarim.webp",
    width: 480,
    height: 447,
    instagram: "carollazzarim",
  },
  {
    name: "Luana Cecconi, fisioterapia pélvica",
    src: "/parceiros/luana-cecconi.webp",
    width: 912,
    height: 662,
    instagram: "fisioluanacecconi",
  },
];

export function Community() {
  return (
    <section id="comunidade" className="sec bg-muted/60">
      <div className="wrap text-center">
        <h2 className={`${h2} mx-auto max-w-3xl text-balance`}>Evoluímos com quem atende</h2>
        <p className={`${lead} mx-auto max-w-2xl text-balance`}>
          A soupelvi foi fundada pela fisioterapeuta pélvica Carol Lazzarim, que usa a plataforma no
          dia a dia com outras profissionais que atendem todos os dias.
          <br />
          Toda sugestão enviada dentro da plataforma entra nos nossos planos.
        </p>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {PARTNERS.map(({ name, src, width, height, instagram }) => (
            <li key={name}>
              <a
                href={`https://www.instagram.com/${instagram}/`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram de ${name}`}
                className="block rounded-2xl bg-white px-8 py-5 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
              >
                <img
                  src={src}
                  alt={name}
                  width={width}
                  height={height}
                  loading="lazy"
                  className="h-28 w-auto sm:h-36"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PLANOS + DÚVIDAS                                                    */
/* ------------------------------------------------------------------ */
const faq = [
  {
    q: "Recursos incluídos",
    a: "Todos. A soupelvi tem um único plano, com tudo liberado: não há plano de entrada nem recurso vendido à parte.",
  },
  {
    q: "Uso de inteligência artificial",
    a: "A soupelvi não usa IA. Anamnese, exame físico e evolução são escritos por você, e nada no prontuário é gerado, resumido ou interpretado automaticamente.",
  },
  {
    q: "Cartão nos 14 dias iniciais",
    a: "Não. Você cria a conta com nome e e-mail e usa por 14 dias. O pagamento só aparece se você decidir contratar.",
  },
  {
    q: "Cadastro por e-mail",
    a: "Você recebe um link por e-mail, completa o seu cadastro e já entra na plataforma para usar por 14 dias.",
  },
  {
    q: "Pagamento depois dos 14 dias",
    a: "Dentro da plataforma, na área de assinatura. Você escolhe entre mensal e anual, e o anual aceita Pix, cartão à vista ou parcelado em até 12 vezes.",
  },
  {
    q: "Cancelamento do plano",
    a: "O cancelamento é feito dentro da plataforma, com uma prévia do valor a estornar antes de você confirmar.",
  },
  {
    q: "Dados das pacientes",
    a: "São tratados com sigilo, conforme a LGPD, e você pode exportar os seus dados. Leia a Política de privacidade abaixo.",
  },
];

// Com os cadastros pausados, as dúvidas sobre teste, preço e pagamento saem do ar.
const WAITLIST_FAQ = [
  {
    q: "Quando a soupelvi estará disponível?",
    a: "Em breve. Quem entra na lista de espera recebe um aviso por e-mail assim que abrirmos.",
  },
  {
    q: "O que acontece quando eu entro na lista?",
    a: "Guardamos seu nome e e-mail só para avisar quando abrirmos. Entrar na lista não cria conta nem gera cobrança.",
  },
  faq[1],
  faq[faq.length - 1],
];

export function Pricing() {
  return (
    <section id="planos" className="sec">
      <div className="wrap grid items-start gap-10 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-5">
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem]">
            Um plano, tudo liberado
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Você usa por 14 dias sem pagar e só paga se decidir continuar.
          </p>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-semibold">Plano único, tudo liberado</h3>
              {PURPLE_WEEK && (
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground">
                  Purple Week
                </span>
              )}
            </div>
            <p className="mt-2 text-base text-muted-foreground">
              Todos os recursos da plataforma em um só plano, no pagamento anual:
            </p>
            <p className="mt-4 flex flex-wrap items-baseline gap-x-3">
              {PURPLE_WEEK && (
                <span className="text-lg text-muted-foreground line-through">
                  {formatBRL(ANNUAL_LIST_PRICE)}
                </span>
              )}
              <span className="font-display text-5xl font-bold text-primary">
                {formatBRL(annualPrice)}
              </span>
              <span className="text-muted-foreground">por ano</span>
            </p>
            <ul className="mt-6 space-y-3 text-base">
              {[
                `À vista no Pix ou no cartão: ${formatBRL(annualCashPrice)} (10% de desconto)`,
                `Ou em até 12x de ${formatBRL(annualInstallment)} no cartão`,
                "Prefere pagar por mês? Escolha o mensal dentro da plataforma",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <SignupButton className="sm:w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="sec bg-muted/60">
      <div className="wrap grid items-start gap-10 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-5">
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem]">
            Perguntas frequentes
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {SIGNUPS_PAUSED
              ? "O que você precisa saber enquanto a soupelvi não abre."
              : "Do cadastro ao cancelamento, o que você precisa saber antes de começar."}
          </p>
        </div>
        <Accordion type="single" collapsible className="lg:col-span-7 lg:col-start-6">
          {(SIGNUPS_PAUSED ? WAITLIST_FAQ : faq).map((f) => (
            <AccordionItem key={f.q} value={f.q} className="border-border">
              <AccordionTrigger className="gap-4 py-5 text-lg font-semibold hover:no-underline [&>svg]:h-5 [&>svg]:w-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FECHAMENTO + RODAPÉ — uma tela                                       */
/* ------------------------------------------------------------------ */
const legalLink = "inline-flex min-h-11 items-center hover:underline underline-offset-4";

export function Closing() {
  return (
    <footer className="sec closing on-dark text-white" style={heroGround}>
      <div className="wrap">
        <h2 className="text-[2rem] font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
          {SIGNUPS_PAUSED ? (
            "Atenda sem caderno nem planilha."
          ) : (
            <>Experimente a soupelvi por 14&nbsp;dias.</>
          )}
        </h2>
        <p className="mt-6 max-w-4xl text-lg text-white/80">
          {SIGNUPS_PAUSED
            ? "A soupelvi ainda não abriu. Deixe seu nome e e-mail na lista de espera e avisamos por e-mail assim que ela estiver disponível. Entrar na lista não cria conta nem gera cobrança."
            : "Crie sua conta com nome e e-mail e contrate só se fizer sentido para você."}
        </p>
        <div className="mt-8">
          <SignupButton />
        </div>
        <div className="mt-20 flex flex-col gap-8 border-t border-white/15 pt-8 text-sm text-white/80 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex h-11 items-center">
              <Logo variant="horizontal-branco" className="h-7" />
            </div>
            <p className="mt-2">Feito pra quem vive a fisioterapia pélvica.</p>
            <address className="not-italic">Edifício Primavera Office | Florianópolis - SC</address>
          </div>
          <div className="md:text-right">
            <nav aria-label="Seções e documentos" className="flex flex-wrap gap-x-6 md:justify-end">
              {[
                ["#produto", "Prontuário"],
                ["#rotina", "Rotina"],
                ["#financeiro", "Financeiro"],
                ["#planos", "Planos"],
                ["#faq", "Perguntas"],
              ]
                .filter(([href]) => !(SIGNUPS_PAUSED && href === "#planos"))
                .map(([href, label]) => (
                  <a key={href} href={href} className={legalLink}>
                    {label}
                  </a>
                ))}
              <Link to="/termos" className={legalLink}>
                Termos de uso
              </Link>
              <Link to="/privacidade" className={legalLink}>
                Privacidade
              </Link>
            </nav>
            <p className="mt-2">© 2026 soupelvi · Feito no Brasil</p>
            <p className="text-xs text-white/60">
              Plataforma desenvolvida e operada por{" "}
              <Link to="/termos" className="underline underline-offset-4 hover:text-white">
                Blvckship Tecnologia LTDA
              </Link>{" "}
              · CNPJ 69.304.059/0001-70
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* Rodapé simples das páginas internas (termos, privacidade). */
export function Footer() {
  return (
    <footer className="on-dark text-white/80" style={{ background: "hsl(296 28% 18%)" }}>
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-4 text-center md:grid-cols-3 md:items-center">
          <div className="md:text-left">
            <Logo variant="horizontal-branco" className="inline-block h-7" />
          </div>
          <div className="flex flex-col gap-1 text-sm">
            <p>Feito pra quem vive a fisioterapia pélvica.</p>
            <address className="not-italic">Edifício Primavera Office | Florianópolis - SC</address>
          </div>
          <div className="flex flex-col gap-1 text-sm md:items-end">
            <nav aria-label="Documentos legais" className="flex justify-center gap-4">
              <Link to="/termos" className={legalLink}>
                Termos de uso
              </Link>
              <Link to="/privacidade" className={legalLink}>
                Privacidade
              </Link>
            </nav>
            <p>© 2026 soupelvi · Feito no Brasil</p>
            <p className="text-xs text-white/60">
              Plataforma desenvolvida e operada por{" "}
              <Link to="/termos" className="underline underline-offset-4 hover:text-white">
                Blvckship Tecnologia LTDA
              </Link>{" "}
              · CNPJ 69.304.059/0001-70
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
