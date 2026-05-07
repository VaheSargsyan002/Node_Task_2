const fs = require("fs/promises");
const path = require("path");

async function organizeFiles(mainFolderPath) {
  try {
    const files = await fs.readdir(mainFolderPath);

    for (const file of files) {
      const oldFilePath = path.join(mainFolderPath, file);
      const fileInfo = await fs.stat(oldFilePath);

      if (!fileInfo.isFile()) {
        continue;
      }

      const extension = path.extname(file).slice(1);

      if (!extension) {
        continue;
      }

      const subFolderPath = path.join(mainFolderPath, extension);
      const newFilePath = path.join(subFolderPath, file);

      await fs.mkdir(subFolderPath, { recursive: true });
      await fs.rename(oldFilePath, newFilePath);

      console.log(`${file} moved to ${extension}/`);
    }

    console.log("Files has organised successfully");
  } catch (error) {
    console.log("Error:", error.message);
  }
}

const mainFolderPath = process.argv[2];

if (!mainFolderPath) {
  console.log("Provide the main folder path");
} else {
  organizeFiles(mainFolderPath);
}
