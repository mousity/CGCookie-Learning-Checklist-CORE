import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";
import SingleCourse from "./components/CourseLegacy";
import { exists, readDir, BaseDirectory } from '@tauri-apps/plugin-fs';
import type { DirEntry } from "@tauri-apps/plugin-fs";

async function grabBaseFolders(){
  const CGCookieDir = (await readDir('CGCookie', { baseDir: BaseDirectory.Document }));
  const dir = (filterDirs(CGCookieDir));
  return dir;
}

function filterDirs(dirArray: DirEntry[]){
  return dirArray.filter((item) => Number.isInteger(parseInt(item.name.slice(0, 2))) && item.isDirectory)
}

function App() {
  // const [greetMsg, setGreetMsg] = useState("");
  // const [name, setName] = useState("");

  // async function greet() {
  //   // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
  //   setGreetMsg(await invoke("greet", { name }));
  // }
  const [directory, setDirectory] = useState<DirEntry[]>([])
  const [selectedCourse, setSelectedCourse] = useState("");

    useEffect(() => {
      async function loadDirectories() {
      const Dir = await grabBaseFolders();
      setDirectory(Dir);
    }

    loadDirectories();
  })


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
          {selectedCourse && (
      <p>Selected course: <strong>{selectedCourse}</strong></p>
    )}
          </section>

          
        </div>
    </main>
  );
}

export default App;
