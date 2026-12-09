import { Box, Typography } from "@mui/material";
import {
  awards,
  bio,
  news,
  profile,
  publications,
  research,
  service,
} from "../../data/profile";
import { ExperienceItem } from "../../components/ExperienceItem";
import { HonorsAccordion } from "../../components/HonorsAccordion";
import { NewsList } from "../../components/NewsList";
import { PageHero } from "../../components/PageHero";
import { PillButton } from "../../components/PillButton";
import { PaperPin } from "../../components/PaperPin";
import { Portrait } from "../../components/Portrait";
import { RuleList } from "../../components/RuleList";
import { ScholarshipList } from "../../components/ScholarshipList";
import { Section } from "../../components/Section";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

export function MainPage() {
  useDocumentTitle();

  return (
    <>
      <PageHero
        title={profile.name}
        lead={profile.tagline}
        actions={
          <>
            <PillButton href="/cv" variant="solid">
              View CV
            </PillButton>
            <PillButton href={`mailto:${profile.email}`}>Get in touch</PillButton>
          </>
        }
      />

      <Section id="about" title="About" fitTitle>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "auto minmax(0, 1fr)" },
            columnGap: { md: 5.5, lg: 6 },
            rowGap: 3.5,
            alignItems: "start",
          }}
        >
          <Box sx={{ mt: { md: 0.75 } }}>
            <Portrait />
          </Box>
          <Box>
            {bio.map((paragraph, index) => (
              <Typography key={index} variant="body1" sx={{ fontSize: { md: 18 }, lineHeight: 1.65, mb: 2.25 }}>
                {paragraph}
              </Typography>
            ))}
          </Box>
        </Box>
      </Section>

      <Section id="news" title="News" divider>
        <NewsList items={news} initial={6} />
      </Section>

      <Section
        id="papers"
        title="Papers"
        layout="stacked"
        divider
        intro={
          <>
            Preprints and publications, newest first. * denotes equal contribution.
          </>
        }
        action={<PillButton href="/cv#papers">Full list in CV</PillButton>}
      >
        <Box sx={{ columnCount: { xs: 1, md: 2 }, columnGap: { md: "40px" } }}>
          {publications.map((publication, index) => (
            <PaperPin
              key={publication.id}
              publication={publication}
              tone={[0, 3].includes(index % 4) ? "accent" : "mist"}
            />
          ))}
        </Box>
      </Section>

      <Section id="research" title="Research" divider>
        <RuleList>
          {research.map((entry) => (
            <ExperienceItem key={entry.organization} {...entry} />
          ))}
        </RuleList>
      </Section>

      <Section id="service" title="Service" divider intro="Open-source curation and challenge organization.">
        <RuleList>
          {service.map((entry) => (
            <ExperienceItem key={entry.organization} {...entry} />
          ))}
        </RuleList>
      </Section>

      <Section id="honors" title="Honors" tone="dark">
        <HonorsAccordion awards={awards} />
        <ScholarshipList tone="dark" />
      </Section>
    </>
  );
}
