import { Link } from "react-router-dom";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PageContainer } from "@/components/common/PageContainer";

export default function NotFound() {
  return (
    <SiteLayout>
      <PageContainer className="py-28 text-center">
        <p className="font-mono text-sm text-[#38BDF8]">404</p>
        <h1 className="mt-2 text-3xl font-bold text-[#E2E8F0]">Page Not Found</h1>
        <p className="mt-3 text-sm text-[#94A3B8]">
          The requested route does not exist.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-lg bg-[#38BDF8] px-4 py-2 text-sm font-medium text-[#080D14] hover:bg-[#7DD3FC]"
        >
          Return Home
        </Link>
      </PageContainer>
    </SiteLayout>
  );
}
