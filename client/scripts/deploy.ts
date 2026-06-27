/**
 * OracleBet Deployment Script
 *
 * Usage:
 *   bun run scripts/deploy.ts
 *
 * Prerequisites:
 *   - stellar CLI installed
 *   - Funded testnet key (run `stellar keys generate dev --network testnet --fund`)
 */

async function main() {
  const steps = [
    "1. Build contract: cd ../contract && stellar contract build",
    "2. Deploy: stellar contract deploy --wasm target/wasm32v1-none/release/hello-world.wasm --source-account dev --network testnet",
    "3. Copy the returned contract ID (C...) into src/config/index.ts",
    "4. Initialize oracle: stellar contract invoke --id <CONTRACT_ID> --source-account dev --network testnet -- initialize --oracle <ORACLE_PUBKEY>",
    "5. Update .env with the contract address and oracle public key",
  ];

  console.log("OracleBet Deployment Steps:\n");
  steps.forEach((s) => console.log(s));
}

main().catch(console.error);
