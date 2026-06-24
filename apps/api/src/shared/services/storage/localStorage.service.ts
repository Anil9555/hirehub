import fs from "fs";
import path from "path";
import { promisify } from "util";
import { env } from "../../../config/env.js";
import type { IStorageService, UploadResult } from "./storage.interface.js";

const mkdir = promisify(fs.mkdir);
const writeFile = promisify(fs.writeFile);

class LocalStorageService implements IStorageService {
  async uploadFile(file: Buffer, folder: string, filename: string): Promise<UploadResult> {
    const uploads = path.resolve(process.cwd(), "uploads", folder);

    if (!fs.existsSync(uploads)) {
      await mkdir(uploads, { recursive: true });
    }

    const safeName = `${Date.now()}-${filename}`;
    const filePath = path.join(uploads, safeName);

    await writeFile(filePath, file);

    const apiBase = env.API_URL.replace(/\/$/, "");
    const url = `${apiBase}${env.API_PREFIX}/files/${folder}/${safeName}`;

    return { url, publicId: filePath };
  }

  async deleteFile(publicId: string): Promise<void> {
    try {
      await fs.promises.unlink(publicId);
    } catch (e) {
      // ignore
    }
  }
}

export const localStorageService = new LocalStorageService();

export default localStorageService;
