import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { Router } from "express";
import multer from "multer";
import { Role, Upload } from "@prisma/client";
import { env } from "../config/env";
import { ah, HttpError } from "../lib/http";
import { prisma } from "../lib/prisma";
import { requireAuth } from "../middleware/auth";

export const UPLOAD_DIR = path.resolve(__dirname, "../../uploads");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const EXT_BY_MIME: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/svg+xml": ".svg",
};

const storage = multer.diskStorage({
  destination: UPLOAD_DIR,
  // Never trust the client's filename: random name + extension derived from the checked MIME type.
  filename: (_req, file, cb) => cb(null, `${crypto.randomBytes(16).toString("hex")}${EXT_BY_MIME[file.mimetype]}`),
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) =>
    EXT_BY_MIME[file.mimetype] ? cb(null, true) : cb(new HttpError(400, "Only PNG, JPG or SVG files are allowed")),
});

/** Check the actual bytes, not just the Content-Type header the client sent. */
function looksLikeDeclaredType(filePath: string, mime: string): boolean {
  const fd = fs.openSync(filePath, "r");
  const buf = Buffer.alloc(512);
  const n = fs.readSync(fd, buf, 0, 512, 0);
  fs.closeSync(fd);
  const head = buf.subarray(0, n);
  if (mime === "image/png") return head.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (mime === "image/jpeg") return head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
  if (mime === "image/svg+xml") return /<svg[\s>]/i.test(head.toString("utf8"));
  return false;
}

export const uploadDto = (u: Upload) => ({
  id: u.id,
  url: `${env.PUBLIC_URL.replace(/\/$/, "")}/uploads/${u.filename}`,
  name: u.originalName,
  mimeType: u.mimeType,
  size: u.size,
  createdAt: u.createdAt,
});

export const uploadsRouter = Router();
uploadsRouter.use(requireAuth);

uploadsRouter.post(
  "/",
  upload.single("file"),
  ah(async (req, res) => {
    const file = req.file;
    if (!file) throw new HttpError(400, 'No file received (send multipart field "file")');
    if (!looksLikeDeclaredType(file.path, file.mimetype)) {
      fs.rmSync(file.path, { force: true });
      throw new HttpError(400, "File contents do not match its type");
    }
    const record = await prisma.upload.create({
      data: {
        userId: req.user!.id,
        filename: file.filename,
        originalName: path.basename(file.originalname).slice(0, 200),
        mimeType: file.mimetype,
        size: file.size,
      },
    });
    res.status(201).json({ upload: uploadDto(record) });
  }),
);

/** My upload library (DesignStudio "Your uploads" tab). */
uploadsRouter.get(
  "/",
  ah(async (req, res) => {
    const rows = await prisma.upload.findMany({
      where: { userId: req.user!.id },
      orderBy: { createdAt: "desc" },
      take: 200,
    });
    res.json({ data: rows.map(uploadDto) });
  }),
);

uploadsRouter.delete(
  "/:id",
  ah(async (req, res) => {
    const record = await prisma.upload.findUnique({ where: { id: req.params.id } });
    if (!record || (record.userId !== req.user!.id && req.user!.role !== Role.ADMIN)) {
      throw new HttpError(404, "Upload not found");
    }
    await prisma.upload.delete({ where: { id: record.id } });
    fs.rmSync(path.join(UPLOAD_DIR, record.filename), { force: true });
    res.json({ ok: true });
  }),
);
