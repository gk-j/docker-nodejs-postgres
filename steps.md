# steps to run this using Docker file

1.first started postgres container in docker
2.installed node,typescript (npm init-y ,npm i typescript,npx tsc --init)
3.install prisma    
    npm add prisma express @types/prisma
    npx prisma init (write schema and update the databaseurl: postgresql://postgres:password@localhost:5432/postgres)
    npx prisma migrate dev
    npx prisma genarate

npx tsc
node dist/index.js


docker build --network=host  -f Dockerfile.t -t sample-node .   (because of npx prisma migrate dev)
(# while building we use DATABASE_URL=postgresql://postgres:password@localhost:5432/postgres because )
docker network create sample-network
# run postgres
    docker run --name postgres -p 5432:5432 --network sample-network -e POSTGRES_PASSWORD=password  -d postgres
        9041df508500cce34e07431395a3d42577d662620df352af4485fb74529e8a4f
# run project
docker run -e DATABASE_URL=postgresql://postgres:password@postgres:5432/postgres --network sample-network -p 3000:3000 -d sample-node



# above setup is good if we dont want docker compose
---docker-compose:
docker-compose up
docker compose up --build
(previously migrated the db during build so postgres should be in running before building the project so now changed the start script as combining migration and starting the project in package.json then when image is started running then that script gets run not during the build )