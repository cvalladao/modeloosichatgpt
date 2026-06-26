# Simulador Didático — Acesso a um Site e Modelo OSI

Projeto interativo em HTML, CSS e JavaScript para demonstrar, de forma simplificada, o que acontece quando uma pessoa digita uma URL no navegador.

## Como funciona

1. O aluno digita uma URL.
2. Pressiona `Enter`.
3. Cada novo `Enter` avança uma etapa.
4. A simulação mostra:
   - interpretação da URL;
   - consulta ao DNS;
   - criação da requisição HTTP;
   - proteção por TLS;
   - transporte por TCP;
   - endereçamento IP;
   - Ethernet/Wi-Fi e bits;
   - travessia da internet;
   - processamento no servidor;
   - retorno dos dados;
   - montagem da página no navegador.

A montagem dos protocolos é deliberadamente simplificada para facilitar o entendimento.

## Como executar

Abra o arquivo `index.html` em qualquer navegador moderno.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie os arquivos deste projeto para a raiz do repositório.
3. No GitHub, abra `Settings`.
4. Entre em `Pages`.
5. Em `Build and deployment`, escolha `Deploy from a branch`.
6. Selecione a branch `main` e a pasta `/root`.
7. Salve.

Após alguns instantes, o GitHub exibirá o endereço público do simulador.

## Estrutura

- `index.html`: estrutura da aplicação;
- `styles.css`: aparência;
- `script.js`: lógica da simulação;
- `README.md`: instruções do projeto.
