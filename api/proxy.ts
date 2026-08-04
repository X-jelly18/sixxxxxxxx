const https = require('https');

module.exports = (req, res) => {
  const backendHost = 'ses.ayanakojivps.shop:2053';
  const backendPath = req.url;

  const options = {
    hostname: backendHost,
    port: 443,
    path: backendPath,
    method: req.method,
    headers: {
      ...req.headers,
      host: backendHost
    }
  };

  const backendReq = https.request(options, (backendRes) => {
    res.writeHead(backendRes.statusCode, backendRes.headers);
    backendRes.pipe(res, { end: true });
  });

  backendReq.on('error', (err) => {
    console.error('Backend request error:', err);
    res.status(502).end('Bad Gateway');
  });

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    req.pipe(backendReq, { end: true });
  } else {
    backendReq.end();
  }
};
