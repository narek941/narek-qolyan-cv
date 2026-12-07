import { Text, View } from "@react-pdf/renderer";

import { pdfStyles } from "./styles";

interface PdfBulletListProps {
  items: string[];
}

export const PdfBulletList = ({ items }: PdfBulletListProps) => (
  <View style={pdfStyles.bulletList}>
    {items.map((item) => (
      <View key={item} style={pdfStyles.bullet} wrap={false}>
        <Text style={pdfStyles.bulletMark}>•</Text>
        <Text style={pdfStyles.bulletText}>{item}</Text>
      </View>
    ))}
  </View>
);
