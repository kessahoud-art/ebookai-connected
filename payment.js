
export async function pay(amount){
  return {status:"success", credits: amount*10}
}
