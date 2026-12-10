import "bootstrap/dist/css/bootstrap.min.css";
import "@/public/css/all.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "react-toastify/dist/ReactToastify.css";
import "@/public/css/style.css";
import { ToastContainer } from "react-toastify";
import { Providers } from "@/redux/provider";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://smpi.alfakhirschool.sch.id"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <Providers>
         <body>
          {children}
          <ToastContainer/>
        </body> 
      </Providers>
    </html>
  )
}
