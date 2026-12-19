import { Orbit, RotateCcw } from "lucide-react";
import Link from "next/link";
import { Headline } from "@/components/headline";
import { InterviewProgress } from "@/components/interview-progress";
import { StartInterviewForm } from "@/components/start-interview/start-interview-form";
import { buttonVariants } from "@/components/ui/button";
import { RESULT_HREF } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { loadResult } from "@/server/load";
import styles from "./page.module.css";

const DETAILS_OPEN_HREF = `${RESULT_HREF}?details=open`;

const pad = (value: number) => String(value).padStart(2, "0");

export default async function ResultPage({ searchParams }: PageProps<"/result">) {
  const [result, { details }] = await Promise.all([loadResult(), searchParams]);
  const {
    status,
    certainty,
    identityVerdict,
    summary,
    closingLine,
    hesitationLine,
    echo,
    averageFirstInputTime,
    averageResponseTime,
    revisions,
  } = result;
  const detailsOpen = details === "open";
  const rheaLastWords = [closingLine, hesitationLine].filter(Boolean).join(" ");

  return (
    <>
      <InterviewProgress value={100} />
      <div className="headline-layout phase-content">
        <Headline
          variant="result"
          primary="The examiner"
          secondary="was also observed."
          secondaryDelay={0.64}
        />

        <div className="headline-body">
          <div className={styles.verdict}>
            <strong>{status}</strong>
            <span className="meta-label">{identityVerdict}</span>
            <span className="meta-label">
              CERTAINTY {certainty === null ? "--" : `${certainty}%`}
            </span>
          </div>

          <p className={styles.summary}>{summary}</p>

          <blockquote className="rhea-quote">“{rheaLastWords}”</blockquote>

          {echo ? (
            <figure className={styles.echo}>
              <figcaption className="meta-label">YOU SAID</figcaption>
              <blockquote>“{echo}”</blockquote>
            </figure>
          ) : null}

          <div className="result-actions">
            <Link
              href={detailsOpen ? RESULT_HREF : DETAILS_OPEN_HREF}
              replace
              scroll={false}
              aria-expanded={detailsOpen}
              aria-controls="result-details"
              className={cn(
                buttonVariants({ size: "cta", variant: "outline" }),
                styles.detailsToggle,
              )}
            >
              {detailsOpen ? "HIDE DETAILS" : "VIEW DETAILS"}
            </Link>
            <StartInterviewForm>
              <RotateCcw data-icon="inline-start" />
              DREAM AGAIN
            </StartInterviewForm>
          </div>

          {detailsOpen ? (
            <section id="result-details" className={styles.details}>
              <div className={styles.detailsHeading}>
                <Orbit aria-hidden="true" />
                <h2 className="meta-label font-medium">DETAILS</h2>
              </div>

              <div className={styles.signals}>
                <span className="meta-label font-medium">BEHAVIORAL ECHO</span>
                <dl>
                  <div>
                    <dt className="meta-label">FIRST IMPULSE</dt>
                    <dd>{averageFirstInputTime}</dd>
                  </div>
                  <div>
                    <dt className="meta-label">AVG. RESPONSE</dt>
                    <dd>{averageResponseTime}</dd>
                  </div>
                  <div>
                    <dt className="meta-label">REVISIONS</dt>
                    <dd>{pad(revisions)}</dd>
                  </div>
                </dl>
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </>
  );
}
