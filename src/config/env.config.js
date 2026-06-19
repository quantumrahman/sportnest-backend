import 'dotenv/config';

const configuration = {
    port: process.env.PORT,

    db_uri: process.env.DATABASE_URI,

    cloudinary_name: process.env.CLOUDINARY_NAME,
    cloudinary_apikey: process.env.CLOUDINARY_APIKEY,
    cloudinary_apisecret: process.env.CLOUDINARY_APISECRET,
    cloudinary_url: process.env.CLOUDINARY_URL,
};

const config = Object.freeze(configuration);

export default config;
