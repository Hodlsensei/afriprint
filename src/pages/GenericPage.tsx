import { useLocation, Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";

const GenericPage = () => {
  const location = useLocation();
  const pageName = location.pathname.substring(1).replace('-', ' ') || 'Page';
  
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-slate-50 px-4">
      <SEOHead 
        title={pageName}
        description="This page is currently under construction. We're working hard to bring you the full experience soon."
        noIndex={true}
      />
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
        <div className="w-8 h-8 bg-primary rounded-full animate-pulse"></div>
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 capitalize">
        {pageName}
      </h1>
      <p className="text-lg text-slate-500 max-w-md text-center mb-8">
        This page is currently under construction. We're working hard to bring you the full experience soon.
      </p>
      <Link to="/" className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors">
        Return to Home
      </Link>
    </div>
  );
};

export default GenericPage;
