// POST /api/admin/foto — admin mengunggah satu foto (misalnya foto perangkat desa).
// Body: multipart/form-data dengan field "foto" (jpg/png/webp, maks 5 MB).
// Respons 201: { data: { url } }. URL itu lalu disimpan di data profil (photoUrl).
const { sendJson, fail, readBody, parseMultipart, HttpError } = require('../http');
const { requireAdmin } = require('../session');
const { MAX_PHOTO_BYTES, detectImage, savePhoto, photoUrl } = require('../storage');

const MAX_FORM_BYTES = MAX_PHOTO_BYTES + 64 * 1024;

async function upload(req, res) {
  requireAdmin(req);
  const ctype = req.headers['content-type'] || '';
  if (!/^multipart\/form-data/i.test(ctype)) throw new HttpError(415, 'Kirim foto sebagai multipart/form-data');

  const { files } = parseMultipart(await readBody(req, MAX_FORM_BYTES), ctype);
  const foto = files.filter((f) => f.field === 'foto');
  if (foto.length !== 1 || files.length !== 1) return fail(res, 422, 'Data tidak valid', { foto: ['Kirim tepat 1 foto di field "foto"'] });
  if (foto[0].data.length > MAX_PHOTO_BYTES) return fail(res, 422, 'Data tidak valid', { foto: ['Foto lebih dari 5 MB'] });

  const ext = detectImage(foto[0].data);
  if (!ext) return fail(res, 422, 'Data tidak valid', { foto: ['Foto harus berformat JPG, PNG, atau WebP'] });

  const file = savePhoto(foto[0].data, ext);
  sendJson(res, 201, { data: { url: photoUrl(file) } });
}

module.exports = { upload };
