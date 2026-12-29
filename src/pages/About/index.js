import React from "react";
import { ScrollView, Share } from "react-native";
import { AboutButton, Actions, Container, Wrapper } from "../../style/AboutStyle";
import { typeDevice } from "../../utils";
import { ButtonTitle } from "../../../style";
import * as WebBrowser from 'expo-web-browser';
import { useToast } from "react-native-toast-notifications";

export default function About({ navigation }) {
    const { show } = useToast();

    const share = async () => {
        if (!typeDevice.mobile()) {
            return;
        }

        try {
            const linkShare =
                'Venha e Cante Uma Nova Canção com a gente!!' +
                (typeDevice.Android()
                    ? '\n\n https://play.google.com/store/apps/details?id=br.org.icoc.novacancao'
                    : '');

            await Share.share({
                message: linkShare,
                url: 'https://apple.com/br',
                title: 'Cante Uma Nova Canção',
            });
        } catch (error) {
            alert(error.message);
        }
    };

    const openExternalLink = async url => {
        try {
            await WebBrowser.openBrowserAsync(url);
        } catch {
            show('Não foi possível abrir o link.', { type: 'danger' });
        }
    };

    const actions = [
        {
            title: 'Assista à história do app',
            url: 'https://www.youtube.com/watch?v=EQTXg0NoKM4',
            hint: 'Abre o vídeo sobre a retomada do Cante Uma Nova Canção no YouTube',
            featured: true,
        },
        {
            title: 'Mentoria em Inteligência Artificial',
            url: 'https://crania.ia.br/mentoria',
            hint: 'Abre a página da mentoria no site da CrânIA',
        },
        {
            title: 'Libertária em Código',
            url: 'https://www.youtube.com/@Cr%C3%A2nia-IA',
            hint: 'Abre o canal da CrânIA no YouTube',
        },
        {
            title: 'Compartilhe o app',
            onPress: share,
            hint: 'Abre as opções de compartilhamento',
        },
        {
            title: 'Termos de Uso',
            onPress: () => navigation.navigate('TermsOfUse'),
            hint: 'Abre os termos de uso',
        },
        {
            title: 'Política de Privacidade',
            onPress: () => navigation.navigate('PrivacyPolicy'),
            hint: 'Abre a política de privacidade',
        },
    ];

    return (
        <Container>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                <Wrapper>
                    <Actions>
                        {actions.map(action => (
                            <AboutButton
                                key={action.title}
                                $featured={action.featured}
                                onPress={action.url ? () => openExternalLink(action.url) : action.onPress}
                                accessibilityRole={action.url ? 'link' : 'button'}
                                accessibilityLabel={action.title}
                                accessibilityHint={action.hint}
                                style={({ pressed }) => ({
                                    opacity: pressed ? 0.78 : 1,
                                    transform: [{ scale: pressed ? 0.99 : 1 }],
                                })}
                            >
                                <ButtonTitle>{action.title}</ButtonTitle>
                            </AboutButton>
                        ))}
                    </Actions>
                </Wrapper>
            </ScrollView>
        </Container>
    );
}
