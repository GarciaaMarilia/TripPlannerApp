# Usa Node.js versão 20 com Alpine Linux (imagem leve, ~50MB)
FROM node:20

# Instala OpenSSL (dependência do Prisma)
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

# Cria e define /app como pasta de trabalho DENTRO do container
# É só um nome, poderia ser /projeto, /backend, qualquer coisa
# Todos os comandos seguintes rodam a partir dessa pasta
WORKDIR /app

# Copia apenas package.json e package-lock.json primeiro
# Isso aproveita o cache do Docker: só reinstala dependências se esses arquivos mudarem
COPY package.json package-lock.json ./

# Instala as dependências
RUN npm install

# Copia a pasta prisma (schemas e migrations)
COPY prisma ./prisma

# Gera o Prisma Client baseado no schema
RUN npx prisma generate

# Copia TODO o resto do projeto (src/, tsconfig.json, etc.)
COPY . .

# Documenta que o container usa a porta 3333
# (não abre a porta, só informa — quem abre é o docker-compose com "ports:")
EXPOSE 3333

# Comando executado quando o container inicia
CMD ["npm", "run", "dev"]
