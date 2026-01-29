import type { Express, Request, Response } from "express";
import { createServer, type Server } from "node:http";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import OpenAI from "openai";
import { storage } from "./storage";

const JWT_SECRET = process.env.SESSION_SECRET || "condoia-secret-key";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

// Middleware to verify JWT and attach user to request
interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
    tenantId: number;
    role: string;
    email: string;
    name: string;
  };
}

function authMiddleware(req: AuthenticatedRequest, res: Response, next: Function) {
  const token = req.headers.authorization?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({ error: "Authentication required" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
}

function adminMiddleware(req: AuthenticatedRequest, res: Response, next: Function) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ error: "Admin access required" });
  }
  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post("/api/auth/login", async (req: Request, res: Response) => {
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

      const token = jwt.sign(
        {
          id: user.id,
          tenantId: user.tenantId,
          role: user.role,
          email: user.email,
          name: user.name,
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
          tenantName: tenant?.name,
        },
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.post("/api/auth/register", async (req: Request, res: Response) => {
    try {
      const { name, email, password, tenantSlug } = req.body;

      if (!name || !email || !password || !tenantSlug) {
        return res.status(400).json({ error: "All fields required" });
      }

      const tenant = await storage.getTenantBySlug(tenantSlug);
      if (!tenant) {
        return res.status(404).json({ error: "Condominium not found" });
      }

      // Verificar se o email já existe NESTE tenant
      const existingUser = await storage.getUserByEmailAndTenant(email, tenant.id);
      if (existingUser) {
        return res.status(409).json({ error: "Email already registered in this condominium" });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const user = await storage.createUser({
        tenantId: tenant.id,
        name,
        email,
        passwordHash,
        role: "morador",
      });

      const token = jwt.sign(
        {
          id: user.id,
          tenantId: user.tenantId,
          role: user.role,
          email: user.email,
          name: user.name,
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
          tenantName: tenant.name,
        },
      });
    } catch (error) {
      console.error("Register error:", error);
      res.status(500).json({ error: "Registration failed" });
    }
  });

  // Chat routes (for residents)
  app.get("/api/chats", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const chats = await storage.getChatsByUser(req.user!.id);
      res.json(chats);
    } catch (error) {
      console.error("Error fetching chats:", error);
      res.status(500).json({ error: "Failed to fetch chats" });
    }
  });

  app.get("/api/chats/:id", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const chatId = parseInt(req.params.id);
      const chat = await storage.getChat(chatId);

      if (!chat || chat.userId !== req.user!.id) {
        return res.status(404).json({ error: "Chat not found" });
      }

      const messages = await storage.getMessagesByChat(chatId);
      res.json({ ...chat, messages });
    } catch (error) {
      console.error("Error fetching chat:", error);
      res.status(500).json({ error: "Failed to fetch chat" });
    }
  });

  app.post("/api/chats", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const chat = await storage.createChat({
        tenantId: req.user!.tenantId,
        userId: req.user!.id,
        title: "Nova Conversa",
      });
      res.status(201).json(chat);
    } catch (error) {
      console.error("Error creating chat:", error);
      res.status(500).json({ error: "Failed to create chat" });
    }
  });

  app.delete("/api/chats/:id", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const chatId = parseInt(req.params.id);
      const chat = await storage.getChat(chatId);

      if (!chat || chat.userId !== req.user!.id) {
        return res.status(404).json({ error: "Chat not found" });
      }

      await storage.deleteChat(chatId);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting chat:", error);
      res.status(500).json({ error: "Failed to delete chat" });
    }
  });

  // Chat messages with AI (streaming)
  app.post("/api/chats/:id/messages", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const chatId = parseInt(req.params.id);
      const { content } = req.body;

      const chat = await storage.getChat(chatId);
      if (!chat || chat.userId !== req.user!.id) {
        return res.status(404).json({ error: "Chat not found" });
      }

      // Save user message
      await storage.createMessage({
        chatId,
        role: "user",
        content,
      });

      // Get tenant documents for context
      const documents = await storage.getDocumentsByTenant(req.user!.tenantId);
      const documentContext = documents
        .map((doc) => `[${doc.type}] ${doc.name}:\n${doc.content}`)
        .join("\n\n---\n\n");

      // Get conversation history
      const messageHistory = await storage.getMessagesByChat(chatId);
      const chatMessages = messageHistory.map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      }));

      // System prompt with tenant-specific context
      const systemPrompt = `Voce e o CondoIA, um assistente virtual especializado em responder duvidas sobre o condominio. 
Voce deve responder de forma educada, clara e objetiva.

IMPORTANTE:
- Responda APENAS com base nas informacoes dos documentos do condominio fornecidos abaixo.
- Se a informacao nao estiver nos documentos, diga: "Nao encontrei essa informacao nos documentos do condominio. Sugiro verificar com a administracao."
- Nunca invente informacoes.
- Seja cordial e profissional.

DOCUMENTOS DO CONDOMINIO:
${documentContext || "Nenhum documento cadastrado ainda."}`;

      // Set up SSE
      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");

      // Stream response from OpenAI
      const stream = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          ...chatMessages,
        ],
        stream: true,
        max_completion_tokens: 2048,
      });

      let fullResponse = "";

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || "";
        if (content) {
          fullResponse += content;
          res.write(`data: ${JSON.stringify({ content })}\n\n`);
        }
      }

      // Save assistant message
      await storage.createMessage({
        chatId,
        role: "assistant",
        content: fullResponse,
      });

      // Update chat title based on first message
      if (messageHistory.length <= 1) {
        const shortTitle = content.length > 40 ? content.substring(0, 40) + "..." : content;
        await storage.updateChatTitle(chatId, shortTitle);
      }

      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    } catch (error) {
      console.error("Error processing message:", error);
      if (res.headersSent) {
        res.write(`data: ${JSON.stringify({ error: "Failed to process message" })}\n\n`);
        res.end();
      } else {
        res.status(500).json({ error: "Failed to process message" });
      }
    }
  });

  // Admin routes
  app.get("/api/admin/stats", authMiddleware, adminMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const stats = await storage.getAdminStats(req.user!.tenantId);
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  app.get("/api/admin/users", authMiddleware, adminMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const users = await storage.getUsersByTenant(req.user!.tenantId);
      res.json(users.map((u) => ({ ...u, passwordHash: undefined })));
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });

  app.get("/api/admin/documents", authMiddleware, adminMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const docs = await storage.getDocumentsByTenant(req.user!.tenantId);
      res.json(docs);
    } catch (error) {
      console.error("Error fetching documents:", error);
      res.status(500).json({ error: "Failed to fetch documents" });
    }
  });

  app.post("/api/admin/documents", authMiddleware, adminMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { name, type, content } = req.body;

      if (!name || !type || !content) {
        return res.status(400).json({ error: "Name, type, and content required" });
      }

      const doc = await storage.createDocument({
        tenantId: req.user!.tenantId,
        name,
        type,
        content,
        uploadedById: req.user!.id,
      });

      res.status(201).json(doc);
    } catch (error) {
      console.error("Error creating document:", error);
      res.status(500).json({ error: "Failed to create document" });
    }
  });

  app.delete("/api/admin/documents/:id", authMiddleware, adminMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const docId = parseInt(req.params.id);
      const doc = await storage.getDocument(docId);

      if (!doc || doc.tenantId !== req.user!.tenantId) {
        return res.status(404).json({ error: "Document not found" });
      }

      await storage.deleteDocument(docId);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting document:", error);
      res.status(500).json({ error: "Failed to delete document" });
    }
  });

  app.post("/api/admin/users", authMiddleware, adminMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { name, email, password, role } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ error: "Name, email, and password required" });
      }

      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(409).json({ error: "Email already registered" });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const user = await storage.createUser({
        tenantId: req.user!.tenantId,
        name,
        email,
        passwordHash,
        role: role || "morador",
      });

      res.status(201).json({ ...user, passwordHash: undefined });
    } catch (error) {
      console.error("Error creating user:", error);
      res.status(500).json({ error: "Failed to create user" });
    }
  });

  // Seed demo data endpoint (for testing)
  app.post("/api/seed", async (req: Request, res: Response) => {
    try {
      // Check if demo tenant exists
      let tenant = await storage.getTenantBySlug("demo");

      if (!tenant) {
        tenant = await storage.createTenant({
          name: "Condominio Exemplo",
          slug: "demo",
          status: "active",
        });

        // Create admin user
        const adminHash = await bcrypt.hash("admin123", 10);
        await storage.createUser({
          tenantId: tenant.id,
          name: "Admin Demo",
          email: "admin@demo.com",
          passwordHash: adminHash,
          role: "admin",
        });

        // Create resident user
        const residentHash = await bcrypt.hash("morador123", 10);
        await storage.createUser({
          tenantId: tenant.id,
          name: "Morador Demo",
          email: "morador@demo.com",
          passwordHash: residentHash,
          role: "morador",
        });

        // Create sample documents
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
Artigo 12 - Os proprietarios sao responsaveis pela limpeza das necessidades de seus pets.`,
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
Administracao`,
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

  const httpServer = createServer(app);
  return httpServer;
}
