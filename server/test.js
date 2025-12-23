const http = require('https');

const options = {
    method: 'GET',
    hostname: 'judge0-ce.p.rapidapi.com',
    port: null,
    path: '/about',
    headers: {
        'x-rapidapi-key': 'b424e31d39mshb102041e307f45dp13320cjsn710d403c3259',
        'x-rapidapi-host': 'judge0-ce.p.rapidapi.com'
    }
};

const req = http.request(options, function (res) {
    const chunks = [];

    res.on('data', function (chunk) {
        chunks.push(chunk);
    });

    res.on('end', function () {
        const body = Buffer.concat(chunks);
        console.log(body.toString());
    });
});

req.end();