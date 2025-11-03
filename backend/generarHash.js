import bcrypt from "bcryptjs";

const password = "mesero123"; // la contraseña que usas en el login
const salt = await bcrypt.genSalt(10);
const hash = await bcrypt.hash(password, salt);

console.log("Nuevo hash generado:");
console.log(hash);
