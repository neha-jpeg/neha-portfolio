import { ContentProvider } from "./context/ContentContext";
import Portfolio from "./components/portfolio/Portfolio";

export default function App() {
  return (
    <ContentProvider>
      <Portfolio />
    </ContentProvider>
  );
}
