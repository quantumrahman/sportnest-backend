import 'dotenv/config';

const configuration = {
    port: process.env.PORT,

    db_uri: process.env.DATABASE_URI,
};

const config = Object.freeze(configuration);

export default config;
