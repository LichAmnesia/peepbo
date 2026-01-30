import { Command } from 'commander';
import chalk from 'chalk';
import { Xdotool } from '../helpers/xdotool.js';

export const typeCommand = new Command('type')
  .description('Type text')
  .argument('<text>', 'Text to type')
  .option('--delay <ms>', 'Delay between keystrokes in ms', '12')
  .action(async (text, options) => {
    try {
      console.log(chalk.blue(`Typing "${text}"...`));
      await Xdotool.type(text, parseInt(options.delay));
      console.log(chalk.green('Done.'));
    } catch (error: any) {
      console.error(chalk.red('Error:'), error.message);
    }
  });
