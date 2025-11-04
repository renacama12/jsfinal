import bcrypt from "bcryptjs";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const generarHash = async (password) => {
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  console.log("\n🔐 Nuevo hash generado:\n");
  console.log(hash);
  rl.close();
  process.exit(0);
};

rl.question("👉 Ingresa la contraseña a encriptar: ", async (password) => {
  await generarHash(password.trim());
});

