import Link from "next/link";
import Card from "@/components/Card";

export default function Home() {
  return (
    <div>
      <h1>Home Page</h1>
      <p>Welcome to the NextJS App!</p>

      <div style={{ marginTop: '20px' }}>
        <Card title="Features">
          <ul>
            <li>Folder Based Routing</li>
            <li>Dynamic Routing</li>
            <li>Components & Props</li>
          </ul>
        </Card>
      </div>

      <div style={{ marginTop: '20px' }}>
        <Link href="/login">Go to Login</Link>
      </div>
    </div>
  );
}
