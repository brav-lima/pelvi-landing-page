import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalLayout, SUPPORT_EMAIL } from "@/components/pelvi/LegalLayout";

const SITE_URL = "https://www.soupelvi.com.br";

export const Route = createFileRoute("/suporte-paciente")({
  head: () => ({
    meta: [
      { title: "Suporte ao paciente — soupelvi" },
      {
        name: "description",
        content:
          "Como acessar o portal e o aplicativo da soupelvi para pacientes: o acesso é liberado pela clínica, a entrada é com o CPF e a ajuda vem da clínica ou do suporte.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/suporte-paciente` }],
  }),
  component: SuportePaciente,
});

function SuportePaciente() {
  return (
    <LegalLayout title="Suporte ao paciente" showUpdatedAt={false}>
      <p>
        Esta página é para você que é paciente de uma clínica ou fisioterapeuta que usa a soupelvi e
        quer acessar o portal ou o aplicativo para pacientes.
      </p>

      <h2>O acesso é liberado pela sua clínica</h2>
      <p>
        Quem libera o seu acesso é a sua clínica ou a sua fisioterapeuta, que cadastra você na
        plataforma e envia um convite. É nesse convite que você cria a sua senha. Se você ainda não
        recebeu o convite, peça a ela.
      </p>

      <h2>Como entrar com CPF e senha</h2>
      <ol className="list-decimal pl-6 space-y-1">
        <li>Abra o convite enviado pela clínica e crie a sua senha (só na primeira vez).</li>
        <li>Abra o portal ou o aplicativo da soupelvi.</li>
        <li>Informe o seu CPF, o mesmo que a clínica cadastrou para você, e a sua senha.</li>
      </ol>

      <h2>Esqueci a minha senha</h2>
      <p>
        Na tela de entrada do aplicativo, toque em <strong>Esqueci minha senha</strong> e siga as
        instruções para criar uma nova.
      </p>
      <p>
        Se o sistema não reconhecer o seu CPF, é provável que o cadastro ainda não tenha sido feito
        ou que tenha sido feito com outro número. Se o convite não funcionar, fale com a clínica,
        que pode enviar outro.
      </p>

      <h2>Onde pedir ajuda</h2>
      <ul>
        <li>
          <strong>Sobre o seu atendimento, agenda, convite ou cadastro:</strong> fale com a sua
          clínica. Ela é quem atende você e cuida do seu acesso.
        </li>
        <li>
          <strong>Sobre problemas técnicos no portal ou no aplicativo</strong> (erro, tela que não
          abre): escreva para <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Conte o que
          aconteceu e o nome da sua clínica. Não envie sua senha nem dados de saúde por e-mail.
        </li>
        <li>
          <strong>Sobre os seus dados</strong> (acesso, correção ou exclusão): fale com a sua
          clínica. Veja como funciona na{" "}
          <Link to="/privacidade" hash="pacientes">
            seção para pacientes da Política de privacidade
          </Link>
          .
        </li>
      </ul>
    </LegalLayout>
  );
}
