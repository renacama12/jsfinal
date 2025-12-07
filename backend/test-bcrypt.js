import bcrypt from "bcryptjs";

const hash = "$2b$10$QbTEi3ABMbUbxSAEzRP.GOEwFhn1luCyKjRELVIWAd5UKSS/tzo1m";
const password = "cocinero123"; 

const verificar = async () => {
  const result = await bcrypt.compare(password, hash);
  console.log(result ? "Coincide" : "No coincide");
};

verificar();
