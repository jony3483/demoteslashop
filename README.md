
# Descripcion del Proyecto

## Correr en desarollo

1. Clonar el Repositorio
2. opcional crear una copia del ```.envtemplate``` y renombralo a ```.env``` y cambiar las variables de entorno
3. Instalar dependencias ```npm install```
4. Levantar la base de datos ```docker compose up -d```
5. Correr las migraciones de Prisma ```npx prisma migrate dev```
6. Ejecutar seed ```npm run seed```
7. Limpiar el localStorage del navegador. 
8. Correr el Proyecto ```npm run dev```








## Correr en produccion

## librerias para maquetacion
1. npm install
2. install react-icons --save
3. npm install zustand
4. npm i clsx
5. npm install swiper



## libreria para base dato para desarrollo
1. docker compose up -d 
2. npm install prisma --save-dev
3. npx prisma init --datasource-provider PostgreSQL
4. npx prisma migrate dev --name ProductCategory
5. npx prisma migrate dev --name ProductImage
6. npx prisma generate


## Desarrollo de App

1. Maquetacion para ver ui 
2. creacion de docker-compose en src
3. corrermos docker compose crea carpeta postgre
4. creacion .env en src
5. enviar a .env y carpeta postgre a git ignore
6. trabajar con prisma
7. dejar sedd lista para pruebas 
8. generar cliente de prisma 
9. migraciones
10. paginacion del lado del servidor


## mostrar la base dato en consola con nuestra semilla seed db para llenar base dato real a modo desarrollo
1. en la carpeta sedd crear un archivo seed-database.ts e importar los el initial data de seed
2. instalar dependencia npm i -D ts-node este permite ejecutar codigo typescrip en node
3. agregar un script em package.json // "seed": "ts-node src/seed/seed-database.ts"
4. cramos un tscongg.json dentro de la carpeta sedd
## nos dirijimos a la direcion carpeta//  cd src/sedd
## crea el archivo tsconfg.json y remplazamos por la version del profe // npx tsc --init
5. muestra productos en consola // npm run seed
