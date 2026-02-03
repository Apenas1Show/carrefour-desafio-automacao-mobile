# 📱 Banco Carrefour - Automação de testes mobile

![Platform](https://img.shields.io/badge/Platform-Android-green)
![Framework](https://img.shields.io/badge/Framework-WebdriverIO-orange)
![Language](https://img.shields.io/badge/Language-JavaScript-yellow)
![Appium](https://img.shields.io/badge/Appium-2.2.1-blue)
![Status](https://img.shields.io/badge/Status-In%20Development-orange)

> Projeto de automação de testes mobile desenvolvido como parte do desafio técnico de QA Senior para o Banco Carrefour.

---

## 📋 Sobre o Projeto

Este projeto implementa uma suíte completa de testes automatizados para aplicações mobile Android, utilizando as melhores práticas de automação e padrões de design.

### 🎯 Aplicativo Testado

**WebDriverIO Native Demo App** - Aplicação de demonstração oficial do WebdriverIO para testes de automação mobile.

- 📦 Versão: v1.0.8
- 🔗 [Repositório Oficial](https://github.com/webdriverio/native-demo-app)

---

## ✅ Funcionalidades Implementadas

### 📊 Cobertura de Testes

| Categoria | Cenários | Status |
|-----------|----------|--------|
| 🔐 Login/Autenticação | 2 | ✅ Implementado |
| 📝 Cadastro (Sign Up) | 2 | ✅ Implementado |
| 📋 Formulários | 3 | ✅ Implementado |
| 🔄 Navegação | 1 | ✅ Implementado |
| 👆 Gestos (Swipe) | 1 | ✅ Implementado |
| ⚠️ Validações | 1 | ✅ Implementado |

**Total: 10 cenários de teste automatizados**

---

## 🛠️ Tecnologias Utilizadas

### Core
- **JavaScript** - Linguagem de programação
- **Node.js 18 LTS** - Runtime JavaScript
- **WebdriverIO v8** - Framework de automação
- **Appium 2.2.1** - Servidor de automação mobile
- **UiAutomator2** - Driver Android

### Test Framework
- **Mocha** - Test runner e assertions

### Reporting
- **Allure Report** - Relatórios avançados e interativos
- **Spec Reporter** - Relatório em linha de comando

### Design Pattern
- **Page Object Model** - Organização e manutenibilidade

---

## 📁 Estrutura do Projeto
```
carrefour-mobile-automation/
├── apps/
│   └── app-android.apk           # APK do app de teste
├── test/
│   ├── pageobjects/               # Page Objects (POM)
│   │   ├── BasePage.js           # Classe base com métodos reutilizáveis
│   │   ├── LoginPage.js          # Page Object da tela de Login
│   │   ├── SignUpPage.js         # Page Object da tela de Cadastro
│   │   ├── FormsPage.js          # Page Object da tela de Formulários
│   │   └── SwipePage.js          # Page Object da tela de Swipe
│   ├── specs/                     # Casos de teste
│   │   ├── 01-login.spec.js      # Testes de Login
│   │   ├── 02-signup.spec.js     # Testes de Cadastro
│   │   ├── 03-forms.spec.js      # Testes de Formulários
│   │   ├── 04-navigation.spec.js # Testes de Navegação
│   │   ├── 05-swipe.spec.js      # Testes de Gestos
│   │   └── 06-validation.spec.js # Testes de Validação
│   ├── data/                      # Dados de teste (preparado para data-driven)
│   └── helpers/                   # Funções auxiliares
├── screenshots/                   # Screenshots capturados durante testes
├── allure-results/                # Resultados brutos Allure (git ignored)
├── allure-report/                 # Relatório HTML Allure (git ignored)
├── wdio.conf.js                   # Configuração WebdriverIO
├── package.json                   # Dependências do projeto
├── .gitignore                     # Arquivos ignorados pelo Git
└── README.md                      # Documentação do projeto
```

---

## 🚀 Pré-requisitos

### Software Necessário

1. **Node.js 18 LTS**
   - Download: https://nodejs.org/
   - Verificar: `node --version` (deve mostrar v18.x.x)

2. **Java JDK 11+**
   - Download: https://adoptium.net/
   - Verificar: `java -version`

3. **Android Studio** (para Android SDK e Emulador)
   - Download: https://developer.android.com/studio
   - Componentes necessários:
     - Android SDK Platform 33 (Android 13)
     - Android SDK Build-Tools
     - Android Emulator
     - Android SDK Platform-Tools

4. **Appium**
   - Será instalado via npm no projeto

### Variáveis de Ambiente

#### Windows

Adicionar às variáveis de sistema:
```
ANDROID_HOME = C:\Users\SEU_USUARIO\AppData\Local\Android\Sdk
JAVA_HOME = C:\Program Files\Eclipse Adoptium\jdk-11.x.x-hotspot
```

Adicionar ao PATH:
```
%ANDROID_HOME%\platform-tools
%ANDROID_HOME%\emulator
%ANDROID_HOME%\tools
%JAVA_HOME%\bin
```

#### macOS/Linux

Adicionar ao `~/.bashrc` ou `~/.zshrc`:
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/emulator
```

---

## 📦 Instalação

### 1. Clonar o Repositório
```bash
git clone https://github.com/seu-usuario/carrefour-mobile-automation.git
cd carrefour-mobile-automation
```

### 2. Instalar Dependências
```bash
npm install
```

### 3. Instalar Appium Driver
```bash
npx appium driver install uiautomator2@2.34.1
```

### 4. Baixar o APK de Teste

O APK já está incluído no diretório `apps/`. Se precisar baixar novamente:
```bash
curl -L -o apps/app-android.apk https://github.com/webdriverio/native-demo-app/releases/download/v1.0.8/android.wdio.native.app.v1.0.8.apk
```

---

## 🔧 Configuração do Emulador

### Criar Emulador Android

1. Abra o Android Studio
2. Vá em **Tools → Device Manager**
3. Clique em **Create Device**
4. Escolha **Pixel 6**
5. Selecione **System Image: Tiramisu (API 33)**
6. Nome: `Pixel_6_API_33`
7. Finalize

### Iniciar Emulador
```bash
emulator -avd Pixel_6_API_33
```

Ou inicie pelo Android Studio.

---

## ▶️ Executando os Testes

### Método 1: Execução Completa

#### Passo 1: Iniciar Appium Server
```bash
npx appium
```

Deixe este terminal aberto.

#### Passo 2: Iniciar Emulador (em outro terminal)
```bash
emulator -avd Pixel_6_API_33
```

#### Passo 3: Executar Testes (em outro terminal)
```bash
npm test
```

### Método 2: Scripts Disponíveis
```bash
# Executar todos os testes
npm test

# Executar testes específicos
npx wdio run wdio.conf.js --spec test/specs/01-login.spec.js

# Gerar relatório Allure
npm run allure:generate

# Abrir relatório Allure
npm run allure:open

# Gerar e abrir relatório
npm run allure:report
```

---

## 📊 Relatórios

### Allure Report

O projeto está configurado para gerar relatórios Allure automaticamente.

**Recursos do Relatório:**
- 📈 Dashboard executivo com métricas
- 📸 Screenshots de falhas
- 📝 Logs detalhados de execução
- ⏱️ Tempo de execução por teste
- 📊 Gráficos de tendências
- 🏷️ Categorização de testes

**Gerar e Visualizar:**
```bash
# Após executar os testes
npm run allure:report
```

O relatório será aberto automaticamente no navegador.

---

## 🎯 Cenários de Teste Detalhados

### CT01 - Login com Credenciais Válidas
**Objetivo:** Validar login bem-sucedido  
**Passos:**
1. Navegar para aba Login
2. Preencher email válido
3. Preencher senha válida
4. Clicar em LOGIN
5. Verificar mensagem de sucesso

**Resultado Esperado:** Mensagem "You are logged in" exibida

---

### CT02 - Login com Email Inválido
**Objetivo:** Validar mensagem de erro para email inválido  
**Passos:**
1. Navegar para aba Login
2. Preencher email inválido (sem @)
3. Preencher senha
4. Clicar em LOGIN

**Resultado Esperado:** Mensagem "Please enter a valid email address"

---

### CT03 - Cadastro com Sucesso
**Objetivo:** Validar criação de nova conta  
**Passos:**
1. Navegar para aba Sign Up
2. Preencher email único
3. Preencher senha
4. Confirmar senha
5. Clicar em SIGN UP

**Resultado Esperado:** Mensagem "You successfully signed up"

---

### CT04 - Cadastro com Senhas Diferentes
**Objetivo:** Validar erro quando senhas não coincidem  
**Passos:**
1. Navegar para aba Sign Up
2. Preencher email
3. Preencher senha
4. Confirmar com senha diferente
5. Clicar em SIGN UP

**Resultado Esperado:** Mensagem de erro exibida

---

### CT05 - Preencher Campo de Texto
**Objetivo:** Validar preenchimento de input field  
**Passos:**
1. Navegar para aba Forms
2. Digitar texto no campo
3. Verificar valor inserido

**Resultado Esperado:** Texto inserido corretamente

---

### CT06 - Alternar Switch
**Objetivo:** Validar funcionamento do switch toggle  
**Passos:**
1. Navegar para aba Forms
2. Capturar estado inicial do switch
3. Clicar no switch
4. Verificar mudança de estado

**Resultado Esperado:** Estado do switch alterado

---

### CT07 - Clicar Botão Active
**Objetivo:** Validar interação com botão  
**Passos:**
1. Navegar para aba Forms
2. Clicar no botão Active
3. Verificar resposta

**Resultado Esperado:** Ação executada sem erros

---

### CT08 - Navegação Entre Abas
**Objetivo:** Validar navegação completa pelo app  
**Passos:**
1. Navegar para aba Login e verificar elementos
2. Navegar para aba Forms e verificar elementos
3. Navegar para aba Swipe e verificar elementos

**Resultado Esperado:** Todas as telas carregam corretamente

---

### CT09 - Gesto de Swipe
**Objetivo:** Validar gesto horizontal (swipe)  
**Passos:**
1. Navegar para aba Swipe
2. Realizar swipe horizontal
3. Verificar transição

**Resultado Esperado:** Swipe executado com sucesso

---

### CT10 - Validação de Campos Vazios
**Objetivo:** Validar comportamento com campos obrigatórios vazios  
**Passos:**
1. Navegar para aba Login
2. Deixar campos vazios
3. Tentar fazer login

**Resultado Esperado:** Permanece na tela de login

---

## 🏗️ Arquitetura e Padrões

### Page Object Model (POM)

O projeto utiliza o padrão Page Object para:
- ✅ Separar lógica de teste dos elementos da UI
- ✅ Melhorar manutenibilidade
- ✅ Reduzir duplicação de código
- ✅ Facilitar atualizações quando a UI mudar

**Exemplo de Page Object:**
```javascript
class LoginPage {
    // Seletores centralizados
    get emailInput() { return $('~input-email'); }
    get passwordInput() { return $('~input-password'); }
    get loginButton() { return $('~button-LOGIN'); }

    // Ações reutilizáveis
    async login(email, password) {
        await this.emailInput.setValue(email);
        await this.passwordInput.setValue(password);
        await this.loginButton.click();
    }
}
```

### BasePage

Classe base com métodos comuns a todas as pages:
- `waitForElement()` - Aguarda elemento estar visível
- `click()` - Clica em elemento
- `setValue()` - Preenche campo
- `getText()` - Obtém texto
- `isDisplayed()` - Verifica visibilidade
- `takeScreenshot()` - Captura tela

---

## 🔄 CI/CD (Planejado)

### GitLab CI/CD

Pipeline planejada para automação:
```yaml
stages:
  - test
  - report

android_tests:
  stage: test
  image: node:18
  services:
    - appium/appium
  script:
    - npm ci
    - npm test
  artifacts:
    paths:
      - allure-results/
      - screenshots/

generate_report:
  stage: report
  script:
    - npm run allure:generate
  artifacts:
    paths:
      - allure-report/
```

---

## 🐛 Troubleshooting

### Problema: "ADB not found"

**Solução:**
```bash
# Verificar se ADB está no PATH
adb version

# Se não funcionar, adicionar ao PATH manualmente
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### Problema: "Appium session not created"

**Solução:**
1. Verificar se emulador está rodando: `adb devices`
2. Verificar se Appium está rodando: porta 4723
3. Verificar capabilities no `wdio.conf.js`

### Problema: "Element not found"

**Solução:**
1. Aumentar timeout no `wdio.conf.js`
2. Verificar seletor usando Appium Inspector
3. Adicionar waits explícitos

### Problema: Incompatibilidade Node.js/Appium

**Solução:**
- Usar Node.js 18 LTS (não 20 ou superior)
- Usar Appium 2.2.1 com uiautomator2@2.34.1

---

## 📝 Próximos Passos

### Melhorias Planejadas

- [ ] Implementar Data-Driven Testing com JSON
- [ ] Adicionar testes de performance
- [ ] Integração com BrowserStack para testes em nuvem
- [ ] Suporte para iOS (requer macOS)
- [ ] Testes paralelos
- [ ] Integração com Slack para notificações
- [ ] Docker para ambiente padronizado

---

## 👤 Autor

**Rafael Bertolai**

- LinkedIn: [Rafael Bertolai](https://linkedin.com/in/seu-perfil)
- GitHub: [@Apenas1Show](https://github.com/seu-usuario)
- Email: seu.email@exemplo.com

---

## 🙏 Agradecimentos

- Banco Carrefour pela oportunidade
- [WebDriverIO](https://webdriver.io/) pela excelente documentação
- [Appium](http://appium.io/) pela ferramenta poderosa
- Comunidade open-source

---

## 📌 Status do Projeto

🟡 **Em Desenvolvimento Ativo**

- [x] Estrutura do projeto
- [x] Page Objects implementados
- [x] 10 cenários de teste criados
- [x] Configuração Allure Report
- [ ] Ambiente completamente funcional (em ajustes)
- [ ] CI/CD GitLab
- [ ] BrowserStack integration

---

**⭐ Se este projeto foi útil, considere dar uma estrela!**

---