import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Menu } from "./components/Menu";
export function App() {
  return (
    <main className="container">
      <Header />
      <Menu />
      <Footer openHour={12} closeHour={15} />
    </main>
  );
}
