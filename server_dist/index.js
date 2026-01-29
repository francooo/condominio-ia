"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc2) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc2 = __getOwnPropDesc(from, key)) || desc2.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server/index.ts
var import_express = __toESM(require("express"));

// server/routes.ts
var import_node_http = require("node:http");
var import_bcryptjs2 = __toESM(require("bcryptjs"));
var import_jsonwebtoken = __toESM(require("jsonwebtoken"));
var import_openai = __toESM(require("openai"));

// shared/schema.ts
var schema_exports = {};
__export(schema_exports, {
  chats: () => chats,
  chatsRelations: () => chatsRelations,
  documents: () => documents,
  documentsRelations: () => documentsRelations,
  insertChatSchema: () => insertChatSchema,
  insertDocumentSchema: () => insertDocumentSchema,
  insertMessageSchema: () => insertMessageSchema,
  insertTenantSchema: () => insertTenantSchema,
  insertUserSchema: () => insertUserSchema,
  messages: () => messages,
  messagesRelations: () => messagesRelations,
  tenants: () => tenants,
  tenantsRelations: () => tenantsRelations,
  users: () => users,
  usersRelations: () => usersRelations
});
var import_drizzle_orm = require("drizzle-orm");
var import_pg_core = require("drizzle-orm/pg-core");
var import_drizzle_zod = require("drizzle-zod");
var tenants = (0, import_pg_core.pgTable)("tenants", {
  id: (0, import_pg_core.serial)("id").primaryKey(),
  name: (0, import_pg_core.text)("name").notNull(),
  slug: (0, import_pg_core.text)("slug").notNull().unique(),
  status: (0, import_pg_core.text)("status").notNull().default("active"),
  createdAt: (0, import_pg_core.timestamp)("created_at").default(import_drizzle_orm.sql`CURRENT_TIMESTAMP`).notNull()
});
var tenantsRelations = (0, import_drizzle_orm.relations)(tenants, ({ many }) => ({
  users: many(users),
  documents: many(documents),
  chats: many(chats)
}));
var users = (0, import_pg_core.pgTable)("users", {
  id: (0, import_pg_core.serial)("id").primaryKey(),
  tenantId: (0, import_pg_core.integer)("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" }),
  name: (0, import_pg_core.text)("name").notNull(),
  email: (0, import_pg_core.text)("email").notNull().unique(),
  passwordHash: (0, import_pg_core.text)("password_hash").notNull(),
  role: (0, import_pg_core.text)("role").notNull().default("morador"),
  createdAt: (0, import_pg_core.timestamp)("created_at").default(import_drizzle_orm.sql`CURRENT_TIMESTAMP`).notNull()
});
var usersRelations = (0, import_drizzle_orm.relations)(users, ({ one, many }) => ({
  tenant: one(tenants, {
    fields: [users.tenantId],
    references: [tenants.id]
  }),
  chats: many(chats)
}));
var documents = (0, import_pg_core.pgTable)("documents", {
  id: (0, import_pg_core.serial)("id").primaryKey(),
  tenantId: (0, import_pg_core.integer)("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" }),
  name: (0, import_pg_core.text)("name").notNull(),
  type: (0, import_pg_core.text)("type").notNull(),
  content: (0, import_pg_core.text)("content").notNull(),
  uploadedById: (0, import_pg_core.integer)("uploaded_by_id").references(() => users.id),
  createdAt: (0, import_pg_core.timestamp)("created_at").default(import_drizzle_orm.sql`CURRENT_TIMESTAMP`).notNull()
});
var documentsRelations = (0, import_drizzle_orm.relations)(documents, ({ one }) => ({
  tenant: one(tenants, {
    fields: [documents.tenantId],
    references: [tenants.id]
  }),
  uploadedBy: one(users, {
    fields: [documents.uploadedById],
    references: [users.id]
  })
}));
var chats = (0, import_pg_core.pgTable)("chats", {
  id: (0, import_pg_core.serial)("id").primaryKey(),
  tenantId: (0, import_pg_core.integer)("tenant_id").notNull().references(() => tenants.id, { onDelete: "cascade" }),
  userId: (0, import_pg_core.integer)("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: (0, import_pg_core.text)("title").notNull().default("Nova Conversa"),
  createdAt: (0, import_pg_core.timestamp)("created_at").default(import_drizzle_orm.sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: (0, import_pg_core.timestamp)("updated_at").default(import_drizzle_orm.sql`CURRENT_TIMESTAMP`).notNull()
});
var chatsRelations = (0, import_drizzle_orm.relations)(chats, ({ one, many }) => ({
  tenant: one(tenants, {
    fields: [chats.tenantId],
    references: [tenants.id]
  }),
  user: one(users, {
    fields: [chats.userId],
    references: [users.id]
  }),
  messages: many(messages)
}));
var messages = (0, import_pg_core.pgTable)("messages", {
  id: (0, import_pg_core.serial)("id").primaryKey(),
  chatId: (0, import_pg_core.integer)("chat_id").notNull().references(() => chats.id, { onDelete: "cascade" }),
  role: (0, import_pg_core.text)("role").notNull(),
  content: (0, import_pg_core.text)("content").notNull(),
  createdAt: (0, import_pg_core.timestamp)("created_at").default(import_drizzle_orm.sql`CURRENT_TIMESTAMP`).notNull()
});
var messagesRelations = (0, import_drizzle_orm.relations)(messages, ({ one }) => ({
  chat: one(chats, {
    fields: [messages.chatId],
    references: [chats.id]
  })
}));
var insertTenantSchema = (0, import_drizzle_zod.createInsertSchema)(tenants).omit({
  id: true,
  createdAt: true
});
var insertUserSchema = (0, import_drizzle_zod.createInsertSchema)(users).omit({
  id: true,
  createdAt: true
});
var insertDocumentSchema = (0, import_drizzle_zod.createInsertSchema)(documents).omit({
  id: true,
  createdAt: true
});
var insertChatSchema = (0, import_drizzle_zod.createInsertSchema)(chats).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});
var insertMessageSchema = (0, import_drizzle_zod.createInsertSchema)(messages).omit({
  id: true,
  createdAt: true
});

