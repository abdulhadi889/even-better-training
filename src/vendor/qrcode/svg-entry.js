const QRCode = require("./core/qrcode");
const SvgRenderer = require("./renderer/svg-tag");

function toString(text, options) {
  return Promise.resolve(SvgRenderer.render(QRCode.create(text, options), options));
}

module.exports = { toString };
