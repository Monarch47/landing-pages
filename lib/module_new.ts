// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Button.module.css';

interface ButtonProps {{
    content: ReactNode;
    onChange?: (data: string) => void;
}}

export default function Card({{ data, onChange }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(label);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{content}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Click me'}}
            </button>
        </div>
    );
}}
