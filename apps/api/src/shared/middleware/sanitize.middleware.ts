import type { Request, Response, NextFunction } from "express";

function sanitizeString(s: string) {
  return s.replace(/[<>"'`;]/g, "");
}

function sanitizeObject(obj: any): any {
  if (!obj || typeof obj !== "object") return obj;

  for (const k of Object.keys(obj)) {
    const v = obj[k];
    if (typeof v === "string") obj[k] = sanitizeString(v);
    else if (typeof v === "object") obj[k] = sanitizeObject(v);
  }

  return obj;
}

// export function sanitizeInputs(req: Request, _res: Response, next: NextFunction) {
//   req.body = sanitizeObject(req.body);
//   req.query = sanitizeObject(req.query);
//   req.params = sanitizeObject(req.params);
//   next();
// }


export function sanitizeInputs(req: Request, _res: Response, next: NextFunction) {
  if (req.body) {
    Object.assign(req.body, sanitizeObject(req.body));
  }

  if (req.query) {
    Object.assign(req.query, sanitizeObject(req.query));
  }

  if (req.params) {
    Object.assign(req.params, sanitizeObject(req.params));
  }

  next();
}
export default sanitizeInputs;
