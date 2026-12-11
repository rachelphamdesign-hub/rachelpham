import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProjectFolderDirectory } from "@/components/home/ProjectFolderDirectory";

export const metadata = {
  title: "Work – Rachel Pham",
};

export default function WorkIndexPage() {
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
