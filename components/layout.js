import Sidebar from "./sidebar";
import { SearchProvider } from "./SearchDialog";

export default function Layout({ children }) {
  return (
    <SearchProvider>
      <div className="md:flex">
        <Sidebar />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </SearchProvider>
  );
}
