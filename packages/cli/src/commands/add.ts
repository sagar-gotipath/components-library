import path from "path"
import fs from "fs-extra"
import registry from "../registry"
import { execa } from "execa"

export async function add(name: string) {
  const meta = registry[name]
  if (!meta) throw new Error("Component not found")

  const source = path.join(
    __dirname,
    "../../../components",
    meta.path
  )

  const target = path.join(process.cwd(), "components/ui", name)
  fs.copySync(source, target)

  if (meta.dependencies.length) {
    await execa("npm", ["install", ...meta.dependencies], { stdio: "inherit" })
  }

  console.log(`✔ Added ${name}`)
}
