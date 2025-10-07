import bcrypt from 'bcryptjs';

export async function POST({ request }) {
  if (request.headers.get("Content-Type") === "application/json") {
    const body = await request.json();
    const { password, passwordHash } = body;

    if (!password || !passwordHash) {
      return new Response(JSON.stringify({ message: "Faltan datos para el login" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Comparamos la contraseña enviada con el hash guardado
    const isMatch = await bcrypt.compare(password, passwordHash);

    if (isMatch) {
      return new Response(JSON.stringify({ message: "Login correcto" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } else {
      return new Response(JSON.stringify({ message: "Contraseña incorrecta" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }
  }

  return new Response(null, { status: 400 });
}
