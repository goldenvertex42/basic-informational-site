import http from 'node:http';
import fs from 'node:fs';

const server = http.createServer((req, res) => {
    // set header content type
    res.setHeader('Content-Type', 'text/html');
    // determine path based on request
    let path = './views/';
    switch(req.url) {
        case '/':
            path += 'index.html';
            break;
        case '/about':
            path += 'about.html';
            break;
        case '/contact-me':
            path += 'contact-me.html';
            break;
        default:
            path += '404.html';
            break;
    }
    // send an html file
    console.log(path);
    fs.readFile(path, (err, data) => {
        if (err) {
            console.log(err)
            res.end();
        } else {
            res.end(data);
        }
    })

});

server.listen('8080', 'localhost', () => {
    console.log('listening for requests on port 8080');
});