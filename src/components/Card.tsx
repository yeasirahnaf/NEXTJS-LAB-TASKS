import React from 'react';

interface CardProps {
    title: string;
    children: React.ReactNode;
}

export default function Card({ title, children }: CardProps) {
    return (
        <div style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '4px', maxWidth: '300px' }}>
            <h3>{title}</h3>
            <div>{children}</div>
        </div>
    );
}
