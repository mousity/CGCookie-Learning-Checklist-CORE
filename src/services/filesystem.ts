import { readDir, BaseDirectory } from '@tauri-apps/plugin-fs';
import type { DirEntry } from "@tauri-apps/plugin-fs";
import { documentDir, join } from "@tauri-apps/api/path";
import { openPath } from "@tauri-apps/plugin-opener";

const basePath = 'CGCookie';

interface VideoDetails{
    videoPath: string;
    title: string;
    chapter: number;
    lesson: number;
}
// Grabs contents of a folder named "CGCookie" in user Documents
async function grabBaseFolders(){
  const CGCookieDir = (await readDir(basePath, { baseDir: BaseDirectory.Document }));
  const dir = (filterDirs(CGCookieDir));
  return dir;
}

// Filters array for ONLY course folders beginning with 2 numbers
function filterDirs(dirArray: DirEntry[]){
  return dirArray.filter((item) => Number.isInteger(parseInt(item.name.slice(0, 2))) && item.isDirectory)
}

// Returns all coruse videos
async function getCourseVideos(courseName: string) {
  let videoList = await scanVideos(`${basePath}/${courseName}`);
  return parseAllVideos(videoList);
}

// Scans for videos for specified course
async function scanVideos(path: string): Promise<string[]> {
  const entries = await readDir(path, {
    baseDir: BaseDirectory.Document
  });

  const videos: string[] = [];

  for (const item of entries) {
    const itemPath = `${path}/${item.name}`;

    if (item.isSymlink) continue;
    if (item.name === "__MACOSX") continue;
    if (item.name.startsWith("._")) continue;

    if (item.isDirectory) {
      const nestedVideos = await scanVideos(itemPath);
      videos.push(...nestedVideos);
    } else if (item.isFile) {
      if (/\.(mov|mp4|mkv|avi|webm)$/i.test(item.name)) {
        videos.push(itemPath);
      }
    }
  }

  return videos;
}

// Parses a video path to get full title, chapters, lessons, etc
function parseVideoPath(videoPath: string){
    let videoDetails = { videoPath: "", title:"", chapter: 0, lesson: 0 };
    let parsedPath = videoPath.split("/").pop()?.split("_");
    videoDetails.chapter = Number(parsedPath?.[1]?.slice(1,3));
    videoDetails.lesson = Number(parsedPath?.[1]?.slice(4, 6));
    videoDetails.videoPath = videoPath;
    let title = parsedPath?.[2] ?? "";
    const lastDot = title.lastIndexOf(".");
    videoDetails.title = title.slice(0, lastDot);

    return videoDetails
}

// returns array of parsed video objects
function parseAllVideos(videos: string[]){
    let videoList: Array<VideoDetails> = []
    videos.forEach((video) => {videoList.push(parseVideoPath(video))})
    return videoList;
} 

// Gets videos per chapter
function getChapterVideos(videoDetails: VideoDetails[], chapterNumber: number){
    return videoDetails.filter((item) => item.chapter === chapterNumber)
}

function getChapterNumbers(videoDetails: VideoDetails[]){
    let chapters = new Set<number>();
    videoDetails.forEach(element => { chapters.add(element.chapter) });
    return [...chapters].sort((a, b) => a - b)
}

async function openVideo(videoPath: string) {
    const documents = await documentDir();
    const fullPath = await join(documents, videoPath);
    await openPath(fullPath);
}

export {
    grabBaseFolders,
    getCourseVideos,
    getChapterNumbers,
    getChapterVideos,
    openVideo
};
export type { VideoDetails }