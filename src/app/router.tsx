import { Navigate, Route, Routes, useNavigate, useParams } from "react-router";
import { curriculum } from "@/curriculum";
import { SectionMap } from "@/features/adventure-map";
import { LessonPlayer } from "@/features/lesson-player";

function MapRoute() {
  const navigate = useNavigate();
  return (
    <SectionMap
      onSelectLesson={(lessonId) => void navigate(`/lesson/${lessonId}`)}
    />
  );
}

function LessonRoute() {
  const { lessonId } = useParams();
  const navigate = useNavigate();

  const lesson = curriculum
    .flatMap((section) => section.lessons)
    .find((item) => item.id === lessonId);

  if (!lesson) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-white">Lesson not found</h2>
        <p className="mt-2 text-sm text-slate-400">
          That lesson doesn&apos;t exist yet on the Adventure Map.
        </p>
        <button
          type="button"
          onClick={() => void navigate("/")}
          className="mt-6 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-500"
        >
          Back to Map
        </button>
      </div>
    );
  }

  return <LessonPlayer lesson={lesson} onExit={() => void navigate("/")} />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MapRoute />} />
      <Route path="/lesson/:lessonId" element={<LessonRoute />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
