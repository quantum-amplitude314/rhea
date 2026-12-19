import { openPositionSchema } from "@rhea/contracts";

export const FIRST_POSITION = 1;
export const RESULT_HREF = "/result";

export const questionHref = (position: number) => `/q/${position}`;

export const reflectionHref = (position: number) => `/q/${position}/reflection`;

/** The question where the interview continues, from the data of a NOT_REACHED error. */
export const openQuestionHref = (notReachedData: unknown) => {
  const { position } = openPositionSchema.parse(notReachedData);
  const href = questionHref(position);

  return href;
};

export const nextHref = ({ position, total }: { position: number; total: number }) =>
  position >= total ? RESULT_HREF : questionHref(position + 1);

export const parsePosition = (raw: string) => {
  const position = Number(raw);
  const isValid = Number.isInteger(position) && position >= FIRST_POSITION;

  return isValid ? position : null;
};
