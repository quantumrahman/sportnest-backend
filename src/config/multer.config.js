import multer from 'multer';
import path from 'node:path';

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './public/temp/uploads');
    },
    filename: (req, file, cb) => {
        const filename = `${Date.now() + path.extname(file.originalname)}`;
        cb(null, filename);
    },
});

const upload = multer({ storage: storage });

export default upload;
