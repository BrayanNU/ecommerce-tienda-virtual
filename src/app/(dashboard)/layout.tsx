export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen bg-gray-50">
            <aside className="w-64 bg-white p-6 shadow-sm">
                <h2 className="mb-6 font-bold">Mi Cuenta</h2>
                <nav className="space-y-2">
                    <a href="/cuenta" className="block rounded px-3 py-2 text-blue-600 bg-blue-50">Perfil</a>
                    <a href="/cuenta/pedidos" className="block rounded px-3 py-2 hover:bg-gray-50">Mis Pedidos</a>
                </nav>
            </aside>
            <main className="flex-1 p-8">{children}</main>
        </div>
    )
}
