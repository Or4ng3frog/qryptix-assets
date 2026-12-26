/**
 * Message the paying wallet signs to link a transfer to an email address.
 * Transfers are public, so without this anyone could claim someone else's
 * transaction. Client and server must build exactly the same text.
 */
export function purchaseClaimMessage(p: { txHash: string; wallet: string; email: string; chainId: number }) {
  return [
    'Qryptix: link this payment to my email.',
    'This signature does not move any funds.',
    '',
    `Transaction: ${p.txHash.toLowerCase()}`,
    `Wallet: ${p.wallet.toLowerCase()}`,
    `Email: ${p.email.trim().toLowerCase()}`,
    `Chain ID: ${p.chainId}`,
  ].join('\n');
}
