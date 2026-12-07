import { jsPDF } from 'jspdf';
import { LAB_ASSETS, LAB_CONTACT, type DeliveryMethod } from '../data/laboratoryData';

export interface PdfPhotoInput {
  file: File;
  name: string;
}

export interface PdfProductInput {
  canonModel: string;
  serialNumber: string;
  serviceLabel: string;
  problemDescription: string;
  includedAccessories: string;
  photos: PdfPhotoInput[];
}

export interface PdfClientInput {
  fullNameOrCompany: string;
  address: string;
  city: string;
  postalCodeProvince: string;
  country: string;
  phone: string;
  altPhone: string;
  email: string;
  taxCodeOrVat: string;
  hasDifferentReturnAddress: boolean;
  returnNameOrCompany: string;
  returnAddress: string;
  returnCity: string;
  returnPostalCodeProvince: string;
  returnCountry: string;
  returnPhone: string;
  returnContactPerson: string;
  thresholdPreference: 'senza_preventivo' | 'preventivo_prima';
}

export interface GenerateRepairPdfParams {
  deliveryMethod: DeliveryMethod;
  products: PdfProductInput[];
  additionalMessage: string;
  client?: PdfClientInput;
}

export interface GeneratedRepairPdfResult {
  file: File;
  blobUrl: string;
  fileName: string;
  referenceCode: string;
  photoCount: number;
}

interface LoadedRasterImage {
  dataUrl: string;
  width: number;
  height: number;
  format: 'JPEG' | 'PNG';
}

