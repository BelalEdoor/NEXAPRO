import { asset } from "../utils/asset.js";

const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

const resolve = (src) => {
  if (!src) return BLANK;
  if (/^(https?:|data:|blob:)/.test(src)) return src;
  return asset(src);
};

// صورة تدعم المسارات المحلية (/images/...) وروابط الصور المرفوعة من لوحة التحكم
export default function Img({ src, alt = "", className = "", ...rest }) {
  return <img src={resolve(src)} alt={alt} className={className} {...rest} />;
}
