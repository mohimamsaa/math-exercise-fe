"use client";

import { AccountCircle } from "@/asset/account";
import Loading from "@/component/loading";
import { Lesson } from "@/model/lesson";
import { PaginationResponse } from "@/model/pagination";
import { User } from "@/model/user";
import { useUser } from "@/provider/user";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const router = useRouter();
  const { userId } = useUser();

  const [profile, setProfile] = useState<User>();
  const [completedLessons, setCompletedLessons] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!userId) {
      return;
    }

    setLoading(true);

    const fetchProfile = async () => {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/profile/`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "user-id": userId,
          },
        }
      );
      const data = await response.json();
      console.log(data);

      setProfile(data);
      getLessonCompleted();
    };
    fetchProfile();
  }, [userId]);

  const getLessonCompleted = async () => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/lessons`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "user-id": userId,
      },
    });

    const data: PaginationResponse<Lesson> = await response.json();
    console.log(data);

    let count = 0;
    for (const lesson of data.items) {
      if (lesson.lessonAttempts.some((attempt) => attempt.isCompleted)) {
        count++;
      }
    }

    setCompletedLessons(count);
    setLoading(false);

    return count;
  };

  return (
    <div className="flex flex-col items-start justify-start h-screen font-fredoka p-4">
      {loading && <Loading className="m-auto" size={20} />}
      {!loading && (
        <>
          <div className="flex flex-row items-start justify-start gap-4 w-full">
            <AccountCircle className="w-15 h-15 my-auto text-primary" />
            <div className="text-2xl font-bold my-auto">
              {profile?.userName}
            </div>
          </div>

          <div className="flex flex-row items-center justify-between gap-4 w-full py-4">
            <div className="text-lg font-bold text-center border-2 border-primary rounded-2xl p-4 w-[50%]">
              <div className="flex flex-col items-center justify-center gap-4">
                <div className="text-4xl font-bold text-tertiary">
                  {profile?.userProgress.totalExp}
                </div>
                <div>
                  Total <br /> Experience
                </div>
              </div>
            </div>

            <div className="text-lg font-bold text-center border-2 border-primary rounded-2xl p-4 w-[50%]">
              <div className="flex flex-col items-center justify-center gap-4">
                <div className="text-4xl font-bold">{completedLessons}</div>
                <div>
                  Completed <br /> Lessons
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-row items-center justify-between gap-4 w-full mt-5 py-4">
            <div className="text-lg font-bold text-center border-2 border-primary rounded-2xl p-4 w-[50%]">
              <div className="flex flex-col items-center justify-center gap-4">
                <div className="text-4xl font-bold">
                  {profile?.userProgress.currentStreak}
                </div>
                <div>
                  Current <br /> Streak
                </div>
              </div>
            </div>

            <div className="text-lg font-bold text-center border-2 border-primary rounded-2xl p-4 w-[50%]">
              <div className="flex flex-col items-center justify-center gap-4">
                <div className="text-4xl font-bold">
                  {profile?.userProgress.longestStreak}
                </div>
                <div>
                  Best <br /> Streak
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
