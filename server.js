const express = require('express');
const cors = require('cors');
const multer = require('multer');

const app = express();
const port = 5001;

app.use(cors());

const upload = multer({ storage: multer.memoryStorage() });

app.post('/api/upload', upload.single('document'), (req, res) => {
  console.log('File upload request receive hui.');

  if (!req.file) {
    console.error('Koi file upload nahi hui.');
    return res.status(400).json({ error: 'No file uploaded.' });
  }

  console.log(`Received file: ${req.file.originalname}`);

  setTimeout(() => {
    const mockSummaryData = {
      summary: "Yeh ek backend server se generate hui mock summary hai. Asli application mein, yeh text document ka AI summary hoga.",
      keyPoints: [
        "Backend ne document aasaani se receive kar liya.",
        "Yahaan par text extraction (PDF/image se) aur AI summarization hoga.",
        "Yeh ek successful response hai.",
      ],
    };
    console.log('Mock summary response bhej raha hoon.');
    res.status(200).json(mockSummaryData);
  }, 2000);
});

app.listen(port, () => {
  console.log(`Backend server http://localhost:${port} par chal raha hai`);
});
