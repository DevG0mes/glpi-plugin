# PSI Modern UI

Plugin visual para modernizar a interface do GLPI com identidade baseada na marca PSI Energy.

## Estrutura

- `setup.php`: registra hooks e metadados do plugin.
- `hook.php`: ciclo de vida de instalacao e remocao.
- `inc/BrandingAssets.php`: centraliza os assets registrados no GLPI.
- `css/psi.css`: tokens visuais, temas, componentes e estados.
- `js/psi.js`: aplicacao de classe global, troca de logo e microinteracoes.
- `img/LogoPsi.jpg`: logo institucional usada no branding.

## Ativacao local

1. Suba o ambiente com `docker compose up -d`.
2. Acesse o GLPI em `http://localhost:9090`.
3. Entre como administrador.
4. Va em `Configuracao > Plugins`.
5. Instale e habilite `PSI Modern UI`.

## Validacao recomendada

- Menu lateral com logo PSI aplicada.
- Cards, tabelas e formularios com novo acabamento.
- Pagina de login com visual mais suave.
- Responsividade basica em telas menores.
