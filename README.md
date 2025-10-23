# PetShop Amigo Fiel - Fase 2

## 📋 Descrição do Projeto

Sistema web completo para um petshop desenvolvido como projeto acadêmico. Na Fase 2, o projeto foi aprimorado com CSS/Bootstrap, JavaScript dinâmico, formulários avançados e recursos de acessibilidade.

---

## 🎯 Objetivos e Metas da Fase 2

### Objetivos Principais
1. ✅ Implementar CSS/Bootstrap para tornar o site mais atrativo
2. ✅ Adicionar funcionalidades JavaScript para dinamismo
3. ✅ Criar formulário completo de cadastro (cliente e pet)
4. ✅ Implementar sistema de agendamento com calendário
5. ✅ Garantir acessibilidade para deficientes visuais

### Requisitos Atendidos
- ✅ **CSS/Bootstrap**: Estilização completa com Bootstrap 5.3
- ✅ **Carrossel**: Implementado carrossel Bootstrap na página inicial
- ✅ **JavaScript**: 14 funções JavaScript implementadas
- ✅ **Formulários**: Cadastro completo com validações
- ✅ **Calendário**: Sistema de agendamento com data e hora
- ✅ **Acessibilidade**: Múltiplos recursos implementados

---

## 📁 Estrutura do Projeto

```
petshop-amigo-fiel-fase2/
│
├── index.html              # Página inicial com carrossel
├── produtos.html           # Catálogo de produtos
├── servicos.html           # Serviços oferecidos
├── agendamento.html        # Formulário de agendamento (NOVO)
├── sobre.html              # Sobre o petshop
├── contato.html            # Informações de contato
├── styles.css              # Estilos customizados (NOVO)
├── script.js               # JavaScript funcional (NOVO)
└── README-FASE2.md         # Este arquivo
```

---

## 🆕 Novidades da Fase 2

### 1. CSS/Bootstrap Implementado

#### Bootstrap 5.3
- Framework CSS responsivo
- Grid system para layout
- Componentes prontos (navbar, cards, forms, etc.)
- Ícones Bootstrap Icons

#### Estilos Customizados (styles.css)
- **Variáveis CSS** para cores consistentes
- **Animações** (fadeIn, slideIn, hover effects)
- **Cards com efeito hover** que elevam ao passar o mouse
- **Carrossel personalizado** com captions animados
- **Formulários estilizados** com feedback visual
- **Responsividade** para mobile, tablet e desktop
- **Print styles** para impressão

### 2. JavaScript Dinâmico (script.js)

#### Funcionalidades Implementadas:

1. **Relógio Digital em Tempo Real**
   - Atualiza a cada segundo
   - Exibe dia da semana, data e hora
   - Formato brasileiro (DD/MM/YYYY - HH:MM:SS)

2. **Verificação de Horário de Funcionamento**
   - Verifica automaticamente se a loja está aberta
   - Exibe mensagens dinâmicas baseadas no horário
   - Diferencia horários de Seg-Sex e Sábado

3. **Validação de Formulário de Agendamento**
   - Valida campos obrigatórios
   - Impede agendamentos no passado
   - Bloqueia domingos (loja fechada)
   - Verifica horário de funcionamento

4. **Cálculo Dinâmico de Preço**
   - Calcula automaticamente o valor do serviço
   - Considera porte do pet e taxa de tele-busca
   - Atualiza em tempo real

5. **Máscara para CPF**
   - Formata automaticamente (000.000.000-00)
   - Remove caracteres não numéricos

6. **Máscara para Telefone**
   - Formata (00) 0000-0000 ou (00) 00000-0000
   - Detecta automaticamente celular ou fixo

7. **Validação de CPF**
   - Algoritmo completo de validação
   - Verifica dígitos verificadores
   - Feedback visual instantâneo

8. **Alertas Dinâmicos**
   - Exibe mensagens de sucesso/erro
   - Auto-remove após 5 segundos
   - Botão de fechar manual

9. **Smooth Scroll**
   - Rolagem suave para links internos
   - Melhora experiência do usuário

10. **Animação ao Scroll**
    - Elementos aparecem ao scrollar
    - Intersection Observer API
    - Performance otimizada

11. **Contador de Caracteres**
    - Para textareas com limite
    - Mostra contagem em tempo real
    - Alerta quando próximo do limite

12. **Tooltips Bootstrap**
    - Inicialização automática
    - Dicas contextuais

13. **Confirmação de Reset**
    - Confirma antes de limpar formulário
    - Previne perda acidental de dados

14. **Lazy Loading de Imagens**
    - Carrega imagens sob demanda
    - Melhora performance

### 3. Carrossel Bootstrap

- **3 slides** com imagens e conteúdo
- **Autoplay automático** (intervalo de 5 segundos)
- **Controles de navegação** (prev/next)
- **Indicadores** de posição do slide
- **Captions animados** com fade-in
- **Pausa ao hover** para melhor usabilidade
- **Responsivo** em todos dispositivos

