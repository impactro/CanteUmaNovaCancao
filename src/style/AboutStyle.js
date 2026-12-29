import styled from "styled-components/native";

export const Container = styled.View`
    flex: 1;
    width: 100%;
`;

export const Wrapper = styled.View`
    align-items: center;
    align-self: center;
    width: 100%;
    max-width: 680px;
    padding: 24px 20px 36px;
`;

export const Actions = styled.View`
    width: 100%;
    max-width: 480px;
    margin-bottom: 12px;
`;

export const AboutButton = styled.Pressable`
    width: 100%;
    min-height: 48px;
    align-items: center;
    justify-content: center;
    border-radius: 16px;
    padding: 12px 20px;
    margin-bottom: 8px;
    background-color: ${props => props.$featured ? props.theme.colors.primary : props.theme.colors.card};
    border: 1px solid ${props => props.$featured ? 'transparent' : props.theme.colors.border};
`;

export const ContainerModal = styled.View`
    flex: 1;
    justify-content: center;
    align-items: center;
    background-color: #0000002b;
`;

export const ModalWrapper = styled.View`
    margin: 20px;
    background-color: #9f9f9f;
    border-radius: 20px;
    padding: 35px;
    align-items: center;
    minWidth: 80%;
`;

export const ModalTitle = styled.Text`
    margin-bottom: 15px;
    text-align: center;
    font-size: 18px;
    font-weight: 700;
    color: #ffff;
`;

export const ModalContent = styled.View`
    display: flex;
    align-items: stretch;
    flex-direction: column;
`;
