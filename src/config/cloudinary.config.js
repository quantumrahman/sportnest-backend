import { v2 as cloudinary } from 'cloudinary';
import config from './env.config.js';

cloudinary.config({
    cloud_name: config.cloudinary_name,
    api_key: config.cloudinary_apikey,
    api_secret: config.cloudinary_apisecret,
});

export default cloudinary;
