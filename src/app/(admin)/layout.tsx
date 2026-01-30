export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen">
            <aside className="w-64 border-r bg-gray-50 p-6">
                <h2 className="mb-6 font-bold">Admin Panel</h2>
                <nav className="space-y-2">
                    <a href="/admin" className="block rounded px-3 py-2 hover:bg-gray-200">Dashboard</a>
                    <a href="/admin/products" className="block rounded px-3 py-2 hover:bg-gray-200">Productos</a>
                    <a href="/admin/orders" className="block rounded px-3 py-2 hover:bg-gray-200">Ordenes</a>
                </nav>
            </aside>
            <main className="flex-1 p-8">{children}</main>
        </div>
    )
}
