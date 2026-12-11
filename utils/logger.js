const chalk = require("chalk");
const { DateTime } = require("luxon");

async function printBanner() {
  const projectVersion = require("../package.json").version;
  console.clear();
  console.log(chalk.hex("#8B5CF6")(`
██████╗ ██╗   ██╗██╗   ██╗
██╔══██╗██║   ██║╚██╗ ██╔╝
██║  ██║██║   ██║ ╚████╔╝
██║  ██║██║   ██║  ╚██╔╝
██████╔╝╚██████╔╝   ██║
╚═════╝  ╚═════╝    ╚═╝
`));
  console.log(chalk.hex("#22D3EE").bold("          DUY KHÁNH STUDIO"));
  console.log(chalk.gray("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"));
  console.log(chalk.white("  ✦ ZALO AUTOMATION • NODE.JS • ZCA-JS"));
  console.log("  " + chalk.cyan("Phiên bản : ") + chalk.white(projectVersion));
  console.log("  " + chalk.cyan("Tác giả   : ") + chalk.white("DUY KHÁNH"));
  console.log("  " + chalk.cyan("GitHub    : ") + chalk.underline("https://github.com/Khanhcute111/DuyKhanh_zalo"));
  console.log("  " + chalk.cyan("Nhánh     : ") + chalk.white("duy-khanh-fun-upgrades"));
  console.log(chalk.gray("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n"));
}

function getTimestamp() {
  const now = DateTime.now().setZone("Asia/Ho_Chi_Minh");
  return `[${now.toFormat("HH:mm:ss")}]`;
}

function log(data, option) {
  const time = getTimestamp();
  switch (option) {
    case "warn": console.log(chalk.bold.hex("#FFD700")(time + " » ") + data); break;
    case "error": console.log(chalk.bold.hex("#FF4D6D")(time + " » ") + data); break;
    case "info": console.log(chalk.bold.hex("#22D3EE")(time + " » ") + data); break;
    default: console.log(chalk.bold.hex("#22D3EE")(data));
  }
}

module.exports = { log, printBanner };
