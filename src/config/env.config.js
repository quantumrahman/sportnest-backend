import 'dotenv/config';

const configuration = {
    port: process.env.PORT,
};

const config = Object.freeze(configuration);

export default config;
