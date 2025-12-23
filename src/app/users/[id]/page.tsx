import Card from "@/components/Card";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function UserPage({ params }: PageProps) {
    const { id } = await params;
    return (
        <div>
            <h1>User Profile</h1>
            <p>This is a dynamic route example.</p>

            <Card title="User Details">
                <p><strong>User ID:</strong> {id}</p>
                <p>Name: User {id}</p>
                <p>Role: Member</p>
            </Card>
        </div>
    );
}
