import React, { useEffect, useRef, useState } from "react";
import uniqid from "uniqid";
import Quil from "quill";
import { assets } from "../../assets/assets";

const Addcourse = () => {
  const quillRef = useRef(null);
  const editorRef = useRef(null);

  const [courseTitle, setcourseTitle] = useState("");
  const [coursePrice, setcoursePrice] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [image, setImage] = useState(null);
  const [chapter, setChapter] = useState([]);
  const [showPopup, setshowPopup] = useState(false);
  const [currentchapterId, setcurrentchapterId] = useState(null);
  const [lectureDetails, setlectureDetails] = useState({
    lectureTitle: "",
    lectureDetails: "",
    lectureUrl: "",
    lectureDuration: "",
    isPreviewFree: false,
  });

  const handleChapter = (action, chapterId) => {
    if (action === "add") {
      const title = prompt("Enter Chapter Name:");
      if (title) {
        const newChapter = {
          chapterId: uniqid(),
          chapterTitle: title,
          chapterContent: [],
          collapsed: false,
          chapterOrder:
            chapter.length > 0 ? chapter.slice(-1)[0].chapterOrder + 1 : 1,
        };
        setChapter([...chapter, newChapter]);
      }
    } else if (action === "remove") {
      setChapter(chapter.filter((chapter) => chapter.chapterId !== chapterId));
    } else if (action === "toggle")
      [
        setChapter(
          chapter.map((chapter) =>
            chapter.chapterId === chapterId
              ? { ...chapter, collapsed: !chapter.collapsed }
              : chapter
          )
        ),
      ];
  };

  const handlelecture = (action, chapterId, lectureIndex) => {
    if (action === "add") {
      setcurrentchapterId(chapterId);
      setshowPopup(true);
    } else if (action === "remove") {
      setChapter(
        chapter.map((chapter) => {
          if (chapter.chapterId === chapterId) {
            chapter.chapterContent.splice(lectureIndex, 1);
          }
          return chapter;
        })
      );
    }
  };

  const addLecture = () => {
    setChapter(
      chapter.map((chapter) => {
        if (chapter.chapterId === currentchapterId) {
          const newLecture = {
            ...lectureDetails,
            lectureOrder:
              chapter.chapterContent.length > 0
                ? chapter.chapterContent.slice(-1)[0].lectureOrder + 1
                : 1,
            lectureId: uniqid(),
          };
          chapter.chapterContent.push(newLecture);
        }
        return chapter;
      })
    );
    setshowPopup(false);
    setlectureDetails({
      lectureTitle: "",
      lectureDuration: "",
      lectureUrl: "",
      isPreviewFree: false,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  };

  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quil(editorRef.current, {
        theme: "snow",
      });
    }
  }, []);

  return (
    <div className="h-screen overflow-scroll flex flex-col items-start justify-between md:p-8 md:pb-0 pt-8 pb-0">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col max-w-md gap-4 w-full text-gray-500"
      >
        <div className="flex flex-col gap-1">
          <p>Course Title</p>
          <input
            onChange={(e) => setcourseTitle(e.target.value)}
            value={courseTitle}
            type="text"
            placeholder="type here"
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500"
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <p>Course Description</p>
          <div
            className="bg-white border rounded-lg min-h-[150px] px-3 py-2"
            ref={editorRef}
          ></div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Top Inputs */}
          <div className="flex flex-wrap gap-6">
            {/* Course Price */}
            <div className="flex flex-col gap-2">
              <label className="font-medium">Course Price</label>
              <input
                onChange={(e) => setcoursePrice(e.target.value)}
                value={coursePrice}
                type="number"
                placeholder="0"
                className="w-32 px-4 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-300"
                required
              />
            </div>

            {/* Thumbnail Upload */}
            <div className="flex flex-col gap-2">
              <label className="font-medium">Course Thumbnail</label>
              <label
                htmlFor="thumbnailImage"
                className="flex items-center gap-3 cursor-pointer"
              >
                <img
                  src={assets.file_upload_icon}
                  alt="Upload"
                  className="p-3 bg-blue-500 rounded-md w-10 h-10"
                />
                <input
                  type="file"
                  id="thumbnailImage"
                  onChange={(e) => setImage(e.target.files[0])}
                  accept="image/*"
                  hidden
                />
                {image && (
                  <img
                    className="h-10 rounded-md border"
                    src={URL.createObjectURL(image)}
                    alt="Preview"
                  />
                )}
              </label>
            </div>

            {/* Discount */}
            <div className="flex flex-col gap-2">
              <label className="font-medium">Discount %</label>
              <input
                onChange={(e) => setDiscount(e.target.value)}
                value={discount}
                type="number"
                placeholder="0"
                min={0}
                max={100}
                className="w-32 px-4 py-2 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-300"
                required
              />
            </div>
          </div>

          {/* Chapter & Lectures Section */}
          <div className="flex flex-col gap-4 mt-6">
            {chapter.map((chapter, chapterindex) => (
              <div
                key={chapterindex}
                className="bg-white border rounded-lg shadow-sm overflow-hidden"
              >
                <div className="flex justify-between items-center px-4 py-3 bg-gray-100">
                  <div className="flex items-center gap-2">
                    <img
                      onClick={() => handleChapter("toggle", chapter.chapterId)}
                      src={assets.dropdown_icon}
                      width={14}
                      alt="toggle"
                      className={`cursor-pointer transition-transform duration-200 ${
                        chapter.collapsed ? "-rotate-90" : ""
                      }`}
                    />
                    <span className="font-semibold text-gray-800">
                      {chapterindex + 1}. {chapter.chapterTitle}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {chapter.chapterContent.length} lectures
                  </span>
                  <img
                    onClick={() => handleChapter("remove", chapter.chapterId)}
                    src={assets.cross_icon}
                    alt="delete"
                    className="w-4 cursor-pointer"
                  />
                </div>

                {!chapter.collapsed && (
                  <div className="px-4 py-3 space-y-3">
                    {chapter.chapterContent.map((lecture, lectureIndex) => (
                      <div
                        key={lectureIndex}
                        className="flex justify-between items-center text-sm"
                      >
                        <span>
                          {lectureIndex + 1}.{" "}
                          <strong>{lecture.lectureTitle}</strong> -{" "}
                          {lecture.lectureDuration} mins -{" "}
                          <a
                            href={lecture.lectureUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 underline"
                          >
                            Link
                          </a>{" "}
                          -{" "}
                          <span className="font-medium">
                            {lecture.isPreviewFree ? "Free Preview" : "Paid"}
                          </span>
                        </span>
                        <img
                          src={assets.cross_icon}
                          alt="delete"
                          className="w-4 cursor-pointer"
                          onClick={() =>
                            handlelecture(
                              "remove",
                              chapter.chapterId,
                              lectureIndex
                            )
                          }
                        />
                      </div>
                    ))}
                    <button
                      className="bg-gray-100 hover:bg-gray-200 text-sm px-4 py-2 rounded shadow-sm"
                      onClick={() => handlelecture("add", chapter.chapterId)}
                      type="button"
                    >
                      + Add Lecture
                    </button>
                  </div>
                )}
              </div>
            ))}

            <button
              className="bg-blue-100 text-blue-700 hover:bg-blue-200 px-4 py-2 rounded-md w-full"
              onClick={() => handleChapter("add")}
              type="button"
            >
              + Add Chapter
            </button>
          </div>

          {/* Lecture Popup */}
          {showPopup && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
              <div className="bg-white text-gray-700 p-6 rounded-lg shadow-lg w-full max-w-md relative">
                <h2 className="text-xl font-semibold mb-4">Add Lecture</h2>
                <div className="space-y-3">
                  <div>
                    <label className="block font-medium mb-1">
                      Lecture Title
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded px-3 py-2 outline-none focus:ring focus:ring-blue-300"
                      value={lectureDetails.lectureTitle}
                      onChange={(e) =>
                        setlectureDetails({
                          ...lectureDetails,
                          lectureTitle: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">
                      Duration (minutes)
                    </label>
                    <input
                      type="number"
                      className="w-full border rounded px-3 py-2 outline-none focus:ring focus:ring-blue-300"
                      value={lectureDetails.lectureDuration}
                      onChange={(e) =>
                        setlectureDetails({
                          ...lectureDetails,
                          lectureDuration: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">
                      Lecture URL
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded px-3 py-2 outline-none focus:ring focus:ring-blue-300"
                      value={lectureDetails.lectureUrl}
                      onChange={(e) =>
                        setlectureDetails({
                          ...lectureDetails,
                          lectureUrl: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="font-medium">Is Preview Free?</label>
                    <input
                      type="checkbox"
                      className="scale-125"
                      checked={lectureDetails.isPreviewFree}
                      onChange={(e) =>
                        setlectureDetails({
                          ...lectureDetails,
                          isPreviewFree: e.target.checked,
                        })
                      }
                    />
                  </div>
                  <button
                    type="button"
                    onClick={addLecture}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded mt-2"
                  >
                    Add Lecture
                  </button>
                </div>
                <img
                  onClick={() => setshowPopup(false)}
                  src={assets.cross_icon}
                  className="absolute top-4 right-4 w-4 cursor-pointer"
                  alt="close"
                />
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="self-start bg-black hover:bg-gray-800 text-white px-6 py-2 rounded-lg mt-6 "
          >
            ADD
          </button>
        </div>
      </form>
    </div>
  );
};

export default Addcourse;
