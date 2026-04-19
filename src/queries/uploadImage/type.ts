import { UploadType } from "@/queries/uploadFile/addFile";
import { Dispatch, InputHTMLAttributes, ReactNode, SetStateAction } from "react";

export enum TypeOfFile {
  "png" = "image/png",
  "jpeg" = "image/jpeg",
  "pdf" = "application/pdf",
  
}

export type UploadImage = {
  error?: string;
  renderFile?:({file,onUpdate}:{file:UploadType,onUpdate:()=>void})=>ReactNode
  
  onError?: (message: string) => void;
  filesID?: Dispatch<SetStateAction<UploadType[]>>;
  onUpload?: (files: UploadType[]) => void;
  label: string;
  file?: UploadType[];
  allowedMimes?: TypeOfFile[];
} & InputHTMLAttributes<HTMLInputElement>;
