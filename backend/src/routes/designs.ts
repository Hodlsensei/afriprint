import { Router } from "express";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { ah, HttpError } from "../lib/http";
import { prisma } from "../lib/prisma";
import { requireAuth } from "../middleware/auth";

export const designsRouter = Router();
designsRouter.use(requireAuth);

const designSchema = z.object({
  name: z.string().trim().min(1).max(120).default("Untitled design"),
  productId: z.number().int().positive().nullable().optional(),
  productColor: z.string().trim().max(40).default("white"),
  /** The DesignStudio `elements` array (text / image / shape layers). Stored as-is. */
  data: z.any().refine((d) => d !== undefined && JSON.stringify(d).length < 2_000_000, "Design data is too large"),
  previewUrl: z.string().url().max(500).nullable().optional(),
});

designsRouter.get(
  "/",
  ah(async (req, res) => {
    const designs = await prisma.design.findMany({
      where: { userId: req.user!.id },
      orderBy: { updatedAt: "desc" },
      select: { id: true, name: true, productId: true, productColor: true, previewUrl: true, updatedAt: true },
    });
    res.json({ data: designs });
  }),
);

designsRouter.post(
  "/",
  ah(async (req, res) => {
    const body = designSchema.parse(req.body);
    const design = await prisma.design.create({
      data: { ...body, data: body.data as Prisma.InputJsonValue, userId: req.user!.id },
    });
    res.status(201).json({ design });
  }),
);

designsRouter.get(
  "/:id",
  ah(async (req, res) => {
    const design = await prisma.design.findFirst({ where: { id: req.params.id, userId: req.user!.id } });
    if (!design) throw new HttpError(404, "Design not found");
    res.json({ design });
  }),
);

designsRouter.put(
  "/:id",
  ah(async (req, res) => {
    const body = designSchema.parse(req.body);
    const existing = await prisma.design.findFirst({ where: { id: req.params.id, userId: req.user!.id } });
    if (!existing) throw new HttpError(404, "Design not found");
    const design = await prisma.design.update({
      where: { id: existing.id },
      data: { ...body, data: body.data as Prisma.InputJsonValue },
    });
    res.json({ design });
  }),
);

designsRouter.delete(
  "/:id",
  ah(async (req, res) => {
    const result = await prisma.design.deleteMany({ where: { id: req.params.id, userId: req.user!.id } });
    if (result.count === 0) throw new HttpError(404, "Design not found");
    res.json({ ok: true });
  }),
);
