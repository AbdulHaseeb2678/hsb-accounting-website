export const ownerEmail = 'abdulhbwork@gmail.com'
export const projectId = 'hsb-accounting-and-advisory'
export const categories = ['Bookkeeping', 'Financial reporting', 'Forecasting', 'Dashboards', 'Advisory']
export const formats = {
  xlsx: 'Workbook', csv: 'Spreadsheet', tsv: 'Spreadsheet', xls: 'Workbook', ods: 'Workbook',
  png: 'Image', jpeg: 'Image', jpg: 'Image', webp: 'Image', gif: 'Image', avif: 'Image',
  html: 'HTML', htm: 'HTML', pdf: 'PDF', doc: 'Document', docx: 'Document', pptx: 'Presentation',
  txt: 'Text', zip: 'Archive', mp4: 'Video', webm: 'Video'
}
export const extension = name => name.split('.').pop().toLowerCase()
export const accepted = Object.keys(formats).map(ext => '.' + ext).join(',')
export const maxSize = 25 * 1024 * 1024
export const isImage = file => formats[extension(file.name)] === 'Image'
export const fileSize = size => size < 1048576 ? Math.ceil(size/1024) + ' KB' : (size/1048576).toFixed(1) + ' MB'
export function validateFile(file) {
  if (!file || typeof file.name !== 'string' || file.name.length > 150 ||
      !/^[^/\\\p{Cc}]+\.[a-z0-9]+$/iu.test(file.name) ||
      !Object.hasOwn(formats, extension(file.name))) return 'Choose a supported file with a shorter, simple name.'
  if (!Number.isSafeInteger(file.size) || file.size <= 0 || file.size > maxSize) return 'Choose a nonempty file up to 25 MB.'
}
