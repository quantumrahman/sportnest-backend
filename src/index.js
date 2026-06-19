import chalk from 'chalk';
import app from './app.js';
import config from './config/env.config.js';
import dbConnect from './db/db.connect.js';

const serverStart = async () => {
    await dbConnect();

    const port = config.port || 5500;

    app.listen(port, () => {
        console.log(chalk.blue(`server running on http://localhost:${port}`));
    });
};

serverStart();
