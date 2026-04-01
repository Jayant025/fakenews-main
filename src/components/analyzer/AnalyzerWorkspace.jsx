import SectionHeading from "../common/SectionHeading";
import UrlAnalyzer from "./UrlAnalyzer";
import TextClaimAnalyzer from "./TextClaimAnalyzer";
import ExtensionMockup from "../extension/ExtensionMockup";

function AnalyzerWorkspace(props) {
  return (
    <section id="analyzer" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Interactive Workspace"
          title="Preview, analyze, and explain suspicious content"
          description="Paste a URL, inspect article metadata, run a text-based claim analysis, and explore a browser extension concept for real-time tab scanning."
        />
        <div className="mt-12 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="grid gap-6">
            <UrlAnalyzer {...props} />
            <TextClaimAnalyzer {...props} />
          </div>
          <ExtensionMockup />
        </div>
      </div>
    </section>
  );
}

export default AnalyzerWorkspace;
