import { Text, View } from "@react-pdf/renderer";
import type { ReactNode } from "react";

import { pdfStyles } from "./styles";

interface PdfSectionProps {
  title: string;
  children: ReactNode;
}

export const PdfSection = ({ title, children }: PdfSectionProps) => (
  <View style={pdfStyles.section}>
    {/* Keep a heading together with at least the start of its content. */}
    <Text style={pdfStyles.sectionTitle} minPresenceAhead={40}>
      {title}
    </Text>
    {children}
  </View>
);
