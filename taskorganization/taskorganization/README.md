# TaskOrganization

Sistema de gerenciamento de tarefas desenvolvido para a disciplina de Fábrica de Software — Engenharia de Software.

**Autor:** Caio Luis Tirelli  
**Cidade:** Joinville – Santa Catarina  
**Ano:** 2026

---

## Como executar

1. Clone o repositório:
   ```
   git clone https://github.com/caiotirelli/taskorganization.git
   ```

2. Abra o arquivo `index.html` diretamente no navegador.

Não é necessário instalar dependências ou servidor local.

---

## Funcionalidades

- Adicionar tarefas pelo campo de texto (Enter ou botão)
- Listar todas as tarefas cadastradas
- Marcar tarefas como concluídas (com destaque visual em tachado)
- Excluir tarefas individualmente
- Filtrar por: Todas / Pendentes / Concluídas
- Contadores de tarefas pendentes e concluídas
- Armazenamento via localStorage (tarefas persistem ao fechar o navegador)

---

## Estrutura de pastas

```
taskorganization/
├── index.html         → estrutura da interface
├── css/
│   └── estilo.css     → estilos visuais
├── js/
│   └── app.js         → lógica do sistema
└── README.md          → documentação
```

---

## Tecnologias

- HTML5
- CSS3
- JavaScript (ES6+)

Sem frameworks ou dependências externas.

---

## Escopo do sistema

**IN (o que faz):** criar tarefas, listar tarefas, marcar como concluída, excluir, filtrar por status, persistência via localStorage.

**OUT (o que não faz):** login de usuário, notificações, integração com outros aplicativos.
