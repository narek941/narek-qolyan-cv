import { Document, Link, Page, Text, View } from "@react-pdf/renderer";
import { Fragment } from "react";

import type { CvDocumentProps } from "../types";
import { PdfBulletList } from "./PdfBulletList";
import { PdfSection } from "./PdfSection";
import { pdfStyles } from "./styles";

/** Single-column, text-based résumé: readable by people and ATS parsers alike. */
export const CvDocument = ({ content }: CvDocumentProps) => {
  const { headings } = content;

  return (
    <Document
      title={`${content.latinName ?? content.name} — CV`}
      author={content.latinName ?? content.name}
      subject={content.headline}
      keywords={content.skills.flatMap((group) => group.items).join(", ")}
      language={content.locale}
      creator={content.latinName ?? content.name}
      producer={content.latinName ?? content.name}
    >
      <Page size="A4" style={pdfStyles.page}>
        <View>
          <Text style={pdfStyles.name}>
            {content.name}
            {content.latinName && <Text style={pdfStyles.latinName}>{`  ${content.latinName}`}</Text>}
          </Text>
          <Text style={pdfStyles.headline}>{content.headline}</Text>
          <View style={pdfStyles.contactRow}>
            {/* Separators trail each item so a wrapped line never starts with one. */}
            <View style={pdfStyles.contactItem}>
              <Text>{content.location}</Text>
              <Text style={pdfStyles.separator}>|</Text>
            </View>
            {content.contacts.map((contact, index) => (
              <View key={contact.href} style={pdfStyles.contactItem}>
                <Link src={contact.href} style={pdfStyles.link}>
                  {contact.label}
                </Link>
                {index < content.contacts.length - 1 && <Text style={pdfStyles.separator}>|</Text>}
              </View>
            ))}
          </View>
        </View>

        <PdfSection title={headings.summary}>
          <Text>{content.summary}</Text>
        </PdfSection>

        <PdfSection title={headings.experience}>
          {content.experience.map((job) => (
            <View key={job.company} style={pdfStyles.entry}>
              <View style={pdfStyles.entryHeader} wrap={false}>
                <Text style={pdfStyles.entryTitle}>
                  {job.position} — {job.company}
                </Text>
                <Text style={pdfStyles.entryDate}>{job.period}</Text>
              </View>
              <Text style={pdfStyles.entryMeta}>{job.location}</Text>
              <Text style={pdfStyles.entryNote}>{job.description}</Text>
              <PdfBulletList items={job.bullets} />
            </View>
          ))}
        </PdfSection>

        <PdfSection title={headings.projects}>
          {content.projects.map((project) => (
            <View key={project.name} style={pdfStyles.entry} wrap={false}>
              <View style={pdfStyles.projectHeader}>
                <Text style={pdfStyles.projectName}>{project.name}</Text>
                {project.links.map((link) => (
                  <Link key={link.href} src={link.href} style={pdfStyles.projectLink}>
                    {link.label}
                  </Link>
                ))}
              </View>
              <Text>{project.description}</Text>
            </View>
          ))}
        </PdfSection>

        <PdfSection title={headings.skills}>
          {content.skills.map((group) => (
            <View key={group.label} style={pdfStyles.skillRow} wrap={false}>
              <Text style={pdfStyles.skillLabel}>{group.label}</Text>
              <Text style={pdfStyles.skillItems}>{group.items.join(", ")}</Text>
            </View>
          ))}
        </PdfSection>

        <PdfSection title={headings.education}>
          <View style={pdfStyles.entryHeader} wrap={false}>
            <Text style={pdfStyles.entryTitle}>{content.education.degree}</Text>
            <Text style={pdfStyles.entryDate}>{content.education.period}</Text>
          </View>
          <Text style={pdfStyles.entryMeta}>
            {content.education.institution}, {content.education.location}
          </Text>
        </PdfSection>

        <PdfSection title={headings.languages}>
          <Text>
            {content.languages.map((language, index) => (
              <Fragment key={language.name}>
                {index > 0 && <Text style={pdfStyles.separator}>{"  |  "}</Text>}
                <Text style={{ fontWeight: 700 }}>{language.name}</Text>
                {`: ${language.level}`}
              </Fragment>
            ))}
          </Text>
        </PdfSection>

      </Page>
    </Document>
  );
};
