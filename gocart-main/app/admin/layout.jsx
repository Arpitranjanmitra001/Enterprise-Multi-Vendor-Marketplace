import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "enterprise-multi-vendor-marketplace. - Admin",
    description: "enterprise-multi-vendor-marketplace. - Admin",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
