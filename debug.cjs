const readline = require("readline");
const { execSync } = require("child_process");

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const account = await new Promise((resolve) => {
    rl.question("Enter account: ", resolve);
  });

  rl.close();
  await new Promise((resolve) => setImmediate(resolve));
  console.log("Before execSync");

  const address = execSync(`cast wallet address --account ${account}`, {
    timeout: 30000,
  })
    .toString()
    .trim();

  console.log("After execSync");
  console.log("Address:", address);
}

main().catch(console.error);
