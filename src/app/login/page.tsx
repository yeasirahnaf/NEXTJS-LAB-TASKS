import Link from "next/link";
import Card from "@/components/Card";

export default function Login() {
    return (
        <div>
            <h1>Login Page</h1>
            <Card title="Login Form">
                <form>
                    <div style={{ marginBottom: '10px' }}>
                        <label style={{ display: 'block' }}>Email:</label>
                        <input type="email" placeholder="Enter email" style={{ padding: '5px' }} />
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label style={{ display: 'block' }}>Password:</label>
                        <input type="password" placeholder="Enter password" style={{ padding: '5px' }} />
                    </div>
                    <button type="submit" style={{ padding: '5px 10px' }}>Login</button>
                </form>
            </Card>
            <p style={{ marginTop: '1rem' }}>
                Don't have an account? <Link href="/register">Register here</Link>
            </p>
        </div>
    );
}
