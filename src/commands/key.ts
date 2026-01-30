import { Command } from 'commander';
import chalk from 'chalk';
import { Xdotool } from '../helpers/xdotool.js';

export const keyCommand = new Command('key')
  .description('Press a key or key sequence (e.g., "ctrl+c", "Return")')
  .argument('<keys>', 'Key sequence')
  .option('--delay <ms>', 'Delay between keys in ms', '12')
  .action(async (keys, options) => {
    try {
      console.log(chalk.blue(`Pressing "${keys}"...`));
      await Xdotool.key(keys, parseInt(options.delay));
      console.log(chalk.green('Done.'));
    } catch (error: any) {
      console.error(chalk.red('Error:'), error.message);
    }
  });