// server/db.ts
var import_node_postgres = require("drizzle-orm/node-postgres");
var import_pg = __toESM(require("pg"));
var { Pool } = import_pg.default;
if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?"
  );
}
var pool = new Pool({ connectionString: process.env.DATABASE_URL });
var db = (0, import_node_postgres.drizzle)(pool, { schema: schema_exports });

// server/storage.ts
var import_drizzle_orm2 = require("drizzle-orm");
var import_bcryptjs = __toESM(require("bcryptjs"));
var DatabaseStorage = class {
  // Tenants
  async getTenant(id) {
    const [tenant] = await db.select().from(tenants).where((0, import_drizzle_orm2.eq)(tenants.id, id));
    return tenant || void 0;
  }
  async getTenantBySlug(slug) {
    const [tenant] = await db.select().from(tenants).where((0, import_drizzle_orm2.eq)(tenants.slug, slug));
    return tenant || void 0;
  }
  async createTenant(tenant) {
    const [created] = await db.insert(tenants).values(tenant).returning();
    return created;
  }
  // Users
  async getUser(id) {
    const [user] = await db.select().from(users).where((0, import_drizzle_orm2.eq)(users.id, id));
    return user || void 0;
  }
  async getUserByEmail(email) {
    const [user] = await db.select().from(users).where((0, import_drizzle_orm2.eq)(users.email, email));
    return user || void 0;
  }
  async getUsersByTenant(tenantId) {
    return db.select().from(users).where((0, import_drizzle_orm2.eq)(users.tenantId, tenantId)).orderBy(users.name);
  }
  async createUser(user) {
    const [created] = await db.insert(users).values(user).returning();
    return created;
  }
  async validatePassword(email, password) {
    const user = await this.getUserByEmail(email);
    if (!user) return null;
    const isValid = await import_bcryptjs.default.compare(password, user.passwordHash);
    return isValid ? user : null;
  }
  // Documents
  async getDocument(id) {
    const [doc] = await db.select().from(documents).where((0, import_drizzle_orm2.eq)(documents.id, id));
    return doc || void 0;
  }
  async getDocumentsByTenant(tenantId) {
    return db.select().from(documents).where((0, import_drizzle_orm2.eq)(documents.tenantId, tenantId)).orderBy((0, import_drizzle_orm2.desc)(documents.createdAt));
  }
  async createDocument(document) {
    const [created] = await db.insert(documents).values(document).returning();
    return created;
  }
  async deleteDocument(id) {
    await db.delete(documents).where((0, import_drizzle_orm2.eq)(documents.id, id));
  }
  // Chats
  async getChat(id) {
    const [chat] = await db.select().from(chats).where((0, import_drizzle_orm2.eq)(chats.id, id));
    return chat || void 0;
  }
  async getChatsByUser(userId) {
    return db.select().from(chats).where((0, import_drizzle_orm2.eq)(chats.userId, userId)).orderBy((0, import_drizzle_orm2.desc)(chats.updatedAt));
  }
  async getChatsByTenant(tenantId) {
    return db.select().from(chats).where((0, import_drizzle_orm2.eq)(chats.tenantId, tenantId)).orderBy((0, import_drizzle_orm2.desc)(chats.updatedAt));
  }
  async createChat(chat) {
    const [created] = await db.insert(chats).values(chat).returning();
    return created;
  }
  async updateChatTitle(id, title) {
    await db.update(chats).set({ title, updatedAt: /* @__PURE__ */ new Date() }).where((0, import_drizzle_orm2.eq)(chats.id, id));
  }
  async deleteChat(id) {
    await db.delete(messages).where((0, import_drizzle_orm2.eq)(messages.chatId, id));
    await db.delete(chats).where((0, import_drizzle_orm2.eq)(chats.id, id));
  }
  // Messages
  async getMessagesByChat(chatId) {
    return db.select().from(messages).where((0, import_drizzle_orm2.eq)(messages.chatId, chatId)).orderBy(messages.createdAt);
  }
  async createMessage(message) {
    const [created] = await db.insert(messages).values(message).returning();
    await db.update(chats).set({ updatedAt: /* @__PURE__ */ new Date() }).where((0, import_drizzle_orm2.eq)(chats.id, message.chatId));
    return created;
  }
  // Stats
  async getAdminStats(tenantId) {
    const [residentsResult] = await db.select({ count: import_drizzle_orm2.sql`count(*)::int` }).from(users).where((0, import_drizzle_orm2.eq)(users.tenantId, tenantId));
    const [documentsResult] = await db.select({ count: import_drizzle_orm2.sql`count(*)::int` }).from(documents).where((0, import_drizzle_orm2.eq)(documents.tenantId, tenantId));
    const [chatsResult] = await db.select({ count: import_drizzle_orm2.sql`count(*)::int` }).from(chats).where((0, import_drizzle_orm2.eq)(chats.tenantId, tenantId));
    const today = /* @__PURE__ */ new Date();
    today.setHours(0, 0, 0, 0);
    const [recentResult] = await db.select({ count: import_drizzle_orm2.sql`count(*)::int` }).from(messages).innerJoin(chats, (0, import_drizzle_orm2.eq)(messages.chatId, chats.id)).where(
      (0, import_drizzle_orm2.and)(
        (0, import_drizzle_orm2.eq)(chats.tenantId, tenantId),
        (0, import_drizzle_orm2.eq)(messages.role, "user"),
        import_drizzle_orm2.sql`${messages.createdAt} >= ${today}`
      )
    );
    return {
      totalResidents: residentsResult?.count || 0,
      totalDocuments: documentsResult?.count || 0,
      totalChats: chatsResult?.count || 0,
      recentQuestions: recentResult?.count || 0
    };
  }
};
var storage = new DatabaseStorage();

