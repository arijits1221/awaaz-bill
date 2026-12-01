const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const PORT = Number(process.env.PORT) || 8000;
const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, "data");
const DB_PATH = path.join(DATA_DIR, "db.json");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".json": "application/json; charset=utf-8",
};

function loadDefaultConnections() {
  const mockPath = path.join(ROOT_DIR, "mockBillData.js");
  const code = fs.readFileSync(mockPath, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);
  return sandbox.window.MOCK_CONNECTIONS || {};
}

function createInitialDb() {
  return {
    simulated: true,
    demoOtp: "1234",
    user: {
      name: "Kartik Singh",
      mobile: "9876543210",
      lang: "hinglish",
      savedMeters: ["home"],
      activeConnection: "home",
    },
    reminders: { home: false, shop: false },
    connections: loadDefaultConnections(),
    payments: [],
    meterReadings: [],
  };
}

function readDb() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    const initial = createInitialDb();
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
  return JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
}

function writeDb(db) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf8");
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) {
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function lookupConnection(connections, rawConn) {
  const digits = String(rawConn || "").replace(/\D/g, "");
  if (digits === "4417908112" || digits.endsWith("908112") || digits.includes("908")) {
    return connections.shop;
  }
  return connections.home;
}

async function handleApi(req, res, urlPath) {
  const db = readDb();

  if (req.method === "GET" && urlPath === "/api/health") {
    return sendJson(res, 200, {
      ok: true,
      service: "awaaz-bill-backend",
      simulated: true,
      storage: "data/db.json",
    });
  }

  if (req.method === "GET" && urlPath === "/api/connections") {
    return sendJson(res, 200, {
      ok: true,
      user: db.user,
      reminders: db.reminders,
      connections: db.connections,
      payments: db.payments.slice(-10),
    });
  }

  const body = await readBody(req);

  if (req.method === "POST" && urlPath === "/api/auth/send-otp") {
    const mobile = String(body.mobile || db.user.mobile).trim();
    return sendJson(res, 200, {
      ok: true,
      mobile,
      demoOtp: db.demoOtp,
      simulated: true,
      message: "Demo OTP generated (1234).",
    });
  }

  if (req.method === "POST" && urlPath === "/api/auth/login") {
    const otp = String(body.otp || "").trim();
    if (otp !== db.demoOtp) {
      return sendJson(res, 401, { ok: false, error: "Invalid OTP. Use demo OTP 1234." });
    }
    if (body.mobile) db.user.mobile = String(body.mobile).trim();
    writeDb(db);
    return sendJson(res, 200, { ok: true, user: db.user, reminders: db.reminders });
  }

  if (req.method === "POST" && urlPath === "/api/auth/signup") {
    const matched = lookupConnection(db.connections, body.connectionNumber);
    db.user.name = String(body.name || matched.consumerName).trim();
    db.user.mobile = String(body.mobile || "9876543210").trim();
    db.user.savedMeters = [matched.id];
    db.user.activeConnection = matched.id;
    if (body.lang) db.user.lang = body.lang;
    writeDb(db);
    return sendJson(res, 201, { ok: true, user: db.user, matchedConnection: matched });
  }

  if (req.method === "PATCH" && urlPath === "/api/profile") {
    if (body.mobile) db.user.mobile = String(body.mobile).trim();
    if (body.lang) db.user.lang = String(body.lang).trim();
    if (body.activeConnection && db.connections[body.activeConnection]) {
      db.user.activeConnection = body.activeConnection;
    }
    writeDb(db);
    return sendJson(res, 200, { ok: true, user: db.user });
  }

  if (req.method === "POST" && urlPath === "/api/connections/add") {
    const matched = lookupConnection(db.connections, body.connectionNumber);
    if (!db.user.savedMeters.includes(matched.id)) {
      db.user.savedMeters.push(matched.id);
    }
    db.user.activeConnection = matched.id;
    writeDb(db);
    return sendJson(res, 200, { ok: true, user: db.user, connection: matched });
  }

  if (req.method === "POST" && urlPath === "/api/reminders") {
    const key = body.connectionKey && db.connections[body.connectionKey] ? body.connectionKey : "home";
    db.reminders[key] = body.enabled !== false;
    writeDb(db);
    return sendJson(res, 200, { ok: true, reminders: db.reminders, simulated: true });
  }

  if (req.method === "POST" && urlPath === "/api/meter-reading") {
    const key = body.connectionKey && db.connections[body.connectionKey] ? body.connectionKey : "home";
    const conn = db.connections[key];
    const reading = Number(body.reading);
    if (!Number.isFinite(reading) || reading <= conn.previousMeterReading) {
      return sendJson(res, 400, { ok: false, error: "Invalid meter reading." });
    }
    const units = reading - conn.previousMeterReading;
    const estAmount = Math.round(units * 6.2 + conn.thisMonth.fixedCharge);
    const entry = {
      connectionKey: key,
      reading,
      previousReading: conn.previousMeterReading,
      units,
      estimatedAmount: estAmount,
      recordedAt: new Date().toISOString(),
    };
    db.meterReadings.push(entry);
    writeDb(db);
    return sendJson(res, 201, { ok: true, entry });
  }

  if (req.method === "POST" && urlPath === "/api/payments") {
    const key = body.connectionKey && db.connections[body.connectionKey] ? body.connectionKey : "home";
    const conn = db.connections[key];
    const pin = String(body.pin || "").trim();
    if (pin !== conn.demoPin) {
      return sendJson(res, 401, { ok: false, error: `Invalid PIN. Demo PIN is ${conn.demoPin}.` });
    }
    const txn = {
      txnId: "SIM-" + Math.floor(10000 + Math.random() * 90000),
      connectionKey: key,
      connectionNumber: conn.connectionNumber,
      amount: conn.thisMonth.amountDue,
      currency: "INR",
      simulated: true,
      paidAt: new Date().toISOString(),
    };
    db.payments.push(txn);
    writeDb(db);
    return sendJson(res, 201, { ok: true, transaction: txn });
  }

  return sendJson(res, 404, { ok: false, error: "API route not found" });
}

function serveStatic(res, urlPath) {
  const safeRel = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const resolved = path.resolve(ROOT_DIR, safeRel);
  // Prevent path traversal and block direct access to data/db.json or server.js
  if (
    !resolved.startsWith(ROOT_DIR) ||
    safeRel.startsWith("data") ||
    safeRel === "server.js" ||
    safeRel === "package.json"
  ) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  const ext = path.extname(resolved).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
  fs.createReadStream(resolved).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  try {
    if (urlPath.startsWith("/api/")) {
      await handleApi(req, res, urlPath);
    } else {
      serveStatic(res, urlPath);
    }
  } catch (err) {
    sendJson(res, 500, { ok: false, error: err.message || "Server error" });
  }
});

server.listen(PORT, () => {
  console.log(`Awaaz Bill server running at http://localhost:${PORT}`);
});
