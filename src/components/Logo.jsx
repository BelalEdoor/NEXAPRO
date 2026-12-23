import { useContent } from "../context/ContentContext.jsx";
import Img from "./Img.jsx";

export default function Logo({ size = 100 }) {
  const { images } = useContent();
  if (images.logo) {
    return <Img src={images.logo} alt="" className="logo-img" style={{ height: size, width: "auto", maxWidth: size * 3 }} />;
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="var(--brand)" />
      <path d="M18 46V18l28 28V18" fill="none" stroke="var(--brand-ink)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="46" cy="18" r="4" fill="var(--sun)" />
    </svg>
  );
}
