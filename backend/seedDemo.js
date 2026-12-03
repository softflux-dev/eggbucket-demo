// Creates demo login users in Firestore. Run once: node seedDemo.js
// Demo passwords live here only; change them before any real deployment.
import bcrypt from "bcryptjs";
import { db } from "./config/firebase.js";

const demo = [
  { col: "admin", username: "admin", password: "Admin@123", role: "Admin", roles: ["admin"] },
  { col: "dataagents", username: "agent1", password: "Agent@123", role: "DataAgent",
    roles: ["dataagent", "daily_damages", "cash_payments", "daily_sales", "digital_payments", "outlets", "neccrate"] },
  { col: "viewers", username: "viewer1", password: "Viewer@123", role: "Viewer", roles: ["viewer"] },
  { col: "supervisors", username: "sup1", password: "Super@123", role: "Supervisor", roles: ["supervisor"], zoneId: "Zone 1" },
];

for (const { col, username, password, role, roles, zoneId } of demo) {
  await db.collection(col).doc(username).set({
    username, password: await bcrypt.hash(password, 10),
    fullName: `Demo ${role}`, phone: "", role, roles, createdAt: new Date(),
    ...(zoneId && { zoneId }),
  });
  console.log(`Created ${col}/${username}`);
}
