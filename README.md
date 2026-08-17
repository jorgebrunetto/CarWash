# Aurea

Aplicativo de banco digital em React Native (Expo) para iOS, Android e web. O fluxo de abertura de conta segue as telas de onboarding enviadas: celular, OTP, notificações, país, e-mail, senha de 6 dígitos, data de nascimento, nacionalidade, documentos, domicílio fiscal, CPF, finalidade, perfil, amigos e vencimento da fatura.

## Stack

- Expo SDK 57 + Expo Router
- TypeScript
- Persistência local com AsyncStorage

## Como rodar

```bash
npm install
npx expo start
```

- `i` — iOS Simulator
- `a` — Android emulator / Expo Go
- `w` — web (útil para revisar o fluxo no navegador)

## Fluxo funcional

1. Cadastro completo com PIN de 6 dígitos
2. Home com saldo, Pix, depósito, câmbio e cartões
3. Contas em BRL, USD e EUR
4. Compra/venda de cripto (cotação simulada)
5. Pagamento de boleto
6. Aurea Points
7. Tela de desbloqueio por PIN nas próximas sessões
8. Configurações para bloquear o app ou apagar os dados e recomeçar

Esta é a base do produto. Os saldos e o KYC são simulados no dispositivo para você evoluir a integração bancária real depois.