function loadImageFromUrl(url: string, format: 'JPEG' | 'PNG' = 'PNG'): Promise<LoadedRasterImage | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const maxDim = 1400;
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (w > maxDim || h > maxDim) {
          const ratio = Math.min(maxDim / w, maxDim / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        canvas.width = Math.max(1, w);
        canvas.height = Math.max(1, h);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        if (format === 'JPEG') {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const mime = format === 'PNG' ? 'image/png' : 'image/jpeg';
        const dataUrl = canvas.toDataURL(mime, format === 'JPEG' ? 0.88 : undefined);
        resolve({ dataUrl, width: canvas.width, height: canvas.height, format });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

async function loadFileAsJpeg(file: File): Promise<LoadedRasterImage | null> {
  const objectUrl = URL.createObjectURL(file);
  try {
    return await loadImageFromUrl(objectUrl, 'JPEG');
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function generateRepairPdf({
  deliveryMethod,
  products,
  additionalMessage,
  client,
}: GenerateRepairPdfParams): Promise<GeneratedRepairPdfResult> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  const footerReserved = 16;
  const maxY = pageHeight - footerReserved;

  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const dateStr = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} ${pad(
    now.getHours()
  )}:${pad(now.getMinutes())}`;
  const fileDateStamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(
    now.getHours()
  )}${pad(now.getMinutes())}`;
  const referenceCode = `NCS-${String(now.getFullYear()).slice(-2)}${pad(
    now.getMonth() + 1
  )}${pad(now.getDate())}-${Math.floor(1000 + Math.random() * 9000)}`;

  // Preload official transparent logo + all attached product photos
  const logoImg = await loadImageFromUrl(LAB_ASSETS.shopLogo, 'PNG');
  const loadedPhotos: { productIndex: number; model: string; name: string; image: LoadedRasterImage }[] = [];

  for (let pIdx = 0; pIdx < products.length; pIdx++) {
    const prod = products[pIdx];
    for (let phIdx = 0; phIdx < prod.photos.length; phIdx++) {
      const ph = prod.photos[phIdx];
      const raster = await loadFileAsJpeg(ph.file);
      if (raster) {
        loadedPhotos.push({
          productIndex: pIdx,
          model: prod.canonModel.trim() || `Prodotto ${pIdx + 1}`,
          name: ph.name,
          image: raster,
        });
      }
    }
  }

  let y = 0;

  // Header Banner on Page 1
  doc.setFillColor(16, 18, 24);
  doc.rect(0, 0, pageWidth, 34, 'F');
  doc.setFillColor(220, 38, 38);
  doc.rect(0, 34, pageWidth, 1.2, 'F');

  let textStartX = margin;
  if (logoImg) {
    const logoH = 15;
    const logoW = (logoImg.width / logoImg.height) * logoH;
    doc.addImage(logoImg.dataUrl, 'PNG', margin, 9.5, logoW, logoH);
    textStartX = margin + logoW + 4.5;
  }

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(LAB_CONTACT.businessName.toUpperCase(), textStartX, 15.5);

  doc.setTextColor(200, 206, 216);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(`di ${LAB_CONTACT.owner} — Assistenza Tecnica Specializzata`, textStartX, 21);
  doc.text(
    `${LAB_CONTACT.address}, ${LAB_CONTACT.cityZip} · Tel/WA: ${LAB_CONTACT.phoneDisplay}`,
    textStartX,
    26
  );

  // Right side header metadata
  doc.setTextColor(239, 68, 68);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('RICHIESTA ASSISTENZA', pageWidth - margin, 13.5, { align: 'right' });

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(referenceCode, pageWidth - margin, 19.5, { align: 'right' });

  doc.setTextColor(180, 186, 196);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(`Data: ${dateStr}`, pageWidth - margin, 25.5, { align: 'right' });

  y = 43;

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > maxY) {
      doc.addPage();
      y = margin + 4;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(14);
    doc.setFillColor(220, 38, 38);
    doc.rect(margin, y, 2.2, 5.5, 'F');
    doc.setTextColor(20, 24, 32);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text(title, margin + 5, y + 4.3);
    doc.setDrawColor(226, 230, 236);
    doc.setLineWidth(0.3);
    doc.line(margin, y + 7.2, pageWidth - margin, y + 7.2);
    y += 11;
  };

  // Mode Banner Box
  ensureSpace(16);
  doc.setFillColor(248, 249, 251);
  doc.setDrawColor(218, 223, 231);
  doc.setLineWidth(0.35);
  doc.roundedRect(margin, y, contentWidth, 13, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 110, 125);
  doc.text('MODALITA DI CONSEGNA:', margin + 4, y + 5.3);

  doc.setTextColor(220, 38, 38);
  doc.setFontSize(9.5);
  const modeText =
    deliveryMethod === 'sede'
      ? 'Consegna di persona in sede (Nova Milanese)'
      : 'Spedizione assicurata con corriere GLS (€ 16,00 / tratta)';
  doc.text(modeText, margin + 47, y + 5.3);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(75, 85, 99);
  const subModeText =
    deliveryMethod === 'sede'
      ? `Sede consegna: ${LAB_CONTACT.address}, ${LAB_CONTACT.cityZip}`
      : client?.thresholdPreference === 'senza_preventivo'
      ? 'Preventivo: Senza preventivo fino a € 100,00 IVA inclusa · Condizioni Generali e Modulo Pacco confermati'
      : 'Preventivo: Preventivo prima di eseguire qualsiasi intervento · Condizioni Generali e Modulo Pacco confermati';
  doc.text(subModeText, margin + 4, y + 10.2);

  y += 19;

  // Client & Shipping section for GLS
  if (deliveryMethod === 'gls' && client) {
    drawSectionHeading('DATI CLIENTE E SPEDIZIONE GLS');

    const linesLeft: string[] = [
      `Cliente / Ragione Sociale: ${client.fullNameOrCompany.trim()}`,
      `Indirizzo: ${client.address.trim()}`,
      `Localita: ${client.postalCodeProvince.trim()} ${client.city.trim()} (${client.country.trim()})`,
      `Telefono: ${client.phone.trim()}${client.altPhone.trim() ? `  |  Alt: ${client.altPhone.trim()}` : ''}`,
      `Email: ${client.email.trim()}${client.taxCodeOrVat.trim() ? `  |  CF/P.IVA: ${client.taxCodeOrVat.trim()}` : ''}`,
    ];

    if (client.hasDifferentReturnAddress) {
      linesLeft.push(
        `Riconsegna diversa: ${client.returnNameOrCompany.trim()} — ${client.returnAddress.trim()}, ${client.returnPostalCodeProvince.trim()} ${client.returnCity.trim()}${
          client.returnContactPerson.trim() ? ` (Rif: ${client.returnContactPerson.trim()})` : ''
        }${client.returnPhone.trim() ? ` · Tel: ${client.returnPhone.trim()}` : ''}`
      );
    }

    const wrappedClientLines: string[] = [];
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    for (const line of linesLeft) {
      const split = doc.splitTextToSize(line, contentWidth - 8);
      wrappedClientLines.push(...split);
    }

    const boxHeight = wrappedClientLines.length * 4.8 + 6;
    ensureSpace(boxHeight + 4);

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(218, 223, 231);
    doc.roundedRect(margin, y, contentWidth, boxHeight, 2, 2, 'FD');

    doc.setTextColor(31, 41, 55);
    let cy = y + 5.5;
    for (const line of wrappedClientLines) {
      doc.text(line, margin + 4, cy);
      cy += 4.8;
    }

    y += boxHeight + 6;
  }

  // Products Section
  drawSectionHeading(`PRODOTTI IN RIPARAZIONE (${products.length})`);

  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    const modelStr = p.canonModel.trim() || `Prodotto ${i + 1}`;
    const serialStr = p.serialNumber.trim() || 'Non indicata';
    const accStr = p.includedAccessories.trim() || 'Nessun accessorio';
    const problemWrapped = doc.splitTextToSize(
      `Problema segnalato: ${p.problemDescription.trim()}`,
      contentWidth - 8
    );
    const accWrapped = doc.splitTextToSize(`Accessori inclusi: ${accStr}`, contentWidth - 8);

    const cardHeight = 17 + problemWrapped.length * 4.6 + accWrapped.length * 4.4 + 5;
    ensureSpace(cardHeight + 4);

    // Card frame
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(215, 220, 228);
    doc.setLineWidth(0.35);
    doc.roundedRect(margin, y, contentWidth, cardHeight, 2, 2, 'FD');

    // Card header bar
    doc.setFillColor(242, 244, 248);
    doc.rect(margin + 0.2, y + 0.2, contentWidth - 0.4, 8.2, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(220, 38, 38);
    doc.text(`0${i + 1}.`, margin + 4, y + 5.7);

    doc.setTextColor(17, 24, 39);
    doc.text(modelStr, margin + 12, y + 5.7);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(75, 85, 99);
    doc.text(p.serviceLabel, pageWidth - margin - 4, y + 5.7, { align: 'right' });

    // Card body
    let py = y + 13;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(55, 65, 81);
    doc.text(`Matricola: ${serialStr}`, margin + 4, py);

    if (p.photos.length > 0) {
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 110, 125);
      doc.text(
        `Foto allegate: ${p.photos.length}`,
        pageWidth - margin - 4,
        py,
        { align: 'right' }
      );
    }

    py += 5.2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(17, 24, 39);
    for (const line of problemWrapped) {
      doc.text(line, margin + 4, py);
      py += 4.6;
    }

    py += 1;
    doc.setFontSize(8.4);
    doc.setTextColor(75, 85, 99);
    for (const line of accWrapped) {
      doc.text(line, margin + 4, py);
      py += 4.4;
    }

    y += cardHeight + 4.5;
  }

  // Additional Client Message
  if (additionalMessage.trim()) {
    drawSectionHeading('NOTE E MESSAGGIO DEL CLIENTE');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    const noteLines = doc.splitTextToSize(additionalMessage.trim(), contentWidth - 8);
    const noteHeight = noteLines.length * 4.8 + 7;
    ensureSpace(noteHeight + 4);

    doc.setFillColor(250, 251, 253);
    doc.setDrawColor(218, 223, 231);
    doc.roundedRect(margin, y, contentWidth, noteHeight, 2, 2, 'FD');

    doc.setTextColor(31, 41, 55);
    let ny = y + 5.8;
    for (const line of noteLines) {
      doc.text(line, margin + 4, ny);
      ny += 4.8;
    }
    y += noteHeight + 6;
  }

  // Attached Photos Grid (2 columns per row, cleanly paginated)
  if (loadedPhotos.length > 0) {
    drawSectionHeading(`DOCUMENTAZIONE FOTOGRAFICA ALLEGATA (${loadedPhotos.length})`);

    const colGap = 6;
    const cellWidth = (contentWidth - colGap) / 2;
    const imgMaxH = 56;
    const captionH = 10;
    const cellTotalH = imgMaxH + captionH + 4;

    for (let idx = 0; idx < loadedPhotos.length; idx += 2) {
      ensureSpace(cellTotalH + 4);

      const pair = loadedPhotos.slice(idx, idx + 2);
      for (let col = 0; col < pair.length; col++) {
        const item = pair[col];
        const cellX = margin + col * (cellWidth + colGap);

        doc.setFillColor(250, 250, 252);
        doc.setDrawColor(215, 220, 228);
        doc.roundedRect(cellX, y, cellWidth, cellTotalH, 2, 2, 'FD');

        // Scale image inside box preserving aspect ratio
        const innerMaxW = cellWidth - 6;
        const innerMaxH = imgMaxH - 2;
        const scale = Math.min(innerMaxW / item.image.width, innerMaxH / item.image.height);
        const drawW = item.image.width * scale;
        const drawH = item.image.height * scale;
        const drawX = cellX + (cellWidth - drawW) / 2;
        const drawY = y + 3 + (innerMaxH - drawH) / 2;

        doc.addImage(item.image.dataUrl, item.image.format, drawX, drawY, drawW, drawH);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.8);
        doc.setTextColor(31, 41, 55);
        const label = `0${item.productIndex + 1}. ${item.model}`;
        doc.text(label.slice(0, 40), cellX + 3.5, y + imgMaxH + 5);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.4);
        doc.setTextColor(100, 110, 125);
        doc.text(item.name.slice(0, 44), cellX + 3.5, y + imgMaxH + 9.2);
      }

      y += cellTotalH + 5;
    }
  }

  // Add consistent footer across all pages
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(220, 224, 232);
    doc.setLineWidth(0.3);
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(107, 114, 128);
    doc.text(
      `${LAB_CONTACT.businessName} · ${LAB_CONTACT.address}, ${LAB_CONTACT.cityZip} · WA: ${LAB_CONTACT.phoneDisplay} · ${LAB_CONTACT.email}`,
      margin,
      pageHeight - 7.5
    );
    doc.text(`Pagina ${p} / ${totalPages}`, pageWidth - margin, pageHeight - 7.5, {
      align: 'right',
    });
  }

  const fileName = `Richiesta_Riparazione_${referenceCode}_${fileDateStamp}.pdf`;
  const blob = doc.output('blob');
  const file = new File([blob], fileName, { type: 'application/pdf' });
  const blobUrl = URL.createObjectURL(blob);

  return {
    file,
    blobUrl,
    fileName,
    referenceCode,
    photoCount: loadedPhotos.length,
  };
}
