import express from 'express';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/', upload.single('file'), (req, res) => {
  if (req.file) {
    res.send({
      message: 'File uploaded successfully',
      filePath: `/${req.file.path.replace(/\\/g, '/')}`,
    });
  } else {
    res.status(400).send({ message: 'No file uploaded' });
  }
});

export default router;
