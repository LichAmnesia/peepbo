#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import { imageCommand } from './commands/image.js';
import { verifyCommand } from './commands/verify.js';
import { clickCommand } from './commands/click.js';
import { typeCommand } from './commands/type.js';
import { keyCommand } from './commands/key.js';
import { windowCommand } from './commands/window.js';

const program = new Command();

program
  .name('peepbo')
  .description('peekaboo for linux. Node.js + TypeScript')
  .version('1.0.0');

program.addCommand(imageCommand);
program.addCommand(verifyCommand);
program.addCommand(clickCommand);
program.addCommand(typeCommand);
program.addCommand(keyCommand);
program.addCommand(windowCommand);

program.parse();
