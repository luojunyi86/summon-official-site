import { useOutletContext } from "react-router-dom";
import { UnitsInspiredHome } from "../components/sections/UnitsInspiredHome";
import type { BookingOutletContext } from "../layouts/MainLayout";

export function Home() {
  const { openWechat } = useOutletContext<BookingOutletContext>();

  return <UnitsInspiredHome onBook={openWechat} />;
}
