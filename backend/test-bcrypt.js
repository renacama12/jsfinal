import bcrypt from "bcryptjs";

const hash = "$2b$10$QbTEi3ABMbUbxSAEzRP.GOEwFhn1luCyKjRELVIWAd5UKSS/tzo1m"; // cambia por el hash de tu BD
const password = "cocinero123"; // la contraseña que quieres probar

const verificar = async () => {
  const result = await bcrypt.compare(password, hash);
  console.log(result ? "✅ Coincide" : "❌ No coincide");
};

verificar();
