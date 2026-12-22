const { spawn } = require("child_process");
for (const cmd of ["node backend/start-easy.js", "npm start"]) spawn(cmd, { shell: true, stdio: "inherit" });
