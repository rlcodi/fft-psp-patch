'use strict';

const releases = {
  '0D6A3D9F': {
    region: 'USA', patch: 'usa',
    sha256: '40b55382019717de136cd2c25952dc33e49fb7c03d24c8a04cc6a945edfa2eae',
  },
  '0F7AE43C': {
    region: 'Europe', patch: 'europe',
    sha256: '37d08c6d93b4fd522d7334c85a5b15438fe9378d1e6d5dcf5529b33b42e48d39',
  },
};

const chunkSize = 4 * 1024 * 1024;
const crcTable = Uint32Array.from({ length: 256 }, (_, index) => {
  let value = index;
  for (let bit = 0; bit < 8; bit++) {
    value = (value >>> 1) ^ ((value & 1) ? 0xedb88320 : 0);
  }
  return value;
});

function update(message, percent) {
  self.postMessage({ type: 'progress', message, percent });
}

async function checksum(file) {
  let crc = 0xffffffff;
  for (let offset = 0; offset < file.size; offset += chunkSize) {
    const bytes = new Uint8Array(await file.slice(offset, offset + chunkSize).arrayBuffer());
    for (let i = 0; i < bytes.length; i++) {
      crc = (crc >>> 8) ^ crcTable[(crc ^ bytes[i]) & 255];
    }
    update('Checking your original ISO…', Math.floor(100 * (offset + bytes.length) / file.size));
  }
  return ((crc ^ 0xffffffff) >>> 0).toString(16).padStart(8, '0').toUpperCase();
}

async function loadPatch(release) {
  update(`Loading the ${release.region} slowdown fix…`);
  const response = await fetch(`patches/${release.patch}.ppf`, {
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error('The slowdown patch could not be loaded.');
  const bytes = new Uint8Array(await response.arrayBuffer());
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const hash = Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('');
  if (hash !== release.sha256) throw new Error('The slowdown patch failed verification.');
  return bytes;
}

function readRecords(patch, isoSize) {
  const view = new DataView(patch.buffer, patch.byteOffset, patch.byteLength);
  // These two PPF3 releases use ordered writes without a block check or undo data.
  if (patch.length < 69 || new TextDecoder().decode(patch.subarray(0, 5)) !== 'PPF30' ||
      patch[5] !== 2 || view.getUint32(56) !== 0) {
    throw new Error('The slowdown patch has an unexpected format.');
  }

  const records = [];
  let previousEnd = 0;
  for (let cursor = 60; cursor < patch.length;) {
    if (cursor + 9 > patch.length) throw new Error('A patch record is incomplete.');
    const offset = Number(view.getBigUint64(cursor, true));
    const length = patch[cursor + 8];
    cursor += 9;
    if (length === 0 || offset < previousEnd || offset + length > isoSize ||
        cursor + length > patch.length) {
      throw new Error('A patch record is out of bounds.');
    }
    records.push({ offset, bytes: patch.subarray(cursor, cursor + length) });
    previousEnd = offset + length;
    cursor += length;
  }
  return records;
}

async function applyPatch(iso, records) {
  // Copy only chunks containing writes. Unchanged spans remain slices of the original file.
  const parts = [];
  let cursor = 0;
  for (let i = 0; i < records.length;) {
    const start = records[i].offset;
    const limit = start + chunkSize;
    let endIndex = i + 1;
    while (endIndex < records.length && records[endIndex].offset < limit) endIndex++;
    const last = records[endIndex - 1];
    const end = last.offset + last.bytes.length;
    if (cursor < start) parts.push(iso.slice(cursor, start));
    const bytes = new Uint8Array(await iso.slice(start, end).arrayBuffer());
    for (; i < endIndex; i++) bytes.set(records[i].bytes, records[i].offset - start);
    parts.push(bytes);
    cursor = end;
  }
  if (cursor < iso.size) parts.push(iso.slice(cursor));
  return new Blob(parts, { type: 'application/octet-stream' });
}

self.onmessage = async ({ data: iso }) => {
  try {
    if (!iso?.name.toLowerCase().endsWith('.iso') || iso.size < 0x8007) {
      throw new Error('Choose an unmodified PSP .iso file. Extract ZIP files and decompress CSO files first.');
    }
    const signature = new TextDecoder().decode(await iso.slice(0x8001, 0x8006).arrayBuffer());
    if (signature !== 'CD001') throw new Error('This file is not a valid PSP ISO.');
    const crc = await checksum(iso);
    const release = releases[crc];
    if (!release) throw new Error(`Unsupported ISO (CRC32 ${crc}). Choose an unmodified USA or European ISO.`);

    const patch = await loadPatch(release);
    const records = readRecords(patch, iso.size);
    update(`Applying the ${release.region} slowdown fix…`);
    const blob = await applyPatch(iso, records);
    self.postMessage({
      type: 'ready', blob, region: release.region,
      name: `Final Fantasy Tactics - The War of the Lions (${release.region}) [Slowdown Fix].iso`,
    });
  } catch (error) {
    self.postMessage({
      type: 'error',
      message: error.name === 'TimeoutError' ? 'The patch download timed out. Try again.' : error.message,
    });
  }
};
