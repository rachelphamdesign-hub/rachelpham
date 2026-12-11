import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProjectFolderDirectory } from "@/components/home/ProjectFolderDirectory";

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-x-clip">
        <ProjectFolderDirectory />
      </main>
      <Footer />
    </>
  );
}
