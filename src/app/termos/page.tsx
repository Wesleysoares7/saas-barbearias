import type { Metadata } from "next";

import { LegalPage, LegalSection } from "@/components/legal/legal-page";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Termos de Uso",
};

export default function TermosPage() {
  return (
    <LegalPage title="Termos de Uso">
      <LegalSection n={1} title="Quem somos e o que estes termos regulam">
        <p>
          O {LEGAL.produto} (“Plataforma”) é um sistema online de gestão para
          barbearias, salões e negócios de beleza, com agenda, agendamento
          online por link público, clientes, serviços, equipe, financeiro,
          estoque, relatórios e avisos. Ele é operado por {LEGAL.razaoSocial},
          inscrito(a) sob o documento {LEGAL.documento}, com sede em{" "}
          {LEGAL.endereco}.
        </p>
        <p>
          Ao criar uma conta ou usar a Plataforma, você concorda com estes
          Termos de Uso e com a Política de Privacidade. Se não concordar, não
          utilize a Plataforma.
        </p>
        <p>
          Neste documento, “Cliente” é a empresa ou o profissional que contrata
          a Plataforma; “Usuário” é qualquer pessoa que acessa a conta do
          Cliente (administradores e funcionários); e “Clientes Finais” são as
          pessoas atendidas pelo Cliente, inclusive as que fazem pedidos de
          horário pelo link público de agendamento, cujos dados o Cliente
          cadastra ou recebe por meio da Plataforma.
        </p>
      </LegalSection>

      <LegalSection n={2} title="Cadastro e conta">
        <ul>
          <li>
            Você declara ter capacidade legal para contratar e informar dados
            verdadeiros e atualizados.
          </li>
          <li>
            Você é responsável por manter a senha em sigilo e por tudo que for
            feito com a sua conta.
          </li>
          <li>
            O administrador do Cliente decide quem entra na equipe, por meio de
            convites, e define o papel de cada pessoa (administrador ou
            funcionário). O Cliente responde pelos atos das pessoas que
            convidar.
          </li>
          <li>
            Ao contratar um plano, o Cliente informa o CPF ou o CNPJ do
            responsável pela conta. Depois de informado, esse documento só pode
            ser alterado por nós, mediante solicitação e conferência. O mesmo
            vale para os dados de plano e de situação da conta.
          </li>
          <li>
            Avise-nos imediatamente se suspeitar de acesso indevido à sua conta.
          </li>
        </ul>
      </LegalSection>

      <LegalSection n={3} title="Uso permitido">
        <p>
          Você se compromete a usar a Plataforma apenas para fins lícitos e
          relacionados à gestão do seu negócio. É proibido:
        </p>
        <ul>
          <li>
            tentar acessar dados de outras empresas ou contornar controles de
            acesso e de segurança;
          </li>
          <li>
            copiar, descompilar, revender ou fazer engenharia reversa do
            sistema;
          </li>
          <li>
            sobrecarregar a infraestrutura, inserir código malicioso ou usar a
            Plataforma, inclusive o link público de agendamento, para spam ou
            para gerar pedidos falsos ou automáticos;
          </li>
          <li>
            criar contas adicionais ou informar dados falsos para prolongar o
            período de teste ou evitar a cobrança;
          </li>
          <li>
            compartilhar login e senha com pessoas que não façam parte da equipe
            do Cliente;
          </li>
          <li>
            cadastrar dados de terceiros sem ter base legal para isso ou
            conteúdo ilícito.
          </li>
        </ul>
      </LegalSection>

      <LegalSection n={4} title="Dados dos Clientes Finais e a LGPD">
        <p>
          Os dados dos Clientes Finais (como nome, telefone, e-mail, histórico
          de atendimentos e pagamentos) pertencem ao Cliente. Em relação a eles,
          o Cliente atua como controlador e nós atuamos como operador, tratando
          os dados apenas para fornecer a Plataforma e conforme as instruções do
          Cliente.
        </p>
        <p>
          O Cliente é responsável por ter base legal para cadastrar esses dados,
          informar seus Clientes Finais sobre o tratamento e atender aos pedidos
          deles. Quando um titular nos procurar a respeito de dados que são do
          Cliente, poderemos encaminhar o pedido ao Cliente.
        </p>
        <p>
          Em relação aos dados de cadastro do próprio Cliente e de seus Usuários
          (como nome, e-mail, documento e dados de cobrança), nós atuamos como
          controlador. Detalhes estão na Política de Privacidade.
        </p>
      </LegalSection>

      <LegalSection n={5} title="Agendamento online (link público)">
        <p>
          O administrador pode ativar ou desativar o link público de agendamento
          do Cliente e definir os serviços, os profissionais, os horários, o
          intervalo entre horários e a antecedência permitida.
        </p>
        <ul>
          <li>
            Quem usa o link informa nome e telefone. O pedido entra na agenda
            como “aguardando” e só se torna um agendamento depois que o Cliente
            o confirma. Enquanto aguarda resposta, o horário fica reservado.
          </li>
          <li>
            O Cliente se compromete a responder aos pedidos com rapidez e a
            avisar o Cliente Final do resultado. Não garantimos que cada pedido
            seja visto ou respondido pelo Cliente.
          </li>
          <li>
            O Cliente Final pode consultar, cancelar ou remarcar o pedido pelas
            opções oferecidas na página, usando o código do pedido e o telefone
            informado.
          </li>
          <li>
            As mensagens ao Cliente Final, por exemplo pelo WhatsApp, são
            enviadas pelo próprio Cliente, por seus meios. A Plataforma pode
            oferecer atalhos e textos prontos, mas não envia mensagens em nome
            do Cliente.
          </li>
          <li>
            O Cliente é o controlador dos dados recebidos pelo link e responde
            por informar os Clientes Finais sobre o uso desses dados e por
            atender aos direitos deles.
          </li>
          <li>
            Para evitar abusos, a página usa verificação anti-robô e limites de
            pedidos por telefone e por empresa. Podemos recusar pedidos
            suspeitos e limitar ou desativar o link em caso de uso indevido.
          </li>
          <li>
            O link deixa de aceitar pedidos quando a conta estiver suspensa ou
            encerrada, ou quando o período de teste terminar sem contratação de
            plano.
          </li>
        </ul>
      </LegalSection>

      <LegalSection n={6} title="Avisos e notificações">
        <p>
          A Plataforma oferece avisos opcionais, como o aviso na tela, as
          notificações no celular e os avisos por Telegram para funcionários que
          vincularem a própria conta, por exemplo o lembrete antes de um
          atendimento confirmado.
        </p>
        <ul>
          <li>
            Cada Usuário decide se quer ativar esses avisos e pode desativá-los
            a qualquer momento, nas configurações do aplicativo, do aparelho ou
            do Telegram.
          </li>
          <li>
            Os avisos dependem de terceiros (navegador, sistema do aparelho,
            Telegram), da internet e das permissões do Usuário. Podem atrasar ou
            falhar e não substituem a conferência da agenda. Na medida permitida
            pela lei, não respondemos por atendimentos perdidos por falha de
            aviso.
          </li>
          <li>
            O aplicativo instalável é a própria Plataforma, acessada pelo
            navegador com um atalho na tela inicial do aparelho.
          </li>
        </ul>
      </LegalSection>

      <LegalSection n={7} title="Acesso de suporte e registros de auditoria">
        <p>
          Para dar suporte, corrigir problemas e garantir a segurança, nossa
          equipe autorizada pode acessar a conta do Cliente em um modo de
          suporte e, quando necessário para atender a um pedido do Cliente,
          corrigir uma falha ou prevenir fraudes, alterar dados da conta. Esse
          acesso é limitado a esses fins, e as ações feitas pela equipe da
          Plataforma ficam registradas na trilha de auditoria do Cliente. Não
          usamos esse acesso para outras finalidades.
        </p>
        <p>
          A Plataforma registra ações importantes, como a criação, a edição e a
          exclusão de atendimentos, pagamentos e lançamentos de caixa, e as
          alterações nos dados da empresa. Esses registros servem à segurança e
          à prevenção de fraudes, não podem ser editados nem apagados pelo
          Cliente e podem ser usados para apurar irregularidades e cumprir
          obrigações legais.
        </p>
      </LegalSection>

      <LegalSection n={8} title="Planos, teste gratuito, pagamento e suspensão">
        <ul>
          <li>
            Novos Clientes podem receber um período de teste gratuito. A duração
            e a data final do teste aparecem no painel. Terminado o teste sem
            contratação de plano, o acesso fica limitado à área de plano e
            contato, até a contratação.
          </li>
          <li>
            A contratação começa pelo botão “Aderir a um plano” e é concluída
            com o nosso suporte. Preços, periodicidade e forma de pagamento são
            informados no momento da contratação e podem ser atualizados
            mediante aviso prévio de {LEGAL.diasAvisoAlteracao} dias.
          </li>
          <li>
            A Plataforma não processa nem intermedeia os pagamentos entre o
            Cliente e seus Clientes Finais.
          </li>
          <li>
            Em caso de atraso, avisaremos o Cliente pelo painel ou por contato
            direto. Em caso de inadimplência persistente ou de violação destes
            Termos, poderemos suspender o acesso após aviso, preservando os
            dados pelo prazo previsto na seção 11. O acesso é restabelecido
            quando a situação for regularizada.
          </li>
          <li>
            Quando o Cliente for consumidor nos termos da lei, valem os direitos
            do Código de Defesa do Consumidor, inclusive o de arrependimento nos
            casos e prazos legais.
          </li>
        </ul>
      </LegalSection>

      <LegalSection n={9} title="Disponibilidade e responsabilidades">
        <ul>
          <li>
            Empregamos esforços razoáveis para manter a Plataforma disponível e
            segura, mas pode haver interrupções para manutenção, falhas de
            provedores ou eventos fora do nosso controle.
          </li>
          <li>
            A Plataforma é uma ferramenta de apoio à gestão. Comissões, taxas de
            cartão, totais por forma de pagamento e saldos são calculados com
            base nos dados e percentuais que o próprio Cliente informa. O
            Cliente é responsável por conferir os valores e os estoques exibidos
            e por suas obrigações fiscais, trabalhistas e contábeis.
          </li>
          <li>
            A Plataforma não é sistema fiscal nem contábil, não emite nota
            fiscal e não é instituição financeira.
          </li>
          <li>
            Recomendamos exportar periodicamente os relatórios para manter
            cópias próprias das informações importantes.
          </li>
          <li>
            Na medida permitida pela lei, não respondemos por lucros cessantes
            ou danos indiretos, e nossa responsabilidade total fica limitada ao
            valor pago pelo Cliente nos 12 meses anteriores ao fato, sem afastar
            direitos que a legislação não permita limitar.
          </li>
        </ul>
      </LegalSection>

      <LegalSection
        n={10}
        title="Propriedade intelectual e conteúdo do Cliente"
      >
        <p>
          O software, a marca, o layout e a documentação da Plataforma são
          nossos ou de nossos licenciantes. Concedemos ao Cliente uma licença
          limitada, não exclusiva e intransferível para usar a Plataforma
          enquanto o contrato estiver ativo.
        </p>
        <p>
          Os dados e os conteúdos cadastrados pelo Cliente, como a logo da
          empresa, continuam sendo do Cliente. O Cliente declara ter direito de
          usá-los e nos autoriza a armazená-los e exibi-los na Plataforma,
          inclusive na página pública de agendamento, enquanto o contrato
          estiver ativo.
        </p>
      </LegalSection>

      <LegalSection n={11} title="Cancelamento e exclusão dos dados">
        <ul>
          <li>
            O Cliente pode cancelar a qualquer momento, solicitando pelo e-mail{" "}
            {LEGAL.emailSuporte}. Com o cancelamento, o link público de
            agendamento é desativado.
          </li>
          <li>
            Após o cancelamento, o Cliente terá {LEGAL.diasExportacao} dias para
            exportar seus dados. Depois disso, os dados serão excluídos ou
            anonimizados em até {LEGAL.diasExclusao} dias, salvo quando a lei
            exigir guarda por mais tempo.
          </li>
          <li>
            Podemos encerrar contas que violem estes Termos, com aviso, exceto
            em casos graves ou de risco à segurança.
          </li>
        </ul>
      </LegalSection>

      <LegalSection n={12} title="Alterações destes termos">
        <p>
          Podemos atualizar estes Termos. A versão em vigor e a data aparecem no
          topo desta página. Avisaremos pelo painel ou por e-mail com pelo menos{" "}
          {LEGAL.diasAvisoAlteracao} dias de antecedência quando a mudança for
          relevante. Continuar usando a Plataforma após esse prazo significa
          concordância com a nova versão.
        </p>
      </LegalSection>

      <LegalSection n={13} title="Lei aplicável e foro">
        <p>
          Estes Termos são regidos pela lei brasileira. Fica eleito o foro de{" "}
          {LEGAL.foro} para resolver eventuais controvérsias, ressalvado o foro
          legal do consumidor quando aplicável.
        </p>
      </LegalSection>

      <LegalSection n={14} title="Contato">
        <p>Dúvidas sobre estes Termos: {LEGAL.emailSuporte}.</p>
      </LegalSection>
    </LegalPage>
  );
}
