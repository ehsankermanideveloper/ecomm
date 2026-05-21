import { useQuery } from "@tanstack/react-query";
import fetchWithAuth from "@/queries/fetchWithAuth/fetchWithAuth";
import { Response } from "@/queries/types";
import type { QrCodeData } from "./types";

const STORE_QR_CODE_QUERY_KEY = ["store-qr-code"] as const;
const STORE_QR_CODE_ENDPOINT = "/seller/users/profile/print-qr";

async function fetchStoreQrCode(): Promise<Response<QrCodeData>> {
  const response = await fetchWithAuth(STORE_QR_CODE_ENDPOINT);
  return response.json();
}

export default function useStoreQrCode() {
  return useQuery({
    queryKey: STORE_QR_CODE_QUERY_KEY,
    queryFn: fetchStoreQrCode,
  });
}
