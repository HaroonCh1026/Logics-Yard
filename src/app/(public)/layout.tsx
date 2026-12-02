
import type { ReactNode } from "react";
import SiteFooter from "@/components/navigation/SiteFooter";
import SiteHeader from "@/components/navigation/SiteHeader";

const PublicLayout = ({ children }: Readonly<{ children: ReactNode }>) => {
    return (
        <>
            <SiteHeader />
            {children}
            <SiteFooter />
        </>
    );
};

export default PublicLayout;
