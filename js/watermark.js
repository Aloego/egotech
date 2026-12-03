/*
 * Automatic watermark for new product pictures.
 *
 * Called by the merchant page just before a picture is uploaded: the picture is drawn onto
 * a hidden canvas, the website name is stamped across it, and the stamped copy is what gets
 * uploaded. So the file that is saved already carries the mark.
 *
 * Same look as tools/watermark.py (the tool used for the existing pictures).
 * To change the text later (a logo or a new name), change WATERMARK_TEXT below.
 */
const EgoTechWatermark = (function () {
  const WATERMARK_TEXT = "techpoint.name.ng";
  const TEXT_SIZE = 0.05; // text height as a share of the picture's shorter side
  const SPACING = 2.6; // gap between marks, as a multiple of the text width
  const ANGLE = 30; // tilt in degrees
  const WHITE_OPACITY = 95 / 255;
  const SHADOW_OPACITY = 80 / 255;
  const JPEG_QUALITY = 0.9;

  function loadPicture(file) {
    return new Promise(function (resolve, reject) {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("This file could not be opened as a picture."));
      };
      img.src = url;
    });
  }

  function drawMarks(ctx, width, height) {
    const size = Math.max(12, Math.round(Math.min(width, height) * TEXT_SIZE));
    ctx.font = "bold " + size + "px 'DejaVu Sans', Verdana, Arial, sans-serif";
    ctx.textBaseline = "alphabetic";
    const textW = ctx.measureText(WATERMARK_TEXT).width;
    const textH = size * 0.73;
    const stepX = textW * SPACING;
    const stepY = textH * SPACING * 2.2;
    const shadow = Math.max(1, Math.round(size / 14));
    const diag = Math.hypot(width, height) + 2 * size;

    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.rotate((-ANGLE * Math.PI) / 180);
    let row = 0;
    for (let y = -diag / 2; y < diag / 2; y += stepY, row++) {
      const offset = row % 2 ? stepX / 2 : 0;
      for (let x = -diag / 2 - stepX; x < diag / 2; x += stepX) {
        ctx.fillStyle = "rgba(0,0,0," + SHADOW_OPACITY + ")";
        ctx.fillText(WATERMARK_TEXT, x + offset + shadow, y + textH + shadow);
        ctx.fillStyle = "rgba(255,255,255," + WHITE_OPACITY + ")";
        ctx.fillText(WATERMARK_TEXT, x + offset, y + textH);
      }
    }
    ctx.restore();
  }

  /** Takes a picture file, gives back a stamped copy (a File with the same name). */
  async function stamp(file) {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch (e) {}
    }
    const img = await loadPicture(file);
    const width = img.naturalWidth;
    const height = img.naturalHeight;
    if (!width || !height) throw new Error("This picture has no size.");

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("This browser cannot stamp pictures.");
    ctx.drawImage(img, 0, 0, width, height);
    drawMarks(ctx, width, height);

    // photos stay JPEG (small files); everything else stays PNG (keeps see-through backgrounds)
    const isJpeg = /^image\/jpe?g$/i.test(file.type);
    const type = isJpeg ? "image/jpeg" : "image/png";
    const blob = await new Promise(function (resolve) {
      canvas.toBlob(resolve, type, JPEG_QUALITY);
    });
    if (!blob) throw new Error("The picture could not be stamped.");
    const name = isJpeg ? file.name : file.name.replace(/\.[^.]+$/, "") + ".png";
    return new File([blob], name, { type: type });
  }

  return { stamp: stamp, text: WATERMARK_TEXT };
})();
