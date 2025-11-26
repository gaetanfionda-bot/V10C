import { CartProvider } from "../components/cart/CartContext";
import "../styles/globals.css";
export const metadata={title:"Night Vision V10",description:"NV Platform"};
export default function RootLayout({children}) {
  return (<html lang="fr" className="dark"><body><CartProvider>{children}</CartProvider></body></html>);
}