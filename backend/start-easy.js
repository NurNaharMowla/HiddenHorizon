const fs = require("fs"), path = require("path"), crypto = require("crypto");
process.chdir(__dirname);
require("dotenv").config();
const PORT = (fs.readFileSync("../src/api.js", "utf8").match(/localhost:(\d+)/) || [])[1] || "8000";
process.env.PORT ||= PORT;
if (!process.env.JWT_SECRET) {
  if (!fs.existsSync(".secret")) fs.writeFileSync(".secret", crypto.randomBytes(32).toString("hex"));
  process.env.JWT_SECRET = fs.readFileSync(".secret", "utf8");
}
(async () => {
  if (!process.env.MONGO_URI) {
    const { MongoMemoryServer } = require("mongodb-memory-server");
    const dbPath = path.join(__dirname, "local-data");
    fs.mkdirSync(dbPath, { recursive: true });
    const db = await MongoMemoryServer.create({ instance: { dbPath, storageEngine: "wiredTiger" } });
    process.env.MONGO_URI = db.getUri("hiddenhorizon");
  }
  require("./server");
})();
