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
4. Se o backend estiver rodando em outra máquina ou não for possível conectar no emulador, altere a URL base no arquivo `src/services/api.js`. O padrão atual é `http://10.0.2.2:8080/api` (funciona em emuladores Android apontando para o localhost do computador).