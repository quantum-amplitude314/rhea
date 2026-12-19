import { oc } from "@orpc/contract";
import { z } from "zod";
import {
  answerReceiptSchema,
  experienceResultSchema,
  openPositionSchema,
  questionViewSchema,
  reflectionViewSchema,
  sessionSchema,
  startInputSchema,
  submissionSchema,
} from "./interview.ts";

const authenticated = oc.errors({
  UNAUTHORIZED: { message: "No active interview session" },
  NOT_FOUND: { message: "Interview resource not found" },
});

const NOT_REACHED = {
  status: 409,
  message: "The interview has not reached this step",
  data: openPositionSchema,
};

const positionInputSchema = z.object({
  position: z.coerce.number<number>().int().min(1),
});

export const contract = {
  interview: {
    start: oc
      .errors({ FORBIDDEN: { message: "Human verification failed" } })
      .route({ method: "POST", path: "/interview/start" })
      .input(startInputSchema)
      .output(sessionSchema),
    question: authenticated
      .errors({ NOT_REACHED })
      .route({ method: "GET", path: "/interview/questions/{position}" })
      .input(positionInputSchema)
      .output(questionViewSchema),
    submit: authenticated
      .errors({ CONFLICT: { message: "Question already answered" }, NOT_REACHED })
      .route({ method: "POST", path: "/interview/answers" })
      .input(submissionSchema)
      .output(answerReceiptSchema),
    reflection: authenticated
      .route({ method: "GET", path: "/interview/reflections/{position}" })
      .input(positionInputSchema)
      .output(reflectionViewSchema),
    result: authenticated
      .errors({ NOT_REACHED })
      .route({ method: "GET", path: "/interview/result" })
      .output(experienceResultSchema),
  },
};

export type Contract = typeof contract;

export {
  ANSWER_MAX_LENGTH,
  type AnswerReceipt,
  answerReceiptSchema,
  type ExperienceResult,
  experienceResultSchema,
  type InteractionSignal,
  type InterviewSession,
  interactionSignalSchema,
  type OpenPosition,
  openPositionSchema,
  type QuestionView,
  questionViewSchema,
  type ReflectionView,
  reflectionViewSchema,
  SESSION_COOKIE,
  SESSION_MAX_AGE_SECONDS,
  type StartInput,
  type Submission,
  sessionSchema,
  startInputSchema,
  submissionSchema,
} from "./interview.ts";
