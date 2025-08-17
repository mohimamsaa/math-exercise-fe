"use client";

import { useUser } from "@/provider/user";
import { Lesson, LessonAttempt } from "@/model/lesson";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Problem, ProblemType } from "@/model/problem";
import { Submission } from "@/model/submission";
import Loading from "@/component/loading";

export default function QuestionPage() {
  const { lessonId } = useParams();
  const { userId } = useUser();
  const router = useRouter();

  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [lessonAttempt, setLessonAttempt] = useState<LessonAttempt | null>(
    null
  );
  const [problems, setProblems] = useState<Problem[]>([]);
  const [currentProblemIndex, setCurrentProblemIndex] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const [result, setResult] = useState<{
    correctCount: number;
    earnedXp: number;
    totalExp: number;
    streak: {
      current: number;
      longest: number;
    };
    isUpdatedStreak: boolean;
    isUpdatedLongestStreak: boolean;
  }>();

  useEffect(() => {
    if (!userId) return;
    const startLesson = async () => {
      setLoading(true);
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/lesson-attempts/start`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "user-id": userId,
          },
          body: JSON.stringify({
            lessonId: lessonId,
          }),
        }
      );
      const data: LessonAttempt = await response.json();
      console.log(data);

      setLessonAttempt(data);
      setIsCompleted(data.isCompleted);

      if (data.isCompleted) {
        // setLoading(false);
        router.replace(`/result/${lessonId}`);
        return;
      }

      const fetchProblem = async () => {
        setLoading(true);
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/lessons/${lessonId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        const data: Lesson = await response.json();
        console.log(data);
        setProblems(data.problems);
        setLoading(false);
      };
      fetchProblem();
    };
    startLesson();
  }, [lessonId, userId]);

  const handleSubmit = async (problemId: string, answer: string) => {
    setLoading(true);
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/submit/answer`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "user-id": userId,
        },
        body: JSON.stringify({
          lessonAttemptId: lessonAttempt?.id,
          problemId: problemId,
          answer: answer,
        }),
      }
    );

    const data: Submission = await response.json();
    console.log(data);

    if (currentProblemIndex === problems.length - 1) {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/lessons/${lessonId}/submit`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "user-id": userId,
          },
          body: JSON.stringify({
            lessonAttemptId: lessonAttempt?.id,
          }),
        }
      );
      const data = await response.json();
      console.log(data);
      setIsCompleted(true);
      setResult({
        correctCount: data.correctCount,
        earnedXp: data.earnedXp,
        totalExp: data.totalExp,
        streak: data.streak,
        isUpdatedStreak: data.isUpdatedStreak,
        isUpdatedLongestStreak: data.isUpdatedLongestStreak,
      });
    } else {
      setCurrentProblemIndex(currentProblemIndex + 1);
    }

    setLoading(false);
  };

  const questionDisplay = () => {
    if (problems.length === 0) return <></>;

    console.log(problems);
    return (
      <div className="flex flex-col items-center gap-12 w-full">
        <div className="rounded-md p-4 text-center text-xl w-full font-fredoka font-bold">
          {problems[currentProblemIndex].question}
        </div>

        {problems[currentProblemIndex].type === ProblemType.MULTIPLE_CHOICE && (
          <div className="grid grid-cols-2 gap-4 w-full max-w-[640px]">
            {problems[currentProblemIndex].problemOptions.map((option) => (
              <div
                onClick={() =>
                  handleSubmit(problems[currentProblemIndex].id, option.id)
                }
                key={option.id}
                className="font-fredoka border-2 border-primary active:text-tertiary rounded-md p-4 cursor-pointer text-center text-lg"
              >
                {option.option}
              </div>
            ))}
          </div>
        )}

        {problems[currentProblemIndex].type ===
          ProblemType.FILL_IN_THE_BLANK && (
          <div className="flex flex-col gap-4 w-full max-w-[640px]">
            <input
              value={problems[currentProblemIndex].answerTemp}
              onChange={(e) => {
                problems[currentProblemIndex].answerTemp = e.target.value;
              }}
              type="number"
              className="w-full border-2 border-gray-300 rounded-md p-4 text-center text-lg"
            />

            <button
              onClick={() =>
                handleSubmit(
                  problems[currentProblemIndex].id,
                  problems[currentProblemIndex].answerTemp ?? ""
                )
              }
              className="bg-secondary text-white rounded-md p-4 font-fredoka py-2 w-[50%] mx-auto"
            >
              Submit
            </button>
          </div>
        )}
      </div>
    );
  };

  const completedDisplay = () => {
    return (
      <div className="flex flex-col items-center gap-4 w-full font-fredoka">
        <div className="rounded-md text-center text-xl w-full">
          Congratulations! <br /> You have completed the lesson
        </div>
        <div className="rounded-md text-center text-xl w-full font-bold">
          {result?.earnedXp} XP
        </div>
        <div className="rounded-md text-center text-xl w-full">
          {result?.correctCount} / {problems.length} questions correct
        </div>

        <div className="rounded-md text-center text-xl w-full">
          Total Experience: {result?.totalExp} XP
        </div>

        {result?.isUpdatedLongestStreak && (
          <div className="border-2 border-primary rounded-md text-center text-xl w-[50%] p-4">
            New Streak Record!{" "}
            <span className="font-bold text-green-400">
              {result?.streak.longest} days
            </span>
          </div>
        )}

        {!result?.isUpdatedLongestStreak && result?.isUpdatedStreak && (
          <div className="border-2 border-primary rounded-md text-center text-xl w-[50%] p-4">
            Streak updated!{" "}
            <span className="font-bold text-green-400">
              {result?.streak.current} days
            </span>
          </div>
        )}

        <button
          onClick={() => router.push("/")}
          className="bg-secondary text-white rounded-md p-4 font-fredoka py-2 w-[50%] mx-auto"
        >
          Back to Home
        </button>
      </div>
    );
  };

  return (
    <div className="w-full h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
      {loading ? (
        <Loading className="m-auto" size={20} />
      ) : (
        <div className="w-full flex items-center justify-center">
          {isCompleted ? completedDisplay() : questionDisplay()}
        </div>
      )}
    </div>
  );
}
