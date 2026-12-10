import { useState, useEffect, use } from "react";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";
import { exists, readDir, BaseDirectory } from '@tauri-apps/plugin-fs';
import type { DirEntry } from "@tauri-apps/plugin-fs";
import { grabBaseFolders, getCourseVideos, VideoDetails, getChapterNumbers, getChapterVideos } from "./services/filesystem.ts";

function App() {
  // const [greetMsg, setGreetMsg] = useState("");
  // const [name, setName] = useState("");

  // async function greet() {
  //   // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
  //   setGreetMsg(await invoke("greet", { name }));
  // }
  const [directory, setDirectory] = useState<DirEntry[]>([])
  const [selectedCourse, setSelectedCourse] = useState("");
  const [courseVideos, setCourseVideos] = useState<VideoDetails[]>([])
  const [selectedChapter, setSelectedChapter] = useState<number>()

  // First useEffect to mount initial directories
  useEffect(() => {
    async function loadDirectories() {
      const Dir = await grabBaseFolders();
      setDirectory(Dir);
    }

    loadDirectories();
  }, []);

  // Second to change whenever new course is selected (type VideoDetails)
  useEffect(() => {
    async function loadCourse() {
      const courseDir = await getCourseVideos(selectedCourse);
      setCourseVideos(courseDir);
    }

    if (selectedCourse) {
      loadCourse();
    }
  }, [selectedCourse]);

  const chapterNumbers = getChapterNumbers(courseVideos);
  return (
    <main className="container">
      <h1>CG-Cookie Course Tracker</h1>

        <div className="grid-wrapper-main">
          <section><h1>MyCourses</h1>
            {
              directory.map((item) => (<div key={item.name} className="TopLesson" onClick={() => setSelectedCourse(item.name)}>{item.name}</div>))
            }
            {/* <SingleCourse title="Example1" lessonCount={28}></SingleCourse>
            <SingleCourse title="Example2" lessonCount={21}></SingleCourse>
            <SingleCourse title="Example3" lessonCount={34}></SingleCourse> */}
          </section>
          {/* Renders only after a course is selected */}

          <section><h1>Lesson Details</h1>
          {/* {selectedCourse && (
      <p>Selected course: <strong>{selectedCourse}</strong></p>
    )} */}
        {
          chapterNumbers.map((item) => (
            <div key={item}>
              <div className="chapters" onClick={() => 
              setSelectedChapter(selectedChapter === item ? undefined : item)}>Chapter {item}</div>
              {selectedChapter === item && (
                <ul>
                  {getChapterVideos(courseVideos, item).map((video) => (
                    <li key={video.videoPath}>
                      {video.chapter}.{video.lesson} — {video.title}
                    </li>
                  ))}
                </ul>
                )}
            </div>
          ))
        }
          </section>

          
        </div>
    </main>
  );
}

export default App;
