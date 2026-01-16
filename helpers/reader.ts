import fs from "react-native-fs";

export default async function readLocalJsonFile(
  filePath: string,
  asJson = true
) {
  try {
    const fileContents = await fs.readFileAssets(filePath, "utf8");
    return asJson ? JSON.parse(fileContents) : fileContents;
    // return [];
  } catch (error) {
    console.error(`Error reading file at ${filePath}:`, error);
    throw error;
  }
}
