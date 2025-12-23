import Link from "next/link";
import Card from "@/components/Card";

export default function Register() {
    return (
        <div>
            <h1>Registration Page</h1>
            <Card title="Register Form">
                <form>
                    <div style={{ marginBottom: '10px' }}>
                        <label style={{ display: 'block' }}>Name:</label>
                        <input type="text" placeholder="Enter name" style={{ padding: '5px' }} />
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label style={{ display: 'block' }}>Email:</label>
                        <input type="email" placeholder="Enter email" style={{ padding: '5px' }} />
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label style={{ display: 'block' }}>Password:</label>
                        <input type="password" placeholder="Enter password" style={{ padding: '5px' }} />
                    </div>
                    <button type="submit" style={{ padding: '5px 10px' }}>Register</button>
                </form>
            </Card>
            <p style={{ marginTop: '1rem' }}>
                Already have an account? <Link href="/login">Login here</Link>
            </p>
        </div>
    );
}
