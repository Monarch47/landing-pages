// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Card.module.css';

interface ButtonProps {{
    content: string;
    onSubmit?: (options: number) => void;
}}

export default function Card({{ content, onClick }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onClick?.(label);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{data}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Selected' : 'Click me'}}
            </button>
        </div>
    );
}}
