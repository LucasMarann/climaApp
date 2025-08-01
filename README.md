BACKEND

    cd backend
    npm install

    Crie um arquivo .env na raiz do backend:

    MYSQL_DATABASE=banctoteste
    MYSQL_USER=root
    MYSQL_PASSWORD=@Sinapse123
    MYSQL_HOST=localhost
    MYSQL_PORT=3306
    WEATHER_API_KEY=YOUR_KEY_HERE

BANCO DE DADOS:

    Caso a tabela ainda não tenha sido criado no banco de dados, basta estabelecer a conexão com
    o banco, vinculando o database e a função db.sync() irá cria-la.

INICIE O SERVIDOR:

    npm run dev

    O backend ficará disponível em http://localhost:3001.

FRONTEND

    cd ../frontend
    npm install
    npm run dev

    O frontend abrirá em http://localhost:5173.

RESUMO DAS PÁGINAS

1. Home (/)

    Lista todos os usuários cadastrados.

    Filtro por nome e email.

    Botões para ver detalhes ou cadastrar novo usuário.

2. Cadastro de Usuário (/cadastro)

    Formulário para criar um novo usuário.

3. Detalhes do Usuário (/usuario/:id)

    Exibe informações completas do usuário selecionado.

    Ações: excluir.

    Estatísticas simples (ID, status).

4. Clima (/clima)

    Dropdown com capitais brasileiras. Algumas cidades estão configuradas dentro de 'src/data/cidadesList.js'

    Exibe previsão atual e gráfico de variação de temperatura.

    Mapa interativo mostrando localização.