const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: './uploads/lab-reports',
  filename: (req, file, cb) => {
    cb(null, `report-${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({ storage });

module.exports = upload;
