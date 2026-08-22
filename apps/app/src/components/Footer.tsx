import { useStore, type Screen } from "../store";
import { useT } from "../i18n/useT";
import { QUIZ } from "../quiz/questions";
import { RASKROY } from "../config";

interface Cta {
  label: string;
  disabled: boolean;
}

type FooterT = ReturnType<typeof useT>["footer"];

function ctaFor(f: FooterT, screen: Screen, quiz: Record<string, string[]>, exported: boolean, hasVariant: boolean, showPricing: boolean): Cta {
  switch (screen) {
    case "quiz":
      // all questions on one screen → enabled once every one is answered
      return { label: f.next, disabled: QUIZ.some((q) => !quiz[q.id]?.length) };
    case "space":
      return { label: f.next, disabled: false };
    case "details":
      return { label: f.next, disabled: false };
    case "variants":
      // can't proceed until a layout has been generated and selected
      return { label: f.toConstructor, disabled: !hasVariant };
    case "configure":
      return { label: f.toEngineering, disabled: false };
    case "engineering":
      // pricing off → Смета is skipped, so the button leads straight to Передача
      return { label: showPricing ? f.toCost : f.toHandoff, disabled: false };
    case "cost":
      return { label: f.toHandoff, disabled: false };
    case "handoff":
      // РАСКРОЙ held for the next version: the final CTA used to run the раскрой export, so with
      // раскрой off the journey simply finishes ("Готово") instead of "Экспорт на ЧПУ".
      return { label: !RASKROY || exported ? f.done : f.exportCnc, disabled: false };
    default:
      // home / projects render no journey footer; this is just for exhaustiveness
      return { label: f.next, disabled: false };
  }
}

export function Footer() {
  const t = useT();
  const screen = useStore((s) => s.screen);
  const quiz = useStore((s) => s.quiz);
  const exported = useStore((s) => s.exported);
  const hasVariant = useStore((s) => s.genVariants.length > 0);
  const next = useStore((s) => s.next);
  const back = useStore((s) => s.back);
  const showPricing = useStore((s) => s.settings.showPricing);

  // the quiz is the first journey screen → single forward button; the rest pair Back + Next
  const showBack = screen !== "quiz";
  const cta = ctaFor(t.footer, screen, quiz, exported, hasVariant, showPricing);

  return (
    <footer className="footer">
      <div className="footrow">
        {showBack && (
          <button className="btn btn-back" onClick={back} type="button">
            {t.footer.back}
          </button>
        )}
        <button className="btn btn-next" disabled={cta.disabled} onClick={next} type="button">
          {cta.label}
        </button>
      </div>
    </footer>
  );
}
