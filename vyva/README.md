# VYVA

Aplicativo pessoal de saúde, treino, nutrição e evolução. Funciona no celular, tablet e computador, instala como aplicativo (PWA), abre sem internet e sincroniza entre aparelhos.

## Usar no computador

Precisa de Node 22 ou mais recente.

```bash
npm ci
npm run build
npm start          # http://localhost:8787
```

Sem nenhuma configuração, os dados ficam em `./data` (banco local e chave de cifra). Faça cópia dessa pasta inteira.

## Pôr na internet

Para usar no celular, receber notificações e ligar os widgets, o VYVA precisa de um endereço https.

1. `npm ci && npm run keys` gera `DATA_KEY`, `VAPID_PUBLIC`, `VAPID_PRIVATE` e `CRON_SECRET`. Guarde uma cópia: sem `DATA_KEY`, os dados não abrem mais.
2. Crie uma chave em https://platform.claude.com e guarde só no painel de segredos do servidor, como `ANTHROPIC_API_KEY`.
3. No Render: New, Blueprint, aponte para o repositório e indique `vyva/render.yaml`. Em outro serviço, use o `Dockerfile` e um PostgreSQL em `DATABASE_URL`.
4. `APP_ORIGIN` é o endereço final, com `https://` e sem barra no fim.
5. Abra o endereço, crie sua conta e defina `INVITE_CODE` para que ninguém mais crie.

Todas as variáveis estão em `.env.example`. Hospedagem, banco e API da Anthropic são cobrados pelos próprios serviços.

**Instalar no celular:** no iPhone, Safari, Compartilhar, Adicionar à Tela de Início. No Android, Chrome, menu, Instalar aplicativo. No iPhone as notificações só funcionam depois de instalar (iOS 16.4 ou mais recente).

**Esqueceu a senha:** no servidor, `npm run reset-password -- email@exemplo.com`. Não há recuperação por e-mail.

## Widgets nativos

Os apps em `native/` são companheiros: mostram os widgets e abrem o VYVA. Crie um código em Perfil, Conta, Widgets do celular e cole no app. O código só lê o resumo do dia e marca água e hábitos; pode ser cancelado no mesmo lugar.

| | Android 8+ | iPhone, iOS 17+ |
|---|---|---|
| Água | progresso e botão de adicionar | progresso e botão de adicionar |
| Hábitos | até 6, com marcação | 3 no médio, 8 no grande, com marcação |
| Treino | treino do dia e próximo exercício | treino do dia e próximo exercício |
| Progresso, nutrição | semana, calorias e macros; toque abre a tela | semana, calorias e macros; toque abre a tela |
| Atualização | a cada 30 min e ao tocar | o iOS decide; pedida a cada 30 min e ao tocar |

- **Android:** `gradle -p native/android assembleDebug`, ou abra a pasta no Android Studio.
- **iPhone:** em um Mac com Xcode, `cd native/ios && brew install xcodegen && xcodegen`, abra o projeto, escolha sua equipe em Signing. Uma conta Apple gratuita instala por 7 dias; para manter instalado, é preciso a conta de desenvolvedor paga. Se o identificador `app.vyva.widgets` estiver em uso, troque-o no `project.yml` e em `Shared/Vyva.swift`.

O fluxo `.github/workflows/vyva.yml` testa a versão web e compila os dois apps a cada envio.

## Como funciona

- `src/`: telas em React. Cada registro vai primeiro para o aparelho (IndexedDB) e depois para o servidor. Se dois aparelhos mudam o mesmo registro, vale a mudança mais recente.
- `server/`: API em Hono com PostgreSQL. Conteúdo e fotos cifrados com AES-256-GCM, senhas com scrypt, sessão em cookie `HttpOnly`.
- `shared/`: cálculos, metas, substituições e validação, usados pelos dois lados e cobertos por testes.
- `shared/data/`: 174 exercícios e a base de alimentos. `src/figure/`: ilustrações próprias, desenhadas por código.
- `server/ai.ts`: VYVA AI pela API oficial da Anthropic. A chave nunca sai do servidor. O modelo só recebe os dados que você autoriza em Perfil, e toda mudança sugerida por ele espera sua confirmação.

O modelo padrão exige retenção de dados de 30 dias na Anthropic. Quando ele recusa um pedido por segurança, a API tenta outro modelo Claude automaticamente. Para trocar o modelo, mude `ANTHROPIC_MODEL`.

## Dados e fontes

Alimentos: TACO 4ª ed. (UNICAMP) e USDA FoodData Central (SR Legacy), com a origem em cada item. Medidas caseiras do IBGE (POF 2008–2009). A TBCA não foi incluída, porque não oferece os dados para reutilização aberta. As fórmulas e recomendações citam o estudo ou a instituição na tela Fontes. Valor não informado pela fonte aparece como não disponível, nunca como zero.

O VYVA orienta e organiza. Não faz diagnóstico nem substitui médico, nutricionista ou profissional de educação física.

## Testes

```bash
npm test           # cálculos, substituições, sincronização, segurança, IA com API simulada
npm run test:e2e   # fluxos no navegador, contra o servidor compilado
```
