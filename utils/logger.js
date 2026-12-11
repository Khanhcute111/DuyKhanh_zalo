const chalk = require("chalk");
const { DateTime } = require("luxon");

const rainbowColors = [
  "#FF3B30", "#FF9500", "#FFCC00", "#34C759",
  "#00C7BE", "#0A84FF", "#BF5AF2"
];

function rainbow(value) {
  return [...String(value)].map((char, index) =>
    chalk.hex(rainbowColors[index % rainbowColors.length]).bold(char)
  ).join("");
}

function rainbowAscii(value) {
  let index = 0;
  return [...value].map(char => {
    if (char === "\n" || char === " ") return char;
    const colored = chalk.hex(rainbowColors[index % rainbowColors.length]).bold(char);
    index++;
    return colored;
  }).join("");
}

async function printBanner() {
  const projectVersion = require("../package.json").version;
  console.clear();
  console.log(rainbowAscii(`
██████╗ ██╗   ██╗██╗   ██╗
██╔══██╗██║   ██║╚██╗ ██╔╝
██║  ██║██║   ██║ ╚████╔╝
██║  ██║██║   ██║  ╚██╔╝
██████╔╝╚██████╔╝   ██║
╚═════╝  ╚═════╝    ╚═╝
`));
  console.log("          " + rainbow("DUY KHÁNH STUDIO"));
  console.log(chalk.gray("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"));
  console.log(chalk.white("  ✦ ZALO AUTOMATION • NODE.JS • ZCA-JS"));
  console.log("  " + chalk.cyan("Phiên bản : ") + chalk.white(projectVersion));
  console.log("  " + chalk.cyan("Tác giả   : ") + rainbow("DUY KHÁNH"));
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
