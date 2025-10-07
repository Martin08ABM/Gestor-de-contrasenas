import bcrypt from 'bcryptjs';
import AES from 'crypto-js/aes';

export async function POST({ request }) {
  if (request.headers.get("Content-Type") === "application/json") {
    const body = await request.json();
    const { username, password } = body;

    if (!username || !password) {
      return new Response(JSON.stringify({ message: "Usuario y contraseña son requeridos" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const encryptedUsername = AES.encrypt(username, password).toString();

    const responsePayload = {
      passwordHash,
      encryptedUsername,
    };

    return new Response(JSON.stringify(responsePayload), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(null, { status: 400 });
}