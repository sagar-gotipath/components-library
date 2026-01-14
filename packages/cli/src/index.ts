#!/usr/bin/env node
import { Command } from "commander"
import { init } from "./commands/init"
import { add } from "./commands/add"

const program = new Command()

program.command("init").action(init)
program.command("add").argument("<name>").action(add)

program.parse()
