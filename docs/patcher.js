'use strict';

const form = document.querySelector('#patch-form');
const iso = document.querySelector('#iso');
const filename = document.querySelector('#iso-filename');
const apply = document.querySelector('#apply');
const cancel = document.querySelector('#cancel');
const status = document.querySelector('#status');
const progress = document.querySelector('#progress');
const download = document.querySelector('#download');
let worker;
let downloadUrl;

function clearDownload() {
  if (downloadUrl) URL.revokeObjectURL(downloadUrl);
  downloadUrl = undefined;
  download.hidden = true;
  download.removeAttribute('href');
}

function refresh() {
  filename.title = iso.files[0]?.name ?? '';
  filename.textContent = filename.title || 'No file chosen';
  iso.disabled = Boolean(worker);
  apply.disabled = Boolean(downloadUrl) || iso.disabled || !iso.files.length;
  cancel.hidden = !worker;
  progress.hidden = !worker;
  if (!worker) status.textContent = iso.files.length ? 'Ready to check your ISO.' : '';
}

function stop(message) {
  worker?.terminate();
  worker = undefined;
  refresh();
  status.textContent = message;
}

form.addEventListener('change', () => {
  clearDownload();
  refresh();
});
cancel.addEventListener('click', () => stop('Patching canceled.'));
form.addEventListener('submit', event => {
  event.preventDefault();
  if (apply.disabled) return;
  clearDownload();
  try {
    worker = new Worker('patch-worker.js');
  } catch {
    status.textContent = 'The patcher could not start. Open it from a web server.';
    return;
  }
  worker.onmessage = ({ data }) => {
    if (data.type === 'progress') {
      status.textContent = data.message;
      if (data.percent === undefined) progress.removeAttribute('value');
      else progress.value = data.percent;
    } else if (data.type === 'ready') {
      downloadUrl = URL.createObjectURL(data.blob);
      download.href = downloadUrl;
      download.download = data.name;
      download.hidden = false;
      stop(`${data.region} patched ISO ready to download.`);
      download.focus();
    } else if (data.type === 'error') {
      stop(data.message);
    }
  };
  worker.onerror = () => stop('The patch worker could not finish.');
  refresh();
  status.textContent = 'Starting the patcher…';
  progress.removeAttribute('value');
  worker.postMessage(iso.files[0]);
});
window.addEventListener('pagehide', event => {
  if (!event.persisted) clearDownload();
});
refresh();
