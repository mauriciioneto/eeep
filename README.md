# Site da EEEP Giselda Teixeira

Portal institucional desenvolvido com Astro, Tailwind CSS e Lucide.

## Comandos

```bash
npm install
npm run dev
npm run build
```

## Organização

- `src/pages`: páginas do site
- `src/layouts`: estrutura compartilhada das páginas
- `src/components`: componentes visuais reutilizáveis
- `src/styles`: estilos globais e configurações do Tailwind
- `public`: arquivos públicos, imagens e ícones

Os componentes e identificadores criados no projeto usam nomes em português. As classes utilitárias do Tailwind mantêm a sintaxe oficial da biblioteca.

## Padrão de commits (Git)

Mensagens sempre em português, no presente, começando com um verbo que diz o que foi feito:

- `Adiciona ...`: algo novo (seção, componente, recurso)
- `Ajusta ...`: mudança de visual, texto ou comportamento existente
- `Corrige ...`: conserto de erro
- `Otimiza ...`: desempenho, peso de imagens, carregamento
- `Remove ...`: exclusão de algo que não é mais usado
- `Documenta ...`: mudanças em textos de apoio como este README

Um assunto por commit, para facilitar encontrar e desfazer alterações no futuro. Exemplo: `Ajusta telefone e horário de atendimento no rodapé`.

Para salvar uma alteração:

```bash
git add -A
git commit -m "Ajusta texto da seção Vida na escola"
git push
```

## Informações ainda necessárias

- Cursos técnicos oferecidos pela escola
- Endereço, telefone e e-mail oficiais
- Link do Instagram oficial
- Logotipo oficial, caso exista em boa qualidade
- Fotos autorizadas da escola e dos projetos

## Ambiente de desenvolvimento

O computador usa Node.js 22.19.0, portanto o projeto está temporariamente fixado no Astro 5.16.5. Antes da publicação final, recomenda-se atualizar o Node.js para 22.23.4 ou superior e então atualizar o Astro para a versão atual, que inclui correções de segurança mais recentes.
