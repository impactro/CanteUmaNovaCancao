import React from "react";
import { Linking, ScrollView, Text } from "react-native";
import { AppName, Container, Subtitle, Title, Wrapper } from "../../style/TermsAndPrivacyStyle";
import { useToast } from "react-native-toast-notifications";
import { PRIVACY_CONTACT_EMAIL, PRIVACY_POLICY_URL } from "../../config/legal";

export default function PrivacyPolicy() {
    const { show } = useToast();

    const openLink = async url => {
        try {
            await Linking.openURL(url);
        } catch {
            show('Não foi possível abrir o link.', { type: 'danger' });
        }
    };

    const contactUrl = `mailto:${PRIVACY_CONTACT_EMAIL}?subject=${encodeURIComponent('Cante uma Nova Canção — Privacidade')}`;

    return (
        <Container>
            <ScrollView>
                <Wrapper>
                    <Title>Política de Privacidade</Title>{"\n\n"}
                    <Text>
                        Este é um resumo de como o <AppName>Cante uma Nova Canção</AppName> trata dados.
                        Consulte também a{' '}
                        <AppName isLink accessibilityRole="link" onPress={() => openLink(PRIVACY_POLICY_URL)}>
                            política pública de privacidade
                        </AppName>
                        {' '}e a data da última atualização.
                    </Text>{"\n\n"}

                    <Subtitle>1. Dados tratados</Subtitle>{"\n\n"}
                    <Text>
                        O aplicativo dispensa cadastro e não exibe anúncios. O catálogo, as buscas recentes e
                        os áudios baixados ficam no dispositivo.
                        O Google Analytics for Firebase trata um identificador da instalação, informações de sessão,
                        telas abertas, faixas reproduzidas, versão do app e do sistema, dados gerais do aparelho e
                        localização aproximada derivada da rede. Usamos esses dados para estatísticas e melhoria
                        do aplicativo. Não enviamos ao Analytics o texto pesquisado, e-mail, contatos,
                        localização precisa ou identificador de conta.
                        Os dados não são vendidos nem usados para personalização de publicidade.
                    </Text>{"\n\n"}

                    <Subtitle>2. Conexão e serviços externos</Subtitle>{"\n\n"}
                    <Text>
                        Usamos a internet para verificar atualizações do aplicativo, enviar estatísticas e reproduzir ou
                        baixar áudios. A hospedagem de áudio no Microsoft Azure e os demais fornecedores de rede
                        podem tratar dados técnicos, como endereço IP e registros de acesso.
                        Os sites abertos por escolha do usuário seguem suas próprias políticas.
                    </Text>{"\n\n"}

                    <Subtitle>3. Retenção e exclusão</Subtitle>{"\n\n"}
                    <Text>
                        Você pode limpar as buscas recentes pela tela Buscar e remover cada download pelo
                        menu da faixa. Limpar os dados no Android ou desinstalar o app remove os dados locais.
                        Os eventos já enviados seguem a configuração de retenção do Google Analytics.
                        Para tirar dúvidas ou solicitar informações ou exclusão de dados de análise,
                        use o contato abaixo.
                    </Text>{"\n\n"}

                    <Subtitle>4. Contato</Subtitle>{"\n\n"}
                    <Text>
                        Escreva para{' '}
                        <AppName isLink accessibilityRole="link" onPress={() => openLink(contactUrl)}>
                            {PRIVACY_CONTACT_EMAIL}
                        </AppName>.
                    </Text>
                </Wrapper>
            </ScrollView>
        </Container>
    );
}
