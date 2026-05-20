export const metadata = {
  title: "Return & Refund Policy — ORD Studio",
}

export default function RefundPage() {
  return (
    <article className="prose-legal">
      <span className="inline-block font-mono text-[10px] text-muted-foreground/50 uppercase tracking-widest border border-border rounded-full px-3 py-1 mb-6">
        Legal
      </span>

      <h1 className="font-sans font-bold text-3xl md:text-4xl text-foreground mb-4">
        Return & Refund Policy
      </h1>
      <p className="font-mono text-[11px] text-muted-foreground/40 tracking-wide mb-10">
        Last updated: May 2026
      </p>

      <div className="font-sans text-[15px] text-muted-foreground leading-relaxed space-y-10">

        <section>
          <p>
            ORD Studio provides digital services where time, expertise, and production capacity are committed from the moment a project begins. Because of the nature of this work, our refund policy reflects the reality that delivered hours, planning, and reserved studio time cannot be returned. We aim to be fair and transparent about these expectations before any engagement starts.
          </p>
        </section>

        <section>
          <h2 className="font-sans font-semibold text-[17px] text-foreground mb-3">General Policy</h2>
          <p>
            Digital services including website design, development, automation setup, strategy work, consultation time, and research are generally non-refundable once work has begun. This applies regardless of whether a physical product was delivered, because the value is in the time, expertise, and process committed to the project. Partial refunds may be considered on a case-by-case basis where significant work has not yet been completed.
          </p>
        </section>

        <section>
          <h2 className="font-sans font-semibold text-[17px] text-foreground mb-3">Deposits and Advance Payments</h2>
          <p>
            Most ORD Studio projects require a deposit or advance payment to reserve a project slot and begin work. This deposit represents a commitment on both sides. By paying a deposit, you confirm readiness to proceed and allow ORD Studio to allocate time and resources accordingly. Deposits are non-refundable once the studio has begun preparation, planning, or research related to your project, even if formal development has not yet started.
          </p>
        </section>

        <section>
          <h2 className="font-sans font-semibold text-[17px] text-foreground mb-3">Project Cancellations</h2>
          <p>
            If a client cancels a project before any work has started and before the studio has invested time in planning, research, or preparation, refund eligibility will be assessed based on how much of the studio's capacity was committed. If a cancellation request is received before the project kickoff, a partial refund may be considered after deducting any time already spent.
          </p>
          <p className="mt-3">
            If a cancellation occurs after the project has started, no refund will be issued for work already completed, time already spent, or production capacity already reserved for that project period. ORD Studio will provide an account of work completed at the time of cancellation.
          </p>
        </section>

        <section>
          <h2 className="font-sans font-semibold text-[17px] text-foreground mb-3">Work Already Completed</h2>
          <p>
            All work completed up to the point of cancellation or dispute is billable, regardless of whether it has been delivered to the client in its final form. This includes research, planning documents, design drafts, development work in progress, configured automations, and any internal work undertaken as part of the engagement. Clients will not be charged for work beyond what was completed at the time of cancellation.
          </p>
        </section>

        <section>
          <h2 className="font-sans font-semibold text-[17px] text-foreground mb-3">Retainers and Ongoing Support</h2>
          <p>
            Monthly support, operations retainers, and recurring service periods are billed in advance and are non-refundable for the active period. To cancel a retainer or ongoing arrangement, the client must provide advance written notice as specified in the engagement agreement, typically no less than 14 to 30 days before the next billing cycle. Cancellations that do not meet the notice requirement may be processed for the following cycle only.
          </p>
          <p className="mt-3">
            No refund is due for delays within a retainer period caused by missing client content, feedback, approvals, or responsiveness. Unused retainer hours or capacity in a given period do not carry over and are not refundable.
          </p>
        </section>

        <section>
          <h2 className="font-sans font-semibold text-[17px] text-foreground mb-3">Refund Review</h2>
          <p>
            Refund requests that fall outside of the standard policy will be reviewed on a case-by-case basis at ORD Studio's discretion. If you believe you have a legitimate concern, contact us directly with a clear explanation of the situation. We approach every review in good faith and with the intent to reach a fair resolution. We do not automatically approve or deny requests without review.
          </p>
        </section>

        <section>
          <h2 className="font-sans font-semibold text-[17px] text-foreground mb-3">Dispute Resolution</h2>
          <p>
            If you have a concern about a payment, deliverable, or service outcome, please contact us directly at{" "}
            <a href="mailto:andreicostasco3@gmail.com" className="text-accent hover:underline underline-offset-4">
              andreicostasco3@gmail.com
            </a>{" "}
            before initiating a chargeback or dispute through a payment provider. Chargebacks initiated without prior communication will be contested. We are committed to resolving issues professionally and prefer to work through disagreements directly with our clients. Most concerns can be addressed through honest conversation.
          </p>
        </section>

      </div>
    </article>
  )
}