// server/routes.ts
var JWT_SECRET = process.env.SESSION_SECRET || "condoia-secret-key";
var openai = new import_openai.default({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL
});
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!token) {
    return res.status(401).json({ error: "Authentication required" });
  }
  try {
    const decoded = import_jsonwebtoken.default.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
}
function adminMiddleware(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ error: "Admin access required" });
  }
  next();
}
async function registerRoutes(app2) {
  app2.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ error: "Email and password required" });
      }
      const user = await storage.validatePassword(email, password);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      const tenant = await storage.getTenant(user.tenantId);
      const token = import_jsonwebtoken.default.sign(
        {
          id: user.id,
          tenantId: user.tenantId,
          role: user.role,
          email: user.email,
          name: user.name
        },
        JWT_SECRET,
        { expiresIn: "7d" }
      );
      res.json({
        token,
        user: {
          id: user.id,
          tenantId: user.tenantId,
          name: user.name,
          email: user.email,
          role: user.role,
          tenantName: tenant?.name
        }
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });
  app2.post("/api/auth/register", async (req, res) => {
    try {
      const { name, email, password, tenantSlug } = req.body;
      if (!name || !email || !password || !tenantSlug) {
        return res.status(400).json({ error: "All fields required" });
      }
      const tenant = await storage.getTenantBySlug(tenantSlug);
      if (!tenant) {
        return res.status(404).json({ error: "Condominium not found" });
      }
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(409).json({ error: "Email already registered" });
      }
      const passwordHash = await import_bcryptjs2.default.hash(password, 10);
      const user = await storage.createUser({
        tenantId: tenant.id,
        name,
        email,
        passwordHash,
        role: "morador"
      });
      const token = import_jsonwebtoken.default.sign(
        {
          id: user.id,
          tenantId: user.tenantId,
          role: user.role,
          email: user.email,
          name: user.name
        },
        JWT_SECRET,
        { expiresIn: "7d" }
      );
      res.status(201).json({
        token,
        user: {
          id: user.id,
          tenantId: user.tenantId,
          name: user.name,
          email: user.email,
          role: user.role,
          tenantName: tenant.name
        }
      });
    } catch (error) {
      console.error("Register error:", error);
      res.status(500).json({ error: "Registration failed" });
    }
  });
  app2.get("/api/chats", authMiddleware, async (req, res) => {
    try {
      const chats2 = await storage.getChatsByUser(req.user.id);
      res.json(chats2);
    } catch (error) {
      console.error("Error fetching chats:", error);
      res.status(500).json({ error: "Failed to fetch chats" });
    }
  });
  app2.get("/api/chats/:id", authMiddleware, async (req, res) => {
    try {
      const chatId = parseInt(req.params.id);
      const chat = await storage.getChat(chatId);
      if (!chat || chat.userId !== req.user.id) {
        return res.status(404).json({ error: "Chat not found" });
      }
      const messages2 = await storage.getMessagesByChat(chatId);
      res.json({ ...chat, messages: messages2 });
    } catch (error) {
      console.error("Error fetching chat:", error);
      res.status(500).json({ error: "Failed to fetch chat" });
    }
  });
  app2.post("/api/chats", authMiddleware, async (req, res) => {
    try {
      const chat = await storage.createChat({
        tenantId: req.user.tenantId,
        userId: req.user.id,
        title: "Nova Conversa"
      });
      res.status(201).json(chat);
    } catch (error) {
      console.error("Error creating chat:", error);
      res.status(500).json({ error: "Failed to create chat" });
    }
  });
  app2.delete("/api/chats/:id", authMiddleware, async (req, res) => {
    try {
      const chatId = parseInt(req.params.id);
      const chat = await storage.getChat(chatId);
      if (!chat || chat.userId !== req.user.id) {
        return res.status(404).json({ error: "Chat not found" });
      }
      await storage.deleteChat(chatId);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting chat:", error);
      res.status(500).json({ error: "Failed to delete chat" });
    }
  });
  app2.post("/api/chats/:id/messages", authMiddleware, async (req, res) => {
    try {
      const chatId = parseInt(req.params.id);
      const { content } = req.body;
      const chat = await storage.getChat(chatId);
      if (!chat || chat.userId !== req.user.id) {
        return res.status(404).json({ error: "Chat not found" });
      }
      await storage.createMessage({
        chatId,
        role: "user",
        content
      });
      const documents2 = await storage.getDocumentsByTenant(req.user.tenantId);
      const documentContext = documents2.map((doc) => `[${doc.type}] ${doc.name}:
${doc.content}`).join("\n\n---\n\n");
      const messageHistory = await storage.getMessagesByChat(chatId);
      const chatMessages = messageHistory.map((m) => ({
        role: m.role,
        content: m.content
      }));
      const systemPrompt = `Voce e o CondoIA, um assistente virtual especializado em responder duvidas sobre o condominio. 
Voce deve responder de forma educada, clara e objetiva.

IMPORTANTE:
- Responda APENAS com base nas informacoes dos documentos do condominio fornecidos abaixo.
- Se a informacao nao estiver nos documentos, diga: "Nao encontrei essa informacao nos documentos do condominio. Sugiro verificar com a administracao."
- Nunca invente informacoes.
- Seja cordial e profissional.

DOCUMENTOS DO CONDOMINIO:
${documentContext || "Nenhum documento cadastrado ainda."}`;
      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");
      const stream = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          ...chatMessages
        ],
        stream: true,
        max_completion_tokens: 2048
      });
      let fullResponse = "";
      for await (const chunk of stream) {
        const content2 = chunk.choices[0]?.delta?.content || "";
        if (content2) {
          fullResponse += content2;
          res.write(`data: ${JSON.stringify({ content: content2 })}

`);
        }
      }
      await storage.createMessage({
        chatId,
        role: "assistant",
        content: fullResponse
      });
      if (messageHistory.length <= 1) {
        const shortTitle = content.length > 40 ? content.substring(0, 40) + "..." : content;
        await storage.updateChatTitle(chatId, shortTitle);
      }
      res.write(`data: ${JSON.stringify({ done: true })}

`);
      res.end();
    } catch (error) {
      console.error("Error processing message:", error);
      if (res.headersSent) {
        res.write(`data: ${JSON.stringify({ error: "Failed to process message" })}

`);
        res.end();
      } else {
        res.status(500).json({ error: "Failed to process message" });
      }
    }
  });
  app2.get("/api/admin/stats", authMiddleware, adminMiddleware, async (req, res) => {
    try {
      const stats = await storage.getAdminStats(req.user.tenantId);
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });
  app2.get("/api/admin/users", authMiddleware, adminMiddleware, async (req, res) => {
    try {
      const users2 = await storage.getUsersByTenant(req.user.tenantId);
      res.json(users2.map((u) => ({ ...u, passwordHash: void 0 })));
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });
  app2.get("/api/admin/documents", authMiddleware, adminMiddleware, async (req, res) => {
    try {
      const docs = await storage.getDocumentsByTenant(req.user.tenantId);
      res.json(docs);
    } catch (error) {
      console.error("Error fetching documents:", error);
      res.status(500).json({ error: "Failed to fetch documents" });
    }
  });
  app2.post("/api/admin/documents", authMiddleware, adminMiddleware, async (req, res) => {
    try {
      const { name, type, content } = req.body;
      if (!name || !type || !content) {
        return res.status(400).json({ error: "Name, type, and content required" });
      }
      const doc = await storage.createDocument({
        tenantId: req.user.tenantId,
        name,
        type,
        content,
        uploadedById: req.user.id
      });
      res.status(201).json(doc);
    } catch (error) {
      console.error("Error creating document:", error);
      res.status(500).json({ error: "Failed to create document" });
    }
  });
  app2.delete("/api/admin/documents/:id", authMiddleware, adminMiddleware, async (req, res) => {
    try {
      const docId = parseInt(req.params.id);
      const doc = await storage.getDocument(docId);
      if (!doc || doc.tenantId !== req.user.tenantId) {
        return res.status(404).json({ error: "Document not found" });
      }
      await storage.deleteDocument(docId);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting document:", error);
      res.status(500).json({ error: "Failed to delete document" });
    }
  });
  app2.post("/api/admin/users", authMiddleware, adminMiddleware, async (req, res) => {
    try {
      const { name, email, password, role } = req.body;
      if (!name || !email || !password) {
        return res.status(400).json({ error: "Name, email, and password required" });
      }
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(409).json({ error: "Email already registered" });
      }
      const passwordHash = await import_bcryptjs2.default.hash(password, 10);
      const user = await storage.createUser({
        tenantId: req.user.tenantId,
        name,
        email,
        passwordHash,
        role: role || "morador"
      });
      res.status(201).json({ ...user, passwordHash: void 0 });
    } catch (error) {
      console.error("Error creating user:", error);
      res.status(500).json({ error: "Failed to create user" });
    }
  });
  app2.post("/api/seed", async (req, res) => {
    try {
      let tenant = await storage.getTenantBySlug("demo");
      if (!tenant) {
        tenant = await storage.createTenant({
          name: "Condominio Exemplo",
          slug: "demo",
          status: "active"
        });
        const adminHash = await import_bcryptjs2.default.hash("admin123", 10);
        await storage.createUser({
          tenantId: tenant.id,
          name: "Admin Demo",
          email: "admin@demo.com",
          passwordHash: adminHash,
          role: "admin"
        });
        const residentHash = await import_bcryptjs2.default.hash("morador123", 10);
        await storage.createUser({
          tenantId: tenant.id,
          name: "Morador Demo",
          email: "morador@demo.com",
          passwordHash: residentHash,
          role: "morador"
        });
        await storage.createDocument({
          tenantId: tenant.id,
          name: "Regimento Interno",
          type: "regimento",
          content: `REGIMENTO INTERNO DO CONDOMINIO EXEMPLO

CAPITULO I - DO HORARIO DE SILENCIO
Artigo 1 - O horario de silencio e das 22h as 8h nos dias uteis e das 22h as 10h nos fins de semana e feriados.

CAPITULO II - DA PISCINA
Artigo 2 - A piscina funciona diariamente das 8h as 22h.
Artigo 3 - E obrigatorio o uso de touca para entrar na piscina.
Artigo 4 - Criancas menores de 12 anos devem estar acompanhadas de um adulto.

CAPITULO III - DO SALAO DE FESTAS
Artigo 5 - A reserva do salao deve ser feita com 7 dias de antecedencia.
Artigo 6 - O horario maximo para eventos e ate as 23h.
Artigo 7 - A taxa de reserva e de R$ 200,00.

CAPITULO IV - DAS MUDANCAS
Artigo 8 - Mudancas so podem ser realizadas de segunda a sabado, das 8h as 18h.
Artigo 9 - E necessario agendar com a administracao com 48 horas de antecedencia.

CAPITULO V - DOS PETS
Artigo 10 - E permitido ter animais de estimacao no condominio.
Artigo 11 - Os animais devem estar sempre com coleira e guia nas areas comuns.
Artigo 12 - Os proprietarios sao responsaveis pela limpeza das necessidades de seus pets.`
        });
        await storage.createDocument({
          tenantId: tenant.id,
          name: "Comunicado - Manutencao Elevadores",
          type: "comunicado",
          content: `COMUNICADO - MANUTENCAO DOS ELEVADORES

Informamos que sera realizada manutencao preventiva nos elevadores nos dias 20 e 21 deste mes.
Durante este periodo, apenas um elevador estara em funcionamento.
Pedimos desculpas pelo transtorno.

Atenciosamente,
Administracao`
        });
        res.json({ message: "Demo data seeded successfully" });
      } else {
        res.json({ message: "Demo data already exists" });
      }
    } catch (error) {
      console.error("Seed error:", error);
      res.status(500).json({ error: "Failed to seed data" });
    }
  });
  const httpServer = (0, import_node_http.createServer)(app2);
  return httpServer;
}