### 4. Formulário de Agendamento Completo

#### Seção 1: Dados do Cliente
- Nome completo (obrigatório, min 3 caracteres)
- CPF (com máscara e validação)
- Sexo (radio buttons)
- E-mail (validação de formato)
- Telefone (com máscara automática)
- Endereço completo (rua, número, complemento, bairro, cidade)

#### Seção 2: Dados do Pet
- Nome do pet (obrigatório)
- Espécie (select: cão, gato, outro)
- Raça (text input)
- Idade (number, 0-30 anos)
- Porte (select com 4 opções)
- Sexo do pet (radio: macho/fêmea)
- Observações especiais (textarea, max 500 caracteres)

#### Seção 3: Serviço e Agendamento
- Tipo de serviço (select com 4 opções)
- Tele-busca (radio: sim/não)
- Data do agendamento (date input com validações)
- Horário (time input, 8h-18h)
- Período preferencial (checkboxes)
- Cálculo automático de preço

#### Seção 4: Termos e Condições
- Confirmação de vacinação (checkbox obrigatório)
- Confirmação de vermifugação (checkbox obrigatório)
- Termo de responsabilidade (checkbox obrigatório)
- Política de privacidade (checkbox obrigatório)

#### Validações Implementadas
- HTML5 validation
- JavaScript custom validation
- Feedback visual (is-valid, is-invalid)
- Mensagens de erro específicas
- Validação de data/hora no passado
- Verificação de horário de funcionamento
- Bloqueio de domingos

### 5. Recursos de Acessibilidade

#### Implementações para Deficientes Visuais:

1. **Atributos alt em todas as imagens**
   - Descrições detalhadas
   - Contexto adequado

2. **Estrutura semântica HTML5**
   - Tags apropriadas (header, nav, main, footer, section, article)
   - Hierarquia de headings correta (h1-h6)

3. **ARIA labels e roles**
   - aria-label para ícones e botões
   - aria-describedby para campos de formulário
   - aria-current para página ativa
   - aria-live para conteúdo dinâmico
   - role="status" e role="alert"

4. **Foco visível melhorado**
   - Outline de 3px em cor contrastante
   - Offset de 2px para melhor visibilidade
   - Aplicado em links, botões e inputs

5. **Contraste de cores adequado**
   - Texto escuro em fundo claro
   - Botões com cores de alto contraste
   - Alertas com cores semânticas

6. **Classe .visually-hidden**
   - Para texto acessível apenas a leitores de tela
   - Não remove do fluxo de leitura

7. **Labels associados a inputs**
   - Todos os inputs têm labels
   - Associação correta com atributo "for"

8. **Navegação por teclado**
   - Todos elementos interativos acessíveis
   - Ordem lógica de tabulação
   - Skip links implementados

9. **Textos alternativos em ícones**
   - Ícones decorativos com aria-hidden
   - Ícones funcionais com aria-label

10. **Feedback sonoro via leitor de tela**
    - Mensagens de sucesso/erro anunciadas
    - Estados de validação comunicados

---

## 🎨 Design e Estética

### Paleta de Cores
- **Primary**: #0d6efd (Azul Bootstrap)
- **Success**: #198754 (Verde)
- **Warning**: #ffc107 (Amarelo)
- **Danger**: #dc3545 (Vermelho)
- **Info**: #0dcaf0 (Azul claro)

### Tipografia
- Font family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
- Line-height: 1.6 para melhor legibilidade
- Tamanhos responsivos

### Animações
- **Fade In**: Entrada suave de elementos
- **Slide In**: Entrada lateral de alertas
- **Hover Effects**: Elevação de cards
- **Smooth Scroll**: Rolagem suave

---

## 📱 Responsividade

### Breakpoints Bootstrap
- **XS**: < 576px (Mobile)
- **SM**: ≥ 576px (Mobile landscape)
- **MD**: ≥ 768px (Tablet)
- **LG**: ≥ 992px (Desktop)
- **XL**: ≥ 1200px (Desktop large)
- **XXL**: ≥ 1400px (Desktop extra large)

### Adaptações Mobile
- Navbar colapsável em hamburger menu
- Carrossel altura reduzida
- Cards em coluna única
- Formulários ocupam 100% da largura
- Botões em display grid

---

## 🚀 Como Usar o Projeto

### Opção 1: Localmente

1. **Clone ou baixe o repositório**
```bash
git clone https://github.com/seu-usuario/petshop-amigo-fiel-fase2.git
cd petshop-amigo-fiel-fase2
```

2. **Abra o index.html em um navegador**
```bash
# Windows
start index.html

# Mac
open index.html

# Linux
xdg-open index.html
```

3. **Navegue pelo site**
- Todas as funcionalidades JavaScript funcionam
