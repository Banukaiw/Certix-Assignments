const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    // Frontend eken ena request eka handle කරන්න CORS headers add කරනවා
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Pre-flight request handle කිරීම
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    // CV Upload API Endpoint එක
    if (req.url === '/upload' && req.method === 'POST') {
        
        // Upload wena file eka save wenna ona thana path eka (uploads folder eka)
        const filePath = path.join(__dirname, 'uploads', `uploaded_cv_${Date.now()}.pdf`);
        
        // Writable Stream එකක් හදනවා file system (fs) එකේ save කරන්න
        const fileStream = fs.createWriteStream(filePath);
        
        // Request එකෙන් එන data chunks (Readable Stream) kelinma fileStream එකට 'pipe' කරනවා
        req.pipe(fileStream);

        // Stream එක save වෙලා ඉවර වුණාම ක්‍රියාත්මක වන කොටස
        fileStream.on('finish', () => {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'CV uploaded successfully to the file system!' }));
        });

        // Error එකක් ආවොත් handle කිරීම
        fileStream.on('error', (err) => {
            console.error(err);
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Upload failed' }));
        });

    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

// Server එක Port 3000 එකේ run කරනවා
server.listen(3000, () => {
    console.log('Backend server running on http://localhost:3000');
});