import assert from 'node:assert/strict';

export function checkVideo(path, bytes) {
  const boxSize = bytes.length >= 8 ? bytes.readUInt32BE(0) : 0;
  const mp4 =
    bytes.toString('ascii', 4, 8) === 'ftyp' &&
    boxSize >= 16 &&
    boxSize < bytes.length;
  const webm =
    boxSize === 0x1a45dfa3 && bytes.subarray(0, 4096).includes('webm');
  const actual = mp4 ? 'mp4' : webm ? 'webm' : null;
  assert(actual, 'Invalid video for ' + path + '. Expected MP4 or WebM.');
  assert(
    path.endsWith('.' + actual),
    path +
      ' contains ' +
      actual.toUpperCase() +
      ' data. Rename the file to .' +
      actual +
      ' and update src/videos.js.',
  );
}
