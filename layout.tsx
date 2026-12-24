import "./globals.css";
export const metadata = { title: "LinkUp" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en-GB"><body><main>{children}</main></body></html>;
}
