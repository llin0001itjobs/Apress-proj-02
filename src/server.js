import http from 'node:http';
const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (req.method === 'GET' && url.pathname === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ status: 'ok', node: process.version }));
    }
    if (req.method === 'POST' && url.pathname === '/echo') {
        const chunks = [];
        for
            await (const chunk of req) chunks.push(chunk);
        const payload = JSON.parse(Buffer.concat(chunks).toString() || '{}');
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ received: payload }));
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
});
server.listen(3001, () => console.log('node:http listening on http://localhost:3001'));
