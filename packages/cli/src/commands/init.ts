import { execa } from "execa"
import fs from "fs-extra"

export async function init() {
  fs.ensureDirSync("components/ui")

  await execa("npm", [
    "install",
    "clsx",
    "tailwind-merge",
    "class-variance-authority"
  ], { stdio: "inherit" })

  console.log("✔ Initialized your-ui")
}
