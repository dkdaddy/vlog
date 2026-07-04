// ============================================================
// js/config.js  —  Edit this file to add your videos
// ============================================================
//
// Each day has a `videos` array. For every clip you add, create
// an object with these fields:
//
//   src         (required) path to the video file, e.g.
//               "videos/day1/morning.mp4"
//   title       (optional) short clip title shown below the player
//   description (optional) longer caption
//
// Supported formats: MP4 (H.264), WebM, Ogg
// GitHub has a 100 MB per-file limit. For larger clips consider
// Git LFS: https://git-lfs.github.com
//
// Example entry:
//   { src: "videos/day1/arrival.mp4",
//     title: "Arriving at Goddards",
//     description: "First sight of the Lutyens gate lodge." }
// ============================================================

const DIARY_CONFIG = {
    days: [
        {
            id: "day-1",
            label: "Day 1",
            date: "Monday, 29 June 2026",
            videos: [
                { src: "Video%20Diary/1.%20Monday/001.MOV", title: "Intro" }
            ]
        },
        {
            id: "day-2",
            label: "Day 2",
            date: "Tuesday, 30 June 2026",
            videos: [
                { src: "Video%20Diary/2.%20Tuesday/001.MOV", title: "Tour part 1" },
                { src: "Video%20Diary/2.%20Tuesday/002.MOV", title: "Tour part 2" },
                { src: "Video%20Diary/2.%20Tuesday/003.MOV", title: "Tour part 3" },
                { src: "Video%20Diary/2.%20Tuesday/004.MOV", title: "Strange Note" }
            ]
        },
        {
            id: "day-3",
            label: "Day 3",
            date: "Wednesday, 1 July 2026",
            videos: [
                { src: "Video%20Diary/3.%20Wednesday/001.MOV", title: "The Present" }
            ]
        },
        {
            id: "day-4",
            label: "Day 4",
            date: "Thursday, 2 July 2026",
            videos: [
                { src: "Video%20Diary/4.%20Thursday/001.MOV", title: "The Worry" },
                { src: "Video%20Diary/4.%20Thursday/002.MOV", title: "The Key" },
                { src: "Video%20Diary/4.%20Thursday/003.MOV", title: "The Threat" }
            ]
        }
    ]
};
