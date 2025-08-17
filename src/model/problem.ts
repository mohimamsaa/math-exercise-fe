export enum ProblemType {
  MULTIPLE_CHOICE = "MC",
  FILL_IN_THE_BLANK = "FIB",
}

export type ProblemOption = {
  id: string;
  option: string;
};

export type Problem = {
  id: string;
  question: string;
  type: ProblemType;
  problemOptions: ProblemOption[];
  answerTemp?: string;
};