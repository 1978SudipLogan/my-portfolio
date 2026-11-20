import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { CustomCursor } from "@/components/fx/CustomCursor";
import { MatrixOverlay } from "@/components/fx/MatrixOverlay";
import { Toaster } from "@/components/fx/Toaster";
import { preloaderScript } from "@/components/fx/Preloader";
import { personal } from "@/data/personal";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const space = Space_Grotesk({ variable: "--font-space", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["400", "500", "600"] });

const title = `${personal.name} — ${personal.role}`;

export const metadata: Metadata = {
  title,
  description: personal.intro,
  applicationName: `${personal.name} Portfolio`,
  authors: [{ name: personal.name }],
  creator: personal.name,
  keywords: [
    personal.name,
    "Full-Stack Developer",
    "React Developer",
    "Next.js Developer",
    "React Native Developer",
    "Node.js Developer",
    "Software Engineer Noida",
    "Web Developer India",
  ],
  openGraph: {
    title,
    description: personal.intro,
    type: "profile",
    locale: "en_IN",
    siteName: `${personal.name} Portfolio`,
  },
  twitter: { card: "summary_large_image", title, description: personal.intro },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#020806",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${space.variable} ${jetbrains.variable} antialiased`}
      // The inline boot script may set data-booted before hydration.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloaderScript }} />
      </head>
      <body className="scanlines min-h-dvh overflow-x-clip">
        <MotionProvider>
          {children}
          <CustomCursor />
          <MatrixOverlay />
          <Toaster />
        </MotionProvider>
      </body>
    </html>
  );
}
