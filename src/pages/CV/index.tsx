import { Box, Typography } from "@mui/material";
import {
  activities,
  awards,
  education,
  profile,
  publications,
  research,
  service,
  skills,
} from "../../data/profile";
import { ExperienceItem } from "../../components/ExperienceItem";
import { PageHero } from "../../components/PageHero";
import { PillButton } from "../../components/PillButton";
import { PublicationItem } from "../../components/PublicationItem";
import { RuleList } from "../../components/RuleList";
import { ScholarshipList } from "../../components/ScholarshipList";
import { Section } from "../../components/Section";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const SECTIONS = [
  { id: "education", label: "Education" },
  { id: "research", label: "Research" },
  { id: "papers", label: "Papers" },
  { id: "honors", label: "Honors" },
  { id: "service", label: "Service" },
  { id: "activities", label: "Activities" },
  { id: "skills", label: "Skills" },
];

export function CVPage() {
  useDocumentTitle("CV");

  return (
    <>
      <PageHero
        eyebrow="Curriculum Vitae"
        title="CV"
        lead={profile.tagline}
        actions={
          <>
            <PillButton href={`mailto:${profile.email}`} variant="solid">
              Email me
            </PillButton>
            <PillButton href={profile.links.github}>GitHub</PillButton>
          </>
        }
        footer={
          <Box component="nav" aria-label="CV sections" sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {SECTIONS.map((section) => (
              <PillButton key={section.id} href={`#${section.id}`} size="sm" glyph="none">
                {section.label}
              </PillButton>
            ))}
          </Box>
        }
      />

      <Section id="education" title="Education">
        <RuleList>
          {education.map((entry) => (
            <ExperienceItem key={entry.organization} {...entry} />
          ))}
        </RuleList>
      </Section>

      <Section id="research" title="Research" divider>
        <RuleList>
          {research.map((entry) => (
            <ExperienceItem key={entry.organization} {...entry} />
          ))}
        </RuleList>
      </Section>

      <Section id="papers" title="Papers" divider intro="* denotes equal contribution.">
        <RuleList>
          {publications.map((publication) => (
            <PublicationItem key={publication.id} publication={publication} />
          ))}
        </RuleList>
      </Section>

      <Section id="honors" title="Honors" divider>
        <RuleList>
          {awards.map((award) => (
            <ExperienceItem
              key={award.event}
              organization={award.event}
              link={award.link}
              period={award.period}
              details={award.details}
              role={award.results.map((result) => (
                <Box component="span" key={result} sx={{ display: "block" }}>
                  {result}
                </Box>
              ))}
            />
          ))}
        </RuleList>
        <ScholarshipList />
      </Section>

      <Section id="service" title="Service" divider>
        <RuleList>
          {service.map((entry) => (
            <ExperienceItem key={entry.organization} {...entry} />
          ))}
        </RuleList>
      </Section>

      <Section id="activities" title="Activities" divider>
        <RuleList>
          {activities.map((entry) => (
            <ExperienceItem key={entry.organization} {...entry} />
          ))}
        </RuleList>
      </Section>

      <Section id="skills" title="Skills" divider>
        <RuleList component="dl">
          {skills.map((skill) => (
            <Box
              key={skill.label}
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "168px minmax(0, 1fr)" },
                columnGap: 4,
                rowGap: 0.25,
                py: 2,
              }}
            >
              <Typography variant="overline" component="dt" sx={{ color: "text.secondary", pt: { sm: "2px" } }}>
                {skill.label}
              </Typography>
              <Typography component="dd" sx={{ m: 0 }}>
                {skill.value}
              </Typography>
            </Box>
          ))}
        </RuleList>
      </Section>
    </>
  );
}
