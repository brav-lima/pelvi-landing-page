import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalLayout, PRIVACY_EMAIL } from "@/components/pelvi/LegalLayout";

const SITE_URL = "https://www.soupelvi.com.br";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de privacidade — soupelvi" },
      {
        name: "description",
        content:
          "Como a soupelvi coleta, usa e protege os dados do site (nome, e-mail, WhatsApp e navegação) e os dados de pacientes no portal liberado pela clínica (CPF, contato e diários de saúde), conforme a LGPD.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/privacidade` }],
  }),
  component: Privacidade,
});

function Privacidade() {
  return (
    <LegalLayout title="Política de privacidade">
      <p>
        Esta Política explica como tratamos seus dados pessoais quando você manifesta interesse na
        soupelvi, em conformidade com a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018).
        Ela complementa os <Link to="/termos">Termos de uso</Link>.
      </p>

      <h2>1. Controlador</h2>
      <p>
        <strong>Blvckship Tecnologia LTDA</strong>, CNPJ 69.304.059/0001-70, Edifício Primavera
        Office, Florianópolis/SC. Contato para assuntos de privacidade:{" "}
        <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
      </p>

      <h2>2. Dados que coletamos</h2>
      <ul>
        <li>
          <strong>Nome, e-mail e WhatsApp</strong>, informados por você no formulário "Tenho
          interesse".
        </li>
        <li>
          Dados técnicos básicos de acesso (como endereço IP e tipo de navegador), registrados
          automaticamente pela infraestrutura de hospedagem para segurança e funcionamento do site.
        </li>
        <li>
          <strong>Dados de navegação e uso do site</strong>, coletados de forma agregada pelo Vercel
          Web Analytics: páginas visitadas, site de origem (referrer), país, tipo de dispositivo,
          navegador e sistema operacional. Esses dados não incluem seu nome ou e-mail e não
          identificam você diretamente.
        </li>
      </ul>
      <p>
        Este site não coleta dados de pacientes nem dados pessoais sensíveis. Os dados de pacientes
        tratados no portal são descritos na <a href="#pacientes">seção 10</a>.
      </p>

      <h2>3. Para que usamos</h2>
      <ul>
        <li>Registrar seu interesse na plataforma.</li>
        <li>
          Entrar em contato com você por WhatsApp ou e-mail para liberar o seu acesso por convite e
          enviar novidades sobre a plataforma.
        </li>
        <li>Responder a contatos e pedidos relacionados aos seus dados.</li>
        <li>Manter a segurança e prevenir abusos no site.</li>
        <li>
          Entender, de forma agregada, como o site é usado (por exemplo, quais páginas são mais
          acessadas) para melhorá-lo.
        </li>
      </ul>

      <h2>4. Base legal</h2>
      <p>
        O tratamento de nome, e-mail e WhatsApp se baseia no seu <strong>consentimento</strong>{" "}
        (art. 7º, I, da LGPD), dado ao enviar o formulário "Tenho interesse", para entrarmos em
        contato sobre o seu acesso à plataforma e enviarmos comunicações sobre ela. Os registros
        técnicos de acesso se baseiam no nosso legítimo interesse em manter o site seguro (art. 7º,
        IX), assim como as métricas agregadas de uso, que usamos para melhorar o site. Você pode
        retirar o consentimento a qualquer momento.
      </p>

      <h2>5. Com quem compartilhamos</h2>
      <p>
        Não vendemos seus dados. Compartilhamos apenas com prestadores que nos ajudam a operar o
        serviço, que tratam os dados em nosso nome:
      </p>
      <ul>
        <li>
          <strong>Cloudflare (Turnstile)</strong>: verificação anti-robô no formulário "Tenho
          interesse";
        </li>
        <li>
          <strong>Resend</strong>: armazenamento da lista de contatos (nome, e-mail e WhatsApp) e
          envio dos e-mails;
        </li>
        <li>
          <strong>Vercel</strong>: hospedagem do site, registros técnicos de acesso e métricas de
          audiência (Vercel Web Analytics).
        </li>
      </ul>
      <p>
        Alguns desses prestadores podem processar dados fora do Brasil. Nesses casos, adotamos as
        salvaguardas previstas na LGPD para transferência internacional. Também podemos divulgar
        dados quando exigido por lei ou ordem de autoridade.
      </p>

      <h2>6. Por quanto tempo guardamos</h2>
      <p>
        Mantemos nome, e-mail e WhatsApp enquanto houver interesse em manter contato com você sobre
        a plataforma, ou até você pedir a remoção ou se descadastrar. Se isso acontecer, removemos
        seus dados, salvo quando a lei exigir a guarda por mais tempo.
      </p>

      <h2>7. Seus direitos</h2>
      <p>Nos termos do art. 18 da LGPD, você pode pedir, a qualquer momento:</p>
      <ul>
        <li>confirmação de que tratamos seus dados e acesso a eles;</li>
        <li>correção de dados incompletos, inexatos ou desatualizados;</li>
        <li>
          anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em
          desconformidade;
        </li>
        <li>portabilidade dos dados;</li>
        <li>eliminação dos dados tratados com base no consentimento;</li>
        <li>informação sobre com quem compartilhamos seus dados;</li>
        <li>revogação do consentimento.</li>
      </ul>
      <p>
        Para exercer esses direitos, escreva para{" "}
        <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>. Você também pode se descadastrar
        pelo link presente nos nossos e-mails. Se entender que seus direitos não foram atendidos,
        pode recorrer à Autoridade Nacional de Proteção de Dados (ANPD).
      </p>

      <h2>8. Segurança</h2>
      <p>
        Adotamos medidas técnicas e organizacionais razoáveis para proteger seus dados contra acesso
        não autorizado, perda ou alteração, como conexão criptografada (HTTPS) e controle de acesso
        às credenciais dos serviços que usamos.
      </p>

      <h2>9. Cookies</h2>
      <p>
        Este site não usa cookies de publicidade. Para medir a audiência, usamos o Vercel Web
        Analytics, que <strong>não utiliza cookies</strong> e não armazena informações no seu
        dispositivo: as visitas são contabilizadas de forma agregada, sem criar um perfil individual
        nem acompanhar você entre sites. Se isso mudar, atualizaremos esta Política e, quando
        necessário, pediremos seu consentimento.
      </p>

      <h2 id="pacientes">10. Pacientes: portal e aplicativo da soupelvi</h2>
      <p>
        Esta seção vale para você que é paciente de uma clínica ou fisioterapeuta que usa a soupelvi
        e acessa o portal ou o aplicativo para pacientes. O acesso é liberado pela sua clínica. Veja
        como entrar e onde pedir ajuda em <Link to="/suporte-paciente">Suporte ao paciente</Link>.
      </p>

      <h3>Quem é responsável pelos seus dados</h3>
      <p>
        Pela LGPD, a <strong>clínica</strong> que atende você é a <strong>controladora</strong> dos
        seus dados: ela decide por que e como eles são usados no seu tratamento. A{" "}
        <strong>soupelvi (Blvckship Tecnologia LTDA)</strong> é a <strong>operadora</strong>: trata
        os dados em nome da clínica, só para fornecer a plataforma e seguindo as instruções dela.
        Não usamos os dados de pacientes para publicidade nem para nossos próprios fins.
      </p>

      <h3>Dados que o portal e o aplicativo tratam</h3>
      <ul>
        <li>
          <strong>CPF</strong>, usado para identificar você e permitir o seu acesso;
        </li>
        <li>
          <strong>Dados de contato</strong>, como nome, e-mail e telefone, cadastrados pela clínica;
        </li>
        <li>
          <strong>Diários de saúde</strong> e registros que você preenche no aplicativo, como
          sintomas e evolução entre as sessões, além de informações do seu acompanhamento inseridas
          pela clínica.
        </li>
      </ul>
      <p>
        Os diários de saúde são <strong>dados pessoais sensíveis</strong> (art. 11 da LGPD). Eles
        são tratados para a prestação do serviço de saúde e a tutela da saúde, e ficam acessíveis à
        sua clínica e aos profissionais por ela autorizados.
      </p>

      <h3>Compartilhamento e segurança</h3>
      <p>
        Não vendemos dados de pacientes. Eles são compartilhados apenas com a sua clínica e com os
        prestadores (suboperadores) que nos ajudam a operar a plataforma, sob as nossas instruções,
        ou quando a lei exigir:
      </p>
      <ul>
        <li>
          <strong>Hostinger</strong>: hospedagem da plataforma e do banco de dados, em servidor no
          Brasil (Campinas);
        </li>
        <li>
          <strong>Backblaze (B2)</strong>: cópias de segurança;
        </li>
        <li>
          <strong>Resend</strong>: envio dos e-mails da plataforma, como o convite e a redefinição
          de senha;
        </li>
        <li>
          <strong>Sentry</strong>: monitoramento de erros, sem o conteúdo clínico;
        </li>
        <li>
          <strong>Expo</strong>: envio das notificações do aplicativo.
        </li>
      </ul>
      <p>
        Alguns desses prestadores podem armazenar ou processar dados fora do Brasil. Nesses casos,
        adotamos as salvaguardas da LGPD para transferência internacional (art. 33). Usamos conexão
        criptografada (HTTPS) e controle de acesso para proteger os dados.
      </p>

      <h3>Como pedir acesso, correção ou exclusão</h3>
      <p>
        Quem atende os pedidos sobre os seus dados é <strong>a sua clínica</strong>, que é a
        controladora e define como eles são tratados. Fale com ela para pedir acesso, correção,
        portabilidade ou exclusão, nos termos do art. 18 da LGPD. A soupelvi não decide sobre esses
        pedidos: se um deles chegar até nós, encaminhamos à clínica e a apoiamos, quando ela
        solicitar, para localizar, exportar ou excluir os dados na plataforma.
      </p>
      <p>
        A exclusão pode ter limites: a clínica pode ser obrigada por lei ou por norma profissional a
        guardar o prontuário por um prazo mínimo. Nesse caso, ela explica o motivo e os dados ficam
        guardados só pelo tempo exigido. Se entender que seus direitos não foram atendidos, você
        pode recorrer à Autoridade Nacional de Proteção de Dados (ANPD).
      </p>

      <h2>11. Alterações</h2>
      <p>
        Podemos atualizar esta Política. A versão vigente fica sempre nesta página, com a data da
        última atualização.
      </p>
    </LegalLayout>
  );
}
