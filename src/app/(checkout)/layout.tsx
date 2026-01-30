export default function CheckoutLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white p-4 shadow-sm">
                <div className="container mx-auto">
                    <span className="font-bold">Checkout Seguro</span>
                </div>
            </header>
            <main className="container mx-auto py-8">{children}</main>
        </div>
    )
}
