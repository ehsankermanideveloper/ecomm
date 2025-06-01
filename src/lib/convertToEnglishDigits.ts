const persianDigits = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
const arabicDigits  = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];

export default function convertToEnglishDigits(str: string) {
  return str
    .split('')
    .map((ch) => {
      const p = persianDigits.indexOf(ch);
      if (p !== -1) return String(p);
      const a = arabicDigits.indexOf(ch);
      if (a !== -1) return String(a);
      return ch;
    })
    .join('');
}