const SCHOOL_DISPLAY_NAME = 'مدرسة زيد بن ثابت';

/** Guardian SMS/WhatsApp copy for absence or lateness (Logs page). */
export function buildGuardianAbsenceWhatsAppMessage(
  studentFullName: string,
  formattedDate: string,
): string {
  return `السلام عليكم، نود إحاطتكم بظهور ابنكم/ابنتكم ${studentFullName} غائباً (أو متأخراً) عن ${SCHOOL_DISPLAY_NAME} اليوم ${formattedDate}. نرجو تزويدنا بالعذر. شكراً لكم.`;
}