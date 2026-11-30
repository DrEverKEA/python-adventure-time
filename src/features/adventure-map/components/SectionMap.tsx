import { curriculum } from "@/curriculum";
import { useProgressStore } from "@/features/progress";
import { LessonNode, type NodeStatus } from "./LessonNode";

interface SectionMapProps {
  onSelectLesson: (lessonId: string) => void;
}

export function SectionMap({ onSelectLesson }: SectionMapProps) {
  const completedLessonIds = useProgressStore(
    (state) => state.completedLessonIds,
  );

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-12 px-4 py-8">
      {curriculum.map((section) => (
        <section key={section.id} className="flex flex-col items-center">
          {/* Section Banner */}
          <div className="mb-10 w-full rounded-2xl border border-indigo-500/30 bg-indigo-950/60 p-5 shadow-md">
            <p className="text-xs font-semibold tracking-wider text-indigo-400 uppercase">
              Section {section.order}
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-white">
              {section.title}
            </h2>
            <p className="mt-1 text-sm text-slate-300">{section.subtitle}</p>
          </div>

          {/* Winding Lesson Path */}
          <div className="flex flex-col items-center gap-10">
            {section.lessons.map((lesson, index) => {
              const isCompleted = completedLessonIds.includes(lesson.id);
              const prevLesson = section.lessons[index - 1];
              const isUnlocked =
                index === 0 ||
                (prevLesson && completedLessonIds.includes(prevLesson.id));

              const status: NodeStatus = isCompleted
                ? "completed"
                : isUnlocked
                  ? "unlocked"
                  : "locked";

              return (
                <LessonNode
                  key={lesson.id}
                  lesson={lesson}
                  status={status}
                  index={index}
                  onSelect={onSelectLesson}
                />
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
