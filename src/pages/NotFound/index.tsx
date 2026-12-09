import { PageHero } from "../../components/PageHero";
import { PillButton } from "../../components/PillButton";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

export function NotFoundPage() {
  useDocumentTitle("Not found");
  return (
    <PageHero
      eyebrow="Error 404"
      title="Lost"
      lead="This page doesn't exist. It may have moved when the site was redesigned."
      actions={
        <PillButton href="/" variant="solid">
          Back home
        </PillButton>
      }
    />
  );
}
