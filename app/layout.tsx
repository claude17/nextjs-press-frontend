import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { Toaster } from "sonner";
import { Navbar } from "@/components/shared/navbar";
import { getMe } from "@/service/getMe";
import { TooltipProvider } from "@/components/ui/tooltip";




const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });


export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-sans", inter.variable)}
    >
      <body className="min-h-full flex flex-col">

        <Toaster position="top-right" richColors />
        {/* {Navbar} */}
        <TooltipProvider>
          {children}
        </TooltipProvider>
        

        {/* {Footer} */}
      </body>
    </html>
  );
}
