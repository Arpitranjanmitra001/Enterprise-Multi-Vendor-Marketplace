import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
    title: "enterprise-multi-vendor-marketplace. - Store Dashboard",
    description: "enterprise-multi-vendor-marketplace. - Store Dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <StoreLayout>
                {children}
            </StoreLayout>
        </>
    );
}
