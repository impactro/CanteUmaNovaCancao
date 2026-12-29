import React from "react";
import { Linking, ScrollView, Text } from "react-native";
import { AppName, Container, Subtitle, Title, Wrapper } from "../../style/TermsAndPrivacyStyle";
import { useToast } from "react-native-toast-notifications";
import { PRIVACY_CONTACT_EMAIL, PRIVACY_POLICY_URL } from "../../config/legal";

export default function TermsOfUse() {
    const { show } = useToast();

    const openLink = async url => {
        try {
            await Linking.openURL(url);
        } catch {
            show('Não foi possível abrir o link.', { type: 'danger' });
        }
    };

    const contactUrl = `mailto:${PRIVACY_CONTACT_EMAIL}?subject=${encodeURIComponent('Cante uma Nova Canção — Termos de Uso')}`;

    return (
        <Container>
            <ScrollView>
                <Wrapper>
                    <Title>Termos de Uso</Title>{"\n\n"}
                    <Text>
                        O <AppName>Cante uma Nova Canção</AppName> é um aplicativo gratuito
                        para consultar letras e cifras e ouvir as faixas em que há gravação disponível.
                    </Text>{"\n\n"}

                    <Subtitle>1. Uso do aplicativo</Subtitle>{"\n\n"}
                    <Text>
                        Use o aplicativo para fins pessoais e respeite a legislação e os direitos de terceiros.
                        A disponibilidade do áudio depende da faixa e, para reprodução online, da conexão com a internet.
                        Você pode compartilhar o link do aplicativo.
                    </Text>{"\n\n"}

                    <Subtitle>2. Direitos autorais</Subtitle>{"\n\n"}
                    <Text>
                        Letras, traduções, cifras, arranjos e gravações podem ter direitos próprios.
                        Respeite os direitos dos autores e demais titulares, as condições de uso de cada versão
                        e as exceções previstas em lei. Para informar um crédito incorreto ou solicitar a revisão
                        de conteúdo, use o contato abaixo.
                    </Text>{"\n\n"}

                    <Subtitle>3. Dados e serviços externos</Subtitle>{"\n\n"}
                    <Text>
                        O aplicativo dispensa cadastro e não exibe anúncios. Usamos o Google Analytics for Firebase
                        para estatísticas de utilização. Consulte a{' '}
                        <AppName isLink accessibilityRole="link" onPress={() => openLink(PRIVACY_POLICY_URL)}>
                            Política de Privacidade
                        </AppName>
                        {' '}para saber quais dados são tratados e como fazer solicitações.
                        Links externos abrem serviços com condições próprias.
                    </Text>{"\n\n"}

                    <Subtitle>4. Disponibilidade e alterações</Subtitle>{"\n\n"}
                    <Text>
                        Podemos corrigir informações, atualizar o aplicativo e revisar estes termos.
                        Alguns recursos podem ficar temporariamente indisponíveis.
                        Os direitos e as garantias previstos na legislação aplicável continuam valendo.
                    </Text>{"\n\n"}

                    <Subtitle>5. Contato</Subtitle>{"\n\n"}
                    <Text>
                        Para dúvidas sobre os termos, créditos ou conteúdo, escreva para{' '}
                        <AppName isLink accessibilityRole="link" onPress={() => openLink(contactUrl)}>
                            {PRIVACY_CONTACT_EMAIL}
                        </AppName>.
                    </Text>
                </Wrapper>
            </ScrollView>
        </Container>
    );
}
