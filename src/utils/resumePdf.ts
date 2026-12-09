import type { PortfolioData } from '../types/portfolio';

function toAscii(input: string): string {
  return input
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\u2022/g, '|')
    .replace(/[^\x20-\x7e]/g, ' ');
}

function escapePdfText(text: string): string {
  return toAscii(text)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = toAscii(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [''];
}

interface PdfLine {
  text: string;
  font: 'F1' | 'F2';
  size: number;
  spacingAfter: number;
}

export function buildResumePdfBlob(data: PortfolioData): Blob {
  const lines: PdfLine[] = [];
  const pushSection = (heading: string) => {
    lines.push({ text: '', font: 'F1', size: 6, spacingAfter: 4 });
    lines.push({ text: heading.toUpperCase(), font: 'F2', size: 11, spacingAfter: 6 });
  };

  lines.push({ text: data.profile.name, font: 'F2', size: 18, spacingAfter: 6 });
  lines.push({ text: data.profile.title, font: 'F1', size: 12, spacingAfter: 5 });
  lines.push({
    text: `${data.profile.phone} | ${data.profile.email} | GitHub: uday214125g | LinkedIn: udayguggilla143`,
    font: 'F1',
    size: 9.5,
    spacingAfter: 10,
  });

  pushSection('Summary');
  for (const l of wrapText(data.profile.intro, 92)) {
    lines.push({ text: l, font: 'F1', size: 10, spacingAfter: 4 });
  }
  for (const l of wrapText(data.about.objective, 92)) {
    lines.push({ text: l, font: 'F1', size: 10, spacingAfter: 4 });
  }

  pushSection('Education');
  for (const edu of data.education) {
    lines.push({
      text: `${edu.degree} (${edu.year} | ${edu.score})`,
      font: 'F2',
      size: 10,
      spacingAfter: 3,
    });
    lines.push({
      text: `${edu.school}, ${edu.location}`,
      font: 'F1',
      size: 9.5,
      spacingAfter: 5,
    });
  }

  pushSection('Internship Experience');
  for (const intern of data.internships) {
    lines.push({
      text: `${intern.role} - ${intern.company} (${intern.duration})`,
      font: 'F2',
      size: 10,
      spacingAfter: 3,
    });
    for (const resp of intern.responsibilities) {
      const wrapped = wrapText(`- ${resp}`, 88);
      for (const l of wrapped) {
        lines.push({ text: l, font: 'F1', size: 9.5, spacingAfter: 3 });
      }
    }
    lines.push({
      text: `Tech: ${intern.tech.join(', ')}`,
      font: 'F1',
      size: 9,
      spacingAfter: 5,
    });
  }

  pushSection('Projects');
  for (const proj of data.projects) {
    lines.push({
      text: `${proj.title} (${proj.tech.join(', ')})`,
      font: 'F2',
      size: 10,
      spacingAfter: 3,
    });
    for (const l of wrapText(proj.description, 92)) {
      lines.push({ text: l, font: 'F1', size: 9.5, spacingAfter: 3 });
    }
  }

  pushSection('Technical Skills');
  for (const cat of data.skills) {
    const skillText = `${cat.category}: ${cat.items.map((i) => i.name).join(', ')}`;
    for (const l of wrapText(skillText, 92)) {
      lines.push({ text: l, font: 'F1', size: 9.5, spacingAfter: 3 });
    }
  }

  // Paginate lines onto US Letter pages (612 x 792)
  const pages: string[][] = [];
  let currentCommands: string[] = [];
  let y = 748;

  for (const line of lines) {
    const lineHeight = line.size + line.spacingAfter;
    if (y - lineHeight < 48) {
      pages.push(currentCommands);
      currentCommands = [];
      y = 748;
    }
    if (line.text) {
      currentCommands.push(
        `BT /${line.font} ${line.size} Tf 48 ${y.toFixed(1)} Td (${escapePdfText(line.text)}) Tj ET`,
      );
    }
    y -= lineHeight;
  }
  if (currentCommands.length > 0 || pages.length === 0) {
    pages.push(currentCommands);
  }

  const objects: string[] = [];
  const addObj = (body: string) => {
    objects.push(body);
    return objects.length;
  };

  const catalogId = addObj(''); // placeholder 1
  const pagesId = addObj(''); // placeholder 2
  const fontRegularId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const fontBoldId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');

  const pageIds: number[] = [];
  for (const cmds of pages) {
    const stream = cmds.join('\n');
    const contentId = addObj(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`,
    );
    pageIds.push(pageId);
  }

  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function getResumeHref(data: PortfolioData): { href: string; isObjectUrl: boolean } {
  if (data.profile.resumeDataUrl) {
    return { href: data.profile.resumeDataUrl, isObjectUrl: false };
  }
  const blob = buildResumePdfBlob(data);
  return { href: URL.createObjectURL(blob), isObjectUrl: true };
}
