# Petshop Mobile

Aplicativo móvel desenvolvido em React Native com Expo, consumindo uma API Java (Spring Boot) para gerenciar pets em situação de emergência.

## Requisitos

- Node.js (versão 18+)
- Expo CLI
- Emulador Android/iOS ou aplicativo Expo Go no seu smartphone.

## Como executar

1. Abra um terminal na pasta deste projeto (`AtividadeCoding_ReactNativePetshop`).
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o aplicativo:
   ```bash
   npx expo start
   ```
4. O aplicativo consome a API através de variáveis de ambiente. Crie um arquivo `.env` na raiz do projeto e adicione a URL base do seu backend:
   ```env
   EXPO_PUBLIC_API_URL=http://10.0.2.2:8080/api
   ```
   *(Nota: `10.0.2.2` é o padrão para o emulador Android acessar o localhost da máquina. Se for testar no celular físico, altere para o seu IP da rede Wi-Fi).*