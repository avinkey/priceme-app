import { Request, Response } from "express";
import { z } from "zod";
import { aggregateSearch, getProductById } from "../services/priceService.js";

const SearchQuery = z.object({
  q: z.string().min(1),
  min: z.string().optional(),
  max: z.string().optional(),
  sort: z.enum(["priceAsc","priceDesc","rating"]).optional()
});

export async function searchProducts(req: Request, res: Response) {
  const parsed = SearchQuery.safeParse(req.query);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const { q, min, max, sort } = parsed.data;
  const minNum = min ? Number(min) : undefined;
  const maxNum = max ? Number(max) : undefined;
  const data = await aggregateSearch(q, { min: minNum, max: maxNum, sort });
  res.json(data);
}

export async function getById(req: Request, res: Response) {
  const { id } = req.params;
  const data = await getProductById(id);
  if (!data) return res.status(404).json({ error: "Not found" });
  res.json(data);
}
