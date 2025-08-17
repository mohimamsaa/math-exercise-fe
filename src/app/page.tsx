"use client";

import { useUser } from "@/provider/user";
import { PaginationResponse } from "@/model/pagination";
import { Lesson } from "@/model/lesson";
import Image from "next/image";
import { useEffect, useState } from "react";
import { CheckCircle } from "@/asset/check-circle";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const { userId } = useUser();

  useEffect(() => {
    if (!userId) return; // Don't fetch if userId is empty

    const fetchLessons = async () => {
      console.log(userId);
      const lessons = await fetch(
        process.env.NEXT_PUBLIC_API_URL + "/lessons",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "user-id": userId,
          },
        }
      );
      const data: PaginationResponse<Lesson> = await lessons.json();
      console.log(data);

      setLessons(data.items);
    };
    fetchLessons();
  }, [userId]);

  const LessonList = () => {
    return (
      <>
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            className="flex flex-row justify-between border-2 border-primary rounded-md p-4 w-full active:text-tertiary"
            onClick={() => {
              router.push(`/question/${lesson.id}`);
            }}
          >
            <span className="text-lg font-bold font-fredoka my-auto">
              {lesson.title}
            </span>

            {lesson.lessonAttempts.length > 0 &&
              lesson.lessonAttempts[0].isCompleted && (
                <CheckCircle className="text-green-500 w-[20px] h-[20px] my-auto" />
              )}
          </div>
        ))}
      </>
    );
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 pt-10">
      <div>
        <Image
          src="/images/banner-mobile.png"
          alt="logo"
          width={300}
          height={300}
        />
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center w-full gap-4">
        <LessonList />
      </div>
    </div>
  );
}
