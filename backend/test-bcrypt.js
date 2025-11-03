import bcrypt from "bcryptjs";

const hash = "$2b$10$Y6Zsiyu3Fp4Xldfmh2invesAy2kqfTt/7jwas1EZyscx/UkzswUYS"; // cambia por el hash de tu BD
const password = "mesero123"; // la contraseña que quieres probar

const verificar = async () => {
  const result = await bcrypt.compare(password, hash);
  console.log(result ? "✅ Coincide" : "❌ No coincide");
};

verificar();
