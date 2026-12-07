import { exists, readDir, BaseDirectory } from '@tauri-apps/plugin-fs';
import type { DirEntry } from "@tauri-apps/plugin-fs";

// Grabs contents of a folder named "CGCookie" in user Documents
async function grabBaseFolders(){
  const CGCookieDir = (await readDir('CGCookie', { baseDir: BaseDirectory.Document }));
  const dir = (filterDirs(CGCookieDir));
  return dir;
}

// Filters array for ONLY course folders beginning with 2 numbers
function filterDirs(dirArray: DirEntry[]){
  return dirArray.filter((item) => Number.isInteger(parseInt(item.name.slice(0, 2))) && item.isDirectory)
}

export default grabBaseFolders