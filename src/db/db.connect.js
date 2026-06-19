import chalk from 'chalk';
import mongoose from 'mongoose';
import config from '../config/env.config.js';

const dbConnect = async () => {
    try {
        const dbUri = config.db_uri;

        await mongoose.connection.on('connected', () => {
            console.log(chalk.blue('mongodb connect successfully'));
        });

        await mongoose.connection.on('error', err => {
            console.log(chalk.red('mongodb connection failure', err.message));
        });

        await mongoose.connect(dbUri);
    } catch (error) {
        console.log(chalk.red('mongodb connection failure', error.message));
        process.exit(1);
    }
};

export default dbConnect;
