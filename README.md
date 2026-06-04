# Netflux App (Mobile)

Aplicativo mobile desenvolvido em React Native com Expo para avaliação de filmes (CRUD completo). Este app consome a API REST "Netflux API" construída em Node.js.

## 🚀 Como instalar e executar o projeto

### Pré-requisitos
- Ter a **Netflux API (Backend)** rodando simultaneamente na sua máquina.
- [Node.js](https://nodejs.org/) instalado.
- Aplicativo **Expo Go** instalado no seu celular (para testar em dispositivo físico) ou um emulador configurado.

### Passo a Passo

1. Clone este repositório para a sua máquina.
2. Abra o terminal na pasta raiz do projeto e instale as dependências:
```bash
   npm install

⚠️ IMPORTANTE - Configuração de IP:
Abra o arquivo app/(tabs)/index.tsx. Na linha 5, localize a constante API_URL e substitua o endereço IP existente pelo IP local da sua máquina na sua rede atual.
Exemplo: const API_URL = 'http://192.168.X.X:3000/api/reviews';