// server/index.ts
var fs = __toESM(require("fs"));
var path = __toESM(require("path"));
var app = (0, import_express.default)();
var log = console.log;
function setupCors(app2) {
  app2.use((req, res, next) => {
    const origins = /* @__PURE__ */ new Set();
    if (process.env.REPLIT_DEV_DOMAIN) {
      origins.add(`https://${process.env.REPLIT_DEV_DOMAIN}`);
    }
    if (process.env.REPLIT_DOMAINS) {
      process.env.REPLIT_DOMAINS.split(",").forEach((d) => {
        origins.add(`https://${d.trim()}`);
      });
    }
    const origin = req.header("origin");
    const isLocalhost = origin?.startsWith("http://localhost:") || origin?.startsWith("http://127.0.0.1:");
    if (origin && (origins.has(origin) || isLocalhost)) {
      res.header("Access-Control-Allow-Origin", origin);
      res.header(
        "Access-Control-Allow-Methods",
        "GET, POST, PUT, DELETE, OPTIONS"
      );
      res.header("Access-Control-Allow-Headers", "Content-Type");
      res.header("Access-Control-Allow-Credentials", "true");
    }
    if (req.method === "OPTIONS") {
      return res.sendStatus(200);
    }
    next();
  });
}
function setupBodyParsing(app2) {
  app2.use(
    import_express.default.json({
      limit: "50mb",
      verify: (req, _res, buf) => {
        req.rawBody = buf;
      }
    })
  );
  app2.use(import_express.default.urlencoded({ extended: false, limit: "50mb" }));
}
function setupRequestLogging(app2) {
  app2.use((req, res, next) => {
    const start = Date.now();
    const path2 = req.path;
    let capturedJsonResponse = void 0;
    const originalResJson = res.json;
    res.json = function(bodyJson, ...args) {
      capturedJsonResponse = bodyJson;
      return originalResJson.apply(res, [bodyJson, ...args]);
    };
    res.on("finish", () => {
      if (!path2.startsWith("/api")) return;
      const duration = Date.now() - start;
      let logLine = `${req.method} ${path2} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    });
    next();
  });
}
function getAppName() {
  try {
    const appJsonPath = path.resolve(process.cwd(), "app.json");
    const appJsonContent = fs.readFileSync(appJsonPath, "utf-8");
    const appJson = JSON.parse(appJsonContent);
    return appJson.expo?.name || "App Landing Page";
  } catch {
    return "App Landing Page";
  }
}
function serveExpoManifest(platform, res) {
  const manifestPath = path.resolve(
    process.cwd(),
    "static-build",
    platform,
    "manifest.json"
  );
  if (!fs.existsSync(manifestPath)) {
    return res.status(404).json({ error: `Manifest not found for platform: ${platform}` });
  }
  res.setHeader("expo-protocol-version", "1");
  res.setHeader("expo-sfv-version", "0");
  res.setHeader("content-type", "application/json");
  const manifest = fs.readFileSync(manifestPath, "utf-8");
  res.send(manifest);
}
function serveLandingPage({
  req,
  res,
  landingPageTemplate,
  appName
}) {
  const forwardedProto = req.header("x-forwarded-proto");
  const protocol = forwardedProto || req.protocol || "https";
  const forwardedHost = req.header("x-forwarded-host");
  const host = forwardedHost || req.get("host");
  const baseUrl = `${protocol}://${host}`;
  const expsUrl = `${host}`;
  log(`baseUrl`, baseUrl);
  log(`expsUrl`, expsUrl);
  const html = landingPageTemplate.replace(/BASE_URL_PLACEHOLDER/g, baseUrl).replace(/EXPS_URL_PLACEHOLDER/g, expsUrl).replace(/APP_NAME_PLACEHOLDER/g, appName);
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.status(200).send(html);
}
function configureExpoAndLanding(app2) {
  const templatePath = path.resolve(
    process.cwd(),
    "server",
    "templates",
    "landing-page.html"
  );
  const landingPageTemplate = fs.readFileSync(templatePath, "utf-8");
  const appName = getAppName();
  log("Serving static Expo files with dynamic manifest routing");
  app2.use((req, res, next) => {
    if (req.path.startsWith("/api")) {
      return next();
    }
    if (req.path !== "/" && req.path !== "/manifest") {
      return next();
    }
    const platform = req.header("expo-platform");
    if (platform && (platform === "ios" || platform === "android")) {
      return serveExpoManifest(platform, res);
    }
    if (req.path === "/") {
      return serveLandingPage({
        req,
        res,
        landingPageTemplate,
        appName
      });
    }
    next();
  });
  app2.use("/assets", import_express.default.static(path.resolve(process.cwd(), "assets")));
  app2.use(import_express.default.static(path.resolve(process.cwd(), "static-build")));
  log("Expo routing: Checking expo-platform header on / and /manifest");
}
function setupErrorHandler(app2) {
  app2.use((err, _req, res, _next) => {
    const error = err;
    const status = error.status || error.statusCode || 500;
    const message = error.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
}
(async () => {
  setupCors(app);
  setupBodyParsing(app);
  setupRequestLogging(app);
  configureExpoAndLanding(app);
  const server = await registerRoutes(app);
  setupErrorHandler(app);
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen(
    port,
    "localhost",
    () => {
      log(`express server serving on port ${port}`);
    }
  );
})();
