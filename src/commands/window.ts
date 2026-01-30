import { Command } from 'commander';
import chalk from 'chalk';
import { Xdotool } from '../helpers/xdotool.js';

export const windowCommand = new Command('window')
  .description('Manage windows');

windowCommand.command('active')
  .description('Get title of the active window')
  .action(async () => {
    try {
      const title = await Xdotool.getActiveWindow();
      console.log(chalk.green('Active Window:'), title);
    } catch (error: any) {
      console.error(chalk.red('Error:'), error.message);
    }
  });

windowCommand.command('focus')
  .description('Focus a window by name')
  .argument('<name>', 'Window name pattern')
  .action(async (name) => {
    try {
      console.log(chalk.blue(`Searching for window matching "${name}"...`));
      const id = await Xdotool.getWindowId(name);
      if (id) {
        console.log(chalk.blue(`Found ID: ${id}. Activating...`));
        await Xdotool.activateWindow(id);
        console.log(chalk.green('Window activated.'));
      } else {
        console.log(chalk.yellow('No matching window found.'));
      }
    } catch (error: any) {
      console.error(chalk.red('Error:'), error.message);
    }
  });
