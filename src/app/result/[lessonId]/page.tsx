"use client";

import Loading from "@/component/loading";
import { Lesson, LessonAttempt } from "@/model/lesson";
import { useUser } from "@/provider/user";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ResultPage() {
  const { lessonId } = useParams();
  const { userId } = useUser();

  const [lessonAttempt, setLessonAttempt] = useState<LessonAttempt>();
  const [lesson, setLesson] = useState<Lesson>();

  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!userId || !lessonId) return;

    const getLessonAttempt = async () => {
      setLoading(true);
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/lesson-attempts/${lessonId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "user-id": userId,
          },
        }
      );
      const data: LessonAttempt = await response.json();
      console.log(data);

      setLesson(data.lesson as Lesson);
      setLessonAttempt(data);
      setLoading(false);
    };

    getLessonAttempt();
  }, [lessonId, userId]);

  const getCorrectCount = () => {
    if (!lessonAttempt) return 0;
    return lessonAttempt.submissions?.filter(
      (submission) => submission.isCorrect
    ).length;
  };

  return (
    <div className="w-full h-[calc(100vh-80px)] flex flex-col items-center justify-center overflow-hidden gap-4">
      {loading && <Loading className="m-auto" size={20} />}
      {!loading && (
        <>
          <div className="text-2xl font-bold">{lesson?.title}</div>
          <div className="text-2xl font-bold">{lessonAttempt?.earnedXp} XP</div>
          <div>
            Total Correct: {getCorrectCount()} /{" "}
            {lessonAttempt?.submissions?.length}
          </div>
        </>
      )}
    </div>
  );
}
