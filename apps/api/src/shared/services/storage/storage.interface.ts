export interface UploadResult {
  url: string;
  publicId?: string;
}

export interface IStorageService {
  uploadFile(file: Buffer, folder: string, filename: string): Promise<UploadResult>;
  deleteFile(publicId: string): Promise<void>;
}
