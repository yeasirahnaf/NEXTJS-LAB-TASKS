import Link from 'next/link';

interface NavbarProps {
  title?: string;
}

export default function Navbar({ title = "NextJS App" }: NavbarProps) {
  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc', marginBottom: '1rem' }}>
      <strong style={{ marginRight: '1rem' }}>{title}</strong>
      <Link href="/" style={{ marginRight: '1rem' }}>Home</Link>
      <Link href="/login" style={{ marginRight: '1rem' }}>Login</Link>
      <Link href="/register" style={{ marginRight: '1rem' }}>Register</Link>
      <Link href="/users/1" style={{ marginRight: '1rem' }}>User 1</Link>
    </nav>
  );
}
