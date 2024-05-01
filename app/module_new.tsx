// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Button.module.css';

interface CardProps {{
    label: Data;
    onSubmit?: (options: string) => void;
}}

export default function DataList({{ data, onSubmit }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(content);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{title}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Click me'}}
            </button>
        </div>
    );
}}
