const fs = require('fs');
let c = fs.readFileSync('src/frontend/src/lib/backend-client.ts', 'utf8');
c = c.replace(/BigInt\(total\)/g, 'total');
c = c.replace(/BigInt\(clampedPage\)/g, 'clampedPage');
c = c.replace(/BigInt\(totalPages\)/g, 'totalPages');
fs.writeFileSync('src/frontend/src/lib/backend-client.ts', c);
