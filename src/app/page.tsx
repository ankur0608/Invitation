import Invitation from "./Invitation";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource/great-vibes/latin-400.css";
import "@fontsource-variable/manrope";
import "./storybook.css";

export const metadata = {
  title: "Aarav & Meera | Wedding Invitation",
  description: "Join the Shah and Mehta families on 14 February 2027 at Rambagh Palace, Jaipur.",
  ...(process.env.INVITATION_ORIGIN && {
    metadataBase: new URL(process.env.INVITATION_ORIGIN),
    openGraph: { images: ["/images/aarav-meera-classic.jpg"] },
  }),
};

export default function Home() {
  return <Invitation />;
}
