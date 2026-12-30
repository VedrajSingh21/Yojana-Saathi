export function triggerLocalDownload(filename, content) {
  const element = document.createElement('a');
  const file = new Blob([content], {type: 'text/plain;charset=utf-8'});
  const objectUrl = URL.createObjectURL(file);
  element.href = objectUrl;
  element.download = filename;
  document.body.appendChild(element); // Required for this to work in FireFox
  element.click();
  document.body.removeChild(element);
  setTimeout(() => URL.revokeObjectURL(objectUrl), 0);
}
