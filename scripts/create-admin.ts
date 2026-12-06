import { getDb, getClient } from "../src/lib/mongodb";
import { hashPassword } from "../src/lib/auth";
(async () => {
  const [email, pw] = process.argv.slice(2);
  if (!email || !pw || pw.length < 12) throw new Error("usage: npm run admin:create -- email password(12+ chars)");
  await (await getDb()).collection("admins").insertOne({ email: email.toLowerCase(), passwordHash: await hashPassword(pw), role: "owner", status: "active", createdAt: new Date(), updatedAt: new Date() });
  console.log("Admin created"); await (await getClient()).close();
})();
