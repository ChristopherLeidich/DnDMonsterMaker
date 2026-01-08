# Awesome Project Build with TypeORM

Steps to run this project:

1. Run `npm i` command
2. Setup database settings inside `data-source.ts` file
3. Run `npm start` command

4. To Start everything simply run `npm run docker:up`
    - To start the docker with log Messages simpliy run `npm run docker:up:loud` instead
    - To get log data run `npm run docker:logging` instead to create .log files
    - To run Tests in backend run `npm test`
5. To remove all Containers ad Volumes run `docker-compose down -v` or `npm run docker:down`
