
import { pay } from "@/lib/payment";

export async function POST(req){
  const { amount } = await req.json();
  const result = await pay(amount);
  return Response.json(result);
}
